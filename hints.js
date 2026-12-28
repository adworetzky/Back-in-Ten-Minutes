// Dwell: a word for somebody new. One at a time, beside the thing it is about, and only for a player who has stopped getting anywhere.
// S.hint: what has been learned, {name:1}. A game that was past its start before there were hints has {over:1}, and never sees one. S.notips: turned off.
// It follows the goal line and the red arrow (now() and pointer() in game.js) and never says anything they don't.
const hintsOn=()=>!!(S&&S.hint&&!S.hint.over&&!S.notips&&!S.place);
// what to do first towards having these: down through what they are made of, to something you can make now or have to go and get. {k, path from what was asked, r: the recipe, if it can be made now}
function firstStep(m,seen=[]){const k=Object.keys(m).find(k=>have(k)<m[k]);if(!k||seen.includes(k))return null;const r=recFor(k);if(!r||!known(r)||k==='charcoal')return{k,path:[k]};const d=firstStep(REC[r].in,[...seen,k]);return d?{...d,path:[k,...d.path]}:{k,r,path:[k]}}
const isAre=k=>/[^s]s$/.test(ITEM[k][0])?'are':'is',WHEREIS={scrap:'There are scrap heaps along Tinker\'s Row, near your shop.',steel:'The stall by the inn sells it.',wool:'The stall by the inn sells it.',wood:'Cut it from the ash trees in Hush Wood. They have pale trunks and orange tops.',resin:'Tap the pines in Hush Wood that have a cut in the bark.',copper:'Break the red rocks down in Copper Cut.',tin:'Break the pale rocks down in Copper Cut.',charcoal:'Burn wood at your stove.'};
// "This needs gears. Gears are made from brass. Brass is made from scrap brass. There are scrap heaps..."
const needSays=(d,here)=>{const p=d.path.map(k=>k==='scrap'?'scrap':nice(k));let s=`This needs ${p[0]}.`;for(let i=1;i<p.length;i++)s+=` ${cap1(p[i-1])} ${isAre(d.path[i-1])} made from ${p[i]}.`;return s+' '+(d.r?`You can make ${isAre(d.k)==='are'?'them':'it'} ${REC[d.r].at===here?'here':`at the ${REC[d.r].at}`} now.`:WHEREIS[d.k]||whereText(d.k))};
// the same, for a job that wants one lot of things and hasn't got them
const jobStep=q=>{if(typeof S.q[q]!=='number'||jobReady(q))return null;const a=asksOf(q);return a.length===1?firstStep(a[0][0]):null};
// the recipe the goal line is asking for
function goalRec(w){if(!w)return null;if(w.q!=='start'){const d=jobStep(w.q);return d&&d.r||null}const t=w.t.replace(/ for (a|the old) .*/,'');return/spring/i.test(t)?'spring':/gear/i.test(t)?'gear':/mouse|Make more/.test(t)?'mouse':/stove/i.test(t)?'brass':null}
// where to put it: beside t, clear of everything in A, all [left, top, right, bottom]. With nowhere clear, wherever covers least
function hintSpot(w,h,t,A,W,H){const g=16,C=[],put=(x,y,c)=>C.push([Math.max(8,Math.min(W-w-8,x)),Math.max(8,Math.min(H-h-8,y)),c]);
 if(t){const cx=(t[0]+t[2])/2,cy=(t[1]+t[3])/2;put(cx-w/2,t[1]-g-h,'dn');put(cx-w/2,t[3]+g,'up');put(t[0]-g-w,cy-h/2,'');put(t[2]+g,cy-h/2,'')}for(let y=H-150-h;y>70;y-=30)put((W-w)/2,y,'');
 const over=([x,y])=>(t?[t,...A]:A).reduce((s,a)=>s+Math.max(0,Math.min(x+w,a[2]+4)-Math.max(x,a[0]-4))*Math.max(0,Math.min(y+h,a[3]+4)-Math.max(y,a[1]-4)),0);let b=null,bo=1e9;for(const c of C){const o=over(c);if(o<bo-.5){bo=o;b=c}if(!o)break}return b}
const HINT=(()=>{let cur=null,sig='',wait=0,tt=0,best=1e9,moved=0,lx=0,ly=0,shown=false,lit=null,size=[0,0],keep=0;const waiting={};
 const L=()=>S.hint,learn=id=>{if(S.hint&&!S.hint[id]){S.hint[id]=1;delete waiting[id]}},say=(id,sec,t,at,done)=>({id,sec,t,at,done});
 // ---- in a page
 const need=(m,here)=>{const d=firstStep(m);if(!d)return null;const n=have(d.k);return say('need:'+d.path.join('-'),2.5,needSays(d,here),`[data-a="src:${d.path[0]}"]`,()=>have(d.k)>n)};
 const page=(o,w)=>{const q=st('start');
  if(o.at_){const at=o.at_,r=UI.sel[at],R=REC[r],want=goalRec(w),mine_=want&&REC[want].at===at?want:null;if(S.work||!R||!known(r))return null;
   if(q==='done'&&n0(S.q,'clock')<2&&st('clock')!=='done'&&at==='bench'&&!S.stat.order&&w&&(w.q==='clock'||!w.q)&&w.item==='bench'&&$('body').querySelector('[data-a="look"]'))return say('look',2,'This is the clock with no name. Tap Look at it.','[data-a="look"]',()=>UI.open&&!UI.open.at_);
   if(mine_&&mine_!==r)return say('pick:'+mine_,2.5,`Tap ${nice(outOf(mine_))}. That is what you need next.`,`[data-a="sel:${at}:${mine_}"]`,()=>UI.sel[at]===mine_);
   if(maxMake(r)<1)return mine_||!L().need1?need(R.in,at):null;
   if(!mine_&&q!=='done'&&S.stat.hand+S.stat.made>0&&w&&w.item!==at)return say('close',4,'That is all you can do here for now. Close this, and see what the line at the top says.','#close',()=>!UI.open);
   return R.g.length?say('hand',3,`You have what ${nice(outOf(r))} need${isAre(outOf(r))==='are'?'':'s'}. Tap Make by hand, or Quick to skip the test.`,`[data-a="hand:${r}"]`,()=>S.work||S.stat.hand||UI.open&&UI.open.frame):say('plain',3,'Tap Make, and wait a moment.',`[data-a="plain:${r}:1"]`,()=>S.work)}
  if(o.is==='build'){const k=UI.sel.build||(count('drive')?'cutter':'drive'),M=MACH[k];if(!M||q!==4&&L().built)return null;if(!canPay(M.m))return need(M.m);const c=buyCost(k),n=S.stat.sold;return S.p<c?say('poor',2.5,`You have the parts. It costs ${fmt(c)} pennies too, so make a few more things and sell them.`,null,()=>S.stat.sold>n):say('built',2,'You have everything it takes. Tap Build it.',`[data-a="buy:${k}"]`,()=>S.box.some(o=>MACH[o.k])||count(k))}
  if(o.is==='oldcut')return canPay(OLDCUT)?say('mend',2,'You have what it takes. Tap Mend it. It is one short test of skill.','[data-a="mendold"]',()=>!oldCut()||UI.open&&UI.open.frame):need(OLDCUT);
  if(o.is==='drive'&&count('drive')&&S.wind<=0&&power()==='weights')return say('windit',1.5,'Tap Wind it up. The weights go down slowly, and turn every machine in the shop.','[data-a="wind"]',()=>S.wind>0);
  if(o.is==='stall'){if(w&&/steel/.test(w.t)&&S.p>=10){const n=have('steel');return say('steel',2,'Tap steel to buy it. Steel makes springs.','[data-a^="get:steel"]',()=>have('steel')>n)}if(q===3&&goodsN()){const n=S.stat.sold;return say('quick',2,'Tap the thing you made, to sell it.','[data-a^="quick:"]',()=>S.stat.sold>n)}return null}
  if(o.is==='notes'&&UI.tab==='notes'&&Object.keys(S.goal||{}).length>1)return say('follow',3,'You can do these in any order. Tap Follow this one, and the red arrow shows the way.','[data-a^="track:"]:not(.on)',()=>S.track);
  return null};
 // ---- out in the world, or in a room
 const spot=re=>{const D=GAME.dbg,s=D.spots().find(s=>re.test(s.id));return s&&[...s.hit]};
 const world=w=>{const D=GAME.dbg,sc=GAME.scene,q=st('start'),out=sc.out,l=L(),noArrow=S.noway;if(!w&&q!==3)return null;const t=w?w.t:'',arrow=noArrow?null:'arrow';
  if(q===0&&!l.walk)return say('walk',.8,matchMedia('(pointer:fine)').matches?'To walk, click where you want to go. Or use the arrow keys.':'To walk, put a finger down and slide it the way you want to go. Or tap a place.','me',()=>moved>70);
  if(D.near&&(!l.use)&&(q===0?D.near.id==='shop':out||w&&D.near.id.split(':')[0]===w.item||q===1&&/^bench/.test(D.near.id)))return say('use',1.8,'This button is for whatever you are standing beside. Tap it.','#act',()=>l.used||UI.open);
  if(q===0&&!noArrow&&!l.arrow)return say('arrow',5,'The red arrow points to where you are going. Follow it to your shop.','arrow',()=>sc!==GAME.scene);
  if(q===0)return say('lost',22,'Lost? Tap Map. It shows the whole village, and where to go next.','#map',()=>l.map||sc!==GAME.scene);
  if(q===1&&sc.hall)return say('bench',3,'This is your bench. Walk up to it, and tap the red button.',spot(/^bench/),()=>st('start')!==1);
  if(sc.hall&&q!=='done'){
   if(q===3&&goodsN()){const n=S.stat.sold;return say('sell',2,'You have something to sell. People come in by themselves, so you can wait here. Or sell it yourself, at the stall by the inn.',null,()=>S.stat.sold>n)}
   if(q===4&&!l.why&&!count('drive')&&!boxN('drive'))return say('why',2,'Now you can build a machine. First comes a weight drive, which turns the others. Tap Build to see what it takes.','#build',()=>l.sawbuild);
   if(/tap Build/.test(t))return say('tobuild',3,'You have everything for a weight drive. Tap Build.','#build',()=>l.sawbuild&&UI.open);
   if(/tap Arrange/.test(t))return say('toset',2,'It is in a box until you find it a place. Tap Arrange.','#arrange',()=>GAME.arranging());
   if(/^Wind the drive/.test(t))return say('towind',3,'The drive isn\'t turning yet. Walk to it and wind it up.',spot(/^drive/),()=>S.wind>0);
   if(/^Mend the old/.test(t))return say('tomend',3,'You have what the old gear cutter needs. Walk to it, and mend it.',spot(/^oldcutter/),()=>!oldCut());
   if(w.item==='stove')return say('stove',6,'This is the stove. It melts scrap into brass, and brass makes most things.',spot(/^stove/),()=>UI.open&&UI.open.at_==='stove');
   if(!w.item&&w.p)return say('out',4,`${cap1(t.replace(/\.$/,''))}. The way out is here.`,spot(/^out/),()=>GAME.scene.out);
   return say('line',9,'This line says what to do next. The red arrow shows where.','#goal',()=>(D.way||{}).t!==t)}
  if(q!=='done'){const n=n0(S,'fetched');if(/scrap heap/.test(t))return say('heap',6,'You need scrap. Follow the red arrow to a heap, stand beside it, and tap the red button.',arrow,()=>n0(S,'fetched')>n);if(/steel/.test(t))return say('tostall',6,'Steel makes springs. The stall by the inn sells it. The red arrow shows the way.',arrow,()=>UI.open&&UI.open.is==='stall');if(q!==3&&w.p)return say('home',7,`Back to your shop now. Next: ${t[0].toLowerCase()+t.slice(1).replace(/\.$/,'')}.`,arrow,()=>GAME.scene.hall);return null}
  // the machines run. Now it is the village, and who to talk to
  if(w.item==='bench'&&!st('clock'))return sc.hall?say('clock',3,'The shop runs. Now for the village, and what it knows about Ottoline. Begin with the wrapped clock on your bench.',spot(/^bench/),()=>UI.open&&UI.open.at_):null;
  if(sc.hall){const m=S.put.find(m=>MACH[m.k]&&MACH[m.k].make&&m.why&&ITEM[m.why]&&!m.busy&&!m.off);
   if(!l.away)return say('away',2,'The shop goes on working while you are out. Go and see who needs help. The door is here.',spot(/^out/),()=>GAME.scene.out);
   if(m&&!l.feed&&powered()){const d=firstStep({[m.why]:have(m.why)+1});return d&&say('feed',5,`The ${MACH[m.k].n.toLowerCase()} has stopped. ${needSays(d).replace('This needs','It needs')}`,spot(new RegExp(`^${m.k}:${m.u}$`)),()=>m.busy)}}
  const d=jobStep(w.q);if(d&&!d.r&&out){const n=have(d.k),k=d.path[0],one=d.path.length<2;return say('raw:'+d.path.join('-'),6,needSays(one?d:{...d,path:d.path.slice(1)}).replace(/^This needs/,one?'You need':isGood(k)?`The ${many(k,1)} needs`:`${cap1(nice(k))} need${isAre(k)==='are'?'':'s'}`),arrow,()=>have(d.k)>n)}
  if(!l.people&&(w.p||w.spot)&&!w.item)return say('people',4,`${t.replace(/\.$/,'')}. Follow the red arrow, and use the red button to talk.`,arrow,()=>UI.open&&UI.open.who);
  if(!l.dots&&l.people)return say('dots',7,'Somebody else may need you too. Tap Map: a red dot marks everybody who wants something.','#map',()=>l.map2);
  if(Object.keys(S.goal||{}).length>1&&!l.jobs)return say('jobs',7,'You have more than one job now. Tap Notes to see them all, and choose which to follow.','#book',()=>l.notes);
  if(Object.keys(S.met).length>2&&!l.ppl)return say('ppl',9,'Everybody you meet is kept in Notes, under People, with where to find them.','#book',()=>UI.open&&UI.tab==='people');
  if(!w.p&&!w.spot&&!w.item&&out)return say('ask',12,'There is no arrow for this one. Talk to the people you meet, and look at things. Or tap Notes, and follow another job.','#goal',()=>l.notes);
  return null};
 const room=()=>S.box.length?say('set',1.5,'','#slots button',()=>!S.box.length):S.put.length?say('done_',1.5,'','#done',()=>!GAME.arranging()):null;
 const light=e=>{if(lit===e)return;if(lit)lit.classList.remove('here');lit=e;if(e)e.classList.add('here')};
 const hide=()=>{if(shown){$('hint').hidden=true;shown=false}light(null)};
 const box=e=>{if(!e||e.closest('[hidden]'))return null;const r=e.getBoundingClientRect();return[r.left,r.top,r.left+r.width,r.top+r.height]};
 const inWorld=h=>{const D=GAME.dbg,a=D.toScreen(h[0],h[1]),b=D.toScreen(h[0]+h[2],h[1]+h[3]);return[a[0],a[1]-26,b[0],b[1]]},me=()=>inWorld([GAME.dbg.pl.x-15,GAME.dbg.pl.y-44,30,48]);
 // over the page when a page is open, with the thing itself ringed. Otherwise beside it
 function place(){const e=$('hint'),W=innerWidth,H=innerHeight;let t=cur.at,el=null;if(typeof t==='string'&&t!=='me'&&t!=='arrow'){el=document.querySelector(t);if(el&&!el.closest('[hidden]')){light(el);t=box(el)}else{light(null);t=null}}else light(null);
  if(!cur.t){e.hidden=true;return}const[w,h]=size;if(UI.open){const y=$('sheet').getBoundingClientRect().top-h-10;e.hidden=y<4;e.className='';e.style.transform=`translate(${(W-w)/2}px,${Math.max(4,y)}px)`;return}
  if(t==='me')t=me();else if(t==='arrow'){const a=GAME.arrowAt;t=a?[a[0]-16,a[1]-16,a[0]+16,a[1]+16]:null}else if(Array.isArray(t)&&cur.at===t)t=inWorld(t);
  const A=[...document.querySelectorAll('#top button,#hang button,#zoom button,#bottom button')].map(box).filter(Boolean);A.push(me());const[x,y,c]=hintSpot(w,h,t,A,W,H);
  e.hidden=false;e.className=c;if(t)e.style.setProperty('--tx',Math.max(18,Math.min(w-18,(t[0]+t[2])/2-x))+'px');e.style.transform=`translate(${Math.round(x)}px,${Math.round(y)}px)`}
 function look(){const sc=GAME.scene,D=GAME.dbg;for(const id in waiting)if(waiting[id]())learn(id);
  if(D.fadeTo||D.gath||!$('tip').hidden||UI.open&&UI.open.frame){return null}const w=UI.open?D.now(null,1):D.way,h=UI.open?page(UI.open,w):GAME.arranging()?room():world(w);
  if(!h||L()[h.id])return null;const s=h.id+'|'+sc.name;if(s!==sig){sig=s;wait=0;best=1e9}
  // getting closer by yourself is as good as being told
  if(w&&w.p&&sc.out&&!UI.open){const d=Math.hypot(w.p[0]-D.pl.x,w.p[1]-D.pl.y);if(d<best-14){best=d;if(!shown)wait=Math.min(wait,.5)}}return h}
 function tick(dt){if(!hintsOn()){if(shown||lit)hide();cur=null;return}const pl=GAME.dbg.pl;if(!lx&&!ly){lx=pl.x;ly=pl.y}const m=Math.hypot(pl.x-lx,pl.y-ly);if(m<30)moved+=m;lx=pl.x;ly=pl.y;
  wait+=dt;if((tt-=dt)<=0){tt=.15;const h=look();if(partsN()>=1||S.stat.sold>=80){S.hint={over:1};hide();cur=null;return}
   if(!h||wait<h.sec){if(!h)sig='';cur=null;hide()}else{const fresh=!cur||cur.id!==h.id||cur.t!==h.t;cur=h;if(fresh){waiting[h.id]=h.done;const e=$('hint');e.firstChild.textContent=h.t;e.hidden=false;e.style.transform='translate(0,0)';size=[e.offsetWidth||300,e.offsetHeight||64]}shown=true}}
  if(cur)place()}
 return{tick,learn,shut(){if(cur){learn(cur.id);hide();cur=null}},get cur(){return cur},get sig(){return sig}}})();
$('hint').onclick=()=>HINT.shut();
// what kind of page is open, and what has been looked at
{const mark=(k,o)=>{const f=UI[k];UI[k]=(...a)=>{const r=f.apply(UI,a);if(UI.open)Object.assign(UI.open,typeof o==='function'?o(...a):o);return r}};
 mark('build',()=>{if(S.hint)S.hint.sawbuild=1;return{is:'build'}});mark('oldcut',{is:'oldcut'});mark('stall',{is:'stall'});mark('book',t=>{if(S.hint&&UI.tab==='notes')S.hint.notes=1;return{is:'notes'}});mark('machine',u=>({is:(S.put.find(o=>o.u===u)||{}).k==='drive'?'drive':'machine'}));
 mark('map',()=>{if(S.hint){S.hint.map=1;if(st('start')==='done')S.hint.map2=1}return{is:'map'}});
 // somebody new finds the bench already open at what they came for
 const f=UI.make;UI.make=(at,asked)=>{if(!asked&&hintsOn()){const r=goalRec(GAME.dbg.now(null,1));if(r&&REC[r].at===at)UI.sel[at]=r}const x=f.call(UI,at);if(UI.open)UI.open.at_=at;return x}}
