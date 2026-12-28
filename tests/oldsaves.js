// Games kept by the earlier versions themselves, at many stages, opened in this one: nothing changed on opening, nothing lost after playing on, and told once what is new.
// oldsaves/v26.3-p2.json.gz: what version 2026-12-26.3 wrote with two pieces back. m3 three minutes in, first the first job done, d2 day two, p how many pieces, end and late the end and after, salt fen cor the other villages.
// node oldsaves.js [part of parts]   To make more: play an earlier version with its own month.js and newplayer.js and keep what it writes
const H=require('./h.js'),fs=require('fs'),zlib=require('zlib'),{execFile}=require('child_process'),DIR=__dirname+'/oldsaves/',all=fs.readdirSync(DIR).filter(f=>/\.gz$/.test(f)).sort();
const read=f=>JSON.parse(zlib.gunzipSync(fs.readFileSync(DIR+f)));
if(!process.argv[2]){const P=4;let bad=0,left=P;for(let i=0;i<P;i++)execFile(process.execPath,[__filename,i,P],{maxBuffer:1e8,env:process.env},(e,o,x)=>{process.stdout.write(o);if(e){bad=1;process.stdout.write(x.slice(0,500))}if(!--left){const V=[...new Set(all.map(f=>f.split('-')[0]))];console.log(`${all.length} games from ${V.length} earlier versions: ${V.join(' ')}`);process.exit(bad)}})}
else(async()=>{const[i,P]=process.argv.slice(2).map(Number);
 // what may differ the moment it is opened, and why: the clock, where it was kept, the count of sales by the hour, tips, and what is new
 const FREE=new Set(['t','play','at','z','ver','nw','hint','led','others','other','v']);
 const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b),sort=o=>o&&typeof o==='object'&&!Array.isArray(o)?Object.fromEntries(Object.keys(o).sort().map(k=>[k,sort(o[k])])):Array.isArray(o)?o.map(sort):o;
 const empty=x=>x==null||x===0||x===''||typeof x==='object'&&!Object.keys(x).length;
 // an empty crate is not written down, and what a village teaches by itself may be added to, never taken from
 const plain=(k,o)=>k==='st'||k==='bag'?Object.fromEntries(Object.entries(o||{}).filter(q=>q[1])):k==='part'?{...o,bob:undefined}:o,grown=(k,a,b)=>k==='rec'&&a.every(x=>b.includes(x));
 const diff=(was,now)=>Object.keys(was).filter(k=>!FREE.has(k)&&!same(sort(plain(k,was[k])),sort(plain(k,now[k])))&&!grown(k,was[k],now[k])&&!(empty(was[k])&&empty(now[k])));
 // what a player has: this is never less later on
 const owns=s=>({things:[...(s.put||[]),...(s.box||[])].map(o=>[o.u,o.k,o.l||1]),stood:(s.put||[]).map(o=>[o.u,o.c,o.r,o.z||'']),done:Object.keys(s.q).filter(k=>s.q[k]==='done'),can:s.rec,parts:Object.keys(s.part),callings:s.call,gifts:Object.entries(s.gift||{}),friends:Object.keys(s.friend||{}),helpers:(s.help||[]).map(h=>[h.id,h.n,h.m]),finds:s.got,kit:Object.keys(s.kit||{}),built:Object.keys(s.proj||{}),notes:s.notes,fittings:[...(s.gads||[]),...(s.put||[]).flatMap(o=>o.gd||[])].filter(Boolean).map(q=>[q.k,q.g]),rooms:Object.entries(s.rooms||{}),big:Object.entries(s.big||{}).flatMap(([k,d])=>Array.from({length:d.s+1},(_,i)=>[k,i])),roomLevels:Object.entries(s.rk||{}).map(([k,d])=>[k,d.l,d.f]),open:Object.keys(s.open||{}),bits:['ext','cart','bridge','vane','river','hall','pump','roads','over','windback','name','coat'].filter(k=>s[k]).map(k=>[k,s[k]])});
 const lost=(a,b)=>Object.keys(a).filter(k=>{const B=new Set((b[k]||[]).map(x=>JSON.stringify(x)));return(a[k]||[]).some(x=>!B.has(JSON.stringify(x)))});
 const villages=s=>({[s.place||'town']:s,...(s.others||{})});
 for(let n=i;n<all.length;n+=P){const f=all[n],was=read(f),bad=[];const as=(c,m)=>{if(!c)bad.push(m)};
  const v='2026-12-'+f.split('-')[0].slice(1),g=await H({noimg:1,save:was,at:was.t,raw:/\.0$/.test(v)?{}:{'dwell-ver':v}}),{X,d}=g,e=X.evalIn,own=v===e('VER');X.UI.fast=1;
  // the moment it is open
  const now=JSON.parse(JSON.stringify(X.S)),A=villages(was),B=villages(now);for(const p in A)as(B[p]&&!diff(A[p],B[p]).length,p+' changed on opening: '+(B[p]?diff(A[p],B[p]).map(k=>k+' '+JSON.stringify(A[p][k]).slice(0,90)+' > '+JSON.stringify(B[p][k]).slice(0,90)):'gone'));
  as(own||[...Array(g.w.localStorage.length).keys()].some(i=>/^dwell-keep/.test(g.w.localStorage.key(i))),'no copy was kept first');
  // told what is new: at most one page, only once, nothing it can't use, and nothing at all in the first job
  let pages=0;for(let k=0;k<30;k++){g.run(.5,1/10);if(X.UI.open){if(d.getElementById('title').textContent==='New in the game'){pages++;const r=d.querySelectorAll('#sheet .rows>div').length,open=d.querySelectorAll('#body>.rows>div').length;as(r&&open<=5,'the list is '+open);as(!/undefined|NaN/.test(g.text()),'the list says undefined')}X.UI.shut()}}
  const due=e('S.nw.s.length');as(own||(was.q.start==='done'?pages===1||!due:!pages),'pages of news: '+pages);
  // everything opens
  for(const t of['notes','people','stores','book','call','save']){X.UI.book(t);as(!/undefined|NaN|\[object/.test(g.text()),t+' says undefined');X.UI.shut()}
  const settle=async()=>{for(let i=0;i<14&&(X.GAME.dbg.fadeTo||i<2);i++){g.run(.2,1/10);await g.wait(5)}X.UI.shut()},shop=e('homeShop()');X.GAME.dbg.go(shop);await settle();g.run(20,1/10);X.UI.build();as(!/undefined|NaN/.test(g.text()),'Build says undefined');X.UI.shut();X.UI.map();X.UI.shut();X.GAME.arrange(true);g.run(.5,1/10);X.GAME.arrange(false);for(const m of X.S.put.filter(m=>X.MACH[m.k])){X.UI.machine(m.u);as(!/undefined|NaN/.test(g.text()),m.k+' says undefined');X.UI.shut()}
  // six hours away, closed and opened again
  X.GAME.save();const t=JSON.parse(g.w.localStorage.getItem('dwell-1')),raw={'dwell-ver':e('VER'),'dwell-told':g.w.localStorage.getItem('dwell-told')||'[]'},h=await H({noimg:1,save:t,at:t.t+6*36e5,raw});h.X.UI.fast=1;let again=0;for(let k=0;k<20;k++){h.run(.5,1/10);if(h.X.UI.open){if(h.d.getElementById('title').textContent==='New in the game')again++;h.X.UI.shut()}}as(!again,'told twice');h.X.GAME.save();
  const end=villages(JSON.parse(h.w.localStorage.getItem('dwell-1')));for(const p in A){const L=end[p]?lost(owns(A[p]),owns(end[p])):['all of it'];as(!L.length,p+' lost '+L);if(end[p]){as(end[p].p>=A[p].p||(A[p].help||[]).some(h=>h.o.some(o=>o.do==='buy')),p+' has fewer pennies');as(end[p].stat.earn>=A[p].stat.earn,p+' has earned less');for(const k in A[p].xp)as(end[p].xp[k]>=A[p].xp[k],p+' knows less of '+k)}}
  as(!g.errs.length&&!h.errs.length,'errors '+[...g.errs,...h.errs].slice(0,2).join().slice(0,300));
  console.log(bad.length?'FAIL':'ok',f,due,'told',bad.slice(0,4).join(' | '))
  if(bad.length)process.exitCode=1}
 process.exit()})().catch(e=>{console.log('FAIL',e.stack);process.exit(1)});
