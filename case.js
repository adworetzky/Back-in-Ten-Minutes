// Dwell: the question you came with. It stands at the top of the notes from the first day, with one line on how far you have got, and that line moves as the story does.
// Nothing here is said before it is known: each line waits for the thing that shows it, and the great clock is not named before its first piece is back.
const CASE=[
 [()=>1,'Eleven years ago she put you on a coach. The same evening she walked out of her shop, and nobody has seen her since. You came back to find out why. First, get the shop working.'],
 [()=>st('start')==='done','Eleven years ago she walked out of her shop, and nobody can say where she went. The shop is open again, so people will talk to you. Help them, and ask about her.'],
 [()=>st('loaf')>=4,'The day she left, she gave Bettany something to keep. It belongs in the clock tower.'],
 [()=>S.windback,'The day she left, she gave a piece of the great clock to Bettany to keep. So she knew that she was going.'],
 [()=>S.clue.tags,'The day she left, she gave the pieces of the great clock to people she knew, one each. She was waiting for somebody to mend something.'],
 [()=>S.clue.clicks&&S.clue.apprentice,'She made the same small steel tooth for forty-eight years, and it was never right. It has something to do with Tobin.'],
 [()=>S.clue.fifteen&&S.clue.clicks,'She was fifteen when she watched Tobin go into the tower. She has been trying to get him out ever since.'],
 [()=>S.clue.two,'You know where she is, and why she went. Now bring them out.']];
const caseSays=()=>CASE.reduce((t,[f,s])=>f()?s:t,''),caseOpen=()=>!S.place&&!S.over;
const caseNotes=()=>S.notes.filter(n=>n[0]==='case').map(n=>`<p class="n">${esc(n[1])}</p>`);
const caseCard=()=>{if(!caseOpen())return'';const L=caseNotes();return`<div class="clk ask"><h3>What happened to Ottoline?</h3><p>${esc(caseSays())}</p>${L.length?`<details><summary>What you know so far (${L.length})</summary>${L.join('')}</details>`:''}</div>`};
// ---------- what she left lying about, on things you have to touch anyway. Each is seen once and kept in the notes, and none of them asks for a tap.
const traceable=k=>!S.place&&!S.once['tr_'+k]&&st('start')!=='done';
const TRACE={
 door:['A card is still on the door, in Ottoline\'s writing: "Back in ten minutes."','On the shop door there is a card in Ottoline\'s writing: "Back in ten minutes." It has hung there for eleven years.'],
 stove:['Her kettle is on the floor beside it. Somebody has taken it off the heat, and put it down very carefully.','Somebody took Ottoline\'s kettle off the heat, and stood it on the shop floor.'],
 label:['There is a paper label caught in the works, with nothing tied to it. It has one word on it, in her writing: "no".','A paper label was caught in the old gear cutter. It has one word on it, in Ottoline\'s writing: "no".']};
const trace=k=>{if(!traceable(k))return'';S.once['tr_'+k]=1;note('case',TRACE[k][1]);return TRACE[k][0]};
// the kettle is only there the first time you look at the stove
{const f=UI.make;UI.make=(at,asked)=>{const t=at==='stove'?trace('stove'):'';f.call(UI,at,asked);if(!t||!UI.open)return;const d=UI.open.draw;UI.open.draw=()=>{const o=d();return{...o,b:`<p>${t}</p>${o.b}`}};UI.redraw()}}
// the shop runs: Tuppence would like to get on with it
const setOff=()=>setTimeout(()=>{if(GAME.scene.hall&&!UI.open)UI.toast('Tuppence goes to the door, and looks back at you.')},3300);
// ---------- people you can ask about her, until the first piece is back and there is more to say
const ASKED={
 ivo:['"She sat where you are, the last afternoon. She paid for a drink and left it standing." He turns his own mug round by the handle. "Ottoline never wasted a penny in her life."','Ivo: the last afternoon, Ottoline paid for a drink at the inn and left it standing.'],
 salome:['"I saw her go by the window. I was singing, so I couldn\'t wave." She folds the cloth. "No hat. You\'d take a hat, if you were going far."','Salome saw Ottoline go by that evening, without a hat.'],
 gudrun:['"In eleven years, nothing from her has come in at that door. I\'d have known the hand." She squares up a pile of letters that was square already.','Gudrun: in eleven years, not one letter has come from Ottoline.']};
const askAfter=k=>ASKED[k]&&!S.windback&&!S.place?[['Ask about Ottoline',()=>{note('case',ASKED[k][1]);return pg(ASKED[k][0])}]]:[];
