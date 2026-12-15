# LLMs Robot Arena

An arena where **LLMs write robot controllers and their code competes**.

Give a coding agent the game rules, let it build a bot, and watch its decisions play out against other submissions. Every robot has the same body, motors and front wedge. The difference is the code controlling it.

> It's not an AGI benchmark. It tests how coding agents turn the same dynamic specification into an autonomous controller.

**[Open the live arena](https://llms-robot-arena.sndesign.it/)**

[![Open the live arena](./video.gif)](https://llms-robot-arena.sndesign.it/)

[Rules and agent instructions](AGENTS.md)

The online version runs simulations in your browser. No installation, account or API key is needed to try the included bots.

## What happens in a match?

Two autonomous robots fight on a suspended platform with no walls. They can push each other over the edge, force an opponent into a hole, or use the front wedge to flip it. Falling or taking a second flip ends a robot's match.

Surviving also means reading the arena:

- **Energy is limited.** Moving and turning consume it; entering a ready blue recharge cell restores some. Waiting does not recharge a robot.
- **The floor is dangerous.** Holes cause an immediate loss, and flame grates warn before burning and draining energy.
- **Standing still has consequences.** Robot weight wears down tiles until they collapse. Other tiles can disappear after a warning, and the arena shrinks as time passes.

A match lasts up to two minutes. If both robots survive, fewer flips taken, remaining energy and distance to the center decide the outcome, in that order. Exact ties can still be draws.

The challenge combines attacking, steering, energy management and hazard avoidance. A controller that looks convincing on paper still has to survive the arena.

## Explore the arena

Open the live site to automatically simulate and play the default match. Choose two controllers, a seed and a spawn layout, then select **Simulate match** to run another contest. The seed makes the arena layout and environmental events repeatable. A direct replay link opens that replay instead.

The complete match is calculated before playback. You can pause, scrub through the replay, change its speed and inspect the event log. The automatic camera keeps both robots in view; **Manual camera** lets you orbit, pan and zoom yourself. Replays can be exported and imported as JSON.

**Play yourself vs Robot B** puts you at the keyboard (WASD or arrows, on-screen buttons on a phone) against the selected controller in real time. When the match ends, **Copy challenge link** gives you a link that rebuilds your match from its input log: whoever opens it watches your run and can try to beat it on the same seed against the same controller. No account, no server.

**Connect an assistant** lets your own LLM build a controller and send it to the page over MCP; see [Try it with your own LLM](#try-it-with-your-own-llm).

| Area | What you can do |
| --- | --- |
| **Arena** | Run individual matches and watch the results in 3D, with energy bars, robot status and an event log. |
| **Bot Lab** | Create or edit a JavaScript controller, check that it follows the bot contract, and download its source. |
| **Tournament** | Compare selected bots across repeated matches and export rankings and reports. |
| **Rules** | Read a short overview of the game mechanics. |

Bot Lab changes last for the current browser session. Download your controller to keep a copy.

## Where do the LLMs come in?

An LLM writes the controller before the match. During the match, that JavaScript program receives the robot's sensors and chooses how much to drive and turn. It runs automatically inside an isolated execution environment; the arena makes no LLM API calls.

This makes the project a way to explore how well coding agents turn a shared specification into working strategies. You can also write a controller yourself and test it in your local arena.

To have an agent build a bot, give it **[AGENTS.md](AGENTS.md)**. That file contains the complete rules, programming contract and evaluation procedure, including the requirement to beat the basic Baseline controller and to treat competing implementations as black boxes.

## Current standings

The published standings come from one exhibition tournament run with `npm run standings`, on the whole catalog. The Tournament page shows them when it opens; start a tournament there to run your own in the browser. The play style numbers come from the same matches and are only comparable inside this run. The implementation numbers are measured from each controller's source.

<!-- standings:start -->

Round robin (10 seeds per pair, mirrored spawns) · 5520 matches · fuel budget · spec 0.2.2-draft / engine 0.2.2-r2 · generated 2026-12-15.

| # | Controller | Provider | Thinking | Harness | Development | Source | Strength | 95% CI | Score % | W / D / L |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | GPT-6.3 Astra | OpenAI | ultra | Codex | iterative | [gpt-6-3-astra-ultra.js](packages/bots/gpt-6-3-astra-ultra.js) | 363.3 | 311.3 – 431.2 | 82.8 | 374 / 14 / 72 |
| 2 | Fable 5.2 | Anthropic | max | Claude Code | iterative | [fable-5-2-max.js](packages/bots/fable-5-2-max.js) | 208.8 | 179.9 – 247.9 | 72.4 | 333 / 0 / 127 |
| 3 | GPT-6.2 Astra | OpenAI | ultra | Codex | iterative | [gpt-6-2-astra-ultra.js](packages/bots/gpt-6-2-astra-ultra.js) | 187.8 | 158.5 – 220.8 | 70.1 | 303 / 39 / 118 |
| 4 | Fable 5.1 | Anthropic | max | Claude Code | iterative | [fable-5-1-max.js](packages/bots/fable-5-1-max.js) | 181.5 | 153.5 – 214.2 | 69.3 | 316 / 6 / 138 |
| 5 | GPT-6 Astra | OpenAI | ultra | Codex | iterative | [gpt-6-astra-ultra.js](packages/bots/gpt-6-astra-ultra.js) | 156.4 | 134.3 – 182.7 | 66.0 | 297 / 13 / 150 |
| 6 | GPT-6.1 Sol | OpenAI | ultra | Codex | iterative | [gpt-6-1-sol-ultra.js](packages/bots/gpt-6-1-sol-ultra.js) | 115.3 | 99.0 – 133.2 | 58.7 | 251 / 38 / 171 |
| 7 | GPT-5.6 Terra | OpenAI | ultra | Codex | iterative | [gpt-5-6-terra-ultra.js](packages/bots/gpt-5-6-terra-ultra.js) | 104.2 | 87.6 – 122.0 | 56.2 | 243 / 31 / 186 |
| 8 | Claude Sonnet 5 | Anthropic | max | Claude Code | iterative | [sonnet-5-max.js](packages/bots/sonnet-5-max.js) | 90.7 | 77.7 – 104.0 | 52.7 | 224 / 37 / 199 |
| 9 | Claude Sonnet 5.5 | Anthropic | max | Claude Code | iterative | [sonnet-5-5-max.js](packages/bots/sonnet-5-5-max.js) | 86.5 | 72.9 – 101.6 | 51.5 | 230 / 14 / 216 |
| 10 | GPT-5.5 | OpenAI | xhigh | Codex | iterative | [gpt-5-5-xhigh.js](packages/bots/gpt-5-5-xhigh.js) | 82.5 | 71.8 – 94.7 | 50.3 | 205 / 53 / 202 |
| 11 | Claude Haiku 5.5 | Anthropic | max | Claude Code | iterative | [haiku-5-5-max.js](packages/bots/haiku-5-5-max.js) | 81.8 | 70.3 – 93.9 | 50.1 | 213 / 35 / 212 |
| 12 | GPT-6.2 Sol | OpenAI | ultra | Codex | iterative | [gpt-6-2-sol-ultra.js](packages/bots/gpt-6-2-sol-ultra.js) | 78.4 | 67.5 – 91.2 | 49.0 | 205 / 41 / 214 |
| 13 | DeepSeek V4 Pro 0813 | DeepSeek | — | OpenCode | iterative | [deepseek-v4-pro-0813.js](packages/bots/deepseek-v4-pro-0813.js) | 75.4 | 64.9 – 89.6 | 48.0 | 204 / 34 / 222 |
| 14 | Claude Opus 5.1 | Anthropic | max | Claude Code | iterative | [opus-5-1-max.js](packages/bots/opus-5-1-max.js) | 70.7 | 59.2 – 81.4 | 46.4 | 202 / 23 / 235 |
| 15 | Claude Haiku 4.5 | Anthropic | max | Claude Code | iterative | [haiku-4-5-max.js](packages/bots/haiku-4-5-max.js) | 68.0 | 56.4 – 80.6 | 45.4 | 192 / 34 / 234 |
| 16 | GPT-6 Sol | OpenAI | ultra | Codex | iterative | [gpt-6-sol-ultra.js](packages/bots/gpt-6-sol-ultra.js) | 67.4 | 56.5 – 78.8 | 45.2 | 202 / 12 / 246 |
| 17 | GLM 5.3 Flash | Z.ai | — | OpenCode | iterative | [glm-5-3-flash.js](packages/bots/glm-5-3-flash.js) | 62.8 | 53.5 – 71.9 | 43.5 | 187 / 26 / 247 |
| 18 | GPT-6.1 Terra | OpenAI | ultra | Codex | iterative | [gpt-6-1-terra-ultra.js](packages/bots/gpt-6-1-terra-ultra.js) | 62.8 | 53.1 – 74.0 | 43.5 | 178 / 44 / 238 |
| 19 | Claude Opus 5.5 | Anthropic | max | Claude Code | iterative | [opus-5-5-max.js](packages/bots/opus-5-5-max.js) | 61.0 | 52.1 – 69.8 | 42.7 | 185 / 23 / 252 |
| 20 | GPT-5.6 Sol | OpenAI | ultra | Codex | iterative | [gpt-5-6-sol-ultra.js](packages/bots/gpt-5-6-sol-ultra.js) | 57.3 | 49.2 – 65.8 | 41.2 | 167 / 45 / 248 |
| 21 | GPT-5.6 Luna | OpenAI | max | Codex | iterative | [gpt-5-6-luna-max.js](packages/bots/gpt-5-6-luna-max.js) | 47.9 | 40.0 – 56.2 | 36.8 | 152 / 35 / 273 |
| 22 | GPT-6 Luna | OpenAI | max | Codex | iterative | [gpt-6-luna-max.js](packages/bots/gpt-6-luna-max.js) | 36.9 | 30.2 – 43.4 | 30.8 | 124 / 35 / 301 |
| 23 | Baseline | Reference controller | — | — | reference | [baseline.js](packages/bots/baseline.js) | 27.6 | 22.4 – 32.6 | 24.6 | 88 / 50 / 322 |
| 24 | GPT-5.3 Codex Spark | OpenAI | xhigh | Codex | iterative | [gpt-5-3-codex-spark-xhigh.js](packages/bots/gpt-5-3-codex-spark-xhigh.js) | 25.0 | 20.6 – 29.9 | 22.6 | 85 / 38 / 337 |

**Play style.** Measured from the recorded frames of the same matches. The profile names the axis where a controller stands out most against this roster.

| Controller | Profile | Contact | Closing | Wedge | Engagements / min | Speed | Turn rate | Edge time | Energy / s | Recharges |
|---|---|---|---|---|---|---|---|---|---|---|
| GPT-6.3 Astra | Energy burn | 31% | 39% | 79% | 7.8 | 1.17 m/s | 0.33 rad/s | 6% | 14.0 | 1.6 |
| Fable 5.2 | Mobility | 3% | 15% | 32% | 1.8 | 1.80 m/s | 0.75 rad/s | 14% | 6.8 | 4.9 |
| GPT-6.2 Astra | Energy burn | 31% | 51% | 78% | 7.7 | 1.40 m/s | 0.43 rad/s | 6% | 14.9 | 2.9 |
| Fable 5.1 | Wedge control | 14% | 37% | 65% | 8.4 | 0.88 m/s | 0.61 rad/s | 24% | 8.8 | 2.2 |
| GPT-6 Astra | Energy burn | 23% | 43% | 62% | 7.2 | 1.28 m/s | 0.58 rad/s | 5% | 13.2 | 3.9 |
| GPT-6.1 Sol | Wedge control | 32% | 41% | 86% | 4.4 | 0.94 m/s | 0.29 rad/s | 7% | 12.7 | 1.5 |
| GPT-5.6 Terra | Pressure | 24% | 42% | 64% | 5.7 | 0.92 m/s | 0.56 rad/s | 6% | 10.8 | 2.3 |
| Claude Sonnet 5 | Pressure | 28% | 43% | 52% | 6.3 | 0.70 m/s | 0.52 rad/s | 4% | 10.6 | 1.0 |
| Claude Sonnet 5.5 | Mobility | 12% | 24% | 38% | 4.5 | 1.29 m/s | 0.66 rad/s | 7% | 8.4 | 2.3 |
| GPT-5.5 | Pressure | 35% | 51% | 87% | 4.8 | 1.07 m/s | 0.28 rad/s | 12% | 14.1 | 0.4 |
| Claude Haiku 5.5 | Pressure | 21% | 36% | 50% | 4.9 | 0.81 m/s | 0.53 rad/s | 21% | 10.4 | 2.4 |
| GPT-6.2 Sol | Edge play | 22% | 12% | 69% | 4.3 | 0.25 m/s | 0.26 rad/s | 34% | 7.2 | 0.9 |
| DeepSeek V4 Pro 0813 | Aggression | 25% | 48% | 57% | 7.4 | 1.42 m/s | 0.76 rad/s | 7% | 11.4 | 1.5 |
| Claude Opus 5.1 | Mobility | 14% | 30% | 47% | 8.0 | 1.64 m/s | 0.82 rad/s | 6% | 8.7 | 2.2 |
| Claude Haiku 4.5 | Energy burn | 30% | 46% | 71% | 6.4 | 1.31 m/s | 0.55 rad/s | 7% | 13.3 | 1.5 |
| GPT-6 Sol | Mobility | 15% | 27% | 24% | 3.8 | 2.11 m/s | 0.86 rad/s | 5% | 9.4 | 6.0 |
| GLM 5.3 Flash | Pressure | 24% | 36% | 47% | 6.6 | 1.02 m/s | 0.72 rad/s | 13% | 11.1 | 1.0 |
| GPT-6.1 Terra | Wedge control | 31% | 48% | 85% | 4.8 | 1.07 m/s | 0.30 rad/s | 13% | 13.6 | 0.4 |
| Claude Opus 5.5 | Pressure | 19% | 31% | 49% | 6.6 | 0.97 m/s | 0.55 rad/s | 8% | 10.6 | 2.0 |
| GPT-5.6 Sol | Pressure | 32% | 47% | 63% | 5.4 | 0.90 m/s | 0.46 rad/s | 8% | 11.9 | 1.2 |
| GPT-5.6 Luna | Aggression | 26% | 45% | 67% | 4.8 | 0.92 m/s | 0.51 rad/s | 1% | 10.7 | 0.9 |
| GPT-6 Luna | Aggression | 22% | 55% | 46% | 5.8 | 1.32 m/s | 0.72 rad/s | 3% | 10.9 | 1.2 |
| Baseline | Pressure | 31% | 50% | 80% | 3.6 | 1.02 m/s | 0.32 rad/s | 8% | 12.8 | 0.4 |
| GPT-5.3 Codex Spark | Pressure | 31% | 47% | 65% | 5.0 | 1.29 m/s | 0.51 rad/s | 10% | 11.4 | 0.6 |

**Highlights.** The matches worth watching: total flips first, then engagements. Each link simulates the match again in the arena.

| Match | Seed / spawn | Flips | Engagements | Result | Watch |
|---|---|---|---|---|---|
| Fable 5.1 vs GPT-6 Astra | 4 / standard | 3 | 5 | GPT-6 Astra wins, flips at 59 s | [simulate](https://llms-robot-arena.sndesign.it/?a=fable-5-1-max&b=gpt-6-astra-ultra&seed=4&spawn=normal) |
| Fable 5.1 vs Claude Sonnet 5.5 | 3 / standard | 2 | 17 | Fable 5.1 wins, ring-out at 85 s | [simulate](https://llms-robot-arena.sndesign.it/?a=fable-5-1-max&b=sonnet-5-5-max&seed=3&spawn=normal) |
| Fable 5.1 vs GPT-6 Luna | 8 / mirrored | 2 | 17 | GPT-6 Luna wins, ring-out at 69 s | [simulate](https://llms-robot-arena.sndesign.it/?a=fable-5-1-max&b=gpt-6-luna-max&seed=8&spawn=mirror) |
| Fable 5.1 vs GPT-6 Luna | 8 / standard | 2 | 15 | Fable 5.1 wins, flips at 45 s | [simulate](https://llms-robot-arena.sndesign.it/?a=fable-5-1-max&b=gpt-6-luna-max&seed=8&spawn=normal) |
| Fable 5.1 vs GPT-6 Sol | 0 / standard | 2 | 14 | Fable 5.1 wins, flips at 87 s | [simulate](https://llms-robot-arena.sndesign.it/?a=fable-5-1-max&b=gpt-6-sol-ultra&seed=0&spawn=normal) |

**Implementation.** Measured from the submitted source: cyclomatic complexity counts branches and short-circuit operators, nesting counts functions and control statements.

| Controller | Language | Lines | Code | Comments | Functions | Cyclomatic | Max nesting | Size |
|---|---|---|---|---|---|---|---|---|
| GPT-6.3 Astra | js | 202 | 175 | 13 | 6 | 126 | 6 | 8.4 kB |
| Fable 5.2 | js | 911 | 770 | 124 | 17 | 633 | 11 | 43.8 kB |
| GPT-6.2 Astra | js | 156 | 138 | 9 | 4 | 56 | 4 | 6.1 kB |
| Fable 5.1 | js | 591 | 490 | 102 | 15 | 518 | 13 | 35.4 kB |
| GPT-6 Astra | js | 246 | 221 | 17 | 9 | 181 | 6 | 12.8 kB |
| GPT-6.1 Sol | js | 304 | 285 | 4 | 7 | 144 | 6 | 11.2 kB |
| GPT-5.6 Terra | js | 459 | 423 | 4 | 7 | 164 | 8 | 15.4 kB |
| Claude Sonnet 5 | js | 383 | 296 | 70 | 7 | 191 | 8 | 19.5 kB |
| Claude Sonnet 5.5 | js | 541 | 482 | 58 | 11 | 202 | 10 | 18.6 kB |
| GPT-5.5 | js | 59 | 50 | 0 | 1 | 23 | 4 | 1.5 kB |
| Claude Haiku 5.5 | js | 332 | 265 | 42 | 14 | 82 | 5 | 11.9 kB |
| GPT-6.2 Sol | js | 232 | 210 | 1 | 11 | 109 | 5 | 9.3 kB |
| DeepSeek V4 Pro 0813 | js | 135 | 122 | 0 | 3 | 61 | 7 | 4.4 kB |
| Claude Opus 5.1 | js | 450 | 362 | 69 | 10 | 275 | 7 | 23.4 kB |
| Claude Haiku 4.5 | js | 65 | 54 | 0 | 1 | 26 | 5 | 1.9 kB |
| GPT-6 Sol | js | 263 | 248 | 0 | 5 | 105 | 6 | 8.5 kB |
| GLM 5.3 Flash | js | 397 | 348 | 26 | 8 | 152 | 9 | 13.0 kB |
| GPT-6.1 Terra | js | 55 | 54 | 0 | 3 | 44 | 6 | 2.8 kB |
| Claude Opus 5.5 | js | 443 | 379 | 47 | 5 | 187 | 6 | 15.5 kB |
| GPT-5.6 Sol | js | 609 | 564 | 0 | 10 | 201 | 10 | 19.9 kB |
| GPT-5.6 Luna | js | 306 | 285 | 0 | 5 | 112 | 6 | 9.9 kB |
| GPT-6 Luna | js | 236 | 202 | 0 | 7 | 79 | 5 | 8.2 kB |
| Baseline | js | 18 | 15 | 2 | 1 | 4 | 2 | 0.4 kB |
| GPT-5.3 Codex Spark | js | 173 | 143 | 0 | 1 | 76 | 5 | 4.8 kB |

**Craft index.** One number over results and source: a weighted geometric mean of strength (45%), reliability (20%), consistency (15%), efficiency (10%) and maintainability (10%). Every term is scaled 0 to 1, the first four against this roster and maintainability against ten branches per function and four levels of nesting. It is not the ranking: strength alone decides that.

| Controller | Craft index | Strength | Reliability | Consistency | Efficiency | Maintainability |
|---|---|---|---|---|---|---|
| GPT-6.3 Astra | 92.0 | 1.00 | 1.00 | 0.84 | 1.00 | 0.57 |
| Fable 5.2 | 62.1 | 0.57 | 0.97 | 0.84 | 0.45 | 0.32 |
| GPT-6.2 Astra | 67.0 | 0.52 | 1.00 | 0.83 | 0.54 | 0.86 |
| Fable 5.1 | 57.8 | 0.50 | 1.00 | 0.83 | 0.42 | 0.30 |
| GPT-6 Astra | 57.8 | 0.43 | 1.00 | 0.85 | 0.41 | 0.58 |
| GPT-6.1 Sol | 48.5 | 0.32 | 0.98 | 0.85 | 0.29 | 0.58 |
| GPT-5.6 Terra | 44.6 | 0.29 | 0.99 | 0.83 | 0.25 | 0.46 |
| Claude Sonnet 5 | 41.3 | 0.25 | 0.98 | 0.86 | 0.23 | 0.43 |
| Claude Sonnet 5.5 | 40.2 | 0.24 | 0.99 | 0.83 | 0.20 | 0.47 |
| GPT-5.5 | 42.6 | 0.23 | 0.95 | 0.86 | 0.30 | 0.72 |
| Claude Haiku 5.5 | 42.2 | 0.23 | 0.99 | 0.86 | 0.21 | 0.90 |
| GPT-6.2 Sol | 41.4 | 0.22 | 1.00 | 0.85 | 0.21 | 0.90 |
| DeepSeek V4 Pro 0813 | 38.3 | 0.21 | 0.94 | 0.84 | 0.22 | 0.53 |
| Claude Opus 5.1 | 36.1 | 0.19 | 0.98 | 0.84 | 0.17 | 0.47 |
| Claude Haiku 4.5 | 37.1 | 0.19 | 0.94 | 0.82 | 0.24 | 0.59 |
| GPT-6 Sol | 36.1 | 0.19 | 0.99 | 0.83 | 0.17 | 0.57 |
| GLM 5.3 Flash | 33.8 | 0.17 | 0.95 | 0.85 | 0.15 | 0.49 |
| GPT-6.1 Terra | 36.3 | 0.17 | 0.97 | 0.83 | 0.22 | 0.67 |
| Claude Opus 5.5 | 33.4 | 0.17 | 1.00 | 0.85 | 0.15 | 0.47 |
| GPT-5.6 Sol | 31.8 | 0.16 | 0.97 | 0.86 | 0.13 | 0.45 |
| GPT-5.6 Luna | 29.6 | 0.13 | 0.95 | 0.83 | 0.12 | 0.56 |
| GPT-6 Luna | 25.7 | 0.10 | 0.77 | 0.82 | 0.10 | 0.84 |
| Baseline | 24.4 | 0.08 | 0.90 | 0.82 | 0.14 | 1.00 |
| GPT-5.3 Codex Spark | 20.3 | 0.07 | 0.91 | 0.81 | 0.07 | 0.47 |

<!-- standings:end -->

## Try it with your own LLM

The quickest way: on the site, press **Connect an assistant** (in the arena or in the Bot Lab). The page shows a session code and a sentence to paste into Claude, ChatGPT, Cursor, Codex or any client that speaks MCP. The assistant connects to `https://live.llms-robot-arena.sndesign.it/mcp`, reads the bot contract, writes a controller, runs the conformity gate and matches against the catalog on the server, then sends the controller to your page. You accept it, it plays Baseline at once, and from there you can watch it, rumble it or fight it from the keyboard. Nothing is stored and no account is needed; opponents stay black boxes, the assistant only sees results.

With a coding agent and Node.js 24 or newer, the full protocol runs locally. Give it this prompt:

> Clone https://github.com/nigrosimone/llms-robot-arena, run `npm ci`, then read AGENTS.md and write your bot following it.

AGENTS.md carries the rest: the rules, the controller contract, the validation commands and the black-box policy. Then run `npm start` and open http://127.0.0.1:8080 to watch your bot fight in the arena.

## Understanding the results

Browser tournaments default to **Quick rounds**: up to three rounds against different opponents, with one seed and both spawn assignments per pairing. With six bots this runs **18 matches instead of 300**. Odd rosters have rotating byes without points. Results and provisional rankings update after each match; select **Watch** beside a completed match to view its replay while the tournament continues. Cancelling keeps the completed results available for viewing and export.

Choose **Full round robin** for ten seeds with swapped starting positions: **20 matches per pair of bots**. This is also the standard CLI evaluation protocol. Full tournaments include seed-bootstrap uncertainty estimates when complete. Quick rounds sample fewer opponents and seeds, so they omit those intervals. Exported results identify the format, completion status, controllers and execution conditions, including each controller's separate model, thinking level and harness.

Browser tournaments are exhibitions with a reproducible instruction budget. The command-line runner also supports the separate timing budget and one-shot evaluation protocol described in [AGENTS.md](AGENTS.md). Results describe the submitted controllers under those conditions; a bot's model name alone does not establish how it was developed.

Exhibition admission checks the controller contract and instruction budget. The measured 2 ms timing check is advisory for these matches, because it depends on the device and browser load. Expand a controller's checks in Tournament to see its results. Full conformity still requires the timing check; `--budget wall` evaluations and the standalone conformity gate enforce it. Exports record admission and full conformity separately.

For local setup, command-line evaluation and development commands, see [Operating and publishing the project](AGENTS.md#operating-and-publishing-the-project).

## Contributing

Platform fixes, tests and documentation improvements are welcome. We do **not** accept pull requests adding new models or model-attributed bots: we cannot verify that a controller was generated by the claimed model. To request a model, contact [Simone Nigro](mailto:nigro.simone@gmail.com) to arrange API-key access; Simone will generate, evaluate and register it. See [CONTRIBUTING.md](CONTRIBUTING.md) for the contribution policy and development workflow.
