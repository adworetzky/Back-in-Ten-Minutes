// Dwell: jobs written as steps. Q.id={n:name, w:who offers it, if:when, s:[steps], pay, xp:[calling,n], f:friend}
// a step can also have hold: what it waits for while nothing you do for it would help, as words, or as how many clock pieces must be back
// a step: w who or what you go to, l what you say, t what happens, y what you answer (first step only), g what to do next, need {thing:n}, q least quality, can extra test, fx, o choices [label, text, fx]
const Q={},ORDER=[];
const quest=(id,d)=>{Q[id]=d;QUEST[id]=d.n;ORDER.push(id)};
const val=x=>typeof x==='function'?x():x,P=()=>partsN();
Object.assign(NAME,{dorrit:'Dorrit Haugh',jessamy:'Jessamy Roake',strake:'Lucan Strake',samir:'Dr. Tannous',emil:'Emil',cato:'Cato Minns',zofia:'Zofia Marsh',ottoline:'Ottoline',tobin:'Tobin',pip:'Pip',nora:'Nora',abel:'Abel',lise:'Lise',maud:'Maud',sorrel:'Sorrel',isolde:'Isolde',brannock:'Brannock',wick:'Wick',tamsin:'Tamsin'});
// what people call them, where it isn't the first name
const CALLED={samir:'Dr. Tannous',strake:'The Warden'};
const STRANGER={bettany:'the baker',salome:'the innkeeper',ivo:'the old man',gudrun:'the postmistress',una:'the smith',fenna:'the girl',dorrit:'the peat cutter',jessamy:'the beekeeper',strake:'the man in the good coat',samir:'the doctor',emil:'the man in the chair',cato:'the man with two watches',zofia:'the trader',pip:'the lad',nora:'the woman with the ruler',abel:'the old clockmaker'};
const nice=(k,n=2)=>k==='link'?`chain link${n>1?'s':''}`:ITEM[k][1]==='good'?many(k,n):ITEM[k][0].toLowerCase();
const list=m=>Object.keys(m).map(k=>`${m[k]} ${nice(k,m[k])}`).join(', ').replace(/, ([^,]*)$/,' and $1');
const enough=s=>{const m=val(s.need)||{};return Object.keys(m).every(k=>(s.q&&isGood(k)?atLeast(k,s.q):have(k))>=m[k])&&(!s.can||s.can())};
const stepOf=id=>Q[id]&&typeof S.q[id]==='number'?Q[id].s[S.q[id]]:null;
const T_=id=>{const i=S.q[id];return Q[id]&&typeof i==='number'?Q[id].s[i-1]:null};
const goalT=id=>{const s=T_(id);return s&&s.g?val(s.g):S.goal&&S.goal[id]};
function begin_(id){S.q[id]=1;goal(id,val(Q[id].s[0].g))}
function forward(id){const d=Q[id],i=S.q[id];if(typeof i!=='number'){return}if(i+1>=d.s.length){done(id,...(d.xp||['neighbor',30]));if(d.pay)pay(val(d.pay));if(d.w&&TALK[d.w]){friend(d.w);S.ch=S.ch||{};S.ch[d.w]=n0(S.ch,d.w)+1}if(d.learn)d.learn.forEach(learn);if(d.dec)own(d.dec,'')();if(d.fx)d.fx()}else{S.q[id]=i+1;goal(id,val(d.s[i].g))}GAME.save()}
const chap=k=>n0(S.ch||{},k);
// what somebody, or something, has for you: options for a page of talk
function asks(w){const L=[];for(const id of ORDER){const d=Q[id],i=S.q[id];if((d.place||'')!==(S.place||''))continue;
  if(!i){const s=d.s[0];if(s.w!==w||!s.l||TALK[w]&&!S.met[w]||!d.if())continue;
   const yes=()=>{begin_(id);if(s.fx)s.fx();return s.then?pg(val(s.then)):null},alt=(s.o||[]).map(o=>[o[0],()=>{if(o[2])o[2]();return pg(val(o[1]))}]);
   L.push([val(s.l),()=>s.y?pg(val(s.t),[val(s.y),yes],...alt,[s.no||'Not now',bye]):(yes(),pg(val(s.t)))]);continue}
  const s=stepOf(id);if(!s||s.w!==w||!s.l)continue;
  if(!enough(s)){if(s.wait)L.push([val(s.l),()=>pg(val(s.wait))]);continue}
  const spend=()=>{const m=val(s.need)||{};for(const k in m)take(k,m[k],s.q)};
  L.push([val(s.l),()=>{if(s.ui){s.ui();return undefined}if(s.end){spend();forward(id);return s.end()}
   if(s.o)return pg(val(s.t),...val(s.o).filter(o=>!o[3]||o[3]()).map(o=>[val(o[0]),()=>{if(o[2]&&o[2]()===false)return undefined;spend();const t=val(o[1]);if(s.fx)s.fx();forward(id);return pg(t)}]),['Let me think',bye]);
   spend();const t=val(s.t);if(s.fx)s.fx();forward(id);return pg(t)}])}
 return L}
const wants=w=>{for(const id of ORDER){const d=Q[id],i=S.q[id];if((d.place||'')!==(S.place||''))continue;if(!i){if(d.s[0].w===w&&d.if())return id}else if(typeof i==='number'){const s=d.s[i];if(s&&s.w===w&&enough(s))return id}}return null};
// the end of a puzzle, a moment later, and only once
const later_=(id,f,ms)=>{const i=S.q[id];setTimeout(()=>{if(S.q[id]===i)f()},ms)};
// timers: things that take their own time
const wait=(id,h)=>{S.timer=S.timer||{};S.timer[id]=Date.now()+h*3600e3},ready_=id=>!S.timer||!S.timer[id]||Date.now()>=S.timer[id],left_=id=>{const s=Math.max(0,((S.timer||{})[id]||0)-Date.now())/1000;return s>129600?`about ${Math.round(s/86400)} days`:clock_(s)};
const clue=(id,t)=>{if(S.clue[id])return;S.clue[id]=1;note('case',t);UI.toast('Noted.')};
QUEST.case='What happened to Ottoline';
const carry=k=>{S.carry=S.carry||{};S.carry[k]=1};

// ---------- where people and things are: [place, x, y, spot]
const AT={cliff:['town',...O(1000,170)],clicks:['attic'],tower:['town',...O(758,414)],moorgate:['town',...O(560,215)],worksgate:['town',...O(1760,1128)],orchgate:['town',...O(716,1840)],digspot:['moor',640,760],bettany:['bakery'],ivo:['inn'],gudrun:['post'],una:['forge'],salome:['inn'],samir:['doctor'],emil:['doctor'],osk:['town',...O(1348,556)],hetty:['town',...O(190,782)],lorna:['town',...O(256,782)],strake:['town',...O(850,470)],dorrit:['moor',930,470],jessamy:['orchard',370,470],notice:['town',...O(700,640)],bench:['shop',0,0,'bench'],stove:['shop',0,0,'stove'],stairs:['tower'],ropes:['belfry'],marks:['belfry'],gframe:['frame'],door9:['frame'],mgear:['mill'],well:['town',...O(668,584)],confess:['under',170,350],shaft:['under',500,190],fossil:['under',610,660],cuts:['moor',260,300],zofia:['town',...O(588,1282)],nora:['town',...O(620,1290)],abel:['town',...O(884,640)],lamp:['town',...O(662,800)],desk:['doctor'],chart:['doctor'],cot:['doctor'],scales:['bakery'],plates:['bakery'],wclock:['works',650,500],hall:['works',798,450],oven:['bakery'],drawers:['post'],paint:['inn'],race:['works',860,170],line:['town',...O(86,944)]};
const landOf=n=>n==='hall'||n==='race'?'works':vilOf(n)||(LAND[n]?n:'town');
const portOf=n=>{while(ROOM[n]&&ROOM[n].up)n=ROOM[n].up[0];if(n==='hall')return['works',798,430];const v=vilOf(n);if(v&&ROOM[n])return[v,...VIL[v].rooms[n]];return['town',...O(...(DOOR[n]||DOOR.shop))]};
const home=()=>LS_(S.place||'town'),homeShop=()=>S.place?VIL[S.place].shop:'shop';let LS_=()=>null;
// where to point for something in place a, seen from where you are now
function aim(a){if(!a)return null;const sc=GAME.scene,[pl,x,y,sp]=a,inn=!!ROOM[pl],L=inn?landOf(pl):pl;
 if(!sc.out){if(sc.name===pl)return{spot:sp||a.who};const up=[];let n=pl;while(ROOM[n]&&ROOM[n].up){up.push(n);n=ROOM[n].up[0];if(n===sc.name)return{spot:'stairs'}}return{spot:'out'}}
 if(sc.name===L){if(inn){const q=portOf(pl);return{p:[q[1],q[2]]}}return{p:[x,y]}}
 const w=WAY.find(w=>w[0]===sc.name&&w[1]===L)||WAY.find(w=>w[0]===sc.name&&w[1]==='town')||(L==='under'?null:null);if(w)return{p:[w[2]+w[4]/2,w[3]+w[5]/2]};if(L==='under')return{p:O(668,584)};return{}}
const aimWho=w=>{const f=GAME.dbg.folk.find(f=>f.k===w&&(!f.if||f.if()));const a=f?[f.land,f.x,f.y]:AT[w];if(!a)return null;const b=[...a];b[3]=b[3]||w;return aim(b)};
// how to come by more of a thing
function srcOf(k){const r=Object.keys(REC).find(r=>outOf(r)===k);if(r&&!(k==='charcoal'))return aim([homeShop(),0,0,REC[r].at]);if(k==='link')return aim([homeShop(),0,0,'bench']);const V=vil();
 if(V?V.stall[k]:k==='steel'||k==='wool')return aim(V?V.stall[k]:['town',...O(500,1272)]);let b=null,bd=1e9;NODES.forEach((d,i)=>{if(NODE[d[0]].give!==k||S.nodes[i]>Date.now())return;const L=nland(i);if(V?L!==S.place:VIL[L]||L!=='town'&&!S.open[L]||k==='clay'&&L==='town'&&!S.pump)return;const[X,Y]=npos(i),sc=GAME.scene,D=(sc.name===L?Math.hypot(X-GAME.dbg.pl.x,Y-GAME.dbg.pl.y):9000+(L==='town'?0:1000)+i)+(V&&V.hard&&V.hard(X,Y)?4000:0);if(D<bd){bd=D;b=[L,X,Y]}});return b?aim(b):null}
let asking={};
function goalFor(id){if(asking[id])return null;asking[id]=1;try{return goalFor_(id)}finally{delete asking[id]}}
function goalFor_(id){const s=stepOf(id);if(!s)return null;const m=val(s.need)||{},miss=Object.keys(m).find(k=>(s.q&&isGood(k)?atLeast(k,s.q):have(k))<m[k]),g=val(T_(id).g).split(/(?<!\b[DM]rs?\.)(?<=[.!?]) /)[0].replace(/\.$/,'');if(miss){const L=lesson(miss),h=s.q&&isGood(miss)?atLeast(miss,s.q):have(miss),n=`${s.q?['','','Fine ','Masterpiece '][s.q]:''}${nice(miss,m[miss])}: ${fmt(h)} of ${fmt(m[miss])}`.replace(/^./,c=>c.toUpperCase());if(L){const s=L.last||(L.t||'').split(': "')[0].replace(/\.$/,'')||'Nobody has shown you how';return{q:id,p:L.p,spot:L.spot,t:`${n}. ${s}`,last:s,item:L.item||null}}const G_=srcOf(miss)?null:shutFor(miss);if(G_)return{q:id,t:`${n}. ${GATES[G_][1]}`,last:GATES[G_][1],...(aimWho(GATES[G_][0])||{})};return{q:id,t:n,...(srcOf(miss)||{}),item:REC[miss]?REC[miss].at:null}}
 const a=s.where?aim(val(s.where)):aimWho(s.w);const h=waits_(id);if(h){const n=h[1]&&pieces(h[1],[id]);return n?{...n,q:id,t:`Waits for ${COUNT[h[1]]} clock pieces. First: ${n.t}`}:{q:id,t:h[0]}}return{q:id,t:g,...(waitq(id)||id==='seven'&&!enough(s)?{}:a||{})}}
// what a job is waiting for, when there is nothing to do for it now: [what to say, how many pieces of the clock]
const waits_=id=>{const s=stepOf(id);if(!s)return null;if(s.settle&&!ready_('settle'))return[`The great clock is still settling. ${cap1(left_('settle'))} until it can take the next piece`];const h=val(s.hold);if(!h)return null;return typeof h==='number'?h>P()?[`Waits until ${COUNT[h]} pieces of the great clock are back. It has ${COUNT[P()]}`,h]:null:[h]};
// a job to leave for now: waiting, or wanting something you haven't got together yet
const waitq=id=>{const s=stepOf(id);return!!(s&&(waits_(id)||s.can&&s.wait&&!val(s.can)))};
// how a job reads in your notes: what it waits for first, if it waits
const jobSays=q=>{const own=goalT(q)||'',h=waits_(q),g=h||!stepOf(q)||(Q[q].place||'')!==(S.place||'')?null:goalFor(q),dot=t=>/[.!?"]$/.test(t)?t:t+'.';return h?`<p><b>${esc(dot(h[0]))}</b></p>${own.startsWith(h[0])?'':`<p class="tip">${esc(own)}</p>`}`:`<p><b>${esc(own)}</b></p>${g&&g.last?`<p class="tip">${esc(dot(g.t))}</p>`:''}`};
// say so when one of them can go on
const freed=()=>{const W=S.held||{};for(const id in S.goal||{}){const h=!!waits_(id);if(h)(S.held=S.held||{})[id]=1;else if(W[id]){delete W[id];if(stepOf(id))UI.toast(`${QUEST[id]}: you can go on with it now.`)}}for(const id in W)if(!(S.goal||{})[id])delete W[id]};
// something only found past a gate that is still shut: which gate
const shutFor=k=>{if(S.place)return null;const L=[...new Set(NODES.map((d,i)=>NODE[d[0]].give===k?nland(i):0))].filter(l=>l&&!VIL[l]);return L.length&&L.every(l=>l!=='town'&&!S.open[l])?L.find(l=>GATES[l])||null:null};
// what the shop holds back, because somebody has asked for it
const OLDNEED={osk:[1,'closer',4],loaf:[1,'governor',1],song:[1,'music',1],star:[1,'sight',1],una:[1,'music',1,2]};
const keepBack=()=>{const L=[];HOLD={};for(const id in S.goal||{}){const o=OLDNEED[id];if(o&&S.q[id]===o[0]){L.push([o[1],o[2],o[3]||0]);if(id==='una')L.push(['mouse',1,2]);continue}const s=stepOf(id);if(s&&s.need){const m=val(s.need);for(const k in m)if(isGood(k))L.push([k,m[k],s.q||0]);else if(k!=='link')HOLD[k]=Math.max(HOLD[k]||0,m[k])}}const p=S.pin&&S.pin.keep&&pinned();if(p)for(const k in p.m)if(isGood(k))L.push([k,p.m[k],p.q||0]);else if(k!=='link')HOLD[k]=Math.max(HOLD[k]||0,p.m[k]);KEEP=L};
// people with something new for you
const openers=()=>ORDER.filter(id=>!S.q[id]&&(Q[id].place||'')===(S.place||'')&&Q[id].if()&&!Q[id].quiet);
