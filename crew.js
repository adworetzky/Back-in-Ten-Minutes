// Dwell: how helpers grow. What there is to learn, what can be fitted to one, and what that comes to. No page code in here: the time you're away runs on this too.
// on a helper: h.sk[tier]=0 or 1, which of the two it learned; h.fit={back,feet,head} what it wears, with 'f' on the end for a fine one; h.told stories told; h.own its own clock
const HGR=[0,40,140,360,900,2200,7000,18000,45000,90000],hgr=h=>{let l=0;while(l<9&&h.xp>=HGR[l+1])l++;return l};
// one row for each skill from the second on: two things, and it learns one of them. The other can be had later, for a price
const TRADE=[
 [['quick','Quick feet','Does everything 25% faster.'],['strong','Strong back','Brings two more things on every trip.']],
 [['eye','Sharp eyes','When it fetches or buys, it also brings one of something else.'],['tongue','Quick tongue','Buys for 25% less, and sells for the full price.']],
 [['mate','Good company','Goes 33% faster beside another helper, and so do they.'],['lone','Likes its own company','Goes 50% faster when no other helper is there.']],
 [['both','Two things at once','Does two of its orders together, each 33% slower.'],['init','Ideas of its own','When none of its orders fit, it fetches what the shop has least of.']],
 [['owl','Works by lamplight','Goes 33% faster while you are away from the game.'],['lark','Likes to be watched','Goes three times as fast while you are playing.']],
 [['finds','Deep pockets','Every thirtieth trip, it brings home something it found.'],['tinker','Good with machines','Machines in your shop run 5% faster, whatever it is doing.']],
 [['teach','Shows the others','All the other helpers learn 50% faster.'],['lead','Goes first','Helpers told to go along with it go 50% faster.']],
 [['walk','Knows every road','Learns the first thing it passed over: quick feet and a strong back.'],['folk','Knows everybody','Learns the third thing it passed over, and is quick alone or in company.']]];
const kept_=new WeakMap(),learned=h=>{const g=hgr(h),c=kept_.get(h);if(c&&c[0]===h.sk&&c[1]===g)return c[2];const L=new Set();(h.sk||[]).forEach((c,i)=>{if(TRADE[i]&&(c===0||c===1)&&i<hgr(h))L.add(TRADE[i][c][0])});if(L.has('walk')){L.add('quick');L.add('strong')}if(L.has('folk')){L.add('mate');L.add('lone')}kept_.set(h,[h.sk,g,L]);return L};
const knows=(h,k)=>!!(h.sk&&h.sk.length)&&learned(h).has(k);
// the first skill it has earned and not yet chosen, or -1
const toLearn=h=>{for(let i=0;i<Math.min(TRADE.length,hgr(h));i++)if(!h.sk||h.sk[i]!==0&&h.sk[i]!==1)return i;return-1},RETHINK=[300,900,2500,7000,18000,40000,80000,150000];
// things you make at the bench and fit to one helper: a place for each, and a fine one does more
const FITS={back:'On its back',feet:'On its feet',head:'On its head'};
const FIT={
 basket:{at:'back',n:'Big basket',m:{wood:12,wool:4,brass:4},g:['saw','wind'],d:['Two more things every trip.','Three more things every trip.']},
 satchel:{at:'back',n:'Post bag',m:{wool:8,brass:6,spring:2},g:['wind','fit'],d:['Fills two orders a trip, and sells 50% more.','Fills three orders a trip, and sells twice as much.']},
 tools:{at:'back',n:'Tool roll',m:{wool:4,steel:8,gear:6},g:['cut','fit'],d:['Does 50% more in the workshop.','Does 75% more in the workshop.']},
 heels:{at:'feet',n:'Sprung heels',m:{spring:12,steel:6},g:['wind','beat'],d:['17% faster on the road.','25% faster on the road.']},
 boots:{at:'feet',n:'Nailed boots',m:{steel:10,resin:4},g:['beat','fit'],d:['Brings 50% more from Copper Cut and Stillmoor.','Brings 75% more from Copper Cut and Stillmoor.']},
 lamp:{at:'head',n:'Head lamp',m:{glass:3,brass:6,oil:2},g:['heat','fit'],d:['17% faster while you are away.','25% faster while you are away.']},
 lens:{at:'head',n:'Eye glass',m:{glass:4,silver:1,brass:2},g:['cut','fit'],d:['Finds twice as many faults when it tests. Deep pockets fill every 20 trips, not 30.','Finds three times as many faults when it tests. Deep pockets fill every 15 trips, not 30.']},
 cap:{at:'head',n:'Thinking cap',m:{wool:6,gear:4},g:['wind','cut'],d:['Learns 25% faster.','Learns 50% faster.']}};
// what a helper wears of a kind: 0 nothing, 1 a plain one, 2 a fine one
const wears=(h,k)=>{const f=h.fit&&FIT[k]&&h.fit[FIT[k].at];return f===k?1:f===k+'f'?2:0},fitOf=(h,p)=>{const f=h.fit&&h.fit[p];if(typeof f!=='string')return null;const fine=!FIT[f]&&/f$/.test(f),k=fine?f.slice(0,-1):f;return FIT[k]&&FIT[k].at===p?[k,fine?1:0]:null};
let playing_=true;
const followOf=o=>o&&o.do==='with'?S.help.find(q=>q.id===o.where):null;
// how much faster than its metal and its practice: what it learned, what it wears, and who is with it
function crewPace(h,o,by){let f=1;const at='help:'+h.id,sk=(k,x,s)=>{f*=bon(NOTED&&skillN(k),x,at,s)},fit=(k,L)=>{f*=bon(NOTED&&FIT[k].n,L[wears(h,k)],at)},K=learned(h),n=by[IND[o.do]?'in:'+o.where:o.where]||[],others=n.filter(q=>q!==h);if(K.has('quick'))sk('quick',1.25);if(others.some(q=>knows(q,'mate'))||others.length&&K.has('mate'))sk('mate',1.33);if(!others.length&&K.has('lone'))sk('lone',1.5);if(!playing_&&K.has('owl'))sk('owl',1.33,'while you are out');if(playing_&&K.has('lark'))sk('lark',3,'while you are here');
 if(!IND[o.do])fit('heels',[1,1.17,1.25]);if(!playing_)fit('lamp',[1,1.17,1.25]);if(o.with){const l=S.help.find(q=>q.id===o.with);f*=bon(NOTED&&l&&'Goes along with '+l.n,l&&knows(l,'lead')?1.5:1.15,at)}if(IND[o.do])fit('tools',[1,1.5,1.75]);if(S.help.some(q=>q.own))f*=bon('Helpers who have made a clock',1+.04*S.help.filter(q=>q.own).length);return f}
const skillN=k=>{for(const T of TRADE)for(const t of T)if(t[0]===k)return t[1]};
// how fast it learns
const crewWit=h=>bon(FIT.cap.n,[1,1.25,1.5][wears(h,'cap')],NOTED&&'help:'+h.id)*bon(NOTED&&skillN('teach'),S.help.some(q=>q!==h&&knows(q,'teach'))?1.5:1,'','another helper does');
// how much it brings
const crewLoad=(h,o,n)=>{const at=NOTED&&'help:'+h.id;n+=plus_(NOTED&&skillN('strong'),knows(h,'strong')?2:0,at)+plus_(FIT.basket.n,[0,2,3][wears(h,'basket')],at);if(o&&(o.where==='cut'||o.where==='moor')&&o.do==='fetch')n*=bon(FIT.boots.n,[1,1.5,1.75][wears(h,'boots')],at);return n};
// what sharp eyes bring besides: something else from there, or for a place with only one thing, a part somebody dropped
const alsoBring=(o,k)=>{const L=(o.do==='buy'?HWHERE.stall[1]:bringList(o)).filter(q=>q!==k);return L.length?lowest(L):{scrap:'gear',river:S.pump?'clay':'scrap',wood:'resin'}[o.where]||'scrap'};
// what turns up in deep pockets
const FOUND=[['silver',2,'a silver spoon, bent'],['casting',1,'a casting nobody had missed'],['dial',1,'an enamel dial with no numbers'],['oil',3,'half a bottle of clock oil'],['glass',2,'a watch glass, in a glove'],['spring',8,'a tin of springs'],['wool',4,'a mitten. Then the other one'],['p',0,'a purse, with nobody to give it back to']];
function crewFinds(h){const L=FOUND[Math.floor(RND()*FOUND.length)],v=Math.round((60+40*hgr(h))*fame());if(L[0]==='p')S.p+=v;else give(L[0],L[1]);h.found=L[2];h.nf=n0(h,'nf')+1}
// where a helper with ideas of its own would go, if nothing it was told to do can be done
const ownIdea=()=>{let b=null,bn=1e9;for(const w of HDO.fetch[1])if(w!=='any'&&canGo(w))for(const k of fetchList(w)){const n=n0(S.st,k);if(n<bn&&n<cap()){bn=n;b={when:'always',do:'fetch',where:w,what:k,own:1}}}return b};
// what a job or the pin still wants of the things in a list, the most wanted first
const jobShort=L=>{let b=null,bn=0;for(const k of L){const n=(HOLD[k]||0)-n0(S.st,k)-n0(S.bag,k);if(n>bn){bn=n;b=k}}return b};
// a helper that has learned everything makes one small thing of its own every few hours, and puts it on the shelf
function crewOwn(h,dt){if(!h.own)return;h.op=n0(h,'op')+dt/14400;if(h.op<1)return;h.op=0;if(goodsN()>=shelfCap())return;const K=GOOD.filter(k=>S.rec.includes(k)&&ITEM[k][2]<=ITEM.mantel[2]);give(K[Math.floor(RND()*K.length)]||'mouse',1,3);h.made=n0(h,'made')+1}
// a saved helper that isn't quite right is put right, and never lost
const crewSane=L=>(Array.isArray(L)?L:[]).filter(h=>h&&typeof h==='object').slice(0,8).map(h=>{if(!Number.isFinite(h.xp)||h.xp<0)h.xp=0;if(!Object.hasOwn(METAL,h.m))h.m='brass';if(h.o&&!Array.isArray(h.o))h.o=[];if('sk'in h)h.sk=Array.isArray(h.sk)?h.sk.slice(0,TRADE.length).map(c=>c===0||c===1?c:null):[];if('fit'in h&&(!h.fit||typeof h.fit!=='object'||Array.isArray(h.fit)))h.fit={};for(const p in h.fit||{})if(!fitOf(h,p))delete h.fit[p];return h});
// helpers who have made a clock of their own write to the new ones, in whatever village
const headStart=()=>{let n=S.help.filter(h=>h.own).length;for(const p in S.others||{})n+=((S.others[p]||{}).help||[]).filter(h=>h&&h.own).length;return Math.min(2200,360*n)};
// how fast its last trip was going, for its page
const tripV=h=>TRIPV.get(h)||1,TRIPV=new WeakMap();let crewNews=()=>{},crewSeen=()=>{};
// how many of a part you have made, worn or not
const fitN=k=>n0(S.fits||{},k)+n0(S.fits||{},k+'f')+S.help.filter(h=>wears(h,k)).length;
