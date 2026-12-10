# Building a 3D Twin of My Flat with an AI Agent

![My desk in the 3D model in the evening: an ultrawide monitor with a light bar, a laptop, a mesh office chair, two potted plants, a LEGO orchid and Inky, a red plush octopus, with a bookshelf and a glowing globe lamp beside it.](hero.webp "My desk in the model, with Inky keeping watch.")

I wanted a 3D model of my flat that I can turn around like a dollhouse. I also wanted it to be useful: when I click a lamp in the model, the real lamp in my living room should switch on.

I built it in a week with Claude Code, an AI coding agent that works in the terminal. My job was the brief, the answers to its questions, the checks and the corrections. The agents wrote the code. This article explains how that worked: what I asked for, why I asked for it that way, what went wrong, and what I would do again.

## What I Wanted

- A **low-poly model of my flat** with the real furniture, in a warm, toy-like style.
- **Lamps I can click**, first virtual ones and later the real ones.
- **The real sun and weather**, so the model at 22:00 in December looks like my flat at 22:00 in December.
- **A light remote on my phone**.

The stack is Next.js (App Router), React, TypeScript and three.js through React Three Fiber, deployed on Vercel.

## Step 1: Write the Brief First

The prompt that did the most work was not a clever one-liner. It was a brief of about 4,600 words, saved as `PROMPT.md` in an empty folder, together with the floor plan and photos of the main walls.

Here is a shortened version. I left out the address and the long list of what stands along each wall.

```terminal title="~/Projects/smart_home — zsh"
$ cat PROMPT.md
# Project brief: low-poly digital twin of my flat

You are the **orchestrator**. Plan the work, keep the shared contracts, hand self-contained work packages to subagents, merge and review their output, and check in with me at the checkpoints below. Don't write big features yourself if a subagent can own them.

## 0. Goal
I want a web app with a **low-poly 3D model of my apartment** (a "dollhouse" view I can orbit around), built with **Next.js (App Router) + React + TypeScript + three.js via React Three Fiber**, and deployed to **Vercel**.
- **Phase 1 (this job):** the 3D model, interactive *virtual* lights, a mock sensor panel, and a **debug/layout mode** where I can move, rotate and resize objects and save the layout.
- **Phase 2 (later, not now):** connect the virtual lights to the real smart lights. Phase 1 must be **architected so Phase 2 is a drop-in**: every light and sensor goes through a device-adapter interface that has only a mock implementation for now.

## 2. Facts and assumptions about the flat
Calibrate the plan's scale from the room areas, not from guesses: measure the room polygons in pixels, solve for px/m with least squares across all the rooms, and report the residuals.
**Ceiling height: 3.4 m** (measured). Keep it as a single `CEILING_HEIGHT` constant.

## 3. Tech stack and constraints
- Use the **current stable** Next.js, React, TypeScript (strict), `@react-three/fiber`, `three` and `zustand`. Check the current versions and their compatibility before installing. Don't rely on memory for this.
- **Look up real product dimensions** and record them with their source URL in `docs/dimensions.md`.
- Performance: 60 fps on a MacBook and usable on a phone.

## 4. Architecture (orchestrator writes these contracts first, before any fan-out)
The UI only talks to the store, the store only talks to the adapter, and the adapter is chosen by env var.

## 6. Orchestration plan (subagents)
| Step  | Subagent                 | Delivers                                     |
| ----- | ------------------------ | -------------------------------------------- |
| A     | Survey / research        | Floor-plan geometry, product dimensions      |
| B     | Scaffold                 | Next.js app, 3D canvas, stores, mock adapter |
| —     | **Checkpoint 1 with me** | A top-down render. Wait for my answers.      |
| C     | Shell builder            | Walls with real openings, deep box windows   |
| D1–D4 | Furniture, one per zone  | Components placed by data in layout.json     |
| E     | Lighting & interaction   | Lamps, day/night, panels, click-to-toggle    |
| F     | Debug mode               | Move, rotate, resize, undo, save the layout  |
| G     | **Independent reviewer** | A fresh agent that didn't build anything     |

## 10. Definition of done (Phase 1)
- [ ] Floor plan geometry matches the plan within about 5 cm on the main walls; room areas within ±3 %.
- [ ] `npm run build`, typecheck and lint pass. Deployed on Vercel behind an access gate.

Start with step A and step B in parallel. Before that, send me a short plan with your subagent breakdown and any questions that block step A.
```

Why I wrote it this way:

- **It gives the agent a role.** The main agent is an orchestrator. It does not build the furniture itself. It writes the shared rules, hands out work packages to subagents, and reviews and merges what they deliver.
- **Contracts come first.** Before any parallel work, one agent fixes the coordinate system, the data formats and the interfaces. Twelve agents can then work at the same time without inventing twelve different ideas of where "left" is.
- **It plans for later without building it now.** The real lamps were "Phase 2, not now", but every lamp already went through a device adapter with a fake implementation. A week later, connecting the real lamps meant writing one new adapter, not changing the scene.
- **It gives facts, not guesses.** Room areas from the floor plan, the measured ceiling height, product pages for real dimensions. I also told it which of my numbers were only rough guesses.
- **It has checkpoints.** At fixed points the agent has to stop, show me screenshots, and wait for my answers.
- **It says what "done" means**, in checks that can be measured.

Then I started Claude Code in that folder and typed one line:

```terminal title="~/Projects/smart_home — claude"
$ claude
> Read PROMPT.md and execute it
⏺ Read PROMPT.md, the floor plan and 14 photos of the flat
⏺ Wrote the shared contracts: coordinates, room geometry, layout format, device adapter, store types, CLAUDE.md
⏺ Agent(Survey: floor-plan geometry)
⏺ Agent(Survey: product dimensions)
⏺ Agent(Scaffold Next.js R3F app)
⏺ Contracts are committed and three agents are now running in parallel in separate worktrees. Nothing blocks step A, so I have no questions for you yet.
```

That took 14 minutes.

## Step 2: One Orchestrator, Many Subagents

Each subagent got its own copy of the repository (a git worktree), a short brief, the files it owned and a way to check its own work. One built the kitchen, one the sofa corner, one the desk, one the windows, one the sun and the weather, one the lighting, one the layout editor. At the busiest moment, 12 of them worked at the same time.

The orchestrator read every change, merged it, ran the type check, the linter and the tests, and compared screenshots with my photos. On the first day alone this produced 103 commits.

![The kitchen wall at the end of the first day, at night: white cabinets, black pendant lamps, wine bottles, a trophy and LEGO models on top of the cabinets, and two framed posters.](day-1.webp "The kitchen at the end of day 1. A few hours earlier it was blue boxes with labels.")

## Step 3: Checkpoints Catch Your Own Mistakes

At Checkpoint 1 the agent showed me the walls and asked 16 questions. My answer started with a correction, because my own brief was wrong: my windows face north, not south. The agent had followed my mistake faithfully.

My answer was written like the brief, with headings and short rules:

```terminal title="~/Projects/smart_home — claude"
> Answers to Checkpoint 1. Looks good, the geometry is right. Some corrections and two new requirements first, then the answers to your 16 questions.
>
> ## A. Correction: orientation
> All my windows (the street side, plan bottom) face **true NORTH**, not south. The brief was wrong.
> - Keep the coordinate axes and all geometry exactly as they are. Don't rebuild anything.
> - Replace compass wording (north wall / south wall / east / west) in docs, layout ids and UI labels with plan-relative names: **kitchen wall**, **street wall**, **TV wall**, **console wall**. That way no future agent gets confused.
>
> ## D. New requirement: visual style
> I want it more detailed, in the spirit of Bruno Simon's portfolio: playful, chunky, soft, warm, with lots of small charming details.
> - Don't bake lighting in Blender: my lights are dynamic and debug mode moves objects.
> - Subtle idle life: fairy lights twinkle, plants sway slightly, screens flicker softly.
>
> ## E. New requirement: real sun and weather
> - Sun and moon position from the date and time, computed locally. With north windows, direct sun only comes in at a shallow angle on summer mornings and evenings.
> - Live weather from a free keyless API such as Open-Meteo: cloud cover, rain, snow, fog.
```

The compass fix became one of the most useful rules of the project. Nobody, human or agent, has to think about which way north is. The code says "the kitchen wall" and "the street wall". Only the sun calculation uses real compass directions.

## Step 4: Short Prompts for Small Things

After the brief, most of my messages were short. Here are three of them, tidied up a little so they read well:

```terminal title="~/Projects/smart_home — claude"
> The blue FADO lamp's light leaks through the wall into the bedroom. That shouldn't happen: a lamp should light only the room it stands in.

> Three jobs, each in its own subagent so they can run in parallel:
> 1. Make the desk chair look just like a Herman Miller Aeron.
> 2. Remove the laptop stand and put the laptop straight on the desk.
> 3. The app feels slow, and I think there is a lot of room for improvement. Research the three.js best practices, then make it faster.

> [Image #1] Make this panel prettier and give it more room to breathe. Put the separate controls for the HEKTAR pendants, the FADO lamp and the kitchen LED strip behind an accordion. I'll open it when I want to set one of them on its own.
```

I like the first one most. I described what I saw and what I wanted, not how to do it. The agent's answer was better than the obvious one: instead of a shadow map for every lamp, the lighting shader now knows the walls of each room, so a lamp lights only the room it stands in. It is cheaper, and the light never leaks through a wall again.

The second one is how I used subagents day to day: one message, several independent jobs, each in its own subagent, so they ran at the same time and didn't touch each other's files. The third one is the quickest way to explain anything visual: a screenshot and one sentence about what should change.

## Step 5: Make It Look Like Home

A model of a flat can look like an architect's drawing or like a home. I wanted a home. The agent wrote a style guide, and every part of the scene uses one shared style module: rounded "chunky" blocks instead of sharp boxes, soft matte materials, and a palette sampled from my photos. There are no downloaded models and no textures. Every object is built from simple shapes in code, at its real size, taken from the product pages where they exist.

The small things make it mine: Inky, the red plush octopus on my desk, the LEGO Concorde and Ducati on the kitchen cabinets, the turntable, the coffee-bag collage, wine bottles, records, and plants that sway a little.

![On top of the white kitchen cabinets: a row of wine bottles, a gold trophy, a red LEGO Ducati motorbike and a LEGO Concorde, with two framed posters at the end, lit from below by a warm LED strip.](kitchen.webp "On top of the kitchen cabinets: the wine, the trophy, the LEGO Ducati and the Concorde.")

![The wire bar shelf with bottles, crates, a round mirror and the amber glow of a donut-shaped lamp, with LEGO flowers on the dining table in front and fairy lights beside it.](bar-shelf.webp "The bar shelf.")
![The TV wall: a white TV bench with a turntable and an amplifier, two floor-standing speakers with copper woofers, a bookshelf with a globe lamp, an air purifier and a stick vacuum.](tv-wall.webp "The TV wall.")

## Step 6: The Real Sun and Weather

The sun and moon positions come from the date, the time and the flat's location. The weather comes from a free weather API. Because my windows face north, the light is mostly soft sky light, and the walls show the time of day, from daylight to a low warm sun on summer evenings and lamplight after dark. Rain, snow and fog fall outside the windows.

## Step 7: From Virtual Lamps to Real Ones

A website on Vercel cannot reach the devices on my home network. So the agent wrote a small "home bridge": a Node.js program, without any npm packages, that runs on a computer at home. It talks to the IKEA DIRIGERA hub through its local API (you pair it by pressing the button under the hub) and to a TP-Link Tapo LED strip through TP-Link's local protocol, which is not documented and was built from what the community has worked out.

Because of the adapter from the brief, the scene did not change. The app swapped the fake adapter for the bridge adapter with one setting.

Real devices need real safety rules, and I wrote them into the project's `CLAUDE.md`, which every agent reads:

- Never click a real light switch in an automated test.
- Never ask for a password in the chat. I type the TP-Link account myself, in my own terminal.
- Never retry a refused Tapo login, because the device locks itself after a few wrong attempts.

Then came the fun part: all lights on with one colour, mood presets, automations ("from 20:00 fade from orange to red, off at 23:00"), and "now playing" from Spotify on the model's TV, with the speaker woofers pumping while music plays.

The screenshots here come from a copy of the app with simulated lamps, so nothing in my flat switched while I took them. On my phone the same panel sits under the model, so the site is also my light remote.

![The lights panel: All on and All off, colour presets for all smart lights, brightness, warmth and colour sliders, and a switch for each living-room lamp.](lights-panel.webp "The lights panel.")
![The automation editor: Evening glow, 20:00 orange at 45 %, 23:00 red at 35 %, then off, every day, for all smart lights.](automation.webp "An automation.")

Not everything worked. I also wanted the Dyson air purifier. Its local connection needs credentials that only Dyson's cloud account gives out, and the sign-in kept refusing us. I even told the agent "don't come back to me unless the Dyson is connected". It still isn't. Some walls are outside the code.

## Step 8: Placement Is Data

Every object in the flat is one entry in a JSON file: type, position, rotation, size. Components never position themselves. That made a layout editor easy: in debug mode I can select any object, move it with a gizmo, and save the layout back to the repository.

![Debug mode: the office chair is selected, with arrows to move it, and a panel shows its position, rotation and scale, with snapping to 5 cm and 15°.](debug-mode.webp "Debug mode: moving furniture without code.")

## Step 9: Measure, Then Optimize

"It feels slow" is a fine way to start, but not a way to finish. The agent wrote a performance script that opens the app in a real browser on the Mac's GPU and reports draw calls, triangles and frame time for fixed views. Every optimization had to show numbers before and after, and screenshots to prove that the picture did not change.

- **Day 1:** a frame went from 30 ms to 14 ms in the overview, and from 45 ms to 15 ms from the sofa at night. The scene was ready in 1 second instead of 4.5.
- **Day 7:** furniture that never moves is merged into one draw call per material, small parts cast no shadows, and shadows are redrawn at most eight times a second. The overview went from 1,823 draw calls to 966, and a full shadow update from 4,003 to 1,777.
- **The whole time:** the canvas renders only when something changes or moves. With the idle motion switched off, a still flat costs no frames at all.

## Step 10: A Review with Fresh Eyes

An agent that built something is not the best judge of it. So I asked for an independent reviewer: a new agent that had not built anything, with a clear task: check that we follow the right three.js patterns, and make the code readable for humans. It found real problems: GPU memory that was never freed, about 1,800 draw calls in the overview, shadows redrawn in every frame, and a development server that trusted anyone on my Wi-Fi. Most of the work on the last day came from its list.

## The Numbers

- **Time:** 7 days, 3–9 December 2026, with breaks
- **What I wrote:** one brief of 4,600 words, then about 70 messages
- **Models:** Claude Fable 5.2 for most of it, Claude Opus 5.5 for the last round
- **Subagents:** 41, up to 12 at the same time
- **Model turns:** about 4,200
- **Tool calls:** about 5,900 (shell commands, file edits, web searches, screenshots)
- **Tokens written:** about 5.9 million
- **Commits:** 137
- **Code:** about 47,000 lines of TypeScript and JavaScript, with 650 tests
- **In the flat:** 101 objects
- **Real devices:** two IKEA bulbs, an IKEA plug, an IKEA air-quality sensor and a TP-Link LED strip

## What I Learned

1. **The brief is the product.** Time spent on the brief saves days of corrections. Write down facts, constraints and what "done" means.
2. **Give the agent a role and checkpoints.** "You are the orchestrator, stop at Checkpoint 1 and wait for me" works better than "build me an app".
3. **Contracts first, then parallel work.** Shared types and rules let many agents work at once without collisions.
4. **Your mistakes become the code's mistakes.** Check the first results early, while a correction is still cheap.
5. **Describe what you see, not how to fix it.** "Lights should stay in their rooms" gave a better solution than I would have asked for.
6. **Ask for numbers.** Performance work without before-and-after measurements is guessing.
7. **Write the safety rules down.** Real lamps, real passwords and real music need rules that every agent reads.

If you want to try this, here is the shape of the brief as a template:

```terminal title="~/Projects/your-project — zsh"
$ cat PROMPT.md
# Project brief: <what you are building>

You are the **orchestrator**. Plan the work, keep the shared contracts, hand self-contained work packages to subagents, merge and review their output, and check in with me at the checkpoints below.

## 0. Goal
- **Phase 1 (this job):** …
- **Phase 2 (later, not now):** … Phase 1 must be architected so Phase 2 is a drop-in.

## 1. Reference material
Every photo, plan and link, with one line on what it shows.

## 2. Facts
Measured numbers, and which numbers are only estimates.

## 3. Stack and constraints
Use the current stable versions and check them before installing. Don't rely on memory. Performance targets.

## 4. Contracts (the orchestrator writes these first, before any fan-out)
Coordinates, data formats, interfaces. Only the orchestrator edits them.

## 5. Features

## 6. Work packages and checkpoints
| Step | Subagent             | Delivers                                 |
| ---- | -------------------- | ---------------------------------------- |
| A    | …                    | …                                        |
| —    | Checkpoint with me   | What I need to see. Wait for my answers. |
| G    | Independent reviewer | A fresh agent that didn't build anything |

## 7. Definition of done
- [ ] Checks that can be measured.

Before you start, send me a short plan and any questions that block you.
```
