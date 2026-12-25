# Нощна карта: notes for the next levels

One HTML file, no network. `npm i` then `node build.mjs` writes `build/game.html` and `index.html`.

- `src/main.js` map room, choosing a topic, entering a land, saving (localStorage `nightmap1`), quality control, test hooks.
- `src/world.js`, `engine.js`, `build.js`, `geo.js`, `bake.js`, `baked.js` the night map, the paw, the building phase, the baked campaign map.
- `src/walk.js` first-person engine: themes, `island()`, colliders, items, spots, uses, tags, camera shots.
- `src/empire.js` the walkable island of each topic: grey sectors, citizens with an exclamation mark, colour returning, building, strategic map (M). Full-size buildings live in `BIG`.
- `src/kit.js` lesson helpers: `say`, `tell`, `step`, `press`, `hold`, `near`, `deliver`, `choose`, `tryAll`, `good`, `miss`, the self-playing tester.
- `src/folk.js` plush characters, `src/props.js` about ninety props and set pieces.
- `src/les/*.js` one file per land: `{N, learn, think, build(), run()}`; `src/les/index.js` lists them per topic.
- `src/les/lib2.js`, `oos1.js`, `oos2.js` the lands of topic 2 and shared pieces (`events`, `yesNo`, `pickAll`, `stack`, `inOrder`, `thrower`).
- `src/content_oos.js` texts of topic 2.
- `src/tex/*.webp` felt, clay, paper, wood and knit from Pocketlight; `craft()` in `core.js` projects them from three sides.
- `src/content_nos.js` texts of topic 1 (lands, facts, questions, field manual).
- `src/content_gs.js`, `src/les/gs.js`, `gs2.js` topic 3 (lessons 1-7 and 10, budget, programme management, integrated capabilities). `clean()` in lib2 tidies between steps.
- `src/words.js` the word base: `QS` = the 31 exam questions (four words and a four-point answer outline each, `lec:0` = general reference because no lecture was among the files), `LANDW` words taught by lands, `LANDQ` lands that also teach a question, `known(sv)`, `where(id)`.
- `src/quiz.js` one island per exam question: eggs with words, sentences or balloons, then the answer. Saved in `sv.q`.
- `src/rules.js` the country without any drawing: ministers `MIN`, orders `ORD` (which words each needs), blows `EV`, debates `DEB`, seasons, score. `node tests/sim.mjs` simulates balance.
- `src/state.js` the country in 3D, saved in `sv.land`; `stateBook()` makes its handbook.

When a new lecture arrives: set `lec` to 1 for its question in words.js, correct the words from the lecture, add its land and list it in `LANDW` or `LANDQ`.

New topic: add `content_<id>.js` (same shape as NOS, own `isl` 0..6, `lang` 'bg' or 'en'), write its lands in `src/les/`, add it to `TOPICS` in main.js and to `LES`.

Look: Pocketlight. Clay by default, `~` felt, `%` knit, `=` paper, `@` metal, `*` lit, brown becomes wood. Quality steps (`LV` in main.js) drop pile, grass and shadows before sharpness.

Tests are in `tests/` (Playwright, `python3 -m http.server 8123` in this folder): `camp2.py nos|oos|gs` plays a whole topic from an empty save; `chaos2.py lands` with wrong answers; `real5.py URL?dry=1` real keys and mouse; `camp.py [lands] [share of wrong moves]` plays by itself; `human.py` tries every hold action from many places; `real4.py URL?dry=1` checks the real-time flow; `look2.py` takes pictures.

`st.py all|none 17` rules the country for four years with every word or with none; `qz.py 1 31` plays all question islands; `real6.py URL?dry=1` real keys in the country.

Design rules: every file is a land or a topic with solvable cases in first person, in a plush and clay world, with a character who teaches, experiments done with the player's own paws, and then a test. Not cards with answers. Topics open in any order. The language follows the file. Lettering: Philosopher.
