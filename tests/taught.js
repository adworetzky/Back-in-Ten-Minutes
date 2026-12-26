// Things somebody has to teach you: the game says who, and what to do next, in any save.
const H=require('./h.js'),fs=require('fs'),as=(c,m)=>{if(!c){console.log('FAIL',m);process.exitCode=1}else if(!process.env.Q)console.log('ok',m)};
const load=f=>JSON.parse(fs.readFileSync(__dirname+'/saves/'+f));
(async()=>{let g=await H({noimg:1,save:load('f1.json'),w:320,h:568});const{X}=g,ev=X.evalIn,D=X.GAME.dbg;g.X.UI.fast=1;X.UI.shut();
 const settle=()=>{for(let i=0;i<14&&(D.fadeTo||i<2);i++)g.run(.2,1/10)},body=()=>g.text().replace(/\s+/g,' ').trim(),tile=re=>g.btns().find(b=>/^(sel|src|hold):/.test(b.dataset.a)&&re.test(b.textContent));
 // the lists here say the same as the jobs do, whatever has and hasn't been done
 let seed=7;const R=()=>(seed=seed*16807%2147483647)/2147483647;const wrong=ev(`(R=>{const keep=JSON.stringify(S),bad={},ids=Object.keys(BEFORE).filter(id=>Q[id]);for(let n=0;n<3000;n++){for(const id in Q)S.q[id]=R()<.6?'done':0;for(const id of['osk','una','song','letters','bells','star','loaf','clock'])S.q[id]=R()<.7?'done':0;
   for(const p of['bob','hammer','moon','wheel','dial','gov','chain','esc'])S.part[p]=R()<.6?1:0;S.open.moor=R()<.6?1:0;S.open.orchard=R()<.6?1:0;S.windback=R()<.8?1:0;S.friend={};for(let i=0;i<R()*8;i++)S.friend['f'+i]=1;
   for(const id of ids){const B=BEFORE[id],ok=(B.q||[]).every(q=>st(q)==='done')&&P()>=(B.p||0)&&(!B.open||S.open[B.open])&&(!B.part||S.part[B.part])&&(!B.swing||S.windback)&&friends()>=(B.folk||0);if(!!ok!==!!Q[id].if())bad[id]=1}}
   S=JSON.parse(keep);return Object.keys(bad)})`)(R);as(!wrong.length,'what each job waits for is right '+wrong);
 // a player with two pieces back who has done nothing for the miller
 const set=s=>ev(`{S.rec=['mouse','closer','timer','governor','mantel'];S.asked={};S.q={start:'done',loaf:'done'};S.goal={};S.part={bob:1,hammer:1};S.windback=1;S.met={osk:1,una:1,bettany:1,ivo:1};S.pump=0;S.work=null;S.st.casting=0;S.goods={};${s}}`);
 set('');D.go('shop');settle();X.UI.make('stove');let t=tile(/Casting/);as(t&&/dim/.test(t.className),'a dimmed casting at the stove');g.click(t);t=body();console.log('  ',t);as(/Osk, up at the mill/.test(t)&&/Next: Talk to Osk: "You're wincing"/.test(t)&&/one more thing/.test(t),'who, and what next');as(!g.btns().some(b=>/^(hand|plain):/.test(b.dataset.a)),'and nothing to press that would fail');
 as(tile(/Enamel|Dial/i),'and the dial');g.click(tile(/Enamel|Dial/i));console.log('  ',body());as(/Copper Cut/.test(body()),'and where its clay is');X.UI.shut();
 const steps=[["S.met={}",/The miller, up at the mill.*Go and meet the miller/],["S.q.osk=1;S.goal.osk='Make four door closers for Osk at the mill.'",/four door closers/],["S.q.osk='done'",/Next: Talk to Bettany: "You always lay an extra plate"\.\s?After that, Osk/],
  ["S.q.osk='done';S.q.plate=1",/wrapped clock on your bench/],["S.q.osk='done';S.q.plate=1;S.rec.push('kitchen')",/Next: Make Bettany a kitchen clock, a good one\./],["S.q.osk=S.q.plate='done'",/Next: Talk to Osk: "Ask him what broke the mill"\.( 0|$)/],["S.q.osk=S.q.plate='done';S.part={bob:1}",/two pieces back first, and it has one.*Next: Talk to Ivo/],["S.part={};S.windback=0;S.q.loaf=0;S.stat.made=9",/Next: Talk to Osk/]];
 for(const[s,re]of steps){set(s);ev("UI.lesson('casting')");console.log('  ',body());as(re.test(body()),s);X.UI.shut()}
 // from somewhere else: the forge, the stores, a thing to build, a job
 set("S.q.stove=1;S.goal.stove='x';S.part={bob:1,hammer:1,moon:1,dial:1}");D.go('forge');settle();X.UI.forge();as(/your own stove/.test(body()),'Una says where');g.say(/How castings/);as(/Osk/.test(body()),'and it leads to who');X.UI.shut();
 X.UI.book('stores');g.click(tile(/Casting/));as(/Osk/.test(body())&&!(ev('S.hold')||{}).casting,'the stores lead there too');X.UI.shut();
 X.UI.helpers();g.click(g.btns().find(b=>b.dataset.a==='src:casting')||g.d.querySelector('[data-a="src:casting"]'));as(/Osk/.test(body()),'and the helpers');X.UI.shut();
 set("S.part={bob:1,hammer:1,moon:1,dial:1};S.q.stove=2;S.goal.stove='x'");const need=ev("(()=>{const i=Q.stove.s.findIndex(s=>s.need&&s.need.casting);S.q.stove=i;return goalFor('stove')})()");console.log('  ',JSON.stringify(need));as(/Casting.*Talk to Osk$/.test(need.t)&&need.p||need.spot,'the goal line goes to the teacher');
 set("S.part={bob:1};S.q.plate=1;S.goal.plate='x'");const pl=ev("goalFor('plate')");console.log('  ',JSON.stringify(pl));as(/wrapped clock/.test(pl.t),'a kitchen clock you can\'t make yet');
 D.go('shop');settle();X.UI.make('bench');as(tile(/Kitchen clock/)&&/dim/.test(tile(/Kitchen clock/).className),'dimmed at the bench');as(!tile(/Orrery|Watch|Bird/),'nothing nobody has offered');X.UI.shut();
 ev("S.rec.push('casting')");X.UI.make('stove');g.click(tile(/Casting/));as(g.btns().some(b=>/^plain:casting/.test(b.dataset.a))&&!/Next:/.test(body()),'once you know, it is ordinary');X.UI.shut();
 // every thing, in every save we have: always something to say, and never a loop
 for(const f of fs.readdirSync(__dirname+'/saves')){g=await H({noimg:1,save:load(f)});const e=g.X.evalIn;let n=0;
  const V=e("S.place||'town'");const lost=e("(()=>{const K=new Set();for(const id of ORDER)if((Q[id].place||'town')===(S.place||'town'))for(const s of Q[id].s)for(const k in val(s.need)||{})if(REC[k]&&!known(k)&&!teacher(k))K.add(k);return[...K]})()");
  for(const none of[0,1]){if(none)e("S.rec=['mouse','closer']");const L=e("Object.keys(REC).filter(k=>!known(k)).map(k=>[k,lesson(k),lessonText(k)])");for(const[k,l,t]of L){n++;if(/undefined|null|NaN|\$\{/.test(t)||!l.who)as(0,f+' '+k+' '+t);if(process.env.V)console.log(f,k,t.replace(/<[^>]*>/g,' '))}
   const b=e("ORDER.filter(id=>typeof S.q[id]==='number').map(id=>(goalFor(id)||{t:'-'}).t)");if(b.some(x=>/undefined/.test(x)))as(0,f+' goal '+b);e("UI.shut();UI.make('stove');UI.shut();UI.make('bench');UI.shut();UI.book('stores');UI.shut()")}
  // what each village's jobs ask for can be made there, or somebody there will show you
as(!lost.length,`${f} (${V}): ${n} hints, nothing out of reach ${lost}`);as(!g.errs.length,'no errors '+g.errs.join().slice(0,300))}
 for(const v of['salt','fen','cor']){g=await H({noimg:1,save:load('full.json')});const lost=g.X.evalIn(`(()=>{const o=S.others||{};delete S.others;const t=S;S=newVillage('${v}',{...t,place:'',others:{}});const K=new Set();for(const id of ORDER)if(Q[id].place==='${v}')for(const s of Q[id].s)for(const k in val(s.need)||{})if(REC[k]&&!known(k)&&!teacher(k))K.add(k);const w=Object.keys(REC).filter(k=>!known(k)).map(lessonText).join();S=t;return[...K,/undefined/.test(w)?w:'']})()`).filter(Boolean);as(!lost.length,`a fresh start in ${v} can make everything it is asked for ${lost}`)}
 process.exit()})();
