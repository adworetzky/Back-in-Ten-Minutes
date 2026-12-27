// Arranging a room: undo, kept layouts, tidying up, tapping instead of dragging, and the lines between machines. Nothing is ever lost by any of it.
const H=require('./h.js'),fs=require('fs'),as=(c,m)=>{if(!c){console.log('FAIL',m);process.exitCode=1}else console.log('ok',m)};
const load=f=>({...JSON.parse(fs.readFileSync(__dirname+'/saves/'+f)),t:Date.now()});
(async()=>{const g=await H({save:load('dw.json'),w:390,h:760,dpr:2}),{X,d}=g,e=X.evalIn,D=X.GAME.dbg,sh=()=>d.getElementById('sheet').textContent,say=()=>d.getElementById('say').textContent;X.UI.shut();X.UI.fast=1;for(let i=0;i<80&&!(X.GAME.art.IMG.items&&X.GAME.art.IMG.more);i++)await g.wait(100);
 Object.defineProperty(d.getElementById('tray'),'offsetHeight',{value:190,configurable:true});
 const go=async n=>{D.go(n);for(let i=0;i<40&&(D.fadeTo||i<6||X.GAME.scene.name!==n);i++){g.run(.3,1/10);await g.wait(40)}};await go('shop');
 const all=()=>e("[...S.put,...S.box].map(o=>o.u+o.k).sort().join()"),room=()=>e("ARR.pack('shop')"),tool=k=>{const b=d.querySelector(`#atools [data-t="${k}"]`);if(!b)throw Error('no tool '+k+' in '+d.getElementById('atools').textContent);b.onclick()};
 e(`S.ext=1;S.hall=1;S.windback=1;S.p=1e6;S.box=[];S.put=S.put.filter(o=>o.k==='bench'||o.k==='stove');S.put[0].c=0;S.put[0].r=3;S.put[1].c=0;S.put[1].r=6;S.put.push(...[['pot',3,3],['cutter',5,6],['saw',7,3],['winder',0,9],['table',3,12],['crate',8,9],['shelf',5,1],['cuckoo',7,12],['rug',3,9]].map(([k,c,r],i)=>({u:700+i,k,c,r})));S.box.push({u:750,k:'kiln'});GAME.shopped()`);
 const bad=e("S.put.filter(o=>!fits(S.put,o.k,o.c,o.r,o.u,dimOf('shop'))).map(o=>o.k).join()");as(!bad,'the room to begin with '+bad);
 const A0=all(),R0=room();X.GAME.arrange(true);g.run(.2);
 // a finger on the picture
 const cv=d.getElementById('c')||d.querySelector('canvas'),ev=(t,x,y)=>{const v=new g.w.Event(t,{bubbles:true,cancelable:true});Object.assign(v,{clientX:x,clientY:y,pointerId:5,pointerType:'touch'});cv.dispatchEvent(v)},tap=(x,y)=>{ev('pointerdown',x,y);ev('pointerup',x,y)},at=u=>{const o=e(`(o=>[o.c,o.r,o.k])(byU(${u}))`),[x,y]=e(`tileXY(${o[0]},${o[1]})`);return D.toScreen(x+13,y-8)};
 tap(...at(701));as(e('ARR.sel')===701&&/Gear cutter: tap where/.test(say()),'a tap picks a thing out: '+say());as(room()===R0,'and moves nothing');g.run(.2);
 tap(...D.toScreen(20+2.2*26,96+12.5*26));as(e('byU(701).r')>=11&&room()!==R0,'a tap on the floor puts it there: '+e("[byU(701).c,byU(701).r].join()"));as(e("fits(S.put,'cutter',byU(701).c,byU(701).r,701,dimOf('shop'))"),'where there is room');
 tap(...at(701));tool('undo');as(room()===R0,'undo takes it back');as(!d.querySelector('#atools [data-t="undo"]'),'and then there is nothing left to undo');
 tap(...at(706));tool('up');as(e('byU(706).r')<0,'a shelf goes up from here');tool('away');as(e("S.box.some(o=>o.u===706)"),'and into the tray');tool('undo');as(e('byU(706).r')<0,'one step');tool('undo');as(room()===R0&&all()===A0,'and another');
 // dragging, still
 {const[x,y]=at(705);ev('pointerdown',x,y);ev('pointermove',x-10,y-40);ev('pointermove',x-60,y-60);g.run(.1);as(!e("S.put.some(o=>o.u===705)")&&JSON.parse(e('GAME.json()')).put.some(o=>o.u===705),'in the air, it is still in the saved game');ev('pointermove',150,755);ev('pointerup',150,755);as(e("S.box.some(o=>o.u===705)"),'dragged to the tray');tool('undo');as(room()===R0&&e("S.put.map(o=>o.u).join()").length>0,'and back')}
 {const o=e("S.put.map(o=>o.u).join()"),[x,y]=at(701);ev('pointerdown',x,y);ev('pointermove',x+12,y+12);ev('pointerup',x+4,y+4);as(e("S.put.map(o=>o.u).join()")===o,'whoever is first in line for the brass stays first')}
 // kept layouts
 tool('lays');as(/Keep the room as it is now/.test(sh()),'layouts open');g.click('#sheet [data-a="laykeep:0"]');as(e("S.lay.shop[0].p")===R0&&/stands now/.test(sh()),'one kept');
 g.click('#sheet [data-a="layname:0"]');d.getElementById('layn').value='  Busy <days>  ';g.click('#sheet [data-a="laynamed:0"]');as(/Busy <days>/.test(sh())&&!d.querySelector('#sheet days'),'with a name');
 g.click('#sheet [data-a="clearall"]');as(e("S.put.filter(o=>zOf(o)==='shop').map(o=>o.k).sort().join()")==='bench,stove'&&all()===A0,'everything away, but the bench and the stove');
 tool('lays');g.click('#sheet [data-a="laykeep:1"]');g.click('#sheet [data-a="lay:0"]');as(room().split(';').sort().join()===R0.split(';').sort().join()&&all()===A0,'and the kept one brings it all back');as(e("S.box.map(o=>o.u).join()")==='750','what was in the tray before is still there');
 // things have changed since: sold on, put together, moved to the hall, and somebody bought another
 e("ACT.joindo(701,(S.box.push({u:760,k:'cutter',l:4}),760));UI.shut(true);{const o=byU(704);o.z='hall';o.c=0;o.r=5}S.put=S.put.filter(o=>o.u!==702);S.box.push({u:761,k:'saw'},{u:762,k:'globe'})");const A1=all();
 tool('lays');g.click('#sheet [data-a="lay:0"]');as(all()===A1,'a later game loses nothing by going back to it');as(e("byU(761).c+','+byU(761).r")==='7,3','another saw takes the old one\'s place');as(e("zOf(byU(704))")==='hall','what is in the hall stays there');as(!e("S.put.filter(o=>!fits(inZ(zOf(o)),o.k,o.c,o.r,o.u,dimOf(zOf(o)))).length"),'and everything stands somewhere it may');
 // a smaller room than it was kept in
 e("S.ext=0;S.lay.shop[2]={n:'',p:S.lay.shop[0].p+';703,winder,0,13;999,saw,40,40;nonsense;1,2'}");tool('lays');g.click('#sheet [data-a="lay:2"]');as(all()===A1&&!e("S.put.filter(o=>!fits(inZ(zOf(o)),o.k,o.c,o.r,o.u,dimOf(zOf(o)))).length")&&e("S.put.some(o=>o.k==='bench')&&S.put.some(o=>o.k==='stove')"),'what doesn\'t fit is in the tray: '+e("S.box.map(o=>o.k).join(' ')"));e('S.ext=1');
 // tidying up
 for(const[ext,n]of[[0,8],[1,14],[3,26]]){e(`S.ext=${ext};S.box=[];S.put=S.put.filter(o=>o.k==='bench'||o.k==='stove').map((o,i)=>({...o,c:0,r:i?6:3}));const K=['pot','cutter','saw','winder','table','crate','shelf','drive','kiln','cutter','table','press','pot','owl','shelf','cuckoo','till','winder','crate','saw','cutter','muffle','table','globe','jar','kiln'];for(let i=0;i<${n};i++){const o={u:800+i,k:K[i]},p=GAME.floorFor(o.k);if(p){o.c=p[0];o.r=p[1];S.put.push(o)}else S.box.push(o)}GAME.shopped()`);
  const A=all(),b=e("new Set(ARR.pairs(inZ('shop')).flat()).size"),t=Date.now();e('ACT.tidy()');const ms=Date.now()-t,a=e("new Set(ARR.pairs(inZ('shop')).flat()).size"),off=e("S.box.map(o=>o.k).join(' ')");as(all()===A&&a>=Math.min(b,3)&&ms<4000&&!e("S.put.filter(o=>!fits(inZ('shop'),o.k,o.c,o.r,o.u,dimOf('shop'))).length"),`tidied, shop ${ext}, ${n} things: ${b} machines helped, now ${a}, ${ms} ms, tray: ${off||'empty'}`);
  const far=X.GAME.scene.spots.filter(s=>s.act&&!s.flat&&!s.folk&&s.id!=='attic').filter(s=>{const p=e(`route(GAME.scene.g,{x:137,y:GAME.scene.h-12},{x:${s.at[0]},y:${s.at[1]}})`),q=p[p.length-1];return q&&Math.hypot(q.x-s.at[0],q.y-s.at[1])>34}).map(s=>s.id);as(!far.length,'and you can walk up to everything '+far.join(' ')+(far.length?room():''));if(process.argv[2]){g.run(.3);g.shot(process.argv[2]+ext+'.png')}
  tool('undo');as(all()===A,'undone')}
 // the lines
 e('ARR.show=false');tool('links');g.run(.2);as(/A line joins|No machine helps/.test(say()),'lines: '+say());tool('links');
 // a tray with a great deal in it
 e("for(let i=0;i<23;i++)S.box.push({u:9000+i,k:'jar'});ARR.page=0;GAME.shopped()");const seen=new Set();for(let i=0;i<4;i++){d.querySelectorAll('#slots [data-u]').forEach(b=>seen.add(b.dataset.u));const m=d.getElementById('more');if(m)m.onclick()}as(seen.size===e('S.box.length'),`every one of ${seen.size} things in a full tray can be reached`);
 // zoomed in
 D.zoom(2);g.run(.3);{const z=D.Z;tap(...at(e("S.put.find(o=>o.k==='bench').u")));as(e('ARR.sel')&&!d.querySelector('#atools [data-t="away"]'),'closer up, a tap still finds the right thing, and the bench stays: '+z.toFixed(2))}
 X.GAME.arrange(false);await go('hall');X.GAME.arrange(true);as(e("GAME.zone()")==='hall','the hall has its own');tool('lays');g.click('#sheet [data-a="laykeep:0"]');as(e("S.lay.hall.length")===1&&e("S.lay.shop[0].n")==='Busy <days>','and its own layouts');X.UI.shut(true);X.GAME.arrange(false);
 const s=JSON.parse(e('GAME.json()'));s.t=Date.now();const h=await H({noimg:1,save:s});as(JSON.stringify(h.X.S.lay)===JSON.stringify(s.lay)&&!h.errs.length,'closed and opened, the layouts are kept, '+JSON.stringify(s.lay).length+' letters');
 s.lay={shop:'x',hall:[3,{p:5},{p:'a',n:'b'.repeat(99)}],other:1};const q=await H({noimg:1,save:s});as(q.X.evalIn("JSON.stringify(S.lay)")===JSON.stringify({hall:[0,0,{n:'b'.repeat(18),p:'a'}]})&&!q.errs.length,'a spoiled list is put right');
 as(!g.errs.length,'no errors '+g.errs.slice(0,2).join());process.exit()})();
