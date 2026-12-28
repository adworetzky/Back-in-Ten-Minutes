// Dwell: what things are, what they cost, and how the shop runs. No page code in here, so it can be tested on its own.
const ITEM={
 scrap:['Scrap brass','raw',2],wood:['Ash wood','raw',2],resin:['Resin','raw',3],copper:['Copper','raw',3],tin:['Tin','raw',4],sand:['Sand','raw',2],charcoal:['Charcoal','raw',2],steel:['Steel','raw',8],wool:['Wool','raw',5],wax:['Beeswax','raw',7],oil:['Clock oil','raw',9],clay:['Enamel clay','raw',5],silver:['Silver','raw',40],
 brass:['Brass','part',5],gear:['Gears','part',4],spring:['Springs','part',6],case:['Cases','part',8],glass:['Glass','part',9],dial:['Dials','part',60],casting:['Castings','part',90],link:['Chain links','part',9],
 moorlamp:['Moor lamp','kit',0],finesaw:['Fine saw','kit',0],smoker:['Bee smoker','kit',0],tongs:['Long tongs','kit',0],tuner:['Tune drum','kit',0],bigwheel:['Mill wheel','kit',0],fusee:['The great chain','kit',0],strike:['Hour candle','kit',0],
 mouse:['Wind-up mouse','good',18,'toy'],closer:['Door closer','good',24,'home'],timer:['Egg timer','good',58,'home'],governor:['Oven governor','good',95,'home'],kitchen:['Kitchen clock','good',175,'time'],music:['Music box','good',225,'toy'],sight:['Sighting glass','good',240,'fine'],mantel:['Mantel clock','good',480,'time'],candle:['Hour candle','good',70,'home'],weather:['Weather glass','good',620,'fine'],birdbox:['Singing bird','good',1150,'toy'],watch:['Pocket watch','good',2300,'time'],station:['Station clock','good',4200,'time'],orrery:['Table orrery','good',9800,'fine'],grand:['Grand orrery','good',150000,'fine']};
delete ITEM.strike;
const RAW=['scrap','wood','resin','copper','tin','sand','charcoal','steel','wool','wax','oil','clay','silver'],PART=['brass','gear','spring','case','glass','dial','casting'],GOOD=['mouse','closer','candle','timer','governor','kitchen','music','sight','mantel','weather','birdbox','watch','station','orrery','grand'];
// at: where it is made. t: seconds for a machine. g: the hand work
const BASIC=['charcoal','brass','alloy','glass','gear','spring','case'];
const REC={
 charcoal:{at:'stove',in:{wood:2},out:3,t:16,g:[]},
 brass:{at:'stove',in:{scrap:2},out:1,t:16,g:[]},
 alloy:{at:'stove',in:{copper:3,tin:1,charcoal:1},out:5,t:30,g:['heat'],of:'brass',n:'Brass from ore'},
 glass:{at:'stove',in:{sand:2,charcoal:1},out:1,t:32,g:['heat']},
 gear:{at:'bench',in:{brass:1},out:2,t:18,g:['cut']},
 spring:{at:'bench',in:{steel:1},out:2,t:22,g:['wind']},
 case:{at:'bench',in:{wood:2},out:1,t:24,g:['saw']},
 mouse:{at:'bench',in:{gear:1,spring:1},out:1,t:34,g:['fit','beat']},
 closer:{at:'bench',in:{brass:1,spring:1},out:1,t:38,g:['wind','beat']},
 timer:{at:'bench',in:{gear:2,spring:1,case:1},out:1,t:70,g:['fit','beat']},
 governor:{at:'bench',in:{brass:3,gear:2,spring:1},out:1,t:95,g:['cut','beat']},
 kitchen:{at:'bench',in:{gear:4,spring:2,case:1,glass:1},out:1,t:140,g:['fit','cut','beat']},
 music:{at:'bench',in:{gear:4,spring:2,case:1,resin:2},out:1,t:165,g:['saw','fit','beat']},
 sight:{at:'bench',in:{brass:3,glass:2},out:1,t:150,g:['saw','heat']},
 mantel:{at:'bench',in:{gear:8,spring:3,case:2,glass:1},out:1,t:320,g:['saw','fit','cut','beat']},
 dial:{at:'stove',in:{clay:3,brass:1,glass:1},out:2,t:60,g:['heat','fit']},
 casting:{at:'stove',in:{brass:8,sand:4,charcoal:4},out:1,t:90,g:['heat','heat']},
 link:{at:'bench',in:{steel:1},out:6,t:900,g:['beat']},
 candle:{at:'bench',in:{wax:2,wool:1},out:1,t:45,g:['heat']},
 weather:{at:'bench',in:{glass:2,brass:2,case:1,oil:1},out:1,t:360,g:['heat','fit','beat']},
 birdbox:{at:'bench',in:{gear:6,spring:4,case:1,oil:1,silver:1},out:1,t:480,g:['cut','fit','wind','beat']},
 watch:{at:'bench',in:{gear:10,spring:4,dial:1,glass:1,silver:1},out:1,t:700,g:['cut','cut','fit','beat']},
 station:{at:'bench',in:{casting:2,gear:24,spring:6,dial:2,glass:2,oil:2},out:1,t:1500,g:['saw','cut','fit','heat','beat']},
 orrery:{at:'bench',in:{casting:1,gear:40,silver:4,dial:2,oil:3,glass:2},out:1,t:2600,g:['cut','heat','fit','wind','beat']},
 grand:{at:'bench',in:{casting:12,gear:200,silver:20,dial:8,oil:12,glass:10},out:1,t:9000,g:['cut','heat','fit','wind','beat']},
 // things for you, made once
 moorlamp:{at:'bench',in:{brass:5,glass:2,charcoal:4},out:1,t:60,g:['fit','heat']},
 finesaw:{at:'bench',in:{steel:4,spring:2,wood:2},out:1,t:60,g:['cut','saw']},
 smoker:{at:'bench',in:{brass:6,resin:3,wool:1},out:1,t:60,g:['heat','fit']},
 tuner:{at:'bench',in:{gear:12,brass:6,spring:3},out:1,t:90,g:['cut','beat']},
 tongs:{at:'bench',in:{steel:6,brass:2},out:1,t:60,g:['saw','heat']}};
// machines and shop fittings. c: price, m: materials, w: tiles wide
const MACH={
 drive:{n:'Weight drive',w:1,c:60,m:{gear:4,spring:2},d:'Winds up, then turns every machine in the shop for four hours.'},
 saw:{n:'Treadle saw',w:2,c:120,m:{gear:3,wood:6},make:['case'],d:'Cuts ash wood into cases.'},
 cutter:{n:'Gear cutter',w:2,c:160,m:{brass:3,spring:2},make:['gear'],d:'Cuts brass into gears.'},
 winder:{n:'Spring winder',w:2,c:280,m:{gear:6,brass:4},make:['spring'],d:'Winds steel into springs.'},
 pot:{n:'Foundry pot',w:2,c:450,m:{brass:10,charcoal:10},make:['brass','alloy','charcoal'],d:'Melts scrap or ore into brass. Burns wood into charcoal too.'},
 kiln:{n:'Kiln',w:2,c:750,m:{brass:10,charcoal:15,sand:12},make:['glass'],d:'Turns sand into glass.'},
 table:{n:'Assembly table',w:3,c:1300,m:{gear:16,spring:8,case:6},make:GOOD,d:'Puts finished things together. You choose which.'},
 drum:{n:'Polishing drum',w:2,c:2800,m:{gear:24,brass:16,case:6},d:'Everything the tables make comes out fine, and sells for 50% more.'},
 till:{n:'Counter',w:2,c:180,m:{wood:8,brass:3},d:'33% more customers come in.'},
 shelf:{n:'Clock shelf',w:2,c:90,m:{wood:8},d:'Room for ten more finished things.'},
 crate:{n:'Crate',w:1,c:40,m:{wood:6},d:'Room for 25 more of every material.'},
 muffle:{n:'Enamel oven',w:2,c:4200,m:{brass:20,clay:16,steel:6},make:['dial'],d:'Bakes clay onto brass, and makes dials.',if:()=>S.pump},
 pit:{n:'Casting pit',w:3,c:5400,m:{brass:30,sand:30,charcoal:30},make:['casting'],d:'Pours great lumps of brass for great lumps of clock.',if:()=>S.rec.includes('casting')},
 press:{n:'Link press',w:2,c:3600,m:{gear:30,steel:16,brass:12},make:['link'],d:'Stamps chain links, six at a time, day and night.',if:()=>S.rec.includes('link')},
 cabinet:{n:'Glass cabinet',w:3,c:6800,m:{wood:30,glass:12,brass:10},d:'Room for thirty more finished things, and 25% more customers, who come in to look at it.',if:()=>partsN()>1},
 rack:{n:'Testing rack',w:2,c:9500,m:{wood:20,gear:20,spring:20},d:'Tries everything the tables make. One in six turns out better than anybody thought.',if:()=>partsN()>1},
 boiler:{n:'Steam boiler',w:3,c:16000,m:{casting:3,brass:40,steel:20},d:'The strongest power there is. Eats charcoal, and Hetty will have something to say about the smoke.',if:()=>partsN()>2},
 arm:{n:'Copying arm',w:2,c:42000,m:{gear:60,spring:30,silver:6,casting:2},d:'Copies the best one you ever made by hand. The better your hands, the better your tables.',if:()=>partsN()>3},
 bigpress:{n:'Great press',w:4,c:9000000,m:{casting:30,steel:90,gear:200},d:'Every machine in the room runs twice as fast.',if:()=>S.over}};
const DECOR={bench:['Bench',3],stove:['Stove',2],chair:['Armchair',2],lamp:['Brass lamp',1],rug:['Gear rug',3,2,1],fern:['Fern',1],bird:['Tin bird',1],cuckoo:['Cuckoo clock',1],horn:['Music horn',1],gclock:['Hall clock',1],owl:['Stuffed owl',1],globe:['Globe',1],kettle:['Kettle',1],mask:['Theater mask',1],hourglass:['Hourglass',1],ship:['Ship in full sail',2],plant2:['Moor plant',1],mirror:['Mirror',1],dollchair:["Doll's chair",1],jar:['Jar of light',1],scope:['Telescope',2],barrels:['Barrels',2],hammock:['Hammock',3],bed:['Bed',3],desk:['Writing desk',3],fossil:['Stone fish',2],sacks:['Flour sacks',2],confess:['Old desk',3]};
const size=k=>MACH[k]?[MACH[k].w,1,0]:[DECOR[k][1],DECOR[k][2]||1,DECOR[k][3]||0],nameOf=k=>MACH[k]?MACH[k].n:DECOR[k]?DECOR[k][0]:ITEM[k][0];
const QUAL=['Rough','Plain','Fine','Masterpiece'],QV=[.7,1,1.5,3];
const CALL={
 maker:['Maker','Craft by hand',[['Steady hands','The marks you aim for are 33% wider.'],['Nothing wasted','One hand-made piece in four costs you no materials.']],[['A name for it','Masterpieces come twice as often.'],['Two at a time','Work done plainly goes twice as fast.']]],
 engineer:['Engineer','Machines and layout',[['Well oiled','Machines run 20% faster.'],['Long weights','One winding lasts twice as long.']],[['Good company','Machines that help each other run 50% faster, not 25%.'],['Spare parts','Machines and upgrades cost 33% less.']]],
 merchant:['Merchant','Deals and orders',[['A straight face','Everything sells for 15% more.'],['Word gets round','33% more customers come in.']],[['Good terms','Orders pay 50% more.'],['Market friend','The stall pays you the full price.']]],
 neighbor:['Neighbor','People',[['Never empty-handed','People often have something for you when you stop to talk.'],['Mates\' rates','The stall and the forge charge you half.']],[['Many hands','For each friend, machines run 3% faster.'],['Good word','For each friend, things sell for 3% more.']]],
 wanderer:['Wanderer','Roads and finds',[['Long legs','You walk 25% faster.'],['Good eye','One extra from every tree, rock and heap.']],[['Green thumb','Everything you gather grows back twice as fast.'],['Deep pockets','Your bag holds twice as much.']]],
 sleuth:['Sleuth','The mystery',[['Loose ends','Your notes say what is still missing.'],['Curious buyers','People pay 10% more to somebody who listens.']],[['Pattern','Puzzles show one more hint.'],['Old habits','Every clue you note is worth 25 pennies.']]]};
{const T={maker:[['Your mark','What you make by hand sells for twice as much.'],['Teacher\'s hands','The tables make fine work without a drum.']],engineer:[['Clean lines','Machines run 33% faster.'],['Good company','Helpers work 33% faster.']],merchant:[['Second home','Orders come in twice as fast.'],['House style','Fine work sells for 33% more.']],neighbor:[['Open door','50% more customers come in.'],['Shared work','Helpers learn twice as fast.']],wanderer:[['Long arms','Your bag holds twice as much, and rocks give one more.'],['Old roads','Tap a place on the map, and you can go there at once.']],sleuth:[['Second look','You find two more of anything rare.'],['Known name','Mending jobs pay double.']]};for(const k in T)CALL[k].push(T[k])}
const RANK=[0,40,140,420];

let S=null,RND=Math.random;
// ---------- what a number is made of
// EVERY BONUS GOES THROUGH ONE OF THESE. Each gives back the very number the shop works with, and when a page asks (made_), it is written down as well, so the Workshop page can't say anything the shop doesn't do.
// bon: so many times over. plus_: so many more. luck: happens p of the time. n is its name, go where it is changed (work.js knows how to open it), sub a word more, or the parts it is made of
let NOTED=null;
const bon=(n,x,go,sub)=>{if(NOTED&&x!==1)NOTED.push({n,x,go,sub});return x},plus_=(n,v,go)=>{if(NOTED&&v)NOTED.push({n,v,go});return v},luck=(n,p,go)=>{if(NOTED){NOTED.push({n,p,go});return NOTED.hit?NOTED.hit(p):false}return RND()<p};
const made_=(f,hit)=>{const was=NOTED,L=NOTED=[];L.hit=hit;try{return{v:f(),L}}finally{NOTED=was}};
// every way the luck in f can fall: [[what comes of it, how likely], ...]
const odds=f=>{const R=[],run=path=>{const h=[];let p=1;const{v}=made_(f,q=>{q=Math.max(0,Math.min(1,q));const y=path[h.length]||0;h.push(y);p*=y?q:1-q;return!!y});if(p>0)R.push([v,p]);for(let j=path.length;j<h.length;j++)run([...h.slice(0,j),1])};run([]);return R},mean=(f,g=x=>x)=>odds(f).reduce((a,[v,p])=>a+g(v)*p,0);
const START=[['stove',4,0],['bench',1,3],['crate',8,8]];
const newGame=now=>({v:2,pin:null,led:null,hint:{},p:15,bag:{},st:{steel:3,charcoal:2,wood:2,scrap:4},goods:{},put:[...START,['oldcutter',5,3]].map(([k,c,r],i)=>({u:i+1,k,c,r})),u:9,box:[],q:{start:0},notes:[],met:{},rec:['mouse','closer'],tool:{axe:1,pick:1},nodes:{},xp:{},gift:{},call:[],wind:0,want:null,orders:[],stat:{made:0,sold:0,earn:0,hand:0,order:0},part:{},kit:{},help:[],hire:{},best:{},clue:{},truth:{},proj:{},links:0,mend:null,seed:Math.floor(now%1e6)+1,got:[],friend:{},once:{},sale:{},t:now,z:1,at:null,play:0,open:{},letters:null,ext:0,fetched:0});
const n0=(o,k)=>o[k]||0;
// a gift: calling, rank, which of the two. S.both[calling+rank] is there once you have come back for the other one (callings.js)
const G=(c,r,i)=>S.gift[c+r]===i||!!S.both&&S.both[c+r]===1&&S.gift[c+r]!=null;
// what a gift lets you set going: S.abl[k]={u:when it stops, t:when you can do it again}
const gift_=(c,r,i,x,sub)=>{if(!G(c,r,i))return 1;if(NOTED)NOTED.push({n:CALL[c][1+r][i][0],x,go:'call:'+c,sub});return x},giftSay=(c,r,i)=>NOTED&&CALL[c][1+r][i][0];
const going=k=>!!S.abl&&!!S.abl[k]&&clockNow<S.abl[k].u;
// machines put together keep the numbers of the others in j: {l:5,j:[3,1]} is three in one. Counting, prices and power all go by how many there are
const inOne=o=>1+(o.j?o.j.length:0),mostIn=()=>G('engineer',6,0)?6:4,lowL=m=>Math.min(m.l||1,...(m.j||[])),turns=m=>[m.l||1,...(m.j||[])].reduce((a,l)=>a+1+.5*(l-1),0);
const count=k=>{let n=0;for(const o of S.put)if(o.k===k)n+=inOne(o);return n},boxN=k=>S.box.reduce((a,o)=>a+(o.k===k?inOne(o):0),0);
const stow=k=>{S.box.push({u:S.u++,k})};
const isGood=k=>!!ITEM[k]&&ITEM[k][1]==='good';
const PLU={mouse:'wind-up mice',music:'music boxes',sight:'sighting glasses',weather:'weather glasses',watch:'pocket watches',orrery:'table orreries',grand:'grand orreries'},many=(k,n=2)=>n===1?ITEM[k][0].toLowerCase():PLU[k]||(ITEM[k][1]==='good'?ITEM[k][0].toLowerCase()+'s':ITEM[k][0].toLowerCase());
const have=k=>k==='link'?S.links||0:ITEM[k]&&ITEM[k][1]==='kit'?kitN(k):isGood(k)?(S.goods[k]||[0,0,0,0]).reduce((a,b)=>a+b,0):n0(S.st,k)+n0(S.bag,k);
// what each workshop is for, if you have said (style.js): S.sty={shop:'factory',hall:'show'}. One in each room, and never the same in both
const styleOf=z=>S.sty&&S.sty[z],styled=k=>!!S.sty&&(S.sty.shop===k||!!S.hall&&S.sty.hall===k),roomy=n=>styled('store')?Math.round(n*bon(NOTED&&STYLES.store[0],1.5,'style:store')):n;
// three things set near each other (cozy.js): which corners there are, and in which room. Looked at again whenever the room may have changed
const COZY={s:null,old:1,on:{}},cozy=k=>{if(COZY.s!==S||COZY.old){COZY.s=S;COZY.old=0;COZY.on=allCorners()}return COZY.on[k]};
const cap=()=>roomy(plus_('The shop itself',40)+plus_(NOTED&&nOf('crate'),25*count('crate'),'m:crate')+plus_('The great hall',S.hall?60:0)),shelfCap=()=>roomy(plus_('The shop itself',12)+plus_(NOTED&&nOf('shelf'),10*count('shelf'),'m:shelf')+plus_(NOTED&&nOf('cabinet'),30*count('cabinet'),'m:cabinet'));
// two counters: how many of a kind there are, in words
const nOf=k=>{const n=count(k);return n>1?`${n} ${MACH[k].n.toLowerCase().replace(/f$/,'ve')}s`.replace('presss','presses'):MACH[k].n};
const kitN=k=>S.kit&&S.kit[k]?1:0,partsN=()=>{let n=0;for(const k in S.part)if(S.part[k])n++;return n};
// a finish on finished things: beeswax, enamel or engraving. S.fin says what each kind gets from now on, S.finN how many on the shelf have it
const FIN={wax:['Waxed','wax'],enamel:['Enameled','clay'],engrave:['Engraved','steel']},FINFOR={home:'wax',toy:'enamel',time:'engrave',fine:'engrave'};
const finOk=f=>f==='wax'?!!(S.place||S.open.orchard||have('wax')||S.rec.includes('candle')):f==='enamel'?!!S.pump:!!kitN('finesaw');
const finAny=()=>['wax','enamel','engrave'].some(finOk),finOn=(k,f)=>(S.finN&&S.finN[k]&&S.finN[k][f])||0;
// how many on the shelf you made by hand, of each quality: S.byh[k]=[0,2,1,0]. With a gift for it, or Abel to help, those sell for more
const handFade=(k,q,left,was)=>{const b=S.byh&&S.byh[k];if(b&&b[q]&&was)b[q]=Math.min(left,b[q]*left/was)};
const handX=(k,q)=>{const m=(G('maker',3,0)?2:1)*(S.hire.abel?1.5:1),b=S.byh&&S.byh[k],n=S.goods[k]&&S.goods[k][q];return m>1&&b&&n?bon(NOTED&&'Made by your own hand: '+[G('maker',3,0)&&giftSay('maker',3,0),S.hire.abel&&'Abel'].filter(Boolean).join(', '),1+Math.min(1,(b[q]||0)/n)*(m-1),'call:maker',NOTED&&`${Math.min(n,Math.round(b[q]||0))} of the ${n} on the shelf`):1};
const finFade=(k,left,was)=>{const F=S.finN&&S.finN[k];if(!F||!was)return;for(const f in F){F[f]*=left/was;if(!(F[f]>.01))delete F[f]}};
const out1=(k,q)=>{const w=have(k);handFade(k,q,S.goods[k][q]-1,S.goods[k][q]);S.goods[k][q]--;LEDGER.flow(k,0,1);finFade(k,w-1,w)};
function finish(k,keep){const f=S.fin&&S.fin[k];if(!f||!finOk(f))return;const m=FIN[f][1],h=held(m);if(!G('maker',6,0)){if(n0(S.st,m)-1<h){return}S.st[m]--;LEDGER.flow(m,0,1)}S.finN=S.finN||{};const F=S.finN[k]=S.finN[k]||{};F[f]=(F[f]||0)+1}
// what a finish is worth: a little on anything, more where it suits, most where people are asking for it
const finX=k=>{const h=have(k),F=S.finN&&S.finN[k];let x=1;const wf=S.want&&S.want.k===k?S.want.f:0;if(F&&h)for(const f in F){const u=Math.min(1,F[f]/h);x+=u*(FINFOR[ITEM[k][3]]===f?.24:.08);if(wf===f)x*=1+.35*u}return bon(NOTED&&F&&Object.keys(F).map(f=>FIN[f][0]).join(', '),x,'make:'+k,NOTED&&'the finish on those on the shelf')};
const goodsN=()=>GOOD.reduce((a,k)=>a+have(k),0);
const bagCap=()=>(S.cart?70:24)*gift_('wanderer',2,1,2)*gift_('wanderer',3,0,2),bagN=()=>RAW.reduce((a,k)=>a+n0(S.bag,k),0);
const canPay=m=>Object.keys(m).every(k=>have(k)>=m[k]);
function take(k,n,q){if(k==='link'){S.links-=n;LEDGER.flow(k,0,n);return} // for finished things, the plainest go first unless a least quality is asked for
 if(isGood(k)){const g=S.goods[k]||(S.goods[k]=[0,0,0,0]),w=have(k);for(let i=q||0;i<4&&n;i++){const x=Math.min(n,g[i]);handFade(k,i,g[i]-x,g[i]);g[i]-=x;n-=x}LEDGER.flow(k,0,w-have(k));finFade(k,have(k),w);return}
 const a=Math.min(n0(S.st,k),n);S.st[k]=n0(S.st,k)-a;LEDGER.flow(k,0,a);S.bag[k]=n0(S.bag,k)-(n-a)}
const payFor=m=>{for(const k in m)take(k,m[k])};
function give(k,n,q=1){if(k==='link'){S.links=(S.links||0)+n;LEDGER.flow(k,n,0);return n}if(ITEM[k][1]==='kit'){S.kit[k]=1;return 1}if(isGood(k)){(S.goods[k]||(S.goods[k]=[0,0,0,0]))[q]+=n;LEDGER.flow(k,n,0);return n}const r=Math.max(0,Math.min(n,cap()-n0(S.st,k)));S.st[k]=n0(S.st,k)+r;LEDGER.flow(k,r,0);return r}
const unload=()=>{let left=0;for(const k in S.bag){const a=S.bag[k];if(!a)continue;const r=give(k,a);S.bag[k]=a-r;left+=a-r}return left};
const atLeast=(k,q)=>(S.goods[k]||[]).slice(q).reduce((a,b)=>a+b,0);
const outOf=r=>REC[r].of||r,recName=r=>REC[r].n||ITEM[r][0];
const maxMake=r=>{const R=REC[r];let n=1e9;for(const k in R.in)n=Math.min(n,Math.floor(have(k)/R.in[k]));const o=outOf(r);if(o==='link')return n;if(ITEM[o][1]==='kit')return kitN(o)?0:Math.min(1,n);return Math.max(0,Math.min(n,isGood(o)?shelfCap()-goodsN():Math.ceil((cap()-n0(S.st,o))/R.out)))};
const addXp=(c,n)=>{S.xp[c]=n0(S.xp,c)+n*(cozy('read')?1.1:1)};
// how far you have come in a calling. The first three ranks ask only for practice, the next four for something done as well, and after that it goes on (callings.js)
const rank=c=>{const x=n0(S.xp,c);let r=0;while(r<99&&x>=callNeed(c,r+1)&&deedDone(c,r+1))r++;return r};
const friends=()=>Object.keys(S.friend).length;

// making by hand. score 0..1 from the hand work, or null for plain work
function craft(r,score){const R=REC[r],o=outOf(r);if(maxMake(r)<1)return null;
 const free=score!=null?(G('maker',1,1)?.25:0)+(G('maker',7,0)?.5:0):0;if(!(free&&RND()<free))payFor(R.in);
 let n=R.out,q=1;if(score!=null){addXp('maker',isGood(o)?6:2);S.stat.hand++;if(isGood(o)){const m=score>.9?(G('maker',2,0)?.8:.4):0;q=score<.4?0:going('evening')?3:score<.68?1:RND()<m?3:2;if(styled('studio')&&RND()<1/3)n*=2;if(G('maker',4,1)&&RND()<1/3)n*=2}else if(score>.8)n+=Math.max(1,Math.round(R.out*.5))}else if(isGood(o)&&G('maker',4,0)&&RND()<1/3)q=2;
 give(o,n,q);if(isGood(o)){if(score!=null){const B=S.byh=S.byh||{},b=B[o]=B[o]||[0,0,0,0];b[q]+=n}finish(o);LEDGER.made(o,n);if(score!=null)S.best[o]=Math.max(n0(S.best,o),q);S.stat.made++;S.once['made_'+o]=1}return{k:o,n,q}}

// ---------- the shop on its own
const BONUS=.25,linkPct=()=>G('engineer',2,0)?50:25;
const feeds=(a,b)=>{const outs=k=>MACH[k]&&MACH[k].make?MACH[k].make.map(outOf):[],ins=(o)=>{const r=o.rec||(MACH[o.k]&&MACH[o.k].make&&MACH[o.k].make[0]);return r?Object.keys(REC[r].in):[]};return outs(a.k).some(x=>ins(b).includes(x))};
// the back wall is two rows above the floor, -1 and -2, with the windows and the stairs left clear. Some things hang there, and take this much of it: wide, high
const WALL={shelf:[2,1],cuckoo:[1,2],gclock:[1,2],hclock:[1,1],mirror:[1,2],mask:[1,1],lamp:[1,1],fern:[1,2],bird:[1,1],horn:[1,2],owl:[1,1],globe:[1,1],kettle:[1,1],hourglass:[1,2],ship:[2,2],plant2:[1,2],dollchair:[1,1],jar:[1,1],fossil:[2,1],doorcard:[1,1]},PANE=[1,2,7,8,9,10],hung=o=>o.r<0;
const wallFits=(list,k,c,r,u,COLS)=>{const q=WALL[k];if(!q||r>-1||r-q[1]<-3)return false;for(let i=0;i<q[0];i++)for(let j=0;j<q[1];j++){const x=c+i,y=r-j;if(x<0||x>=COLS||PANE.includes(x)||list.some(o=>o.u!==u&&hung(o)&&cellsOf(o).some(p=>p[0]===x&&p[1]===y)))return false}return true};
const cellsOf=o=>{const[w,d]=hung(o)&&WALL[o.k]||size(o.k),s=[];for(let i=0;i<w;i++)for(let j=0;j<d;j++)s.push([o.c+i,o.r-j]);return s};
const zOf=o=>o.z||'shop',inZ=(z,L=S.put)=>L.filter(o=>zOf(o)===z);
const beside=(a,b)=>zOf(a)===zOf(b)&&cellsOf(a).some(([x,y])=>cellsOf(b).some(([X,Y])=>Math.max(Math.abs(x-X),Math.abs(y-Y)/2)<=1));
const linked=m=>!!m.j&&feeds(m,m)||S.put.some(o=>o!==m&&MACH[o.k]&&MACH[o.k].make&&(G('engineer',4,1)||GDX.belt(m)?zOf(o)===zOf(m):beside(o,m))&&(feeds(o,m)||feeds(m,o)));
const turnSay=m=>m.j?`${COUNT[inOne(m)]} in one, numbers ${orWords_([m.l||1,...m.j])}`.replace(/^./,c=>c.toUpperCase()):`Improved to number ${m.l}`;
const speed=m=>bon(NOTED&&turnSay(m),turns(m),NOTED&&'u:'+m.u)*bon('A machine it goes with',linked(m)?1+BONUS*(G('engineer',2,0)?2:1):1,NOTED&&'u:'+m.u,NOTED&&[G('engineer',2,0)&&`25%, doubled by ${giftSay('engineer',2,0)}`,G('engineer',4,1)&&`from anywhere in the room, with ${giftSay('engineer',4,1)}`].filter(Boolean).join(', '))*gift_('engineer',1,0,1.2)*(G('neighbor',2,0)?gift_('neighbor',2,0,1+.03*friends(),NOTED&&`${friends()} friends`):1)*gift_('engineer',3,0,1.33)*bon('Nora, at the tables',m.k==='table'&&S.hire.nora?1.25:1)*bon('Tobin, at the tables',m.k==='table'&&S.tobin?1.25:1)*bon(MACH.bigpress.n,S.put.some(o=>o.k==='bigpress'&&zOf(o)===zOf(m))?2:1,'m:bigpress')*bon(NOTED&&STYLES.factory[0],styleOf(zOf(m))==='factory'?1.25:1,'style:factory')*bon(NOTED&&CORNERS.hours[0],cozy('hours')===zOf(m)?1.05:1,'cozy:hours')*roomHelp(m)*callSpeed(m)*ANX.speed(m)*BX.speed()*GDX.speed(m)*pow();
const recOf=m=>m.rec||MACH[m.k].make[0];
// what turns the machines: the weights, the wind on the roof, the river, or steam
const power=()=>S.power==='river'&&S.river?'river':S.power==='steam'&&count('boiler')&&n0(S.st,'charcoal')>0?'steam':S.vane&&S.power!=='weights'?'wind':'weights';
const powered=()=>power()!=='weights'||S.wind>0||ANX.runsOn();
let clockNow=0;const gustiness=()=>1+.28*Math.sin(clockNow/54e4)+.12*Math.sin(clockNow/17e4);
const pow=()=>{const w=power();return bon(NOTED&&({river:'The river',steam:'Steam',wind:'The wind on the roof'})[w],({river:S.ending==='keep'?2:1.35,steam:1.8,wind:gustiness(),weights:1})[w],'pow',w==='wind'?'it comes and goes':'')};
const roomHelp=m=>{let f=1;const P=NOTED&&[],up=(h,v,w)=>{f+=v;if(P)P.push({n:h.n+', '+w,v,go:'help:'+h.id})};for(const h of S.help){if(knows(h,'tinker')&&zOf(m)==='shop')up(h,.05,'good with machines');for(const[j,p]of inside.get(h)||[])if(j.where===zOf(m)){if(j.do==='carry')up(h,carryV(h)*p,'carrying');if(j.do==='stoke'&&['pot','kiln','muffle','pit'].includes(m.k))up(h,stokeV(h)*p,'stoking the fires')}}return bon('Helpers in the room',f,'',P)};
const windFull=()=>14400*Math.max(1,count('drive'))*(G('engineer',1,1)?2:1);
// what a machine costs, and making one faster, against the plain price
const dearX=()=>gift_('engineer',2,1,.67),upX=()=>dearX()*bon(NOTED&&CORNERS.paper[0],cozy('paper')?.95:1,'cozy:paper');
const upCost=m=>{const M=MACH[m.k],l=lowL(m),f=upX();return{c:Math.round(M.c*1.5*Math.pow(3,l)*f/5)*5,m:G('sleuth',6,1)?{}:{gear:Math.min(120,4*l*l),brass:Math.min(60,3*l)}}};
const buyCost=k=>{const n=count(k)+boxN(k),f=dearX();return Math.round(MACH[k].c*Math.pow(k==='shelf'||k==='crate'?1.5:2.1,k==='crate'?Math.max(0,n-1):n)*f/5)*5};
const fame=()=>bon(NOTED&&fameSay(),1+.09*partsN()+(S.over?.5:0),'','what the shop is known for')*(S.ending==='share'?bon('What you chose at the end',1+.03*friends(),'',NOTED&&`${friends()} friends`):1),fameSay=()=>S.place?`${partsN()} thing${partsN()>1?'s':''} put right here`:S.over?'The great clock, going again':`${partsN()} piece${partsN()>1?'s':''} of the great clock back`,maxL=()=>12+(G('engineer',6,1)?2:0);
const signSay=()=>S.sign==='fine'?'The sign: Fine Work Only':'The sign: Something for Everyone';
const priceOf=(k,q)=>ITEM[k][2]*fame()*bon(NOTED&&signSay(),S.sign==='fine'&&q>1?1.4:S.sign==='many'?.9:1,'sign')*(q>1?gift_('merchant',3,1,1.33):1)*bon(NOTED&&STYLES.studio[0],q>1&&styled('studio')?1.1:1,'style:studio')*bon(NOTED&&CORNERS.odd[0],q>1&&cozy('odd')?1.05:1,'cozy:odd')*bon(NOTED&&CORNERS.audience[0],ITEM[k][3]==='toy'&&cozy('audience')?1.1:1,'cozy:audience')*bon(NOTED&&({0:'Rough work',2:'Fine work',3:'A masterpiece'})[q],QV[q])*finX(k)*handX(k,q)*ANX.price(k)*BX.price(k)*bon('Everybody wants it just now',S.want&&S.want.k===k?G('sleuth',4,0)?2.2:1.6:1,G('sleuth',4,0)?'call:sleuth':'')*callPrice()*gift_('merchant',1,0,1.15)*gift_('sleuth',1,1,1.1)*(G('neighbor',2,1)?gift_('neighbor',2,1,1+.03*friends(),NOTED&&`${friends()} friends`):1);
const custRate=()=>(S.stat.sold<3?1/22:S.stat.sold<12?1/35:1/55)*bon('Things sold so far',1+Math.min(1.6,S.stat.sold/150),'',NOTED&&(S.stat.sold<240?'grows until you have sold 240':'as far as it goes'))*bon(NOTED&&nOf('till'),1+count('till')*.33,'m:till')*bon(NOTED&&STYLES.show[0],styled('show')?1.33:1,'style:show')*bon(NOTED&&CORNERS.tea[0],cozy('tea')?1.05:1,'cozy:tea')*gift_('merchant',1,1,1.33)*bon('The wind is back',S.windback&&!S.place?1.25:1)*bon('People already come here',S.windback&&S.place?1.25:1)*bon(NOTED&&fameSay(),1+.08*partsN())*bon(NOTED&&signSay(),S.sign==='fine'?.75:S.sign==='many'?1.5:1,'sign')*bon(NOTED&&nOf('cabinet'),1+.25*count('cabinet'),'m:cabinet')*gift_('neighbor',3,0,1.5)*bon('Market day',going('market')?4:1,'call:merchant')*bon('Pip, telling everybody',S.hire.pip?1.2:1)*bon('Things built for the village',1+.12*Object.keys(S.proj).length,'',NOTED&&`${Object.keys(S.proj).length} so far, 12% each`)*bon('Roads you have opened',Math.pow(2,n0(S,'roads')))*bon('What you chose at the end',S.ending==='go'?1.4:1)*bon('Your friends in Dwell',S.boon==='share'?1.5:1)*bon('The railway',S.rail==='yes'?1.5:S.rail==='deal'?1.3:1)*ANX.cust()*BX.cust()*GDX.cust();
// what is set aside for your pin and your jobs (aside.js works it out): HOLD how much of each thing, KEEP which finished ones, MAKE how many of a thing are wanted, FOR_[a][b] how much of b is there to make a
let KEEP=[],HOLD={},MAKE={},FOR_={},asideT=0;
// what the machines must leave of a thing. One making something a job still wants may use what is there for that
const held=(k,to)=>{const h=S.hold&&S.hold[k],own=h===1||h===2?Math.floor(cap()*(h===1?.4:.8)):0;if(h===3)return 0;let n=HOLD[k]||0;if(n&&to&&FOR_[to]&&have(to)<(MAKE[to]||0))n-=FOR_[to][k]||0;return Math.max(own,Math.min(cap(),Math.max(0,n-n0(S.bag,k))))};
// whether n of a finished thing can go, plainest first, and still leave every job its share
const spare_=(k,q,n)=>{const g=[...(S.goods[k]||[])],w=g.slice();let m=n;for(let i=q;i<4&&m;i++){const x=Math.min(m,g[i]);g[i]-=x;m-=x}const sum=(a,t)=>a.slice(t).reduce((x,y)=>x+y,0);return!m&&!KEEP.some(r=>r[0]===k&&sum(g,r[2]||0)<sum(w,r[2]||0)&&sum(g,r[2]||0)<KEEP.reduce((a,s)=>a+(s[0]===k&&(s[2]||0)>=(r[2]||0)?s[1]:0),0))};
const canSell=(k,q)=>S.goods[k]&&S.goods[k][q]>0&&spare_(k,q,1);
const buysMore=()=>G('merchant',5,1)&&luck(giftSay('merchant',5,1),1/3,'call:merchant');
function sellOne(){ // somebody comes in and picks one thing, dearest things a little less often
 const L=[];for(const k of GOOD){if(S.sale[k]===0)continue;const g=S.goods[k];if(g)for(let q=0;q<4;q++)if(canSell(k,q))L.push([k,q,(styled('show')?1:1/Math.sqrt(ITEM[k][2]))*(S.want&&S.want.k===k?4:1)*BX.wants(k)])}
 if(!L.length)return 0;let x=RND()*L.reduce((a,l)=>a+l[2],0);for(const[k,q,w]of L){x-=w;if(x<=0){const p=Math.round(priceOf(k,q));out1(k,q);S.p+=p-wages(p);LEDGER.sold(k,1,p,'shop');LEDGER.wage(wages(p));S.stat.sold++;S.stat.earn+=p;addXp('merchant',1+p/40);return[k,q,p]}}return 0}
const wages=p=>G('neighbor',4,1)?0:Math.round(p*.05*Object.keys(S.hire).length);
// how often a helper on testing finds something to put right: one in ten, and the best of them counts
const testers=()=>{let b=0;for(const h of S.help)for(const[j,p]of inside.get(h)||[])if(j.do==='fix')b=Math.max(b,testV(h)*p);return Math.min(.5,b)};
function machQ(k){let q=count('drum')||G('maker',3,1)?2:1;if(NOTED&&q>1)NOTED.push(count('drum')?{n:MACH.drum.n,q:2,go:'m:drum'}:{n:giftSay('maker',3,1),q:2,go:'call:maker'});if(count('arm')){if(NOTED&&n0(S.best,k)>q)NOTED.push({n:MACH.arm.n,q:S.best[k],go:'m:arm'});q=Math.max(q,n0(S.best,k))}if(q<3&&(count('rack')&&luck(MACH.rack.n,.17,'m:rack')||testers()&&luck('A helper who tests',testers(),NOTED&&'help:'+((S.help.find(h=>(inside.get(h)||[]).some(([j])=>j.do==='fix'))||{}).id))))q++;if(q<3&&G('engineer',7,0)&&luck(giftSay('engineer',7,0),.25,'call:engineer'))q++;if(q<3&&G('maker',7,1)&&luck(giftSay('maker',7,1),.125,'call:maker'))q=3;if(q<3&&ANX.finer(k))q++;return q}
// what a job costs a machine: nothing at all, or its materials so many times over
const eats_=(m,o)=>G('engineer',7,1)&&luck(giftSay('engineer',7,1),.2,'call:engineer')||m.k==='table'&&ANX.thrift(o)?0:BX.eats();
// ---------- helpers: small brass people with orders. The first order whose When is true is the one they do
const METAL={brass:['Brass','Steady. Good at everything.',1,1,1],copper:['Copper','Quick, and carries less.',1.45,.75,1],steel:['Steel','Strong, and slow about it.',.8,2,1],silver:['Silver','Clever. Learns three times as fast, and can hold one more order.',1,1,3]};
const HWHEN={always:'Any time',low:'We run low',full:'The shelves fill up',out:'You are out'};
const HDO={fetch:['Fetch',['wood','cut','scrap','river','moor','orchard','any']],buy:['Buy',['stall']],sell:['Sell',['yard']],post:['Fill orders',['office']],carry:['Carry',['shop','hall']],stoke:['Stoke fires',['shop','hall']],fix:['Test and fix',['shop','hall']],with:['Go along',[]]};
const HWHERE={wood:['Hush Wood',['wood','resin']],cut:['Copper Cut',['copper','tin','clay']],scrap:['Scrap ground',['scrap']],river:['The river',['sand']],moor:['Stillmoor',['silver','wool']],orchard:['The Orchard',['wax','oil']],stall:['The stall',['steel','charcoal']],yard:['Coach Yard'],office:['Post office'],shop:['Your shop'],hall:['The great hall'],any:['Wherever',['wood','resin','copper','tin','clay','scrap','sand','silver','wool','wax','oil']]};
const HLV=[0,40,140,360,900,2200],hlv=h=>{let l=0;while(l<5&&h.xp>=HLV[l+1])l++;return l};
const hslots=h=>Math.min(4,1+(h.mem||0)+(h.m==='silver'?1:0));
const canGo=w=>typeof w==='number'?S.help.some(h=>h.id===w):w==='moor'?S.open.moor:w==='orchard'?S.open.orchard:w==='hall'?S.hall:true;
const fetchList=w=>w==='any'?HDO.fetch[1].filter(q=>q!=='any'&&canGo(q)).flatMap(fetchList):HWHERE[w][1].filter(k=>k!=='clay'||S.pump),placeOf=k=>HDO.fetch[1].find(w=>w!=='any'&&canGo(w)&&fetchList(w).includes(k));
const lowest=L=>L.slice().sort((a,b)=>n0(S.st,a)-n0(S.st,b))[0];
// what the stall sells, and for how much each. Not the later villages' two sides: a helper goes to both
const stallSells=()=>[['steel',10],['charcoal',4],['resin',7],['wool',9],['wood',5],['scrap',5],...(S.stat.sold>=40||S.place&&vil().sells?[['sand',5]]:[]),...(S.place&&vil().sells||[])];
// what a helper with this order could bring, what it was told to bring, and what it will bring next: that, or whatever there is least of
const bringList=o=>o.do==='fetch'&&HWHERE[o.where]&&HWHERE[o.where][1]?fetchList(o.where):o.do==='buy'?stallSells().map(b=>b[0]):[];
const toldTo=o=>o.what&&bringList(o).includes(o.what)?o.what:null,anyOf=o=>o.do==='buy'?HWHERE.stall[1]:bringList(o);
const nextUp=o=>toldTo(o)||o.what==='jobs'&&jobShort(bringList(o))||lowest(anyOf(o)),loadOf=(h,o)=>Math.max(1,Math.round(crewLoad(h,o,plus_('To begin with',3)+plus_('Practice',hlv(h),NOTED&&'help:'+h.id))*bon(NOTED&&(METAL[h.m]||METAL.brass)[0]+', as a metal',(METAL[h.m]||METAL.brass)[3]))),perTrip=(h,k,o=h.now)=>{const n=loadOf(h,o);const m=n+(o&&o.do==='fetch'&&G('wanderer',6,0)?plus_(giftSay('wanderer',6,0),3,'call:wanderer'):0);return k==='silver'?Math.ceil(m/3):m};
let youOut=true;
// how fast every helper goes, and what each one does besides: trips are made at this many times the pace of a new brass helper
const crewAll=()=>gift_('engineer',3,1,1.33)*bon(NOTED&&STYLES.store[0],styled('store')?1.2:1,'style:store')*(G('neighbor',7,1)?gift_('neighbor',7,1,1+.04*friends(),NOTED&&`${friends()} friends`):1)*BX.help();
const crewRate=(h,o,by,two,all)=>{const M=METAL[h.m]||METAL.brass,own=crewPace(h,o,by)*bon(NOTED&&two&&TRADE[3][0][1],two?.67:1,'help:'+h.id,'two jobs in hand');f=(all==null?crewAll():all)*bon('Keen',1+.03*n0(h,'keen'),'help:'+h.id,'from the things that happened to it')*own,prac=()=>bon('Practice',1+.2*hlv(h),'help:'+h.id);return IND[o.do]?Math.min(INMOST[o.do],(o.do==='fix'?prac():1)*f):bon(NOTED&&M[0]+', as a metal',M[2])*prac()*bon('A stop at the bakery window',h.habit===1?.92:1,'help:'+h.id)*f};
// what a helper indoors comes to, in words: carrying and stoking get better with practice by themselves, testing through its pace. Its metal and the bakery window only matter on the road
const carryV=h=>.08*(1+.25*hlv(h)),stokeV=h=>.25+.05*hlv(h),testV=h=>.1*[1,2,3][wears(h,'lens')];
const insideSays=(h,o)=>{const p=crewRate(h,o,CREWBY,!!h.also),n=x=>Math.round(x*100);return(o.do==='carry'?`Every machine there runs ${n(carryV(h)*p)}% faster for it just now.`:o.do==='stoke'?`Every machine with a fire in it there runs ${n(stokeV(h)*p)}% faster for it just now.`:`Just now, ${n(Math.min(.5,testV(h)*p))} in 100 things from your tables come out one better for it.`)+(p>=INMOST[o.do]-1e-9?` ${h.n} is as quick as anybody can be indoors, ${COUNT[INMOST[o.do]]} times a new one, so more speed adds nothing here.`:'')};
const crewTwice=()=>G('neighbor',6,0)&&luck(giftSay('neighbor',6,0),.25,'call:neighbor');
const crewLearn=()=>gift_('neighbor',3,1,2)*bon(NOTED&&CORNERS.nap[0],cozy('nap')?1.1:1,'cozy:nap');
const learnX=(h,all)=>bon(NOTED&&(METAL[h.m]||METAL.brass)[0]+', as a metal',(METAL[h.m]||METAL.brass)[4])*(all==null?crewLearn():all)*crewWit(h);
// where every helper is working, looked at again with each tick
let CREWBY={};
const fewer=o=>o.n>0?o.n:20;
function whenOk(o){if(o.what==='jobs'&&!jobShort(bringList(o)))return false;const w=toldTo(o),lim=fewer(o);if(w&&n0(S.st,w)>=cap())return false;if(o.when==='low'&&w)return n0(S.st,w)<lim;if(o.when==='always')return true;if(o.when==='full')return goodsN()>=shelfCap()*.7;if(o.when==='out')return youOut;const L=HWHERE[o.where]&&HWHERE[o.where][1];return L?o.what==='jobs'||Math.min(...(o.do==='buy'?L:fetchList(o.where)).map(k=>n0(S.st,k)))<lim:o.do==='sell'?S.p<200:true}
const helpCost=()=>{const n=S.help.length;return{c:Math.round(900*Math.pow(2.6,n)/50)*50,m:{casting:1+n,gear:12+8*n,spring:6+4*n}}};
// the first of a helper's own orders that fits, or the first few. "Wherever" becomes a real place here
const fitting=(h,n,own)=>{const L=[];for(const o of h.o||[]){if(L.length>=n)break;if(!o||!o.do||!HDO[o.do])continue;if(o.do==='with'){if(own)continue;const q=followOf(o),j=q&&q!==h&&fitting(q,1,1)[0];if(j)L.push({...j,with:q.id});continue}if(!canGo(o.where)||!whenOk(o))continue;if(o.where==='any'){const k=nextUp(o),w=k&&placeOf(k);if(w)L.push({...o,where:w,what:k});continue}L.push(o)}return L};
const IND={carry:1,stoke:1,fix:1},INMOST={carry:3,stoke:3,fix:2},TRIP={fetch:75,buy:60,sell:40,post:90},inside=new WeakMap();
// one trip of a helper's, done: 1 if anything came of it
function errand(h,o,now){const n=loadOf(h,o),bag=wears(h,'satchel');let ok=0;
  if(o.do==='fetch'){const k=nextUp(o);ok=give(k,perTrip(h,k,o));if(ok&&knows(h,'eye'))give(alsoBring(o,k),1)}
  if(o.do==='buy'){const k=nextUp(o),p=(stallSells().find(b=>b[0]===k)||[k,10])[1]*(knows(h,'tongue')?.75:1);const q=Math.min(n,Math.floor(S.p/p));if(q>0&&n0(S.st,k)<cap()){S.p-=Math.ceil(p*q);ok=give(k,q);if(ok&&knows(h,'eye'))give(alsoBring(o,k),1)}}
  if(o.do==='sell'){for(let i=0;i<Math.ceil(n/3*[1,1.5,2][bag]);i++){const k=GOOD.filter(k=>S.sale[k]!==0&&[0,1,2,3].some(q=>canSell(k,q))).pop();if(!k)break;const q=[0,1,2,3].find(i=>canSell(k,i)),p=Math.round(priceOf(k,q)*(knows(h,'tongue')?1:.85));out1(k,q);S.p+=p;S.stat.sold++;S.stat.earn+=p;LEDGER.sold(k,1,p,'help');ok=1}}
  if(o.do==='post'){let m=1+bag;for(let i=0;i<S.orders.length&&m;i++)if(S.orders[i]&&!S.orders[i].t&&spare_(S.orders[i].k,S.orders[i].q||0,orderN(S.orders[i]))&&fillOrder(i,now)){ok=1;m--}}
  return ok?1:0}
function helpTick(dt,now,ev){const f=crewAll(),lr=crewLearn(),by=CREWBY={},jobs=new Map();
 for(const h of S.help){let L=fitting(h,knows(h,'both')?2:1);if(!L.length&&knows(h,'init')){const i=ownIdea();if(i)L=[i]}h.now=L[0]||null;if(L[1])h.also=L[1];else delete h.also;jobs.set(h,L);for(const o of L)(by[IND[o.do]?'in:'+o.where:o.where]||(by[IND[o.do]?'in:'+o.where:o.where]=[])).push(h)}
 for(const h of S.help){const L=jobs.get(h),lrn=learnX(h,lr),slow=L.length>1?.67:1;LEDGER.who='h'+h.id;crewOwn(h,dt);if(!L.length){h.xp+=dt/400*lrn;inside.delete(h);continue}
  const rate=[];L.forEach((o,i)=>{const v=crewRate(h,o,by,L.length>1,f);if(IND[o.do]){rate.push([o,v]);h.xp+=dt/150*lrn*slow;return}
   const p=i?'pr2':'pr';h[p]=n0(h,p)+dt*v/TRIP[o.do];if(!i)TRIPV.set(h,v);
   for(let m=0;h[p]>=1&&m<9;m++){const ok=errand(h,o,now);if(!ok){h[p]=0;h.xp+=.2;break}h[p]-=1;LEDGER.trip(h.id);if(crewTwice())errand(h,o,now);h.trips=n0(h,'trips')+1;if(G('sleuth',7,1)&&h.trips%25===0)crewFinds(h);h.xp+=2*lrn;if(h.trips===25&&!h.habit&&!h.cured)h.ask=1;if(knows(h,'finds')&&h.trips%[30,20,15][wears(h,'lens')]===0)crewFinds(h)}});
  if(rate.length)inside.set(h,rate);else inside.delete(h)}LEDGER.who='you'}
function tick(dt,now,ev){ // dt in seconds
 S.play+=0;clockNow=now;if((asideT+=dt)>=60){asideT=0;keepBack();if(G('merchant',5,0))postAll(now)}LEDGER.tick(dt);const on=powered(),pw=power();if(S.wind>0&&pw==='weights')S.wind=Math.max(0,S.wind-dt);if(pw==='steam'){S.fire=n0(S,'fire')+dt/45;while(S.fire>=1){S.fire--;if(n0(S.st,'charcoal')>0)LEDGER.by('fire',()=>LEDGER.flow('charcoal',0,1));S.st.charcoal=Math.max(0,n0(S.st,'charcoal')-1)}}
 const lim=cap();
 for(const m of S.put){const M=MACH[m.k];if(!M||!M.make)continue;LEDGER.who=m.u;const idle=why=>LEDGER.mach(m.u,dt,why);if(m.off){idle('off');continue}const r=jobOf(m);if(!r){idle('off');m.why='card';m.kept=0;continue}if(m.why==='card')m.why='';const R=REC[r],o=outOf(r);
  // several in one: each of them has its own work in hand (the others' is in q), so that they do just what they did apart
  const all=inOne(m),L=turns(m),run=speed(m)/L;for(let i=0;i<all;i++){const w=i?(m.q=m.q||[])[i-1]||(m.q[i-1]={busy:0,pr:0}):m,l=i?m.j[i-1]:m.l||1,part=dt/all,stop=(why,kept,what)=>{if(!i){m.why=why;m.kept=kept;if(m.hot)m.hot=0}LEDGER.mach(m.u,part,what)};
  if(!w.busy){if(!on){stop('wind',m.kept,'wind');continue}if(!GDX.full(m)&&(isGood(o)?goodsN()>=shelfCap():o!=='link'&&n0(S.st,o)>=Math.min(lim,m.max||lim))){stop('full',m.kept,'full');continue}
   const miss=Object.keys(R.in).find(k=>n0(S.st,k)<R.in[k]);if(miss){stop(miss,0,miss);NIGHT.idle(m,r,miss,part*run*(1+.5*(l-1)));continue}const kp=Object.keys(R.in).find(k=>n0(S.st,k)-R.in[k]<held(k,o));if(kp){stop(kp,1,'kept:'+kp);NIGHT.idle(m,r,kp,part*run*(1+.5*(l-1)));continue}{const e=eats_(m,o);if(e)for(const k in R.in){const n=e>1?Math.min(n0(S.st,k),R.in[k]*e):GDX.uses(m,k,R.in[k]);S.st[k]-=n;LEDGER.flow(k,0,n)}}w.busy=r;w.pr=0;if(!i)m.why=''}
  if(!on){stop('wind',m.kept,'wind');continue}LEDGER.mach(m.u,part,'');if(m.gd&&!i)m.hot=Math.min(9e3,n0(m,'hot')+dt);w.pr+=dt*run*(1+.5*(l-1))/REC[w.busy].t;
  if(w.pr>=1){const b=w.busy,oo=outOf(b);{const q=isGood(oo)?Math.min(3,machQ(oo)+GDX.better(m)):1,n=GDX.done(m,b,oo,q);give(oo,n===false?REC[b].out:n,q)}if(isGood(oo)){finish(oo,1);LEDGER.made(oo,REC[b].out);S.stat.made++;S.once['made_'+oo]=1}m.n=n0(m,'n')+REC[b].out;LEDGER.mach(m.u,0,'',REC[b].out);addXp('engineer',isGood(oo)?1:.25);w.busy=0;w.pr=0}}}
 LEDGER.who='you';helpTick(dt,now,ev);ANX.tick(dt,now);BX.tick(dt,now);
 S.cust=n0(S,'cust')+dt*custRate();while(S.cust>=1){S.cust-=1;const s=LEDGER.by('shop',()=>{const s=sellOne();if(s&&buysMore())sellOne();return s});LEDGER.look(!!s);if(ev)ev(s||null)}
 if(!S.want||now>S.want.t){const K=GOOD.filter(k=>S.rec.includes(k)&&(!S.want||S.want.k!==k)),any=()=>K[Math.floor(RND()*K.length)]||'mouse';S.want={k:G('sleuth',4,0)&&K.includes(S.next)?S.next:any(),t:now+20*60e3};if(G('sleuth',4,0)){const L=GOOD.filter(k=>S.rec.includes(k)&&k!==S.want.k);S.next=L[Math.floor(RND()*L.length)]}if(finAny()&&RND()<.5){const F=Object.keys(FIN).filter(finOk);S.want.f=F[Math.floor(RND()*F.length)]}}}
function away(now){ // what happened while you were out: up to 8 hours
 const gone=Math.max(0,(now-S.t)/1000),most=S.over?168:partsN()>=5?72:partsN()>=2?24:8,lim=Math.min(gone,most*3600);if(gone<60){S.t=now;return null}
 const p=S.p,sold=S.stat.sold,made=S.stat.made,ran=power()!=='weights'?lim:Math.min(lim,S.wind);let left=lim;const st=lim>9*3600?20:lim>3600?6:2;youOut=true;playing_=false;NIGHT.start();while(left>0){const s=Math.min(st,left);tick(s,S.t+(lim-left)*1000,null);NIGHT.tick(s);left-=st}playing_=true;const night=NIGHT.end();
 S.t=now;S.want&&(S.want.t=Math.max(S.want.t,now+5*60e3));const step=gone>=7200&&G('neighbor',6,1)?LEDGER.by('door',doorstep):null;return{gone,p:S.p-p,sold:S.stat.sold-sold,made:S.stat.made-made-night.tup,ran,...night,...(step?{step}:{})}}

// ---------- orders by post
const WHO=['A school in Lower Marrow','The harbor master at Saltry','Mrs. Quill, who has written before','A hotel with forty rooms','A man who signs himself "Punctual"','The widow Ansty, by return','A toy shop on the coast','The night porter, Hollin Station','A baker who has heard about Bettany\'s','Two brothers who share one clock'];
function newOrder(now){const K=GOOD.filter(k=>S.rec.includes(k)&&k!=='grand'&&(S.once['made_'+k]||k==='mouse'||k==='closer'));const k=K[Math.floor(RND()*K.length)],v=ITEM[k][2],n=v<30?3+Math.floor(RND()*4):v<100?2+Math.floor(RND()*3):1+Math.floor(RND()*2),q=RND()<.3?2:0,big=S.over?6:S.rail==='yes'?3:S.rail==='deal'?2:1,N=n*big,pay=Math.round(v*N*(q?2.3:1.6)*fame()*(G('sleuth',5,0)&&RND()<1/3?2:1)/5)*5,x=RND(),bonus=x<.3?['steel',4]:x<.5?['glass',2]:x<.65?['wool',3]:null;return{k,n:N,q,pay,bonus,who:WHO[Math.floor(RND()*WHO.length)],t:0}}
// with a gift for it, one letter in three has more money in it than it says at first, and a house account lets you send one fewer
const orderN=o=>Math.max(1,o.n-(G('merchant',7,1)?1:0));
function orders(now){const most=G('merchant',4,0)?4:3;while(S.orders.length<most)S.orders.push(newOrder(now));if(S.orders.length>most)S.orders.length=most;S.orders=S.orders.map(o=>o.t&&now>=o.t?newOrder(now):o);return S.orders}
const orderPay=o=>Math.round(o.pay*orderX()),orderX=()=>gift_('merchant',2,0,1.5)*bon(NOTED&&STYLES.post[0],styled('post')?1.4:1,'style:post')*bon(NOTED&&CORNERS.far[0],cozy('far')?1.05:1,'cozy:far'),orderWait=()=>8*gift_('merchant',3,0,.5)*bon(NOTED&&STYLES.post[0],styled('post')?.5:1,'style:post');
function fillOrder(i,now){const o=S.orders[i];const n=o&&orderN(o);if(!o||o.t||atLeast(o.k,o.q)<n)return 0;LEDGER.by('post',()=>take(o.k,n,o.q));const p=orderPay(o);S.p+=p;S.stat.earn+=p;S.stat.order++;LEDGER.sold(o.k,n,p,'post');if(o.bonus)give(...o.bonus);addXp('merchant',8);S.orders[i]={...o,t:now+orderWait()*60e3};return p}

// ---------- keeping a game
const saneInt=(x,d=0)=>Number.isFinite(x)?x:d;
function loadGame(d,now){if(d&&d.other&&typeof d.other==='object'){d.others={[d.other.place||'town']:d.other};delete d.other}
 if(d&&d.others&&typeof d.others==='object'){const O=d.others,R={};delete d.others;const r=loadGame(d,now);for(const p in O)if(O[p]&&typeof O[p]==='object'&&p!=='__proto__'&&p!==(r.place||'town')){delete O[p].others;delete O[p].other;R[p]=loadGame(O[p],now)}r.others=R;return r}const f=newGame(now);if(!d||typeof d!=='object')return f;
 if(d.v===1){ // the first walk: keep the finds and where they stood
  const ok=(Array.isArray(d.got)?d.got:[]).filter(k=>DECOR[k]);f.got=ok;for(const k of ok){const a=d.put&&d.put[k];if(Array.isArray(a)&&a.every(Number.isInteger))f.put.push({u:f.u++,k,c:a[0],r:a[1]});else f.box.push({u:f.u++,k})}f.put=settle(f);return f}
 if(d.v!==2)return f;const o={...f};for(const k in f)if(k in d&&d[k]!=null&&(f[k]===null||typeof d[k]===typeof f[k]&&Array.isArray(d[k])===Array.isArray(f[k])))o[k]=d[k];for(const k in d)if(!(k in f)&&k!=='__proto__')o[k]=d[k];if(o.windback)o.part.bob=1;if(o.q&&o.q.start==='done'&&!o.rec.includes('timer'))o.rec.push('timer');if(o.part.bob&&!o.rec.includes('mantel'))o.rec.push('mantel');if(o.pump&&!o.rec.includes('dial'))o.rec.push('dial');if(!o.open)o.open={};if(!d.hint&&o.q.start==='done')o.hint={over:1};if(o.pin&&typeof o.pin.id!=='string')o.pin=null;o.led=LEDGER.read(o.led);if(o.want&&!ITEM[o.want.k])o.want=null;
 for(const b of['bag','st'])for(const k in o[b])if(!ITEM[k]||!(o[b][k]>0))delete o[b][k];for(const k in o.goods)if(!ITEM[k]||!Array.isArray(o.goods[k]))delete o.goods[k];else o.goods[k]=[0,1,2,3].map(i=>Math.max(0,saneInt(o.goods[k][i])));
 if(o.byh){const B={};if(typeof o.byh==='object')for(const k in o.byh)if(ITEM[k]&&Array.isArray(o.byh[k]))B[k]=[0,1,2,3].map(i=>Math.max(0,saneInt(o.byh[k][i])));o.byh=B}
 o.p=Math.max(0,saneInt(o.p,15));o.wind=saneInt(o.wind);roomsSane(o);bigSane(o);gadSane(o);o.t=Math.min(saneInt(o.t,now),now);o.put=settle(o);laySane(o);lookSane(o);styleSane(o);o.help=crewSane(o.help);return o}
// how big the room is, in squares: across, down. The shop can be built bigger three times
const EXT=[{d:[9,11]},{d:[9,14],n:'Move the front wall',c:500,m:{wood:24,steel:6},t:'Three more rows of floor. Everything stays where you put it.'},{d:[9,17],n:'Move the front wall again',c:30000,m:{wood:80,steel:20,glass:6},t:'Three more rows, and a longer walk to the door. Everything stays where you put it.'},{d:[13,17],n:'Knock through to next door',c:500000,m:{wood:120,steel:40,casting:6},t:'A whole new strip down the right-hand side. Everything stays where you put it.'}];
const extN=(s=S)=>Math.max(0,Math.min(3,Math.floor(+(s&&s.ext)||0))),dimOf=(z,s=S)=>z==='hall'?EXT[0].d:isRm(z)?RDIM:EXT[extN(s)].d;
// a back room (the third number) keeps the middle of its back wall, and the floor in front of it, for the great thing it is for
function fits(list,k,c,r,u,[COLS,ROWS,RM]=dimOf('shop')){if(r<0)return wallFits(list,k,c,r,u,RM?1:COLS);const[w,d,flat]=size(k);for(let i=0;i<w;i++)for(let j=0;j<d;j++){const x=c+i,y=r-j;if(x<0||x>=COLS||y<0||y>=ROWS)return false;if(!flat&&y===ROWS-1&&x>2&&x<6||RM&&(y<2&&x>1&&x<7||!flat&&y===2&&x>2&&x<6))return false;for(const o of list)if(o.u!==u&&!!size(o.k)[2]===!!flat&&cellsOf(o).some(q=>q[0]===x&&q[1]===y))return false}return true}
const joinSane=p=>{if('q'in p&&!(p.j&&Array.isArray(p.q)&&p.q.length<6&&p.q.every(w=>w&&(!w.busy||REC[w.busy])&&w.pr>=0)))delete p.q;if(!('j'in p))return;const j=(Array.isArray(p.j)?p.j:[]).filter(l=>Number.isInteger(l)&&l>0&&l<15).slice(0,5);if(j.length&&MACH[p.k])p.j=j;else delete p.j};
function settle(o){for(const p of[...(o.put||[]),...(o.box||[])])if(p)joinSane(p);const L=[];for(const p of o.put||[]){if(!p||!(MACH[p.k]||DECOR[p.k]))continue;if(Number.isInteger(p.c)&&Number.isInteger(p.r)&&fits(L.filter(q=>zOf(q)===zOf(p)),p.k,p.c,p.r,p.u,dimOf(zOf(p),o)))L.push(p);else{delete p.z;o.box.push(p)}}o.box=o.box.filter(p=>p&&(MACH[p.k]||DECOR[p.k]));for(const[k]of START)if(k!=='crate'&&!L.some(p=>p.k===k)&&!o.box.some(p=>p.k===k))o.box.push({u:o.u++,k});return L}
if(typeof module!=='undefined')module.exports={ITEM,RAW,PART,GOOD,REC,MACH,DECOR,CALL,newGame,loadGame,craft,tick,away,orders,fillOrder,give,take,have,maxMake,buyCost,upCost,payFor,canPay,fits,priceOf,custRate,cap,shelfCap,goodsN,windFull,addXp,partsN,helpCost,power,speed,machQ,get S(){return S},set S(v){S=v},set rnd(f){RND=f}};
