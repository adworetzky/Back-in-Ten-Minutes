// The pin: one thing you're saving for, on the screen, with what it still wants. And older games open with nothing pinned.
const H=require('./h.js'),fs=require('fs'),as=(c,m)=>{if(!c){console.log('FAIL',m);process.exitCode=1}else console.log('ok',m)};
const load=f=>({...JSON.parse(fs.readFileSync(__dirname+'/saves/'+f)),t:Date.now()});
(async()=>{let g=await H({noimg:1,save:load('dw.json'),w:375,h:553});const{X,d}=g,ev=X.evalIn,D=X.GAME.dbg,$=i=>d.getElementById(i);X.UI.fast=1;X.UI.shut();
 const settle=()=>{for(let i=0;i<14&&(D.fadeTo||i<2);i++)g.run(.2,1/10);X.UI.shut();g.run(1,1/10)},strip=()=>$('pinb').textContent.trim(),body=()=>g.text().replace(/\s+/g,' '),has=q=>{const b=d.querySelector(`#sheet [data-a="${q}"]`);if(!b)throw Error('no '+q);return b};
 as(ev('S.pin')===null&&$('pin').hidden&&$('pinc').hidden,'an older game opens with nothing pinned');
 const stock=o=>ev(`{S.bag={};for(const k of[...RAW,...PART])S.st[k]=0;Object.assign(S.st,${JSON.stringify(o)});S.work=null}`);
 ev("if(!S.rec.includes('casting'))S.rec.push('casting');for(const m of S.put)m.off=1;S.help=[]");D.go('shop');settle();stock({brass:3,charcoal:1});
 X.UI.sel.stove='casting';X.UI.make('stove');g.click(has('pin:r:casting'));as(/Pinned/.test(has('pin:r:casting').textContent),'the stove says it is pinned');X.UI.shut();g.run(1,1/10);
 as(!$('pin').hidden&&/3\/8.*0\/4.*1\/4/.test(strip()),'in the shop, what it takes: '+strip());
 D.go('town');settle();as(/0\/10/.test(strip())&&/0\/4/.test(strip())&&/0\/2/.test(strip())&&!/3\/8/.test(strip()),'outside, what to pick up for it, brass and charcoal worked back to scrap and wood: '+strip());
 ev("give('scrap',4)");g.run(1,1/10);as(/4\/10/.test(strip()),'and it counts as you gather, the bag too: '+strip());
 g.click('#pinb');console.log('  ',body());as(/Brass 3 of 8/.test(body())&&/Scrap brass 4 of 10/.test(body())&&/heaps/.test(body()),'the whole of it, and where');
 g.click(has('pinn:1'));as(/Brass 3 of 16/.test(body()),'twice as many');g.click(has('pinn:-1'));
 g.click(has('pingo'));g.run(1,1/10);as(/Scrap brass: 4 of 10/i.test($('goal').textContent)&&D.way.p,'the arrow points at the nearest scrap: '+$('goal').textContent);g.click('#pinb');g.click(has('pingo'));X.UI.shut();g.run(1,1/10);as(!/4 of 10/.test($('goal').textContent),'and stops');
 ev("S.st.scrap=20;S.st.sand=4;S.st.wood=4");g.run(1,1/10);as(/gathered/i.test(strip()),strip());ev("S.st.brass=8;S.st.charcoal=4");g.run(1,1/10);as(strip()==='Ready to make'&&$('pin').className==='ok',strip());
 // folded, and kept
 g.click('#pinf');g.run(1,1/10);as($('pin').hidden&&!$('pinc').hidden&&!d.body.classList.contains('pinned'),'folds into the top row');X.GAME.save();
 const kept=JSON.parse(g.w.localStorage.getItem('dwell-1')),code=ev('GAME.code()');as(kept.pin.id==='r:casting'&&kept.pin.fold,'it is in the save');
 {const h=await H({noimg:1,save:kept});h.X.UI.shut();h.run(1,1/10);as(h.X.S.pin.id==='r:casting'&&!h.d.getElementById('pinc').hidden,'and still there after closing the game');const n=await H({noimg:1});n.X.evalIn(`GAME.restore(${JSON.stringify(code)})`);await n.wait(50);n.X.UI.shut();n.run(1,1/10);as(n.X.S.pin&&n.X.S.pin.id==='r:casting','and in a backup code opened on a new phone')}
 g.click('#pinc');g.run(1,1/10);as(!$('pin').hidden,'unfolds');
 D.go('shop');settle();ev("craft('casting',null)");g.run(1,1/10);as(ev('S.pin')===null&&$('pin').hidden,'making it takes the pin down');
 // everything else that costs something
 const pin=(open,id)=>{ev('S.p=5');open();g.click(has('pin:'+id));X.UI.shut();g.run(1,1/10);as(ev('S.pin&&S.pin.id')===id&&!$('pin').hidden,`${id}: ${strip()}`);X.UI.pinned();if(/undefined|NaN|null/.test(body()))as(0,id+' '+body());X.UI.shut()};
 stock({});pin(()=>{X.UI.sel.build='till';X.UI.build()},'m:till');ev("S.p=1e7;for(const k of PART.concat(RAW))S.st[k]=90;UI.sel.build='till';UI.build()");g.click(has('buy:till'));X.GAME.arrange(false);X.UI.shut();g.run(1,1/10);as(ev('S.pin')===null,'building it takes the pin down');stock({});
 ev('S.ext=0');pin(()=>{X.UI.sel.build='ext';X.UI.build()},'m:ext');pin(()=>{X.UI.sel.newh=1;X.UI.sel.metal='copper';X.UI.helpers()},'h:copper');ev('S.tool.axe=1');pin(()=>X.UI.forge(),'t:axe');
 const u=ev("(S.put.find(o=>MACH[o.k]&&MACH[o.k].make)||{}).u");if(u)pin(()=>X.UI.machine(u),'u:'+u);
 if(ev("Object.keys(PROJ).some(k=>PROJ[k].if()&&!S.proj[k])")){const p=ev("Object.keys(PROJ).find(k=>PROJ[k].if()&&!S.proj[k])");pin(()=>{X.UI.sel.proj=p;X.UI.board()},'p:'+p)}
 ev("S.q.osk=1;S.goal.osk='Make four door closers for Osk at the mill.';S.goods.closer=[0,1,0,0]");pin(()=>X.UI.book('notes'),'j:osk');as(/1 of 4/.test((X.UI.pinned(),body())),'a job, with what you have towards it');X.UI.shut();ev("done('osk')");g.run(1,1/10);as(ev('S.pin')===null,'and it goes when the job is done');
 // kept from the machines only when asked
 ev("S.pin={id:'r:casting',n:2,was:0};S.goal={};keepBack()");ev('S.mend=null;S.hold={};S.st.casting=0;S.st.brass=0;S.bag={};keepBack()');as(ev('held("brass")')===16,'the machines leave it: '+ev('held("brass")'));X.UI.pinned();if(d.querySelector('#sheet [data-a="pinkeep"]')){g.click(has('pinkeep'));as(!ev('held("brass")'),'unless you say not');g.click(has('pinkeep'))}g.click(has('unpin'));g.run(1,1/10);as(ev('S.pin')===null&&!ev('held("brass")')&&$('pin').hidden,'and off it comes');
 // nonsense, and every thing there is, in every save
 for(const p of['x',7,{},{id:5},{id:'q:x'},{id:'r:nothing',n:1},{id:'m:toString'},{id:'j:none'},{id:'p:constructor'}]){const h=await H({noimg:1,save:{...load('dw.json'),pin:p}});h.X.UI.shut();h.run(1,1/10);as(!h.X.S.pin&&!h.errs.length&&h.X.S.p===load('dw.json').p,'a bad pin is dropped, and the game is fine '+JSON.stringify(p)+h.errs.slice(0,1))}
 for(const f of fs.readdirSync(__dirname+'/saves')){const h=await H({noimg:1,save:load(f)}),e=h.X.evalIn;h.X.UI.shut();as(e('S.pin')===null,f+' opens with nothing pinned');const bad=e(`(()=>{const B=[];const ids=[...Object.keys(REC).map(k=>'r:'+k),...Object.keys(MACH).map(k=>'m:'+k),'m:vane','m:ext',...Object.keys(METAL).map(k=>'h:'+k),'t:axe','t:pick',...Object.keys(PROJ).map(k=>'p:'+k),'d:0','d:1','d:2',...S.put.map(o=>'u:'+o.u),...Object.keys(S.q).map(k=>'j:'+k)];let n=0;for(const id of ids){const p=pinLook(id);if(!p)continue;n++;S.pin={id,n:1,was:p.was,go:1};for(const fold of[0,1]){S.pin.fold=fold;UI.pinLine(false)}UI.pinned();const t=document.getElementById('body').textContent+document.getElementById('pinb').textContent+JSON.stringify(pinGoal());if(/undefined|NaN|null of|\\[object/.test(t))B.push(id+': '+t.slice(0,200));UI.shut()}S.pin=null;return[n,B]})()`);as(!bad[1].length&&!h.errs.length,`${f}: ${bad[0]} things to pin ${bad[1].slice(0,2)}${h.errs.slice(0,1)}`)}
 as(!g.errs.length,'no errors '+g.errs.slice(0,2).join());process.exit()})();
