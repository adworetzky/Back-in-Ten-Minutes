// What there is to do while the jobs wait: a list in the notes, a way to each thing on it, the goal line. And a pin for what a mending job needs.
const H=require('./h.js'),fs=require('fs'),as=(c,m)=>{if(!c){console.log('FAIL',m);process.exitCode=1}else console.log('ok',m)};
const load=f=>({...JSON.parse(fs.readFileSync(__dirname+'/saves/'+f)),t:Date.now()});
(async()=>{const g=await H({noimg:1,save:load('dw.json'),w:375,h:553}),{X,d}=g,E=X.evalIn,D=X.GAME.dbg,$=i=>d.getElementById(i);X.UI.fast=1;X.UI.shut();
 const settle=()=>{for(let i=0;i<14&&(D.fadeTo||i<2);i++)g.run(.2,1/10);X.UI.shut();g.run(1,1/10)},T=()=>g.text().replace(/\s+/g,' '),has=q=>d.querySelector(`#sheet [data-a="${q}"]`),goal=()=>{E('todoT=-1e9');X.GAME.after();return $('goal').textContent};
 // every job waits
 E("S.goal={};S.track=null;for(const id of ORDER)if(!S.q[id])S.q[id]='done';S.q.wheel=4;S.goal.wheel='x';S.timer={settle:Date.now()+7*3600e3};S.lead=null;S.pin=null;S.mend=null;S.stat.sold=Math.max(60,S.stat.sold);for(const k of RAW.concat(PART))S.st[k]=90;S.p=5e5");
 as(E('allWait()'),'every job is waiting');as(/^While you wait: /.test(E('todoGoal().t')),E('todoGoal().t'));D.go('town');settle();as(!/settl|wait until/i.test(goal())&&goal(),'the goal line has something better to say than wait: '+goal());
 X.UI.book('notes');as(/While you wait/.test(T())&&T().indexOf('While you wait')<T().indexOf('still settling'),'the list stands above the jobs that wait');console.log('  ',T().slice(T().indexOf('While you wait'),T().indexOf('While you wait')+700));
 as(d.querySelectorAll('.todo>.rows>div').length<=5,'five at most, the rest folded');
 // every way on it leads somewhere or opens something
 for(const pl of['town','shop']){D.go(pl);settle();X.UI.book('notes');const A=[...d.querySelectorAll('.todo [data-a]')].map(b=>b.dataset.a).filter(a=>!/^pin:/.test(a));let bad=[];for(const a of A){X.UI.shut();E('S.lead=null');X.UI.book('notes');const b=has(a);if(!b){bad.push(a+' gone');continue}g.click(b);if(/^todolead/.test(a)?!E('S.lead&&!!aim(S.lead.at)')||X.UI.open:!X.UI.open||/undefined|NaN/.test(T()))bad.push(a)}X.UI.shut();as(A.length>3&&!bad.length,`${pl}: ${A.length} ways, all of them go somewhere ${bad}`)}
 E('S.lead=null');
 // a job to get on with: folded, and gone for somebody new
 E("S.q.osk=1;S.goal.osk='x'");as(!E('allWait()'),'a job to do');X.UI.book('notes');as(!/While you wait/.test(T())&&/Also worth doing/.test(T()),'the list folds away');as(!/^While you wait/.test(goal()),goal());E("S.q.osk='done';delete S.goal.osk");
 E("S.goal.osk='x';S.q.osk=1;S.q.moon=9;S.goal.moon='x'");X.UI.shut();
 {const n=await H({noimg:1});n.X.UI.fast=1;n.X.UI.shut();n.X.UI.book('notes');as(!/worth doing|While you wait/.test(n.text()),'nobody new is shown a list')}
 // the pin on a mending job
 E("S.goal={};S.pin=null;S.hold={};S.noaside=0;S.mend={i:0,done:0,t:0};S.mendn=0;for(const m of S.put)m.off=1;S.help=[]");const need=E('MEND[0][3]'),k=Object.keys(need)[0];
 E(`for(const k of Object.keys(MEND[0][3])){S.st[k]=0;S.bag={}}`);D.go('shop');settle();X.UI.make('bench');as(/left for mending/.test(T())&&T().includes(`0/${need[k]}`),'the bench says what it wants');g.click(has('pin:b:mend'));as(/Pinned/.test(has('pin:b:mend').textContent),'and pins it');X.UI.shut();g.run(1,1/10);
 as(!$('pin').hidden&&E('S.pin.id')==='b:mend','on the screen: '+$('pinb').textContent);X.UI.pinned();as(new RegExp(`0 of ${need[k]}`).test(T()),T().slice(0,160));X.UI.shut();
 E('keepBack()');as(E(`held('${k}')`)===need[k],`set aside once, not twice: ${E(`held('${k}')`)}`);
 E(`S.pin.go=1`);as(!!E('pinGoal()'),'it can point the way: '+E('pinGoal().t'));E(`for(const k in MEND[0][3])S.st[k]=MEND[0][3][k]`);g.run(1,1/10);as(/Ready, at your bench/.test($('pinb').textContent)&&E('pinGoal().item')==='bench',$('pinb').textContent+', the arrow at the bench');
 {const h=await H({noimg:1,save:{...JSON.parse(E('GAME.json()')),t:Date.now()}});h.X.UI.shut();h.run(1,1/10);as(h.X.S.pin&&h.X.S.pin.id==='b:mend','still pinned after closing the game')}
 X.UI.mendJob();g.say(/Take the pin off/);as(!E('S.pin'),'off from the job itself');E('S.st.brass=0;for(const k in MEND[0][3])S.st[k]=0');X.UI.shut();X.UI.mendJob();g.say(/Pin what it needs/);as(E('S.pin&&S.pin.id')==='b:mend','and on again');X.UI.shut();E(`for(const k in MEND[0][3])S.st[k]=20`);
 X.UI.mendJob();for(let i=0;i<9&&X.UI.open;i++){const b=g.btns().find(b=>!/pin/i.test(b.textContent));if(!b)break;g.click(b);await g.wait(5)}g.run(1,1/10);as(E('S.mend.done')&&E('S.pin')===null&&$('pin').hidden,'handing it in takes the pin down');
 as(E("pinLook('b:mend')")===null,'nothing to pin with nothing on the bench');
 // every save, every village
 for(const f of fs.readdirSync(__dirname+'/saves')){const h=await H({noimg:1,save:load(f)}),e=h.X.evalIn;h.X.UI.shut();const r=e(`(()=>{const B=[];const L=todo();for(const r of L){const t=r.t+' '+r.d+r.i(38);if(/undefined|NaN|null|\\[object/.test(t))B.push(r.k+': '+r.t+' '+r.d);if(!r.a&&!r.who)B.push('no way '+r.k)}UI.book('notes');todoGoal();return[L.length,B]})()`);as(!r[1].length&&!h.errs.length,`${f}: ${r[0]} things ${r[1].slice(0,2)}${h.errs.slice(0,1)}`)}
 as(!g.errs.length,'no errors '+g.errs.slice(0,2).join());process.exit()})();
