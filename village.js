// Dwell: the coach, the villages it goes to, and starting again in each of them with what you know.
const M_LATER=[];
function newVillage(pl,cur){const now=Date.now(),s=newGame(now),V=VIL[pl],T=cur.place?(cur.others||{}).town||cur:cur,n=VORD.indexOf(pl),C=[...T.call].sort((a,b)=>n0(T.xp,b)-n0(T.xp,a)).slice(0,Math.min(2,1+n));
 s.put=s.put.filter(o=>o.k!=='oldcutter');Object.assign(s,{place:pl,p:400+500*n,at:[pl,...V.at],tool:{...T.tool},rec:[...V.rec,'dial'],q:{start:'done'},once:{called:1,ring:1,fromDwell:1},pump:1,boon:T.ending,app:T.app,windback:1,seed:T.seed+5+n*3,why:T.why});s.kit={finesaw:1,...(kitOf(T,'earhorn')?{earhorn:1}:{})};
 for(const c of C){s.call.push(c);s.xp[c]=RANK[3];for(const r of[1,2,3])if(T.gift[c+r]!=null)s.gift[c+r]=T.gift[c+r]}
 if(T.ending==='keep')s.vane=1;if(T.ending==='go')s.p+=2500;Object.assign(s.st,{brass:10+5*n,gear:10+5*n,spring:6+3*n,wood:12});if(V.start)V.start(s);return s}
const kitOf=(s,k)=>s&&s.kit&&s.kit[k],SPECIAL=['warmer','hush'];
// one game is running at a time. the others wait, with their own clocks, until you come back
function travel(to){if((S.place||'town')===to||to!=='town'&&!VIL[to])return;UI.shut(true);GAME.swap=()=>{const cur=S,O_=cur.others||{};delete cur.others;cur.t=Date.now();O_[cur.place||'town']=cur;const oth=O_[to]||newVillage(to,Object.assign({},cur,{others:O_}));delete O_[to];S=oth;S.others=O_;for(const k of['name','coat','mute','nobed','vol','noway','notips','ver','nw'])if(cur[k]!=null)S[k]=cur[k];
  for(const k of SPECIAL)if(cur.rec.includes(k)&&!S.rec.includes(k))S.rec.push(k);
  UI.html=UI.th=UI.fh=null;keepBack();const a=away(Date.now());CREW.clear();if(a&&a.gone>600&&(a.sold||a.made))setTimeout(()=>UI.awayCard(a),900)};GAME.dbg.go(to)}
const COACHLINE=['The driver doesn\'t look round. "Where to?" he says.','"Where to?" says the driver. The horses already seem to know.','"Plenty of room," says the driver. There always is.'];
const coachPage=()=>{const L=[];if(S.place)L.push(['Dwell',()=>{travel('town');return null}]);for(const p of VORD)if(VIL[p]&&p!==S.place&&(VIL[p].open()||vstate(p)))L.push([VIL[p].n+(vstate(p)?'':', for the first time'),()=>{travel(p);return null}]);return pg(turn('coachl',...COACHLINE),...L,['Not today',bye])};
{const f=LOOK.coach;LOOK.coach=()=>{const p=f();if(S.others||S.once.passed)p.o.unshift(['Go somewhere on the coach',coachPage]);return p}}
// the parcel from Dwell, wherever you are
const PARCEL=['"All well. I moved the bench. I moved it back."','"Sold a clock to a man who only wanted the box. Sold him the box."','"Ottoline came in and didn\'t say anything for an hour. Then she said, \'Hm.\' I think it was a good one."','"Tuppence\'s cousin is fine. We\'ve had to put the biscuits up."','"Bettany says are you eating. I said yes. Are you?"','"There was a frost! We all went out and stood on it."','"Somebody asked if we were the shop from the sign. I said which sign. They said the one with the time on it."','"Ivo rang for a birthday. It was his. He\'d forgotten to say."'];
const parcel=()=>Date.now()>n0(S,'parcel')&&S.once.fromDwell?[['Is there anything from Dwell?',()=>{S.parcel=Date.now()+10*3600e3;const a={tobin:'Tobin',fenna:'Fenna',pip:'Pip'}[S.app]||'Tobin',i=n0(S,'parceln');S.parceln=i+1;give('casting',2);give('silver',4);give('gear',20);pay(300+200*i);return pg(`A parcel, tied with a bow: castings, silver, a bag of gears, and some of the shop's takings. There is a note from ${a}.\n\n${PARCEL[i%PARCEL.length]}`)}]]:[];
// where things are, when you aren't in Dwell
const hplace=w=>vil()&&vil().where&&vil().where[w]||HWHERE[w][0];
