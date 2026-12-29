# Tests

These play the real game in a simulated page, with no browser. **They hold spoilers**, and so do the saves.

    npm install
    npm test

| Script | What it does |
| --- | --- |
| `syntax.js` | every script parses, and no dashes got into the text |
| `images.js` | every picture the game asks for is in `img/`, and nothing extra |
| `opening.js` | plays the first jobs |
| `newplayer.js [seed]` | a new player who only does what the goal line says |
| `hints.js` | tips for a new player: each at its moment, one at a time, gone once done or tapped, none in a game past its start, and never over a button on any phone |
| `case.js` | the opening: the question at the top of the notes, what can be found and asked in the first minutes, and the callings after the first neighbor |
| `people.js` | the people in the notes: only those you have met, where they are, what they want, and a log with nothing in it that didn't happen |
| `oldcut.js` | the first machine: the old gear cutter, mended in its place, and older games left as they were |
| `saves.js` | earlier copies, going back, files, damaged saves, a full phone, two windows |
| `carryover.js saves/*.json` | a backup code opens in a brand new game |
| `clues.js` | the puzzles show the clues you've found and who is left to ask, on a save made halfway |
| `taught.js` | what you can't make yet says who teaches it and what comes next, in every save, and nothing is out of reach |
| `pin.js` | pinning a recipe, build or job: what's missing, folding, keeping it, and older games opening with nothing pinned |
| `pinjob.js` | a pinned job shows who it is for, and with everything in hand says to take it to them and points the way, for every job there is |
| `todo.js` | what there is to do while the jobs wait, a way to each thing on the list, and the pin on a mending job |
| `news.js` | what is new is told once to a game from an older version, by where that game is, and every version says something in `news.js` |
| `oldsaves.js` | games kept by twelve versions at up to 14 stages (`oldsaves/`): opened with nothing changed, played on with nothing lost |
| `board.js` | the notice board opens and stays open, everything on it can be built, and nothing you can look at anywhere opens a page that is gone at once |
| `rooms.js` | the back rooms: every door and every kind, what each does here and while you are away, at every level, in every village |
| `big.js` | the big builds: every stage of all six, what each does here and while you are away, damaged ones, in every village |
| `gadgets.js` | fittings: made, fitted, taken off, and what each does to a machine, here and while you are away |
| `scripts.js` | the scripts load one after another as on the page, and all carry the same version as `VER` in `save.js` |
| `stats.js` | the Sales page counts what really happened, stays small, and is kept, dropped if damaged, and empty in older games |
| `work.js` | the Workshop page: every bonus it lists multiplies up to what the shop uses, every gift, skill and fitting is on it, flows add up, what holds things up is right, and every button opens something |
| `waits.js` | a job that has to wait says for what, in the notes and the goal line, and says when it can go on |
| `aside.js` | what a pin and the jobs ask for is left alone by machines, helpers and customers, with a share for each job, and the shop keeps running |
| `bring.js` | once you have what a job asks for, the notes and the goal line say who to take it to, and change back if it is gone |
| `helpers.js` | a helper brings what is lowest, or the one thing you name, and the sheet and Stats say what |
| `crew.js` | how helpers grow: skills, parts, orders that count and follow, stories, and older helpers left as they were |
| `main.js` | which jobs lead to the clock: marked, listed first, and where the next one starts |
| `levels.js` | an improved machine looks different at every number, by shape and not only color, everywhere it shows, and keeps to its place |
| `join.js` | two of a kind put together do just what they did apart, here and while you are away, and come apart as they were |
| `wall.js` | what hangs on the back wall, by button and by hand, clear of the windows, and still doing its work |
| `arrange.js` | undo, kept layouts, tidying up and tapping things into place, with nothing ever lost |
| `room.js` | every wallpaper, floor, curtain and lamp, with the machines, the windows and the door easy to see on all of them |
| `style.js` | room styles: one to a workshop, the first free, each doing what it says at home and away, with the look left to the player |
| `cozy.js` | corners: which three things make one, how near, the small difference each makes, and set up at a press |
| `callings.js` | callings: each of the 84 gifts does what it says, every rank can be reached, and older games keep theirs |
| `night.js` | while you are out: a table that runs short goes on slowly with something plainer, and Tuppence sits up when no table is at work |
| `sound.js` | sound: none before the first touch, none when it is off or the place is hushed, and each place only what its story allows; five steps of volume |
| `map.js` | the map: everything found and nothing that is not, names clear of each other on five phones, tapping, and the arrow it sends you after |
| `edges.js [phone]` | doors, gates and edges stay clear of the buttons on seven phone sizes, at every zoom and shop size, with the pin open and without |
| `bigshop.js saves/dw.json` | shop extensions: nothing placed ever moves |
| `followgoal.js [seed]` | follows the goal line from the first piece on |
| `everyjob.js [seed]` | tries every written job in any order |
| `month.js [seed] [days]` | weeks of play at real prices, for the pace (slow). `ROOMS=draw,tea,engine` opens and uses back rooms, `BIGS=1` makes and uses the big builds, `GADS=1` puts fittings on machines, `WHY=1` says what each machine did with every absence, `MONEY=1` what is in the purse each day against all there is to buy, `VISITS=1` what came in here and away, `KEEN=1` improves machines early, `FROM=file.json` carries on from a saved game |
| `monkey.js 5 393 760` | taps at random on a screen of that size |
| `looks.js`, `looks2.js` | opens everything you can look at |
| `beam.js`, `tuning.js` | the puzzles can always be solved |

Run them from this folder. `newplayer.js` waits on real time, so it can fail on a very busy machine.

## Every release

1. **Older games stay whole.** `oldsaves.js` opens games written by the earlier versions themselves, compares everything in them, plays on, stays away six hours and opens them again. When a release adds something to keep in the save, add games made by that version: `oldsaves/v28.12-p3.json.gz` is version 2026-12-28.12 with three pieces back.
2. **Players are told.** Give the new `VER` a line in `NEWS` in `news.js`, with `if` for what a game must have before it can use the thing, or put it in `QUIET` when there is nothing to tell. Never name what a player hasn't met. `news.js` in here fails without it.
