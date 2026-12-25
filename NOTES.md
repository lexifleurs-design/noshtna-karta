# Notes for the next lessons

`npm i`, then `npm run build` writes `build/game.html` and `index.html`. One HTML file, no network. Saves: localStorage `nightmap1` (`sv.c` lessons, `sv.bg` the country, `sv.ex` exam memory).

- `src/course/` the lessons. `a.js` courses 1 and 2, `b.js` course 3, `c.js` course 4. Data only, in the order of the lectures. `run.js` plays any lesson and builds the places (`SC`), `hub.js` is the learning map, `index.js` lists courses (`CO`) and coordinates (`PL`).
- A lesson: `les(id, name, place, scene, teacher, [chapters])`. A chapter: `ch(title, intro, 'key|name|prop|meaning' lines, question, 'key|case|explanation' lines)` or `ord(...)` for a right order. `node tests/chk.mjs` (from `tests/`) finds wrong keys and missing props.
- `src/bg/` the strategy map: `data.js` places, institutions, projects, blows; `bank.js` exam questions with sources; `brules.js` rules without drawing; `exam.js` question kinds and tickets; `game.js` turns and panels; `map3d.js` the clay map; `book.js` the handbook.
- `src/words.js` the 31 exam questions and the glossary (`lec:0` = general reference, no lecture yet).
- `src/walk.js`, `kit.js`, `folk.js`, `props.js` first-person engine, characters, clay objects. `core.js` materials.

Look: saturated felt and clay. Skies cobalt, lilac, sunset; round felt hills (`dome`), hat trees (`tree`), upright felt people with animal heads (`figure` in folk.js). Scene palettes in `SC`, run.js.

Design rules: knowledge first. Order follows the presentations. Everything happens in Bulgaria. No walking, carrying, chasing or clocks in lessons. NATO, EU and Bulgarian facts are real; politicians are invented. Lettering: Philosopher.

Tests (Playwright, serve this folder on port 8123): `les.py all` plays every lesson, `wrong.py` with wrong answers, `bg2.py '{"smart":1,"right":0.8}'` a whole mandate, `real7.py URL?dry=1` real mouse and keys.
