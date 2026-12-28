// Dwell: who can show you how to make a thing you can't make yet, and what has to happen first.
// Each line is a job and what it waits for. tests/taught.js checks them against the jobs themselves.
//   p: pieces of the clock back, q: jobs done, open: a gate, part: one piece, folk: people you've done a good turn
const BEFORE={
 plate:{p:1},wheel:{q:['osk','plate'],p:2},chain:{q:['una'],p:5},return:{q:['letters'],p:2},honey:{open:'orchard'},shadow:{open:'moor'},
 sky:{q:['shadow'],part:'moon',p:6},standard:{p:2},early:{q:['standard'],p:4},knots:{p:1},peal:{swing:1,q:['bells'],folk:4},moon:{open:'moor',q:['shadow'],p:2},
 sale:{q:['song'],p:3},gov:{q:['return'],p:4},hark:{p:3},
 dim:{},wickpie:{q:['dim']},rods:{q:['wickpie']},tidebook:{q:['wickpie']},
 snowwork:{},digger:{q:['snowwork']},sledgeq:{q:['digger']},bag:{q:['digger']},almanac:{q:['digger']},uphill:{q:['sledgeq','bag','almanac']},keeper:{q:['uphill']},yearw:{q:['keeper']},
 quietly:{},slates:{q:['quietly']},eggs:{q:['quietly']},dobq:{q:['quietly']},flints:{q:['dobq','eggs']},table:{q:['flints']},deaf:{q:['table','slates']},
 loaf:{made:5},song:{made:8},letters:{sold:4},star:{rec:'governor'}};
// the first jobs in Dwell: who has them, and what you say
const OPENS={osk:['osk','You\'re wincing'],una:['una','What do you make when nobody\'s asked?'],letters:['gudrun','What\'s in the full drawer?'],song:['salome','What was that you were humming?'],loaf:['bettany','You look run off your feet'],star:['fenna','What are you looking for?'],bells:['ivo','You wanted a hand with something?']};
const PIECES=[['hammer','peal'],['moon','moon'],['wheel','wheel'],['dial','sale'],['gov','gov'],['chain','chain']];
const GATES={moor:['moorgate','See about the shut gate on the moor road'],orchard:['orchgate','See about the white gate, south of the village']};
// who teaches what. t: what you're told, given the name to use. piece: comes by itself once this many pieces are back
const TAUGHT={
 casting:{q:'wheel',w:'osk',t:n=>`${n}, up at the mill, can show you how a casting is poured`},
 kitchen:{q:'clock',t:()=>'The wrapped clock on your bench will teach you this one, once it has gone home'},
 link:{q:'chain',w:'una'},governor:{q:'loaf',w:'bettany'},music:{q:'song',w:'salome'},sight:{q:'star',w:'fenna'},mantel:{q:'loaf',t:()=>'You will learn this one in the clock tower'},
 dial:{pit:1,t:()=>'Dials want enamel clay, and it is under the green water at the bottom of Copper Cut'},
 weather:{piece:2},birdbox:{piece:3},watch:{piece:4},station:{piece:5},orrery:{piece:7},earhorn:{q:'hark',w:'mara'}};
const PIT=O(-130,1720),COUNT=['no','one','two','three','four','five','six','seven','eight','nine'];
// nothing here names the great clock before its first piece is back
const ONWARD=()=>S.windback?'Carry on with the great clock':'Help whoever asks';
const called=w=>S.met[w]||!STRANGER[w]&&w!=='osk'?CALLED[w]||NAME[w].split(' ')[0]:w==='osk'?'The miller':cap1(STRANGER[w]);
const low1=s=>s.replace(/^The /,'the ');
// a job you could ask for now: go and say this to them
function hello(id){const d=Q[id],w=d?d.s[0].w:OPENS[id]?OPENS[id][0]:null;if(id==='clock')return{t:'Look at the wrapped clock on your bench',...aim(['shop',0,0,'bench'])};
 const l=d?val(d.s[0].l):OPENS[id][1];return{t:NAME[w]&&S.met[w]?`Talk to ${low1(called(w))}: "${l}"`:NAME[w]?`Go and meet ${low1(called(w))}`:l,...(aimWho(w)||{})}}
const pieces=(n,seen)=>{const L=PIECES.filter(([p,q])=>!S.part[p]&&!seen.includes(q)).map(x=>x[1]),q=S.windback?L.find(q=>st(q)>0)||L.find(q=>Q[q].if())||L.find(q=>toward(q,seen)):'loaf';
 return{...(q&&toward(q,seen)||{t:ONWARD()}),pre:S.windback?`The great clock needs ${COUNT[n]} ${n>1?'pieces':'piece'} back first, and it has ${COUNT[P()]}.`:'There is more to find out in the village first.'}};
// the next thing to do on the way to finishing a job, or null when it's done
function toward(id,seen=[]){if(st(id)==='done'||seen.includes(id))return null;const s=[...seen,id];if(st(id)>0){const g=Q[id]?goalFor(id):GAME.toward(id),own=(goalT(id)||'').replace(/\.$/,'');return{...g,t:own&&g&&g.last?`${own}. First: ${g.last}`:own||g&&g.t||ONWARD()}}
 const B=BEFORE[id]||{};for(const q of B.q||[]){const g=toward(q,s);if(g)return g}
 if(B.open&&!S.open[B.open])return{t:GATES[B.open][1],...(aimWho(GATES[B.open][0])||{})};
 if(B.made>S.stat.made)return{t:'Make a few more things at the bench',...aim([homeShop(),0,0,'bench'])};if(B.sold>S.stat.sold)return{t:'Sell a few more things first',...aim([homeShop(),0,0])};
 if(B.rec&&!S.rec.includes(B.rec))return toward(TAUGHT[B.rec].q,s);if(B.swing&&!S.windback)return toward('loaf',s);
 if(B.folk>friends())return{t:`Do a good turn for ${COUNT[B.folk-friends()]} more ${B.folk-friends()>1?'people':'person'} in the village`};
 if(B.part&&!S.part[B.part])return toward(PIECES.find(p=>p[0]===B.part)[1],s);if(B.p>P())return pieces(B.p,s);return hello(id)}
// how many jobs are still in the way, not counting the last one
const inTheWay=id=>{const got=new Set(),walk=i=>{for(const q of(BEFORE[i]||{}).q||[])if(st(q)!=='done'&&!got.has(q)){got.add(q);walk(q)}};walk(id);return got.size+((BEFORE[id]||{}).p>P()?1:0)};
const teacher=k=>{const L=TAUGHT[k];if(!S.place&&L&&(!L.piece||P()<L.piece))return L;const q=ORDER.find(q=>(Q[q].place||'')===(S.place||'')&&(Q[q].learn||[]).includes(k)&&st(q)!=='done')||(k==='hush'&&S.place==='cor'?'quietly':0);return q?{q,w:Q[q].s[0].w}:null};
const known=k=>!REC[k]||BASIC.includes(k)||S.rec.includes(k);
// everything there is to say about a thing you can't make yet: who, what next, and where
function lesson(k){if(known(k))return null;const L=teacher(k),n=ITEM[k][0].toLowerCase();if(!L)return{who:'Nobody has shown you how to make this yet.',t:''};
 if(L.piece)return{who:S.windback?`You will work this one out as the great clock comes back: ${COUNT[L.piece]} pieces, and it has ${COUNT[P()]}.`:'You will work this one out by yourself, later on.',...pieces(L.piece,[]),pre:'',after:''};
 if(L.pit)return{who:L.t()+'.',t:'Look at the water in Copper Cut, and bring 12 wood, 8 brass and 6 gears for a pump',after:'Then you can make dials.',...aim(['town',...PIT])};
 const g=toward(L.q)||{t:''},m=inTheWay(L.q),who=L.w?called(L.w):'',met=who&&(S.met[L.w]||!STRANGER[L.w]);
 return{...g,who:(L.t?L.t(who):`${who} can show you how to make this`)+'.',after:!m||st(L.q)>0?'':m>1?`There ${m>2?`are ${COUNT[m-1]} more things`:'is one more thing'} to do after that${who?`, and then ${low1(who)} will show you`:''}.`:who?`After that, ${low1(who)} will show you.`:''}}
const lessonText=k=>{const L=lesson(k);return L?`<p>${esc(L.who)}${L.pre?' '+esc(L.pre):''}</p>${L.t?`<p><b>Next:</b> ${esc(L.t.replace(/([^.?!"]|[^?!]")$/,'$1.'))}</p>`:''}${L.after?`<p class="tip">${esc(L.after)}</p>`:''}`:''};
// which of them to show at the bench and the stove before you can make them: whatever somebody would teach you now, and whatever you've gone looking for
const unlearned=at=>st('start')!=='done'?[]:Object.keys(REC).filter(k=>{if(REC[k].at!==at||known(k)||ITEM[k][1]==='kit')return false;if(S.asked&&S.asked[k])return true;if(at==='stove')return!!(S.windback||S.place);const L=teacher(k);if(!L||!L.q)return false;return L.q==='clock'||k!=='mantel'&&(st(L.q)>0||(Q[L.q]?Q[L.q].if():!!S.met[L.w]))});
UI.lesson=k=>{(S.asked=S.asked||{})[k]=1;UI.sheet(()=>known(k)?(UI.make(REC[k].at,1),UI.open.draw()):({t:ITEM[k][0],b:`<div class="about"><p>${ic(k,46)}</p>${lessonText(k)}</div>`,f:btn('leave','Good')}))};
