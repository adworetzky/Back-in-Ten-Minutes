<p align="center">
  <a href="https://adworetzky.github.io/Back-in-Ten-Minutes/"><img src="docs/banner.jpg" alt="Back in Ten Minutes: a woodblock print village seen from above, with the watchmaker's shop, a small brass helper and a neighbor on the road"></a>
</p>

<h3 align="center"><a href="https://adworetzky.github.io/Back-in-Ten-Minutes/">▶ Play it in your browser</a></h3>

<p align="center">
  A cozy open world game about a tinkerer, a village and a stopped clock.<br>
  Made for one thumb on a phone, and at home on a computer too. Free, with nothing to install.
</p>

<table>
  <tr>
    <td width="33%"><img src="docs/arrive.jpg" alt="Standing in the coach yard outside the inn, with trees and a market stall"><br><sub><b>Arrive.</b> The coach sets you down at ten to six.</sub></td>
    <td width="33%"><img src="docs/talk.jpg" alt="Talking to Bettany the baker, with four things to say"><br><sub><b>Meet the neighbors.</b> They remember you, more or less.</sub></td>
    <td width="33%"><img src="docs/map.jpg" alt="The village zoomed all the way out, with its roads, shops and clock tower"><br><sub><b>Go anywhere.</b> Zoom out and the world is your map.</sub></td>
  </tr>
  <tr>
    <td width="33%"><img src="docs/shop.jpg" alt="Inside the shop, with a stove, a workbench, shelves of clocks and machines running"><br><sub><b>Run your shop.</b> Put every machine where you like it.</sub></td>
    <td width="33%"><img src="docs/bench.jpg" alt="The workbench menu, with parts, goods and two repairs waiting"><br><sub><b>Work at the bench.</b> Parts, goods and other people's clocks.</sub></td>
    <td width="33%"><img src="docs/by-hand.jpg" alt="Cutting a music box by following a dashed line with a finger"><br><sub><b>Make it by hand.</b> Good hands make fine work.</sub></td>
  </tr>
</table>

## The story

It is ten to six in the evening in the village of Dwell. It has been ten to six for eleven years.

Ottoline Brack taught you everything you know about clocks. Then she put you on a coach, and that same evening she walked out of her shop and was never seen again. Every clock in the village stopped with the big one in the square, and nobody has got it going since.

Now you have a key, and a letter in a hand you know: *"The shop is yours. Mend what is in front of you."* A small brass thing with one ear has come down to the yard to meet you. It seems to know who you are.

What happened that evening is yours to find out.

## How it plays

- **Explore.** Walk the valley at your own pace. Gather wood, ore and scrap, go in wherever there is lamplight on the step, and look twice at things.
- **Make.** Cut gears, wind springs, and turn them into mice, music boxes and clocks. Take your time over a piece and it sells for more.
- **Automate.** You start with your hands. Then you build a machine, then a machine to feed that one, and before long the shop is ticking along without you, even while the game is closed.
- **Help.** Every neighbor has something broken, and not all of it is clocks.
- **Work it out.** Puzzles, clues, choices, and one very large clock that takes weeks to put right.
- **Do it your way.** Be a maker, an engineer, a merchant, a good neighbor, a wanderer or a sleuth. The game gives you more of whatever you enjoy.

## Controls

| | Phone | Computer |
| --- | --- | --- |
| Walk | Put a thumb down anywhere and push, or tap a spot | Arrow keys or WASD, or click a spot |
| Use, talk, go in | Tap it, or the red button | Space or E |
| Zoom | Pinch | + and - |
| Notes | Notes button | B |

**On an iPhone,** open the game in Safari, tap Share, then Add to Home Screen. It gets its own icon and the whole screen.

**Your game is kept on your own device,** with no account. It keeps earlier copies by itself, and you can go back to one. To hold on to it, or move it to another phone, open Notes, then Save, and save a file.

**There is sound,** and it plays along with your own music. Your phone's silent switch turns it off. The volume and an off switch are under Notes, then Save.

## Under the lid

Plain HTML, CSS and JavaScript on a canvas. No framework and no build step. The woodblock pictures are drawn by code too, and so is every sound.

To run it yourself:

    python3 -m http.server 8000

Then open `http://localhost:8000`. There are also [tests that play the whole game](tests), but they are full of spoilers.
