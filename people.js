// Dwell: the people you have met. Who they are, where to find them, whether they want you, what you know, and what has passed between you.
// S.log={who:[[what,about,minute],...]}, in the order it happened. A game that was played before there was a log has nothing in it for those days, so what can be told from the rest of the save is said without a date, and nothing is made up.
// Nobody is listed before you have met them, and nothing says how many there are.
const FOLKS={
 bettany:['The baker','There is always a plate out, if you want it.'],
 ivo:['The bell ringer','He knows every bell in the tower by its dents, and he is in no hurry.'],
 gudrun:['The postmistress','She sorts it. She doesn\'t read it. People never believe the second part.'],
 una:['The smith','Hinges, shoes, hinges. Mind the end that\'s glowing.'],
 salome:['The innkeeper','She sings at the end of the evening. The first soup was on the house.'],
 osk:['The miller','He makes very small chairs. Mind the glue.'],
 fenna:['Eleven years old','She isn\'t lost. She is being thorough.'],
 hetty:['Behind the left-hand door','She dyes her wool, and hums. She stops when you knock.'],
 lorna:['Behind the right-hand door','She weaves, and won\'t have color in the house.'],
 mara:['A neighbor','She sold her watch when she moved here. One ten to six is enough for anybody.'],
 joss:['A neighbor','Knows where everything grows, and will tell you, with directions.'],
 strake:['The Warden','He looks at your boots before he looks at you.'],
 dorrit:['The peat cutter','There will be tea. She may ask whether she has met you.'],
 jessamy:['The beekeeper','She is new. She has been here nine years.'],
 samir:['The doctor','A tired, courteous man. Wipe your feet.'],
 emil:['The man in the chair','He has read everything in the house, including the wallpaper.'],
 cato:['Of the railway','He came with a suitcase and two watches. He was expected at nine, and he was early.'],
 zofia:['The trader','Looking is free. Touching is a conversation.'],
 nora:['She measures things','She came in on the coach for a week, and can\'t say when that was.'],
 abel:['A retired clockmaker','Forty years in the trade. He looks at the tower as other people look at the sea.'],
 pip:['Fenna\'s friend','Pip can run, and shout, and never gets tired of telling people things.'],
 ottoline:['She taught you everything','She has seen what you did with the shop, and she has opinions about the vise.'],
 tobin:['Seventeen, and hungry','He generally has a bun in each hand.'],
 lise:['The potter','Came for the week. The pots come out slightly surprised-looking.'],
 maud:['Retired, from locks','Getting into them, mainly.'],
 isolde:['The landlady','Soup or stew. It is the same pot.'],
 brannock:['The harbor master','Name, vessel, and where from. He writes it all down.'],
 sorrel:['The boatbuilder','Wood is honest. Water isn\'t.'],
 wick:['The boy from the lighthouse','There is soot on him, and he isn\'t tired. He says so.'],
 tamsin:['Behind the green door','She used to blow glass.'],
 orla:['She keeps the Warm Room','Shut the door. Other side of it, generally.'],
 bero:['The sledge maker','He makes them slow. Three brakes, and one of those is to be sure.'],
 pike:['The postman','Everything delivered, every day, whatever the weather.'],
 sool:['He writes the almanac','He prints January in October. It saves time.'],
 nib:['Ten years old, and digging','Finds things, and shows people, and puts them back.'],
 tilde:['Up at the clock hut','She is very old, and she is always knitting.'],
 mair:['The innkeeper','She was very quiet when you first came in, and she looked at the door.'],
 ansel:['The farmer','Eggs, geese, and half a voice.'],
 philippa:['The schoolteacher','She writes it on her slate first, and says it after.'],
 dob:['The man on the bridge','He says good morning in both directions.'],
 corrigan:['He polishes the great horn','You said hello, and he tapped his ear, and smiled, and shook his head.']};
const PPL=(()=>{
 const min=()=>Math.floor(Date.now()/60000),isP=k=>!!FOLKS[k]&&!!NAME[k];
 // who a job is about: whoever it belongs to first, then everybody else you did it with
 const OWN={clock:['hetty']};
 const parts=q=>OWN[q]||(OPENS[q]?[OPENS[q][0]]:Q[q]?[...new Set([Q[q].w,...Q[q].s.map(s=>val(s.w))])].filter(isP):[]);
 const lines=(T,k)=>{const L=T.log&&typeof T.log==='object'&&T.log[k];return Array.isArray(L)?L.filter(e=>Array.isArray(e)&&typeof e[0]==='string'):[]};
 const has=(T,k,w,a)=>lines(T,k).some(e=>e[0]===w&&e[1]===a);
 const add=(k,w,a=0)=>{if(!isP(k)||'mdshl'.includes(w)&&has(S,k,w,a))return;const G_=S.log&&typeof S.log==='object'&&!Array.isArray(S.log)?S.log:S.log={};(Array.isArray(G_[k])?G_[k]:G_[k]=[]).push([w,a,min()])};
 const talking=()=>UI.open&&UI.open.page&&UI.open.who||null;
 // ---- what to write down, as it happens
 const met=k=>add(k,'m'),asked=q=>{const k=talking();if(k&&S.met[k]&&parts(q).includes(k)&&!has(S,k,'a',q))add(k,'a',q)},
  finished=q=>parts(q).forEach((k,i)=>{if(S.met[k])add(k,i||q!=='clock'&&(Q[q]&&!isP(Q[q].w))?'s':'d',q)}),
  told=i=>{const k=talking();if(k&&S.met[k])add(k,'n',i)},gave=d=>{const k=talking();if(k&&S.met[k])add(k,'g',d)},letter=k=>{if(S.met[k])add(k,'l')},
  mended=(name,what)=>{const k=Object.keys(NAME).find(k=>NAME[k]===name);if(k&&S.met[k])add(k,'f',what)};
 // ---- what is so now
 const roomName=n=>{const p=PLACE[n]||'';return/office$/.test(p)?'the '+p.toLowerCase():lowName(p)};
 const spotOf=k=>{const f=GAME.dbg.folk.find(f=>f.k===k&&(!f.if||f.if()));const a=f?[f.land,Math.round(f.x),Math.round(f.y)]:AT[k];return a&&a[0]&&(ROOM[a[0]]||LAND[a[0]]&&a[1]>0&&a[2]>0)?a:null};
 const OUT={moor:'Up on Stillmoor',orchard:'In the orchard',works:'At the Old Works',under:'Under the square'},NEAR={Sand:'the sand by the river','Scrap ground':'the scrap ground','Coach Yard':'the Coach Yard','The dunes':'the dunes','The point':'the point','The tarn':'the tarn','The slope':'the slope','The bridge':'the bridge'};
 const where=k=>{const a=spotOf(k);if(!a)return'';if(ROOM[a[0]])return'At '+roomName(a[0]);if(OUT[a[0]])return OUT[a[0]];const L=(LABELS[a[0]]||[]).slice().sort((p,q)=>Math.hypot(p[1]-a[1],p[2]-a[2])-Math.hypot(q[1]-a[1],q[2]-a[2]))[0];return L?'Near '+(NEAR[L[0]]||L[0]):''};
 const asks_=k=>Object.keys(OPENS).find(id=>OPENS[id][0]===k&&!S.place&&!st(id)&&!((BEFORE[id]||{}).made>S.stat.made)&&!((BEFORE[id]||{}).sold>S.stat.sold)&&!((BEFORE[id]||{}).rec&&!S.rec.includes(BEFORE[id].rec)));
 const wantsYou=k=>{const q=wants(k);if(q&&!Q[q].quiet)return typeof S.q[q]==='number'?`Waiting for you: ${QUEST[q]}`:'Has something to ask you';return asks_(k)?'Has something to ask you':''};
 const inHand=k=>Object.keys(S.goal||{}).filter(q=>q!=='clock'&&(Q[q]?Q[q].w===k||(stepOf(q)||{}).w===k:OPENS[q]&&OPENS[q][0]===k));
 // ---- what you know: everything in the notes that names them
 const CALL_={samir:'Tannous|[Tt]he doctor',strake:'Strake|the Warden|The Warden',corrigan:'Corrigan',ottoline:'Ottoline'};
 const know=(T,k)=>{const re=new RegExp(`\\b(${CALL_[k]||NAME[k].split(' ')[0]})\\b`);return(T.notes||[]).map(n=>n[1]).filter(t=>re.test(t))};
 // ---- the log, and what can still be told of the days before it
 const GAVE={fern:'ivo',chair:'salome',cuckoo:'gudrun',rug:'hetty'},thing_=d=>DECOR[d]?DECOR[d][0].toLowerCase():'';
 const say=(T,[w,a])=>{const q=QUEST[a]||(Q[a]||{}).n||'';return w==='m'?'You met.':w==='a'?q&&`Asked for your help: <b>${esc(q)}</b>`:w==='d'?q&&`You helped: <b>${esc(q)}</b>`:w==='s'?q&&`Had a part in: <b>${esc(q)}</b>`:w==='l'?'You brought a letter.':w==='h'?'Came to work for you.':w==='g'?thing_(a)&&`Gave you something for the shop: ${esc(thing_(a))}`:w==='f'?`You mended: ${esc(String(a))}`:w==='n'?(T.notes[a]||[])[1]&&`You heard: ${esc(T.notes[a][1])}`:''};
 const before=(T,k)=>{const L=[];if(T.hire&&T.hire[k]&&!has(T,k,'h',0))L.push(['h',0]);for(const q in QUEST)if(T.q&&T.q[q]==='done'){const i=parts(q).indexOf(k),w=i||Q[q]&&!isP(Q[q].w)?'s':'d';if(i>=0&&!has(T,k,w,q))L.push([w,q])}
  if((T.letters||[]).some&&(T.letters||[]).some(l=>l&&l.to===k)&&!has(T,k,'l',0))L.push(['l',0]);for(const d in GAVE)if(GAVE[d]===k&&(T.got||[]).includes(d)&&!has(T,k,'g',d))L.push(['g',d]);if(!has(T,k,'m',0))L.push(['m',0]);return L};
 const day=m=>{const d=new Date(m*60000),n=new Date(Date.now()),z=x=>new Date(x.getFullYear(),x.getMonth(),x.getDate()).getTime(),g=Math.round((z(n)-z(d))/864e5);return g<=0?'Today':g===1?'Yesterday':d.toLocaleDateString('en-US',{month:'short',day:'numeric',...(d.getFullYear()!==n.getFullYear()?{year:'numeric'}:{})})};
 function logHtml(T,k){const K=know(T,k),R=lines(T,k).filter(e=>!(e[0]==='n'&&K.includes((T.notes[e[1]]||[])[1]))).map(e=>[say(T,e),e[2]]).filter(e=>e[0]).reverse(),out=[];let last='';
  for(const[t,m]of R){const d=m>0?day(m):'';out.push(`${d&&d!==last?`<h4>${d}</h4>`:''}<p>${t}</p>`);last=d||last}
  const old=before(T,k).map(e=>say(T,e)).filter(Boolean);if(old.length)out.push(`${R.length?'<h4>Before that</h4>':''}${old.map(t=>`<p>${t}</p>`).join('')}`);
  return out.length>9?`${out.slice(0,7).join('')}<details><summary>Earlier (${out.length-7})</summary>${out.slice(7).join('')}</details>`:out.join('')}
 // ---- the pages
 const order=T=>Object.keys(T.met||{}).filter(isP),dot='<i class="dotted pd"></i>',short=k=>called_(k);
 const called_=k=>CALLED[k]||(k==='corrigan'?NAME[k]:NAME[k].split(' ')[0]);
 const row=(k,p,sub,on)=>btn(`ppl:${k}${p?':'+p:''}`,`${face(k,46)}<span><b>${NAME[k]}</b><small>${FOLKS[k][0]}</small>${sub?`<small class="now">${on?dot:''}${esc(sub)}</small>`:''}</span>`,'q');
 function list(){const L=order(S),W={};for(const k of L){const w=wantsYou(k),h=w?'':inHand(k)[0];W[k]=[w?2:h?1:0,w||(h?`Helping with: ${QUEST[h]}`:'')]}L.sort((a,b)=>W[b][0]-W[a][0]);
  const O=Object.keys(S.others||{}).filter(p=>p!==(S.place||'town')&&order(S.others[p]).length);
  return`${L.length?`<div class="ppl">${L.map(k=>row(k,'',W[k][1],W[k][0]===2)).join('')}</div>`:`<p>${S.place?'You don\'t know anybody here yet.':'Nobody yet.'} Whoever you talk to is kept here.</p>`}${O.map(p=>`<details><summary>${p==='town'?'Dwell':VIL[p].n} (${order(S.others[p]).length})</summary><div class="ppl">${order(S.others[p]).map(k=>row(k,p)).join('')}</div></details>`).join('')}`}
 function entry(k,p){const T=p?S.others[p]:S,at=p?`In ${p==='town'?'Dwell':VIL[p].n}`:where(k),w=p?'':wantsYou(k),K=know(T,k),H=p?[]:inHand(k),fr=T.friend&&T.friend[k],n=short(k).replace(/^The /,'the ');
  return`<div class="about who">${face(k,84)}<div><h3>${NAME[k]}</h3><p>${FOLKS[k][0]}${fr?'. A friend of yours':''}.</p>${at?`<p class="tip">${esc(at)}.</p>`:''}</div></div><p>${FOLKS[k][1]}</p>
  ${w?`<p><b>${dot} ${esc(w)}.</b></p>`:''}${!p&&at?btn('pplead:'+k,'Lead me there','q'):''}
  ${H.map(q=>`<div class="quest"><h3>${isMain(q)?CLKMARK():''}${QUEST[q]}</h3>${jobSays(q)}</div>`).join('')}
  ${K.length?`<div class="quest"><h3>What you know</h3>${K.slice(-4).map(t=>`<p class="n">${esc(t)}</p>`).join('')}${K.length>4?`<details><summary>And ${K.length-4} more</summary>${K.slice(0,-4).map(t=>`<p class="n">${esc(t)}</p>`).join('')}</details>`:''}</div>`:''}
  <div class="quest plog"><h3>You and ${n}</h3>${logHtml(T,k)}</div>${btn('pplall','Everybody you know','q')}`}
 const page=()=>{const[k,p]=UI.sel.ppl||[];const T=p?(S.others||{})[p]:S;if(k&&T&&T.met&&T.met[k]&&isP(k))return entry(k,p);UI.sel.ppl=null;return list()};
 return{met,asked,finished,told,gave,letter,mended,hired:k=>add(k,'h'),page,where,wantsYou,parts,know,before,lines,day}})();
Object.assign(ACT,{ppl(k,p){UI.sel.pplY=$('body').scrollTop;UI.sel.ppl=[k,p||''];UI.redraw();$('body').scrollTop=0},pplall(){UI.sel.ppl=null;UI.redraw();$('body').scrollTop=UI.sel.pplY||0},
 pplead(k){const f=GAME.dbg.folk.find(f=>f.k===k&&(!f.if||f.if())),a=f?[f.land,Math.round(f.x),Math.round(f.y)]:AT[k];if(!a||!PPL.where(k))return;S.lead={at:a.slice(0,3),n:low1(called(k)),w:k};UI.shut();UI.toast(`Follow the red arrow to ${S.lead.n}.`)}});
