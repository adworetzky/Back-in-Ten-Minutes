// Dwell: what is new since a game was last opened. Told once, only to a game from an older version, and only what that game can use now.
// EVERY RELEASE ADDS TO THIS FILE: a line in NEWS with the new VER, or VER in QUIET when there is nothing a player needs telling. tests/news.js fails otherwise.
// {v: the version that brought it, id, t: what it is, d: what it does and where, if: whether this game can use it yet, go: [button, what it does]}
//  what can't be used yet waits, and is told when it can. Never name a thing, a place or a person the player hasn't met: `if` is where that is kept
const NEWS=[
 {v:'2026-12-26.1',id:'file',t:'Keep your game safe',d:'Save it to a file, or go back to an earlier copy, on the Save page.',if:()=>true,go:['Save page','tab:save']},
 {v:'2026-12-26.3',id:'pin',t:'Pin what you are saving for',d:'Tap Pin on a recipe, a machine or a job, and what it still needs stays on the screen.',if:()=>!S.pin},
 {v:'2026-12-27.1',id:'stats',t:'See what you earn',d:'Sales, hour by hour, and who buys. Tap your pennies.',if:()=>S.stat.sold>5,go:['Look','todo_:news:stats']},
 {v:'2026-12-27.4',id:'aside',t:'Jobs keep their materials',d:'What your jobs and your pin need is left alone by the machines. Tap a material in Stores to change that.',if:()=>S.put.some(m=>MACH[m.k]&&MACH[m.k].make),go:['Stores','tab:stores']},
 {v:'2026-12-27.9',id:'map',t:'A real map',d:'It shows who wants something, and an arrow can lead you there.',if:()=>true,go:['Open the map','todo_:news:map']},
 {v:'2026-12-27.10',id:'crew',t:'Helpers can learn',d:'They choose skills, wear parts and take wiser orders. Look under Build, then Helpers.',if:()=>S.help.length>0,go:['See them','todo_:help']},
 {v:'2026-12-27.12',id:'join',t:'Put two machines together',d:'Two of a kind can stand in the space of one, and do the work of both. Tap one of them in the shop.',if:()=>S.put.some(o=>MACH[o.k]&&partners(o).length)},
 {v:'2026-12-27.14',id:'arrange',t:'Tidy your workshop',d:'Arrange can undo, tidy up and keep a layout. Shelves, clocks and small things can hang on the wall.',if:()=>S.put.length>5},
 {v:'2026-12-27.15',id:'looks',t:'Wallpaper, floors and lamps',d:'Make the room your own. Look under Arrange, then Room.',if:()=>S.stat.sold>5,go:['Look','todo_:news:looks'],shop:1},
 {v:'2026-12-27.16',id:'style',t:'Give your shop a style',d:'Each one is good at something else. The first is free.',if:()=>styleReady()&&!styleOf('shop'),go:['Choose','todo_:style'],shop:1},
 {v:'2026-12-27.17',id:'cozy',t:'Corners',d:'Three things that belong together, set near each other, help the shop a little.',if:()=>S.stat.sold>5,go:['Look','todo_:cozy'],shop:1},
 {v:'2026-12-27.18',id:'call',t:'Callings go further',d:'There are seven gifts to choose in each calling, and more after that.',if:()=>S.call.some(c=>rank(c)>2),go:['Callings','tab:call']},
 {v:'2026-12-27.19',id:'night',t:'The shop works on while you are away',d:'A table that runs short makes something plainer, and Tuppence sits up when no table is at work.',if:()=>true},
 {v:'2026-12-28.2',id:'sound',t:'There is sound',d:'Five steps of volume, or off, on the Save page.',if:()=>!S.once.tipsnd&&!S.mute,go:['Set it','tab:save']},
 {v:'2026-12-28.8',id:'case',t:'What happened to Ottoline?',d:'The question you came with is at the top of Notes, with what you know so far.',if:()=>caseOpen(),go:['Read it','tab:notes']},
 {v:'2026-12-28.10',id:'people',t:'Everybody you have met',d:'Notes has a People page: where they are, what they want, and what you did for them.',if:()=>Object.keys(S.met).some(k=>NAME[k]),go:['See them','tab:people']},
 {v:'2026-12-28.11',id:'gone',t:'Go there at once',d:'Your gift for it works now: tap a place on the map, then Go there now.',if:()=>!!G('wanderer',3,1),go:['Open the map','todo_:news:map']},
 {v:'2026-12-28.11',id:'bagx',t:'Your bag is twice as big',d:'Your gift for it works now.',if:()=>!!G('wanderer',3,0)},
 {v:'2026-12-28.11',id:'byhand',t:'What you make by hand sells for twice as much',d:'Your gift for it works now.',if:()=>!!G('maker',3,0)},
 {v:'2026-12-28.13',id:'todo',t:'Things to do while you wait',d:'When your jobs are waiting, Notes lists what else there is to do.',if:()=>todoAt(),go:['See the list','tab:notes']},
 {v:'2026-12-28.13',id:'mendpin',t:'Pin a mending job',d:'What it needs stays on the screen, and is set aside for it.',if:()=>!!mendOn()},
 {v:'2026-12-28.14',id:'rooms',t:'Rooms behind your shop',d:'There is a passage with doors in it. Open one, and say what the room is for.',if:()=>SITES[1].ok(),go:['Look','todo_:rooms'],shop:1},
 {v:'2026-12-28.15',id:'bigs',t:'Big builds',d:'Things too big to buy, made in parts by hand. Each one changes how your shop works.',if:()=>BIG.shaft.ok(),go:['Look','todo_:bigs'],shop:1},
 {v:'2026-12-28.16',id:'gads',t:'Fittings for your machines',d:'A machine gets a place for one when you improve it. Each fitting changes what the machine does.',if:()=>gadsOn(),go:['Look','todo_:gad'],shop:1},
 {v:'2026-12-28.18',id:'to12',t:'Your machines can go further',d:'Any machine can be improved up to number 12, if you can pay for it. They used to stop at 5 for a long while.',if:()=>S.put.some(m=>MACH[m.k]&&MACH[m.k].make&&lowL(m)>4)},
 {v:'2026-12-28.18',id:'roomup',t:'The best rooms cost more',d:'From level 3, each room at a level doubles its price for the next. The fifth door is 20 million, not 6.',if:()=>Object.values(rooms_()).some(k=>RK(k).l>1)},
 {v:'2026-12-28.19',id:'work',t:'Your workshop, added up',d:'What holds things up, and what every bonus comes to. Tap your pennies, then Workshop.',if:()=>workReady(),go:['Look','todo_:work']},
 {v:'2026-12-28.21',id:'indoors',t:'Helpers indoors are quicker',d:'Whatever makes helpers faster now counts when they carry, stoke or test, too.',if:()=>S.help.some(h=>(h.o||[]).some(o=>o&&IND[o.do]))||S.help.length>0&&crewAll()>1.001,go:['See them','todo_:help']},
 {v:'2026-12-28.22',id:'board',t:'The notice board opens now',d:'It used to shut at once. Each thing you build for the village there brings in 12% more customers.',if:()=>Object.keys(PROJ).some(k=>PROJ[k].if()&&!S.proj[k])},
 {v:'2026-12-29.1',id:'pinwho',t:'A pinned job shows who it is for',d:'Once you have everything, the pin says who to take it to, and Point the way leads you there.',if:()=>!!S.pin&&/^j:/.test(S.pin.id)&&!!pinned(),go:['See it','pinsee']}];
// versions with nothing in them a player needs telling: mended things, other words, looks, and what is only for new games
const QUIET=['2026-12-26.2','2026-12-27.2','2026-12-27.3','2026-12-27.5','2026-12-27.6','2026-12-27.7','2026-12-27.8','2026-12-27.11','2026-12-27.13','2026-12-27.20','2026-12-28.1','2026-12-28.3','2026-12-28.4','2026-12-28.5','2026-12-28.6','2026-12-28.7','2026-12-28.9','2026-12-28.12','2026-12-28.17','2026-12-28.20'];
const verN=v=>{const m=/^(\d+)-(\d+)-(\d+)\.(\d+)$/.exec(v||'');return m?((+m[1]*100+ +m[2])*100+ +m[3])*1000+ +m[4]:0};
const NEWSBY=Object.fromEntries(NEWS.map(n=>[n.id,n]));
// S.ver: the version that last had this game. S.nw: w what waits to be told, u told but not looked at since, s everything told, oldest first
const FRESH=(()=>{let card=0,t=0;const SEEN='dwell-told',few=5;
 const told=()=>{try{const L=JSON.parse(localStorage.getItem(SEEN));return Array.isArray(L)?L:[]}catch{return[]}},tell=L=>{try{localStorage.setItem(SEEN,JSON.stringify([...new Set([...told(),...L])]))}catch{}};
 const sane=()=>{const o=S.nw&&typeof S.nw==='object'?S.nw:{},f=k=>[...new Set((Array.isArray(o[k])?o[k]:[]).filter(i=>typeof i==='string'&&NEWS.some(n=>n.id===i)))];S.nw={w:f('w'),u:f('u'),s:f('s')};return S.nw};
 const ok=id=>{try{return!!NEWSBY[id].if()}catch{return false}};
 const due=()=>S.nw.w.filter(ok);
 // a game has been opened. from is the version it was kept by, if it is an old one
 const open=(old,from)=>{card=t=0;const n=sane();if(old&&verN(from)<verN(VER)){const f=verN(from),had=told();for(const e of NEWS)if(verN(e.v)>f&&!n.w.includes(e.id)&&!n.s.includes(e.id)){if(had.includes(e.id)&&ok(e.id))n.s.push(e.id);else n.w.push(e.id)}card=1}S.ver=VER};
 const mark=L=>{S.nw.w=S.nw.w.filter(i=>!L.includes(i));S.nw.s=[...S.nw.s.filter(i=>!L.includes(i)),...L];S.nw.u=[...new Set([...S.nw.u,...L])];tell(L);UI.badge();GAME.save()};
 const row=id=>{const e=NEWSBY[id],far=e.shop&&!inShop();return`<div><span><b>${esc(e.t)}</b><br><small>${esc(e.d)}</small></span>${e.go&&ok(id)?btn(far?'newslead':'newsgo:'+id,far?'Lead me there':e.go[0],'q'):''}</div>`};
 const rows=(L,n)=>`<div class="rows">${L.slice(0,n).map(row).join('')}</div>${L.length>n?`<details><summary>${L.length-n} more</summary><div class="rows">${L.slice(n).map(row).join('')}</div></details>`:''}`;
 const show=L=>UI.sheet(()=>({t:'New in the game',b:`<p>Your game is just as you left it. Since then:</p>${rows(L,few)}`,f:btn('newsok','On with it')+'<p class="tip">To read this again, tap Notes. It is at the bottom.</p>'}));
 // every half second or so, while nothing else is going on. One list when an older game opens; after that a word as each thing comes within reach
 const tick=()=>{if(!S||!S.nw||UI.open||!S.nw.w.length||S.q.start!=='done')return false;if(++t<4)return false;t=0;const L=due().reverse();if(!L.length){card=0;return false}if(card){card=0;mark(L.slice().reverse());S.nw.u=[];show(L);return true}
  mark([L[0]]);UI.toast(`New: ${NEWSBY[L[0]].t}. It is in your notes.`);return false};
 // in the notes: what has just come within reach first, then all of it folded away at the end
 let hot_=[];
 const head=L=>`<div class="quest"><h3>New</h3>${rows(L,few)}</div>`;
 return{open,tick,show,due,verN,waiting:()=>!!(S&&S.nw&&S.nw.u.length),looked(){hot_=S.nw?S.nw.u.slice().reverse():[];if(S.nw)S.nw.u=[]},top:()=>hot_.length?head(hot_):'',all:()=>S.nw&&S.nw.s.length?`<details class="todo"><summary>What is new in the game (${S.nw.s.length})</summary><div class="rows">${S.nw.s.slice().reverse().map(row).join('')}</div></details>`:''}})();
Object.assign(ACT,{newsok(){UI.shut()},newslead(){S.lead={at:[homeShop()],n:'your shop'};UI.shut();UI.toast('Follow the red arrow to your shop.')},newsgo(id){const e=NEWSBY[id];if(!e||!e.go)return;UI.shut(true);const[f,...a]=e.go[1].split(':');ACT[f](...a)}});
TODO_DO.news=k=>{if(k==='stats')UI.money();else if(k==='map')UI.map();else if(k==='looks')UI.looks()};
