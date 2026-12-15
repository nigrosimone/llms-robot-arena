function clamp(x, limit = 1) {
  return Math.max(-limit, Math.min(limit, x));
}

function angle(a) {
  while (a > Math.PI) a -= 2 * Math.PI;
  while (a < -Math.PI) a += 2 * Math.PI;
  return a;
}

// Brake the turn when the remaining angle is just enough to shed our spin.
function steer(error, omega) {
  const a = Math.abs(error);
  const rate = Math.min(9 * a, Math.sqrt(10.3 * a) + a);
  return clamp(4 * (Math.sign(error) * rate - omega) + omega / 3);
}

// Intersect a ray from the robot center with a slightly expanded floor cell.
function entry(x, y, ux, uy, radius) {
  const tx = (x - Math.sign(ux) * radius) / (ux || 1e-9);
  const ty = (y - Math.sign(uy) * radius) / (uy || 1e-9);
  if ((!ux && Math.abs(x) > radius) || (!uy && Math.abs(y) > radius)) return 100;
  const near = Math.max(ux ? tx : -100, uy ? ty : -100);
  const far = Math.min(ux ? (x + Math.sign(ux) * radius) / ux : 100,
                       uy ? (y + Math.sign(uy) * radius) / uy : 100);
  return near <= far && far >= 0 ? near : 100;
}

function edge(x, y, ux, uy, extent) {
  return Math.min(ux ? (extent - Math.sign(ux) * x) / Math.abs(ux) : 100,
                  uy ? (extent - Math.sign(uy) * y) / Math.abs(uy) : 100);
}

export function tick(sensors, memory) {
  const { self: me, opponent: foe, arena, time, lastContact } = sensors;
  if (me.status === 'flipped' || me.energy <= 0) {
    return { actions: { thrust: 0, turn: 0 }, memory: null };
  }

  const dx = foe.x - me.x;
  const dy = foe.y - me.y;
  const distance = Math.max(0.001, Math.hypot(dx, dy));
  const nx = dx / distance;
  const ny = dy / distance;
  const hx = Math.cos(me.heading);
  const hy = Math.sin(me.heading);
  const speed = hx * me.vx + hy * me.vy;
  const bearing = Math.atan2(dy, dx);
  const error = angle(bearing - me.heading);
  const facing = angle(foe.heading - bearing - Math.PI);
  const approach = -(nx * foe.vx + ny * foe.vy);
  const closing = approach + nx * me.vx + ny * me.vy;
  const gap = Math.max(0, distance - 0.83);
  const eta = gap / Math.max(closing, Math.min(7, 2 + gap));
  const disabled = foe.energy <= 0 || (foe.status === 'flipped' && foe.energy < 25);
  const threat = !disabled && foe.status !== 'flipped' && Math.abs(facing) < 0.7;
  const contact = lastContact && sensors.tick - lastContact.tick <= 8 && distance < 1.12;
  const extent = arena.nextHalfExtent - 0.12;
  let forward = edge(me.x, me.y, hx, hy, extent);
  let backward = edge(me.x, me.y, -hx, -hy, extent);
  let escape = false;
  let pickup = null;
  let bestCost = 100;
  const holes = [];

  // Pick a side once for the opening arc. Prefer room to turn and an early
  // pickup on the approach. Straighten before entering contact range.
  let arc = memory ? memory.arc : 0;
  const opening = !memory && distance > 6 && Math.abs(error) < 0.45 && threat;
  let side = (me.x * ny - me.y * nx) * 0.3;
  for (const cell of arena.cells) {
    if (cell.state === 'inactive' || cell.type === 'floor') continue;
    const x = cell.x - me.x;
    const y = cell.y - me.y;
    const range = Math.max(Math.abs(x), Math.abs(y));
    const unsafe = cell.type === 'hole' || cell.collapseIn != null;
    if (opening) {
      const along = x * nx + y * ny;
      const across = y * nx - x * ny;
      if (along > 0 && along < distance * 0.7 && Math.abs(across) < 1.5) {
        side += Math.sign(across) * (unsafe ? -5 : cell.type === 'recharge' ? 1 : 0);
      }
    }
    if (unsafe) {
      if (range <= 0.52 && cell.type !== 'hole') {
        escape = true;
        continue;
      }
      holes.push(cell);
      if (range < 3) {
        const ahead = entry(x, y, hx, hy, 0.59);
        const behind = entry(x, y, -hx, -hy, 0.59);
        if (ahead >= 0 || x * hx + y * hy > 0) forward = Math.min(forward, ahead);
        if (behind >= 0 || x * hx + y * hy < 0) backward = Math.min(backward, behind);
      }
    } else if (cell.type === 'flame' && range <= 0.5 && cell.state !== 'safe') {
      escape = true;
    } else if (cell.type === 'recharge' && me.energy < 215 && range > 0.5 &&
               Math.max(Math.abs(cell.x), Math.abs(cell.y)) < extent + 0.1) {
      const length = Math.hypot(x, y);
      if (cell.state !== 'ready' && cell.timeUntilChange > (length - 0.6) / 4) continue;
      const target = Math.atan2(y, x);
      const reverse = Math.abs(angle(target - me.heading)) > 1.75;
      const aim = angle(target - me.heading + (reverse ? Math.PI : 0));
      const guarding = Math.abs(angle(aim - error)) < 0.58;
      if (threat && distance < 4.5 && !guarding) continue;
      if (distance < 1.7 && (!reverse || !guarding || Math.abs(aim) > 0.35)) continue;
      const cost = length + 1.6 * Math.abs(aim) + (guarding ? 0 : 1.5)
        - (memory && memory.cell === cell.id ? 1.8 : 0);
      if (cost < bestCost) {
        bestCost = cost;
        pickup = { id: cell.id, x, y, length, aim, reverse };
      }
    }
  }
  if (opening) arc = side < 0 ? -1 : 1;
  if (eta < 0.8 || distance < 4) arc = 0;

  // Lead lateral motion, limiting the prediction when the other robot turns.
  const lead = Math.min(0.46, eta, 0.6 / (1 + Math.abs(foe.omega)));
  const lateral = nx * foe.vy - ny * foe.vx;
  let aim = angle(error + Math.atan2(lateral * lead, Math.max(0.8, distance - approach * lead))
    + 0.34 * arc);
  let thrust = 1;
  let push = 0;
  let cell = null;
  let travel = 1;
  let goalDistance = distance;
  const aheadOnScore = me.flipsTaken < foe.flipsTaken ||
    (me.flipsTaken === foe.flipsTaken && me.energy > foe.energy + 5);
  const rest = disabled && aheadOnScore;
  const recharge = pickup && !rest && bestCost < (me.energy < 85 ? 10 : me.energy < 155 ? 6 : 3.5);

  if (rest) {
    // An immobilized opponent will wear through its tile. Keep our lead.
    thrust = clamp(-0.65 * speed);
    if (Math.abs(error) < 0.1) aim = 0;
  } else if (recharge) {
    cell = pickup.id;
    travel = pickup.reverse ? -1 : 1;
    goalDistance = pickup.length;
    aim = pickup.aim;
    thrust = travel * (me.energy < 38 ? 0.41 : 0.75);
  } else if (contact && threat && Math.abs(error) < 0.55) {
    // Regulate the common velocity of both chassis. Yield a little ground
    // under sustained pressure to keep an energy reserve for the endgame.
    const drift = (closing - 2 * approach) * 0.5;
    const room = Math.min(backward, extent + me.x * nx + me.y * ny);
    const target = room < 2.4 || me.energy > foe.energy + 45 ? 0.48 : -0.22;
    push = Math.max(0.15, Math.min(1, (memory && memory.push || 0.76) + 0.038 * (target - drift)));
    thrust = clamp(push + 0.52 * (target - drift));
    aim = error;
  } else if (threat && eta < 0.5 && Math.abs(error) > 0.38 && approach > 1.4) {
    // Reduce relative speed while turning a vulnerable side away.
    thrust = -0.85;
  } else if (foe.status === 'flipped' || !threat) {
    thrust = me.energy < 40 && distance > 3 ? 0.55 : 1;
  }

  // Steer around the nearest obstruction on our route. With the opponent
  // across a hole and closing, hold the near side and keep facing it.
  let detour = 0;
  if (!rest && !escape && goalDistance > 1.3 && holes.length) {
    const ux = travel * Math.cos(me.heading + aim);
    const uy = travel * Math.sin(me.heading + aim);
    let nearest = goalDistance - 0.35;
    for (const hole of holes) {
      const x = hole.x - me.x;
      const y = hole.y - me.y;
      const hit = entry(x, y, ux, uy, 0.68);
      if (hit >= nearest || x * ux + y * uy <= 0) continue;
      nearest = hit;
      const offset = Math.atan2(y * ux - x * uy, x * ux + y * uy);
      const tangent = Math.asin(Math.min(1, 0.91 / Math.hypot(x, y)));
      detour = offset + (offset > 0 ? -tangent : tangent);
    }
    if (detour && !recharge && approach > 1.5 && threat) {
      thrust = clamp(-speed * 0.65);
    } else {
      aim = angle(aim + detour);
    }
  }

  if (Math.abs(aim) > 0.48 && thrust * travel > 0) {
    thrust *= Math.max(0, 1.65 - 1.35 * Math.abs(aim));
  }
  if (escape) {
    const backOut = backward > 0.9 && (forward < 0.9 || (distance < 1.7 && Math.abs(error) < 1));
    thrust = backOut ? -1 : 1;
    aim = error;
  }

  // Reserve braking distance in both directions. Drag helps in addition
  // to the 8 m/s² available from full counter-thrust.
  if (speed > 0 && forward < speed * speed / 16 + 0.055 * speed) thrust = -1;
  else if (speed < 0 && backward < speed * speed / 16 - 0.055 * speed) thrust = 1;
  else if (forward < 0.12) thrust = Math.min(thrust, forward < 0 ? -0.6 : 0);
  else if (backward < 0.12) thrust = Math.max(thrust, backward < 0 ? 0.6 : 0);

  return { actions: { thrust, turn: steer(aim, me.omega) }, memory: { arc, push, cell } };
}
