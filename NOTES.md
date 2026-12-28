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


## Lessons: film, lesson, trial, exam (Dec 2026)

- `src/course/a.js … d.js` five courses; `e.js` and `NOSX` in `f.js` hold lessons slotted in after a given lesson; `f.js` also has the courses on concepts and on NATO; `g.js` has crisis management, internal security, globalisation and image; `h.js` war; `j.js` the services, disaster relief, logistics, acquisition and the NATO force model. Their films and study cases are in `films2.js` and `kazus2.js`. `ksv.js` is the exam list of discipline 1003. A lesson is `les(id, name, place, scene, teacher, [chapters])`; a chapter is `ch(...)` (things + cases) or `ord(...)` (a sequence).
- `src/course/films.js` one film script per lesson: `picture>contents>spoken caption`, `*word*` gets the marker. Pictures: `t` title, `v` two halves, `s` strip (arrows only if listed in `SEQ`), `n` number, `b` bars, `m` map, `x` crossed out, `w` network, `q` question. Aim for 420–520 characters. `film.js` draws it on a canvas, `snap.js` photographs the clay props as cut-outs.
- `src/course/kazus.js` study cases (`р` real, `и` invented), `FMT` the table of each lesson, `LP`/`LE`/`LB` which lesson each project, event and bank question belongs to.
- `src/course/boards.js` the tables: d investigation, k map, c council, v newspaper, n network, z duty centre, b scales (pairs), timeline (sequences), the study case. `m` (museum) lives in `run.js` in 3D.
- `src/course/pool.js` exam questions generated from the chapters, `paper(id)` the six questions of a lesson.
- New lesson checklist: chapters, film, study case, `FMT`, then `node tests/chk.mjs`.

Tests: `les2.py all 1 0` plays every lesson, `les2.py ids 0.6 0.3` with mistakes, `ov.py ids` looks for overflow, `film.py x ids` pictures of films, `bg2.py` a whole mandate, `real8.py` real mouse and keyboard in real time.

## Мисии, глас, звук, записване
- `src/course/mission.js`: мисиите от първо лице. `ACT` са осемте вида задачи, `plan()` избира части за урока, `right()` и `wrong()` са последствията и резервите.
- `src/course/mis.js`: ролята и положението за всеки урок (измислени).
- `src/course/scene.js`: местата. `src/course/run.js`: редът урок → мисия → изпит.
- `src/voice.js`: ред на гласовете: запис за филм (`♪` + текст на надписа), естествен глас на компютъра (`nat()`), старите записи по изречения, само текст. `src/packs.js`: къде са записите.
- Филмов глас: `tools/films.mjs` прави заявките, `tools/cut.py` реже записа по надписи, `tools/packfilms.mjs` ги събира.
- `src/say.js`: как се четат числа, години, дати и съкращения. Всяко изречение има ключ и запис. Нов или променен текст няма глас, докато не се запише.
- Нови записи: `node tools/lines.mjs lines.tsv`, после `python3 tools/record.py lines.tsv изход.mp3` (Piper 1.5+, модел `bg_BG-dimitar-medium`, `lameenc`), качи файла и допиши реда, който скриптът показва, в `src/packs.js`. Пакетите се събират, по-новите печелят.
- `src/audio.js`, `src/sfx.js`: синтезирани звуци според предмета, мястото и движението.
- `src/save.js`: напредъкът в браузъра (ключ `nightmap1`, запазен от старото име) и файлът с копие.
- `src/folk.js`: плюшените герои с глинени части.
- `tests/mi.py` минава мисиите сам, `tests/drv.py` кара с истински клавиши, `tests/sv.py` проверява записването.
- `src/detail.js`: дребните ръчни части: бодове, копчета, нитове, въжета, кръпки, керемиди от филц; `MORE` допълва малките предмети, `BIGM` забележителностите, `houseG` и `treeG` шият къща или дърво веднъж и после ги копират. `bake()` в `walk.js` слива всичко по вид материал, а цветът отива в точките.

## Държавата (стратегическата карта)
- `src/bg/cards.js`: решенията на бюрото. Първият отговор е този от лекцията, играта ги разбърква. `c(id, министър, място, 'урок.глава', [термини], заглавие, случка, отговори, защо)`. Термините трябва да съществуват в урока: `node tests/cards.mjs`.
- `src/bg/brules.js`: правилата без рисуване: хазна, последици (`due`), поправка (`repair`), отключване (`UN`), степени (`STEP`), области (`w`).
- `src/bg/game.js`: `openCard`, `comeback` (последици), `nt` (Бележки), `un` (Успехи), `trust` (вот на недоверие), `finale`.
- `src/bg/map3d.js`: `life(w)` строи и опразва градовете според живота в областта.
- `tests/bgp.py 0.8 файл 16` играе цял мандат, `node tests/sim.mjs` смята баланса без картинка.

## Музика
- `src/music.js`: шест мелодии, по една за всяко място (карта за учене, филм, урок, мисия в 7/8, изпит, управление на държавата). Инструментите се създават в браузъра, без файлове.
- Мелодиите са текст: един знак за всяка стъпка, 7 е основният тон. `form` е редът на частите и кои инструменти свирят.
- `place()` в `src/main.js` решава коя мелодия звучи. При слаба държава мелодията на картата минава в минор.
- Ключът „Музика“ е горе вдясно на учебната карта и в менюто „Пауза“ (`sv._mu`).

## Гласът на Влад
- Влад чете 62 от 133 филма: своите 29 и първите 33 от останалите. Записите са в третия пакет в `src/packs.js` (`kota-films-2.mp3`).
- Следващите филми: `node tools/films.mjs out.json <знаци> 33`, после запис, `tools/cut.py` и `tools/packfilms.mjs`.

## Как се показва резултатът
- Подреждане: „Твоят ред“ вляво, „Верният ред“ вдясно. Свързване: таблица „Ти свърза / Вярно е“. Редът на играча никога не се пренарежда.
- Всеки цвят има и надпис: твоят отговор, верният отговор, верен но пропуснат.
- В управлението зеленото е печалба, червеното е загуба (`gb` в `src/bg/game.js`).
- `tests/vq.py` отговаря вярно и грешно на всеки въпрос и сверява присъдата, цветовете и верния отговор.

## Картината
- `src/gfx.js`: светът се рисува в HDR с четирикратно изглаждане; после светлинни лъчи по картата на сенките, размазване при движение на камерата, HDR блясък и филмов тон. Надписите се рисуват последни и остават остри.
- Огледало на водата: `mirror()` рисува света втори път изпод повърхността; `wet(материал)` го добавя към материал.
- Светлина от картина: `sky(име, тема)` прави карта на околната среда от небето на всяко място.
- `src/fx.js`: частици, които видеокартата движи сама (прашец, листенца, сняг, светулки, пръски, искри, дим), и растения, изрязани с алфа карта, със сянка.
- `src/core.js`: физически материали; глината има прозрачна глазура (`clearcoat`), релефът мени и гладкостта. `glow` и `lit` светят над бялото.
- Стъпките на качеството са в `LV` в `src/main.js`. `tests/gs.py` снима пет места, `tests/cost.py` мери цената на кадъра.
- `tests/wk.py game.html 395x580 0`: играта в WebKit (двигателя на Safari) с истинско рисуване; показва всяка грешка с мястото ѝ. Проверките с `?dry=1` не рисуват и не хващат грешки в `gfx.js`.
