// Dwell: callings, the long way up. The first three ranks and their gifts are in sim.js, and ask only for practice.
// Ranks 4 to 7 each ask for something done as well, and bring two more gifts to choose from. From rank 8 on, each rank brings back one gift you passed over.
// S.deed[calling+rank] is kept once a thing is done, whether the practice is there yet or not. S.both: see G in sim.js. S.abl: what you set going, and when you can again.
{const T={
 maker:[[['Plain but good','One in three things you make plainly comes out fine.'],['Two from one','One in three things you finish by hand turns out to be two.']],
  [['A good evening','Once every four hours: for fifteen minutes, all you make by hand with any care is a masterpiece.'],['Show them how','Tables work 25% faster on anything you have made a masterpiece of.']],
  [['Leftovers','Wax, enamel and engraving cost you nothing.'],['A private buyer','Once every six hours, somebody pays six times the price for one masterpiece.']],
  [['Nothing on the floor','Every other hand-made piece costs you no materials.'],['They have been watching','One in eight things the tables make is a masterpiece.']]],
 engineer:[[['Something else, then','A table or a foundry pot that has to wait makes the best other thing it can, at full pace.'],['Line shaft','Machines help each other from anywhere in the room, not only side by side.']],
  [['Flat out','Once every three hours, everything runs twice as fast for ten minutes.'],['Night shift','Machines run 25% faster while you are away.']],
  [['Six in one','You can put up to six machines of a kind into one.'],['Past the mark','Every machine can be improved two numbers further.']],
  [['Close fit','One in four things the tables make comes out one better.'],['No swarf','One job in five costs a machine no materials.']]],
 merchant:[[['A fourth letter','There is always one more order in the post.'],['A word in the right ear','Once an hour, you decide what everybody wants to buy.']],
  [['Goes by itself','Orders send themselves as soon as the things are on the shelf.'],['And one for a friend','One customer in three buys something else as well.']],
  [['Market day','Once every four hours, four times the customers for ten minutes.'],['The whole shelf','Once every two hours, everything rough or plain sells at once, at full price.']],
  [['Name your price','Everything sells for 20% more.'],['House account','Every order can go out one short, for the same money.']]],
 neighbor:[[['Ask around','Once every two hours, people bring you what your jobs are still short of.'],['For the company','Hired hands want no wages.']],
  [['Many shoulders','All you build for the village, the roads and your own walls cost 33% less.'],['Call round','Once every three hours, every friend you have comes and buys something.']],
  [['A second basket','One trip in four, somebody carries another load home for your helper.'],['On the doorstep','When you have been out for two hours, friends have left things for you.']],
  [['Well looked after','Each thing you built for the village makes machines 4% faster.'],['In good company','Each friend you have makes helpers 4% faster.']]],
 wanderer:[[['Straight home','When your bag is full, it empties itself into the stores.'],['The whole patch','Whatever else of the kind stands close by comes in with it.']],
  [['Tuppence digs too','Each time you gather, Tuppence brings two of something else.'],['A long walk','Once every two hours, go a long way for one thing, and bring back a cartful.']],
  [['Shown the way','Helpers who fetch bring three more each trip.'],['Second growth','One time in three, what you gathered is back at once.']],
  [['A practiced hand','You get two more of everything you gather.'],['Something in the roots','One time in six there is a casting, a dial or silver in it too.']]],
 sleuth:[[['An ear to the ground','You know what people will want next, and they pay 2.2 times the price for it.'],['Word of mouth','Things to mend turn up twice as often.']],
  [['Between the lines','One order in three has twice the money in it.'],['The back of the drawer','Once every two hours, look through the old drawers. There is always something.']],
  [['It all adds up','Every clue you have noted makes everything sell for 1% more, up to 40.'],['How it was done','Improving a machine costs only pennies, no gears or brass.']],
  [['Paid in kind','Whoever has something mended leaves castings, silver and glass as well.'],['Nothing hidden','Every helper finds something on every twenty-fifth trip.']]]};
 for(const c in T)CALL[c].push(...T[c])}
const gifts_=(c,r)=>CALL[c][1+r];
// how much practice ranks 4 to 8 ask for, and how much more each one after that. Machines and customers never stop, so for those two it is more each time
const NEED={maker:[800,1500,2400,3500,4500,500],engineer:[900,6000,22000,42000,70000,1.15],merchant:[1200,1e5,8e5,27e5,5e6,1.15],neighbor:[600,900,1200,1450,1700,100],wanderer:[650,950,1300,1700,2100,160],sleuth:[550,750,950,1100,1250,60]};
const callNeed=(c,r)=>r<4?RANK[r]:r<9?NEED[c][r-4]:NEED[c][5]<2?Math.round(NEED[c][4]*Math.pow(NEED[c][5],r-8)/100)*100:NEED[c][4]+(r-8)*NEED[c][5];
// what each of the four asks you to have done: in words, how far you are, and how far it goes
const bestN=q=>Object.values(S.best).filter(v=>v>=q).length,projN=()=>Object.keys(S.proj).length,makersN=()=>S.put.reduce((a,m)=>a+(MACH[m.k]&&MACH[m.k].make?inOne(m):0),0),topL=()=>[...S.put,...S.box].reduce((a,m)=>MACH[m.k]&&MACH[m.k].make?Math.max(a,m.l||1):a,1),pagesN=()=>Object.keys(S.read||{}).length;
const DEED={
 maker:[['Make a masterpiece of three different things, by hand',()=>bestN(3),3],['Make seven different things by hand',()=>bestN(0),7],['Do 300 pieces of work by hand, with care',()=>S.stat.hand,300],['Make a masterpiece of seven different things, by hand',()=>bestN(3),7]],
 engineer:[['Put two machines of a kind into one',()=>[...S.put,...S.box].some(m=>MACH[m.k]&&MACH[m.k].make&&m.j)?1:0,1],['Improve a machine to number 6',topL,6],['Have fourteen machines making things',makersN,14],['Improve a machine to number 8',topL,8]],
 merchant:[['Send eight orders by post',()=>S.stat.order,8],['Have a counter and a glass cabinet in the shop',()=>(count('till')?1:0)+(count('cabinet')?1:0),2],['Send thirty orders by post',()=>S.stat.order,30],['Have one thing on the shelf worth 1,500 pennies',()=>Math.floor(Math.max(0,...GOOD.flatMap(k=>(S.goods[k]||[]).map((n,q)=>n?priceOf(k,q):0)))),1500]],
 neighbor:[['Make ten friends',friends,10],['Build three things for the village, at the notice board',projN,3],['Make fourteen friends',friends,14],['Build five things for the village, at the notice board',projN,5]],
 wanderer:[['Gather from 120 trees, rocks and heaps',()=>n0(S,'fetched'),120],['Get through the three shut gates around the village',()=>['moor','orchard','works'].filter(k=>S.open[k]).length,3],['Gather from 300 trees, rocks and heaps',()=>n0(S,'fetched'),300],['Find ten old things for your shop',()=>S.got.length,10]],
 sleuth:[['Read six pages in the Book',pagesN,6],['Note twenty clues',()=>Object.keys(S.clue).length,20],['Finish ten mending jobs',()=>n0(S,'mendn'),10],['Read twelve pages in the Book',pagesN,12]]};
// in a village you came to later, only the practice is asked for: you have done these things once already
function deedDone(c,r){if(r<4||r>7||S.place)return true;const k=c+r;if(S.deed&&S.deed[k])return true;const D=DEED[c][r-4];if(!(D[1]()>=D[2]))return false;(S.deed=S.deed||{})[k]=1;return true}

// ---------- what is owed to you: a choice of two, or a gift you passed over
const passed=c=>[1,2,3,4,5,6,7].filter(r=>S.gift[c+r]!=null&&!(S.both&&S.both[c+r])),choicesOf=c=>{const n=rank(c);return[1,2,3,4,5,6,7].filter(r=>r<=n&&S.gift[c+r]==null)};
const backN=c=>{const n=rank(c)-7,had=S.both?[1,2,3,4,5,6,7].filter(r=>S.both[c+r]).length:0;return Math.max(0,Math.min(passed(c).length,n-had))};
const owedGift=()=>S.call.some(c=>choicesOf(c).length||backN(c));
// every rank past the last gift is worth a little on everything you sell
const LASTGIFT=14,past_=()=>{let n=0;for(const c of S.call)for(let r=LASTGIFT+1;r<99&&n0(S.xp,c)>=callNeed(c,r);r++)n++;return n};
// how many callings you can have, by how much of the work is done
const mostCalls=()=>partsN()>=5?4:partsN()>=2?3:2;

// ---------- what the gifts do, where sim.js asks
const callSpeed=m=>bon(NOTED&&CALL.engineer[5][0][0],going('push')?2:1,'call:engineer')*(playing_?1:gift_('engineer',5,1,1.25))*(m.k==='table'&&G('maker',5,1)&&S.best[recOf(m)]===3?gift_('maker',5,1,1.25):1)*(G('neighbor',7,0)?gift_('neighbor',7,0,1+.04*projN(),NOTED&&`${projN()} things built, 4% each`):1);
const callPrice=()=>gift_('merchant',7,0,1.2)*(G('sleuth',6,0)?gift_('sleuth',6,0,1+.01*Math.min(40,Object.keys(S.clue).length),'1% for each clue you have noted'):1)*bon('Ranks past the last gift',1+.01*past_(),'call:'+S.call[0],'1% each');
// what a machine starts on: what you told it, or, with a gift for it, the dearest other thing it could start on now
const canStart=(m,r)=>{const o=outOf(r),I=REC[r].in;if(isGood(o)?goodsN()>=shelfCap():n0(S.st,o)>=Math.min(cap(),m.max||cap()))return false;return Object.keys(I).every(k=>n0(S.st,k)>=I[k]&&n0(S.st,k)-I[k]>=held(k,o))};
// asked in the middle of a sum, it is not a part of it
const jobOf=m=>{if(!NOTED)return jobOf_(m);const was=NOTED;NOTED=null;try{return jobOf_(m)}finally{NOTED=was}};
const jobOf_=m=>{const c=BX.card(m);if(c!==undefined)return c;const g=GDX.job(m);if(g)return g;const r=recOf(m),L=MACH[m.k].make;if(L.length<2||!G('engineer',4,0)||m.busy&&!m.j||canStart(m,r))return r;return L.filter(q=>q!==r&&q!=='grand'&&(!isGood(q)||S.rec.includes(q)&&S.sale[q]!==0&&ITEM[q][2]*8>=ITEM[outOf(r)][2])&&canStart(m,q)).sort((a,b)=>ITEM[outOf(b)][2]-ITEM[outOf(a)][2])[0]||r};
const postAll=now=>{orders(now).forEach((o,i)=>{if(!o.t&&spare_(o.k,o.q||0,orderN(o)))fillOrder(i,now)})};
const outThere=()=>[...new Set(fetchList('any'))],lows=(n,L)=>L.slice().sort((a,b)=>n0(S.st,a)-n0(S.st,b)).slice(0,n);
const doorstep=()=>{const L=lows(3,outThere()).map(k=>[k,give(k,Math.ceil((4+friends())/(k==='silver'?3:1)))]).filter(l=>l[1]>0);return L.length?L:null};
const mendGap=()=>2.5*3600e3*(G('sleuth',4,1)?.5:1);
const mendThanks=()=>{addXp('sleuth',6);if(G('sleuth',7,0)){give('casting',2);give('silver',2);give('glass',4)}};
// what comes in besides, once something is gathered. i: which one it was, near: the others of its kind close by
function gatherMore(i,k,near){const room=()=>bagCap()-bagN(),put=(q,n)=>{n=Math.min(n,room());if(n>0)S.bag[q]=n0(S.bag,q)+n;return Math.max(0,n)},said=[];
 if(G('wanderer',4,1))for(const j of near()){const N=NODE[NODES[j][0]],n=put(N.give,Math.round((N.lo+N.hi)/2));if(!n)break;S.nodes[j]=Date.now()+GAME.dbg.backOf(j);S.fetched++;said.push([N.give,n])}
 if(G('wanderer',5,0)){const L=outThere().filter(q=>q!==k&&q!=='silver'),q=L[Math.floor(RND()*L.length)],n=q&&put(q,2);if(n)said.push([q,n])}
 if(G('wanderer',7,1)&&RND()<1/6){const q=['casting','dial','silver'][Math.floor(RND()*3)];if(give(q,1))said.push([q,1])}
 if(G('wanderer',6,1)&&RND()<1/3)delete S.nodes[i];
 if(G('wanderer',4,0)&&room()<=0){unload();if(bagN()<bagCap())UI.toast('Your bag went home by itself.')}
 return said}
// the first word with somebody in five hours is practice, for a neighbor
const metAgain=k=>{const T=S.seen_=S.seen_||{},t=Date.now();if(!(t-n0(T,k)>5*3600e3))return;T[k]=t;addXp('neighbor',3)};
// with many shoulders, what is built for everybody costs less
const civicX=()=>gift_('neighbor',5,0,.67),civic=c=>G('neighbor',5,0)?Math.round(c*civicX()/50)*50:c;
{const cheap=(o,k)=>{const c=o[k];Object.defineProperty(o,k,{get:()=>civic(c),enumerable:true})};for(const k in PROJ)cheap(PROJ[k],'c');for(const r of ROAD)cheap(r,2);for(const e of EXT)if(e.c)cheap(e,'c')}

// ---------- what you can set going. every and last are minutes. pick: what to choose from first. run says what came of it, or nothing if it came to nothing
const ABL={
 evening:{at:['maker',5,0],n:'Start a good evening',every:240,last:15,run:()=>'Nobody is waiting for anything. You put the kettle on and pick up the small file.'},
 buyer:{at:['maker',6,1],n:'Show a masterpiece',every:360,no:'You have no masterpiece to spare just now.',run(){const k=GOOD.filter(k=>canSell(k,3)).sort((a,b)=>priceOf(b,3)-priceOf(a,3))[0];if(!k)return'';const p=Math.round(priceOf(k,3)*6);out1(k,3);earn_(k,1,p);return`Somebody in a long coat turns it over twice, and doesn't ask the price. ${fmt(p)} pennies for one ${ITEM[k][0].toLowerCase()}.`}},
 push:{at:['engineer',5,0],n:'Run everything flat out',every:180,last:10,run:()=>'You take the governor off. The floor hums. It will hold for ten minutes.'},
 ear:{at:['merchant',4,1],n:'Say what people want',every:60,ask:'What should everybody want?',pick:()=>GOOD.filter(k=>S.rec.includes(k)&&k!=='grand').sort((a,b)=>have(b)-have(a)||ITEM[b][2]-ITEM[a][2]),run(k){S.want={k,t:clockNow+45*60e3};return`You mention it once, at the inn. By the time you are home, everybody wants ${ITEM[k][0].toLowerCase()==='orrery'?'an orrery':many(k)}.`}},
 market:{at:['merchant',6,0],n:'Hold a market day',every:240,last:10,run:()=>'You prop the door open and chalk one word on the step. They are already coming.'},
 shelf:{at:['merchant',6,1],n:'Sell the whole shelf',every:120,no:'There is nothing rough or plain on the shelf to sell.',run(){let n=0,p=0;for(const k of GOOD)if(S.sale[k]!==0)for(const q of[0,1])while(canSell(k,q)){const c=Math.round(priceOf(k,q));out1(k,q);earn_(k,1,c);n++;p+=c}return n?`One buyer, one cart. ${n} thing${n>1?'s':''} gone, for ${fmt(p)} pennies.`:''}},
 ask:{at:['neighbor',4,0],n:'Ask around',every:120,run(){const L=[...RAW,...PART].filter(k=>k!=='silver'||S.open.moor||S.place),got=[];for(let i=0;i<3;i++){const k=jobShort(L)||lows(1,outThere())[0];if(!k)break;const n=give(k,Math.min(k==='casting'||k==='dial'||k==='silver'?3+partsN():10+3*partsN(),Math.max(4,(HOLD[k]||0)-have(k))||12));if(!n)break;const w=got.find(g=>g[0]===k);if(w)w[1]+=n;else got.push([k,n])}return got.length?`You only mention it. By the evening there is ${sayList(got)} by the door.`:''},no:'The stores are full. There is nothing anybody could bring.'},
 round:{at:['neighbor',5,1],n:'Call everybody round',every:180,no:'There is nothing on the shelf they could buy.',run(){let n=0;const p=S.p;for(let i=friends();i>0;i--)if(sellOne())n++;return n?`They say they were passing. ${n} of them buy something, ${fmt(S.p-p)} pennies in all.`:''}},
 walk:{at:['wanderer',5,1],n:'Take a long walk',every:120,ask:'What do you want to bring back?',pick:outThere,no:'There is no room for any more of that.',run(k){const n=give(k,Math.ceil((30+10*partsN())/(k==='silver'?4:1)));return n?`You go further than you meant to, and come back with ${sayList([[k,n]])}.`:''}},
 drawers:{at:['sleuth',5,1],n:'Look through the drawers',every:120,run(){const p=Math.round(140*fame()*(1+partsN())*(1+partsN())/2),L=[['gear',10+4*partsN()],['spring',6+2*partsN()],['glass',4+partsN()],['silver',1+Math.ceil(partsN()/2)]],g=L[Math.floor(RND()*L.length)],n=give(...g);S.p+=p;return`${['Under a paper lining','Behind the drawer, not in it','In a tin marked NAILS'][Math.floor(RND()*3)]}: ${fmt(p)} pennies${n?`, and ${sayList([[g[0],n]])}`:''}.`}}};
const sayList=L=>L.map(([k,n])=>`${n} ${n===1?ITEM[k][0].toLowerCase().replace(/s$/,'').replace(/glas$/,'glass'):ITEM[k][0].toLowerCase()}`).join(', ').replace(/, ([^,]*)$/,' and $1');
const earn_=(k,n,p)=>{S.p+=p;S.stat.sold+=n;S.stat.earn+=p;LEDGER.sold(k,n,p,'stall');addXp('merchant',1+p/40)};
const ablOn=k=>G(...ABL[k].at)&&S.call.includes(ABL[k].at[0]),ablWait=k=>Math.max(0,((S.abl&&S.abl[k]||{}).t||0)-Date.now());
Object.assign(ACT,{
 abl(k){if(!ablOn(k)||ablWait(k))return;if(ABL[k].pick){UI.sheet(()=>({t:ABL[k].ask,b:`<div class="tiles s4">${ABL[k].pick().map(q=>btn(`ablgo:${k}:${q}`,`${ic(q,34)}<small>${ITEM[q][0]}<br>${fmt(have(q))}</small>`,'tile')).join('')}</div>`,f:btn('tab:call','Not now','q')}),{});return}ACT.ablgo(k)},
 ablgo(k,q){const A=ABL[k];if(!ablOn(k)||ablWait(k)||A.pick&&!A.pick().includes(q))return;clockNow=Date.now();const s=A.run(q);if(!s){UI.toast(A.no);return}(S.abl=S.abl||{})[k]={u:clockNow+(A.last||0)*60e3,t:clockNow+A.every*60e3};ring(262,.05);keepBack();UI.hud();UI.talk('',pg(s,['Good',()=>{UI.book('call');return undefined}]));GAME.save()},
 gift(c,r,j){if(rank(c)<+r||S.gift[c+r]!=null)return;S.gift[c+r]=+j;COZY.old=1;UI.redraw();GAME.save()},
 giftback(c,r){if(!backN(c)||!passed(c).includes(+r))return;(S.both=S.both||{})[c+r]=1;UI.redraw();GAME.save()},
 regift(c){const p=againCost(c);if(S.p<p)return;S.p-=p;dropGifts(c);UI.redraw();UI.hud();GAME.save()},
 choose(){UI.pick=[];UI.callings(mostCalls())},another(){UI.pick=[...S.call];UI.callings(mostCalls())},recall(){if(S.p<200)return;S.p-=200;UI.pick=[...S.call];UI.callings();UI.hud()},
 cpick(c){const i=UI.pick.indexOf(c);if(i>=0)UI.pick.splice(i,1);else{UI.pick.push(c);if(UI.pick.length>UI.max)UI.pick.shift()}UI.redraw()},
 cdone(){if(UI.pick.length!==UI.max)return;for(const c of S.call)if(!UI.pick.includes(c))dropGifts(c);S.call=[...UI.pick];GAME.step('call');UI.book('call')}});
const dropGifts=c=>{for(const o of[S.gift,S.both||{}])for(let r=1;r<8;r++)delete o[c+r]},againCost=c=>200*Math.max(1,Math.min(7,rank(c)));

// ---------- on the screen
UI.callings=n=>{UI.max=n||Math.max(2,S.call.length);UI.pick=UI.pick||[];UI.sheet(()=>({t:'What are you good at?',b:`<p>${S.call.length?`Pick ${COUNT[UI.max]}. They grow as you do more of them, and each gives you a choice of gifts.`:`Word is getting round, and people want to know what you do. Pick ${COUNT[UI.max]}. Each grows as you do more of it, and brings gifts to choose from. What you have done so far counts.`}</p><div class="pick six">${Object.keys(CALL).map(c=>btn('cpick:'+c,`<b>${CALL[c][0]}</b><br>${CALL[c][1]}${!S.call.length&&rank(c)?'<small>You have made a start.</small>':''}`,UI.pick.includes(c)?'on':'q')).join('')}</div>`,f:btn('cdone','That\'s me','',UI.pick.length!==UI.max)}),{})};
const giftLine=(c,r,i)=>{const g=gifts_(c,r)[i];return`<p><b>${g[0]}.</b> ${g[1]}</p>`};
const nextUp_=c=>{const n=rank(c)+1;if(n>7)return n>LASTGIFT?'Next: everything you sell goes for 1% more.':'Next: one of the gifts you passed over.';if(n<4||deedDone(c,n))return n<4?'':`Next: a choice of two. You have done what it asks, so now it only takes practice.`;const D=DEED[c][n-4],v=Math.min(D[2],D[1]());return`<b>${D[0]}</b>${D[2]>1?`, ${fmt(v)} of ${fmt(D[2])}`:''}.`};
const callCard=c=>{const r=rank(c),x=n0(S.xp,c),a=r?callNeed(c,r):0,b=callNeed(c,r+1),own=[],n=backN(c),ch=choicesOf(c);for(let i=1;i<8;i++)for(const j of[0,1])if(G(c,i,j))own.push([i,j]);
 const A=Object.keys(ABL).filter(k=>ABL[k].at[0]===c&&ablOn(k)).map(k=>{const w=ablWait(k),on=going(k);return btn('abl:'+k,`<b>${ABL[k].n}</b>${w?`<br>${on?`Going, ${clock_((S.abl[k].u-Date.now())/1000)} left`:`Again in ${clock_(w/1000)}`}`:''}`,'',!!w)}).join('');
 const soon=r<7&&!ch.length?`<details><summary>Next choice</summary>${[0,1].map(j=>giftLine(c,r+1,j)).join('')}${r<6?`<p class="tip">${6-r===1?'One more choice':`${COUNT[6-r].replace(/^./,q=>q.toUpperCase())} more choices`} after that. Then, one at a time, the gifts you passed over.</p>`:'<p class="tip">After that, one at a time, the gifts you passed over.</p>'}</details>`:'';
 return`<div class="quest calling"><div class="hd"><h3>${CALL[c][0]}</h3><span>${r?'rank '+r:'just started'}</span></div>${A?`<div class="pick one">${A}</div>`:''}
 ${ch.length?`<p><b>Choose one:</b></p><div class="pick">${gifts_(c,ch[0]).map((q,j)=>btn(`gift:${c}:${ch[0]}:${j}`,`<b>${q[0]}</b><br>${q[1]}`,'q')).join('')}</div>${ch.length>1?`<p class="tip">And ${COUNT[ch.length-1]} more to choose after this.</p>`:''}`
 :n?`<p><b>Take back one you passed over:</b></p><div class="pick">${passed(c).map(i=>{const q=gifts_(c,i)[1-S.gift[c+i]];return btn(`giftback:${c}:${i}`,`<b>${q[0]}</b><br>${q[1]}`,'q')}).join('')}</div>`:''}
 <div class="work"><span>${x>=b?'Enough practice':`${fmt(Math.floor(x))} of ${fmt(b)}`}</span><i style="width:${Math.max(0,Math.min(100,(x-a)/(b-a)*100))}%"></i></div>${nextUp_(c)?`<p>${nextUp_(c)}</p>`:''}${c==='sleuth'&&G('sleuth',4,0)&&S.next?`<p>Soon, everybody will want <b>${many(S.next)}</b>.</p>`:''}
 ${own.length?`<details><summary>What you can do (${own.length})</summary>${own.map(([i,j])=>giftLine(c,i,j)).join('')}${btn('regift:'+c,`Choose these again (${fmt(againCost(c))} pennies)`,'q',S.p<againCost(c))}</details>`:''}${soon}</div>`};
UI._call=()=>S.call.length?`${S.call.length<mostCalls()?`<div class="card"><p><b>You have room for another calling.</b></p>${btn('another','Choose it')}</div>`:''}${S.call.map(callCard).join('')}${btn('recall','Change callings (200 pennies)','q',S.p<200)}`:canCall()?btn('choose','Choose two callings'):'<p>A calling is what you want to be known for, and it brings gifts. Help one of your neighbors, and you can choose two. What you do until then counts towards them.</p>';
// the choice is offered once, a moment after you have helped your first neighbor: by then you have made, gathered, sold and asked about, and know which you like
const canCall=()=>!!(S.call.length||S.once.called||S.place||friends()>0);let offerT=0;
const callOffer=()=>{if(S.call.length||S.once.called||S.place||friends()<1||UI.open){offerT=0;return}if(++offerT<3)return;offerT=0;S.once.called=1;UI.pick=[];UI.callings()};
// a word when there is something to choose, once for each
const callNews=()=>{if(!S||UI.open)return;for(const c in DEED)for(let r=4;r<8;r++)deedDone(c,r);for(const c of S.call){const ch=choicesOf(c),k=c+(ch[0]||(backN(c)?rank(c):0));if(!ch.length&&!backN(c)||S.toldg&&S.toldg[k])continue;(S.toldg=S.toldg||{})[k]=1;UI.toast(`${CALL[c][0]}: a gift to choose, in Notes, under Callings.`);return}};
