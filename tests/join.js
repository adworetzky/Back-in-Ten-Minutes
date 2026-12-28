// Two of a kind put together: they do what they did apart, in one place, and come apart again as they were.
const H=require('./h.js'),fs=require('fs'),as=(c,m)=>{if(!c){console.log('FAIL',m);process.exitCode=1}else console.log('ok',m)};
const load=f=>({...JSON.parse(fs.readFileSync(__dirname+'/saves/'+f)),t:Date.now()});
(async()=>{const g=await H({save:load('dw.json'),w:390,h:700}),{X,d}=g,e=X.evalIn;X.UI.shut();X.UI.fast=1;const all=()=>d.getElementById('sheet').textContent;
 // the same work, together or apart
 e(`window.T0=JSON.stringify(S);window.trial=(put,h=8,dt=1)=>{S=Object.assign({},JSON.parse(T0));S.put=put;S.box=[];S.help=[];S.vane=1;S.hall=1;S.led=null;S.st={};S.goods&&Object.keys(S.goods).forEach(k=>S.goods[k]=[0,0,0,0]);let n=0;const o0=recOf(S.put[0]);for(let t=0;t<h*3600;t+=dt){for(const k in REC[o0].in)S.st[k]=50;const o=outOf(o0);S.st[o]=isGood(o)?0:Math.min(5,n0(S.st,o));tick(dt,Date.now(),null)}return S.put.reduce((a,m)=>a+n0(m,'n'),0)}`);
 for(const[k,L]of[['cutter',[1,1]],['cutter',[5,2]],['saw',[3,1,1]],['pot',[9,12]],['winder',[12,12,12,12]],['kiln',[2,7,4]]]){const two=e(`trial(${JSON.stringify(L.map((l,i)=>({u:900+i,k,c:i*5,r:4+(i%2)*4,l})))},3)`),one=e(`trial([{u:900,k:'${k}',c:0,r:4,l:${L[0]},j:${JSON.stringify(L.slice(1))}}],3)`);as(two>5&&Math.abs(one-two)<=1,`${k} ${L.join(' + ')}: ${two} apart, ${one} together`)}
 {const L=[12,12,12],a=e(`trial(${JSON.stringify(L.map((l,i)=>({u:900+i,k:'cutter',c:i*5,r:4,l})))},6,5)`),b=e(`trial([{u:900,k:'cutter',c:0,r:4,l:12,j:[12,12]}],6,5)`);as(Math.abs(a-b)<=1,`while you are away too: ${a} and ${b}`)}
 as(e(`trial([{u:900,k:'cutter',c:0,r:4,l:1,j:[1]}],.01);S.pin=null;S.aside&&(S.aside=[]);S.st={};S.put[0].busy=0;for(const k in REC[recOf(S.put[0])].in)S.st[k]=40;const m=S.put[0],b=n0(m,'n');for(let i=0;i<4000;i++)tick(1,Date.now(),null);n0(m,'n')-b`)>0&&e('Object.values(S.st).every(v=>v>=0)'),'it never uses more than there is');
 e('S=JSON.parse(T0)');
 // room, light and power count the same
 e(`S.ext=3;S.hall=1;S.windback=1;S.p=1e9;for(const k in S.st)S.st[k]=60;S.box=[];S.put=S.put.filter(o=>o.k==='bench'||o.k==='stove');S.put.forEach(o=>delete o.z);S.put.push(...[['crate',3],['crate',4],['shelf',5],['shelf',7],['cutter',9,3],['cutter',12,1],['drive',14]].map(([k,c,l],i)=>({u:700+i,k,c,r:k==='shelf'?0:6,...(l?{l}:{})})));S.box.push({u:710,k:'drive'},{u:711,k:'cutter',l:6,rec:null})`);
 const nums=()=>e("[cap(),shelfCap(),windFull(),buyCost('crate'),buyCost('shelf'),buyCost('cutter'),count('crate')+boxN('crate'),count('cutter')+boxN('cutter')].join()"),n1=nums();
 X.UI.machine(700);as(/Put two together/.test(all()),'a crate offers it');g.click('#sheet [data-a="join:700"]');as(/Room for 50 more/.test(g.text())&&/take them apart again/.test(g.text()),'it says what comes of it first: '+g.text().replace(/\s+/g,' ').slice(0,230));
 g.click('#sheet [data-a="leave"]');as(e('S.put.filter(o=>o.k==="crate").length')===2,'and nothing happens on Not now');
 X.UI.machine(700);g.click('#sheet [data-a="join:700"]');g.click('#sheet [data-a^="joindo"]');as(e('S.put.filter(o=>o.k==="crate").length')===1&&nums()===n1,'two crates in one, and every number is as it was');
 e("ACT.joindo(702,703)");as(nums()===n1&&e("inOne(byU(702))")===2,'shelves too');
 const w=e('S.wind');e("S.put.push(S.box.shift());S.put[S.put.length-1].c=16;S.put[S.put.length-1].r=6");const n2=nums();e("ACT.joindo(706,710)");as(nums()===n2,'and drives');
 // machines: numbers are kept, prices are what they were apart
 const c1=e("[upCost(byU(704)),upCost(byU(705)),upCost(byU(711))].map(c=>c.c).join()");X.UI.shut(true);X.UI.merge(704,711);as(/in the tray/.test(g.text())&&/number 1/.test(g.text()),'it asks with which one, and says where each is');g.click('#sheet [data-a="joinw:705"]');as(d.querySelector('#sheet [data-a="joindo:704:705"]'),'another one can be picked');
 const rate=e("speed(byU(704))+speed(byU(705))");e("byU(705).busy=recOf(byU(705));byU(705).pr=.4");const st=e("JSON.stringify(REC[recOf(byU(705))].in)"),had=e("Object.fromEntries(Object.keys(REC[recOf(byU(705))].in).map(k=>[k,S.st[k]]))");
 g.click('#sheet [data-a="joindo:704:705"]');as(Math.abs(e("speed(byU(704))")-rate)<1e-9&&e("byU(704).l")===3&&e("byU(704).j.join()")==='1','two machines, one place, the same pace');
 as(Object.entries(JSON.parse(st)).every(([k,n])=>e(`S.st['${k}']`)===Math.min(e('cap()'),had[k]+n)),'what the other had started comes back to the crates');
 as(/two in one/i.test(all())&&/Numbers 3 and 1 in one\. Number 1 becomes number 2/.test(g.text()),'its page says so: '+g.text().replace(/\s+/g,' ').slice(0,160));
 as(e("upCost(byU(704)).c")===+c1.split(',')[1],'and the next improvement costs what it did');g.click('#sheet [data-a="up:704"]');as(e("byU(704).l+','+byU(704).j")==='3,2','which goes to the one behind');
 e("ACT.joindo(704,711)");as(e("byU(704).l+','+byU(704).j")==='6,3,2'&&e('S.box.length')===0,'a third from the tray');
 for(const n of[2,3,4])for(const k of['cutter','crate','shelf','drive','till'])as(e(`!!pilePic('${k}',${k==='cutter'?5:1},${n})`),`${k}: ${n} in one has a look of its own`);
 X.UI.machine(704);g.click('#sheet [data-a="part:704"]');as(e("byU(704).j.join()")==='3'&&e("S.box[0].l")===2&&/two in one/i.test(all()),'taking apart puts one in the tray, at its own number');g.click('#sheet [data-a="part:704"]');as(e("!byU(704).j&&byU(704).l")===6&&e('S.box.length')===2,'until they are all as they were');
 as(e("new Set([...S.put,...S.box].map(o=>o.u)).size===S.put.length+S.box.length"),'no two share a number');
 // four at the most, and only of a kind
 e("S.box=[1,2,3,4,5].map(i=>({u:800+i,k:'saw'}));S.put.push({u:800,k:'saw',c:18,r:6});ACT.joindo(800,801);ACT.joindo(800,802);ACT.joindo(800,803);ACT.joindo(800,804)");as(e("inOne(byU(800))")===4&&e('S.box.length')===2,'four in one is the most');e("ACT.joindo(800,704)");as(e("inOne(byU(800))")===4,'and only its own kind');as(!e("canJoin(S.put.find(o=>o.k==='bench'))"),'the bench stays a bench');
 X.UI.shut(true);
 // a finger can do it: drop one on the other
 e("S.put=S.put.filter(o=>o.k==='bench'||o.k==='stove');S.box=[];S.put.push({u:820,k:'pot',c:4,r:6,l:2},{u:821,k:'pot',c:8,r:6})");const D=X.GAME.dbg;D.go('shop');for(let i=0;i<40&&(D.fadeTo||i<6||X.GAME.scene.name!=='shop');i++){g.run(.3,1/10);await g.wait(40)}
 // the save survives being closed, and odd ones are put right
 e("ACT.joindo(820,821)");as(e("inOne(byU(820))")===2,'joined on the floor');X.UI.shut(true);const s=JSON.parse(e('JSON.stringify(S)'));s.t=Date.now();const h=await H({noimg:1,save:s});as(h.X.evalIn("byU(820).j.join()")==='1'&&!h.errs.length,'closed and opened, still two in one');
 s.put.push({u:830,k:'saw',c:12,r:6,j:'x'},{u:831,k:'saw',c:12,r:9,j:[0,99,3,2,2,2,2,2]});const q=await H({noimg:1,save:s});as(q.X.evalIn("byU(830).j===undefined&&byU(831).j.join()")==='3,2,2,2,2'&&!q.errs.length,'a spoiled one is put right');
 e("S.put.push({u:822,k:'saw',c:12,r:6})");X.UI.sel.money='work';X.UI.sel.wk='flow';X.UI.sales();as(/x2/.test(g.text()),'the Workshop page counts both');X.UI.shut();e("S.pin='u:820'");as(!!e("PINS.u('820')")&&!g.errs.length,'pinned and drawn, no errors '+g.errs.slice(0,2).join());
 for(const f of['f1.json','sa.json','fe.json','full.json']){const s={...load(f)},h=await H({noimg:1,save:s});const lv=a=>JSON.stringify(a.map(m=>[m.u,m.k,m.c,m.r,m.l||1,m.j]));as(lv(h.X.S.put)===lv(s.put)&&!h.errs.length,f+': as it was')}
 process.exit()})();
