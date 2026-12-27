// Dwell: corners. Three things that belong together, set near each other, make a small difference. Never more than small: nothing in the game waits for one.
// Each: name, the three things, what it does (the sums are in sim.js), and what is said when it comes together.
const CORNERS={
 tea:['Tea by the stove',['stove','kettle','chair'],'One more customer in twenty comes in.'],
 read:['A place to read',['chair','lamp','rug'],'You learn everything a tenth faster.'],
 green:['A green corner',['fern','plant2','barrels'],'What you gather grows back a tenth sooner.'],
 paper:['The paperwork',['desk','sacks','lamp'],'Making a machine faster costs a twentieth less.'],
 nap:['Somewhere to lie down',['hammock','rug','jar'],'Helpers learn a tenth faster.'],
 audience:['A small audience',['horn','dollchair','bird'],'Toys sell for a tenth more.'],
 far:['Far places',['globe','scope','ship'],'Orders pay a twentieth more.'],
 hours:['All the time there is',['cuckoo','gclock','hourglass'],'Machines in this room run a twentieth faster.'],
 odd:['Odd things',['owl','mask','jar'],'Fine work sells for a twentieth more.']};
// what can be had for money. Ordinary things always, and one like any you have found, for another village's shop
const COMMON=['barrels','desk','hammock','sacks'],PIECE={barrels:200,desk:900,hammock:500,sacks:80,chair:400,lamp:250,rug:600,fern:150,kettle:150,plant2:300,bird:300,horn:900,dollchair:300,cuckoo:1200,gclock:5000,hourglass:900,globe:800,scope:1500,ship:2500,owl:500,mask:700,jar:400};
const ownsOne=k=>everyone().some(o=>o.k===k),metOne=k=>COMMON.includes(k)||ownsOne(k)||[S,...Object.values(S.others||{})].some(s=>s&&((s.got||[]).includes(k)||[...(s.put||[]),...(s.box||[])].some(o=>o&&o.k===k)));
const canBuy=k=>CORNERS[k][1].filter(p=>PIECE[p]&&!ownsOne(p)&&metOne(p)),dueFor=k=>canBuy(k).reduce((a,p)=>a+PIECE[p],0);
// near enough: no more than one square between them. What hangs on the wall counts as just behind the first row
const nigh=(a,b)=>cellsOf(a).some(([x,y])=>cellsOf(b).some(([X,Y])=>Math.abs(x-X)<=2&&Math.abs(Math.max(-1,y)-Math.max(-1,Y))<=2));
const together=L=>{const n=(a,b)=>nigh(L[a],L[b])?1:0;return n(0,1)+n(1,2)+n(0,2)>=2};
const cornersIn=L=>{const R=[];for(const k in CORNERS){const[A,B,C]=CORNERS[k][1].map(p=>L.filter(o=>o.k===p));if(A.length&&B.length&&C.length&&A.some(a=>B.some(b=>C.some(c=>together([a,b,c])))))R.push(k)}return R};
const allCorners=()=>{const on={};for(const z of S.hall?['hall','shop']:['shop'])for(const k of cornersIn(inZ(z)))on[k]=z;return on};
// said once each time one comes together, or comes apart, while you are arranging
let cornersWere=null;
const cornerNews=z=>{const now=cornersIn(inZ(z)),w=cornersWere,id=z+(S.place||'');cornersWere={id,now};COZY.old=1;if(!w||w.id!==id)return'';const k=now.find(k=>!w.now.includes(k));return k?`${CORNERS[k][0]}. ${CORNERS[k][2]}`:''};
// a place for the three of them, close together, moving as little else as possible. The middle of the room is left clear for walking
function cornerFit(z,k){const dim=dimOf(z),[COLS,ROWS]=dim,here=inZ(z),was=cornersIn(here),P=CORNERS[k][1].map(p=>here.find(o=>o.k===p)||S.box.find(o=>o.k===p));if(P.includes(undefined))return null;
 const still=o=>o.k==='stove'||o.k==='bench',fix=P.filter(o=>still(o)&&here.includes(o)),move=P.filter(o=>!fix.includes(o)).sort((a,b)=>size(b.k)[0]*(size(b.k)[2]?0:1)-size(a.k)[0]*(size(a.k)[2]?0:1)),rest=here.filter(o=>!move.includes(o)),mid=(COLS-1)/2;
 const spots=(o,L)=>{const R=[],w=size(o.k)[0],flat=size(o.k)[2];for(let r=0;r<ROWS-1;r++)for(let c=0;c<COLS;c++)if(fits(L,o.k,c,r,o.u,dim)){let s=0;if(!flat){if(c<=mid&&c+w>mid)s-=5;if(c===0||c+w===COLS)s+=1.5;for(const p of L)if(!hung(p)&&!size(p.k)[2]&&p.c<c+w&&c<p.c+size(p.k)[0]&&Math.abs(p.r-r)<3)s-=(3-Math.abs(p.r-r))*1.6}if(here.includes(o)&&o.c===c&&o.r===r)s+=2;R.push([s,c,r])}
  if(WALL[o.k])for(const r of[-1,-2])for(let c=0;c<COLS;c++)if(fits(L,o.k,c,r,o.u,dim))R.push([WALLISH.has(o.k)?2.5:1,c,r]);return R};
 let best=null,bs=-1e9;const go=(todo,L,got,s)=>{if(!todo.length){if(got.length<3||!together(got))return;const all=cornersIn(L.map(o=>({...o,z:undefined}))),t=s+was.filter(q=>all.includes(q)).length*8;if(t>bs){bs=t;best=L}return}
  const o=todo[0];let R=spots(o,L).map(([v,c,r])=>[v,{...o,c,r}]);if(got.length)R=R.filter(([,q])=>got.some(g=>nigh(g,q)));R.sort((a,b)=>b[0]-a[0]);for(const[v,q]of R.slice(0,got.length?4:60))go(todo.slice(1),[...L,q],[...got,q],s+v)};
 go(move,rest,fix.slice(),0);return best&&best.map(o=>[o.u,o.k,o.c,o.r])}
UI.cozy=()=>{const z=GAME.zone();UI.sheet(()=>{const on=allCorners(),L=Object.keys(CORNERS).filter(k=>CORNERS[k][1].some(p=>p!=='stove'&&metOne(p))),k=L.includes(UI.sel.cozy)?UI.sel.cozy:L.find(k=>!on[k])||L[0],[n,P,d]=CORNERS[k];
 const at=p=>{const o=S.put.find(o=>o.k===p&&zOf(o)===z)||everyone().find(o=>o.k===p);return!o?metOne(p)?[`${fmt(PIECE[p])}p`,1]:['not found yet',2]:S.box.includes(o)?['in the tray',0]:zOf(o)===z?['in the room',0]:[`in the ${roomSaid(zOf(o))}`,3]},A=P.map(p=>[p,...at(p)]),buy=A.filter(a=>a[2]===1),far=A.some(a=>a[2]>1);
 return{t:roomTabs('cozy'),b:`<div class="tiles s3">${L.map(q=>btn('cozyk:'+q,`<small>${CORNERS[q][0]}</small>${on[q]?`<i class="tick" aria-label="set up"></i>`:''}`,'tile low'+(q===k?' on':''))).join('')}</div><p><b>${d}</b> ${on[k]?`It is set up in your ${roomSaid(on[k])}.`:'It works when these three stand near each other.'}</p><div class="trio">${A.map(([p,w,q])=>`<div class="${q===2?'dim':''}">${q===2?'<b class="q_">?</b>':thing(p,46)}<small>${q===2?'Something':DECOR[p][0]}<br>${w}</small></div>`).join('')}</div>`,
 f:on[k]?'':(buy.length?btn('cozybuy:'+k,`Buy ${buy.length>1?'what is missing':'the '+DECOR[buy[0][0]][0].toLowerCase()}, ${fmt(dueFor(k))}p`,'',S.p<dueFor(k)):far?'':btn('cozyset:'+k,'Set it up for me'))}},{cls:'peek',close(){$('veil').classList.remove('clear');setTimeout(GAME.fit,0)}});$('veil').classList.add('clear');GAME.fit()};
Object.assign(ACT,{cozyk(k){UI.sel.cozy=k;UI.redraw()},
 cozybuy(k){const c=CORNERS[k]?dueFor(k):0;if(!c||S.p<c)return;for(const p of canBuy(k))stow(p);S.p-=c;GAME.shopped();GAME.save();UI.redraw();UI.hud()},
 cozyset(k){const z=GAME.zone(),L=CORNERS[k]&&cornerFit(z,k);if(!L)return UI.toast('There is no room for the three of them just now.');ARR.keep(z);const n=ARR.set(z,L);afterRoom(`${CORNERS[k][0]}. ${CORNERS[k][2]}${awayN(n)}`)}});
