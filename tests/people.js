// The people in the notes: only those you have met, what they want, where they are, what you know, and a log that is right about what happened and silent about what it can't know.
const H=require('./h.js'),fs=require('fs'),as=(c,m)=>{if(!c){console.log('FAIL',m);process.exitCode=1}else console.log('ok',m)};
const load=f=>({...JSON.parse(fs.readFileSync(__dirname+'/saves/'+f)),t:Date.now()});
(async()=>{const g=await H({noimg:1,w:375,h:667}),{X,d}=g,e=X.evalIn,U=X.UI,S=()=>X.S,T=[],body=()=>g.text().replace(/\s+/g,' ').trim(),list=()=>{U.shut();U.sel.ppl=null;U.book('people');const t=body();T.push(t);return t},open=(k,p='')=>{list();g.click(`[data-a="ppl:${k}${p?':'+p:''}"]`);const t=body();T.push(t);return t},rows=()=>[...d.querySelectorAll('.ppl button b')].map(b=>b.textContent);
 U.shut();U.book('notes');as([...d.querySelectorAll('.tabs.t6 button')].map(b=>b.textContent).join()==='Notes,People,Stores,Book,Callings,Save','six tabs');
 as(e("Object.keys(NAME).every(k=>FOLKS[k]&&FOLKS[k][0].length<34&&FOLKS[k][1].length<90)"),'a word about everybody there is');as(/Nobody yet/.test(list())&&!d.querySelector('.ppl'),'empty at first, and no word of who is to come');
 // met, asked, told, given, helped
 const talk=k=>{U.shut();e(`TALKTO('${k}')`)};
 S().stat.made=9;S().stat.sold=9;S().q.start='done';delete S().goal.start;talk('bettany');U.shut();as(rows.call(list())&&rows().join()==='Bettany'&&/The baker/.test(body())&&/Has something to ask you/.test(body()),'the first of them: '+body().slice(0,90));
 let t=open('bettany');as(/At Bettany's bakery/.test(t)&&/You and Bettany ?Today ?You met\.$/.test(t.replace(' Everybody you know','').replace('Everybody you know','')),t.slice(-90));
 talk('bettany');g.say(/run off/);g.say(/make one/);t=open('bettany');as(/Asked for your help: The heavy loaf/.test(t)&&/Make an oven governor/.test(t)&&!/Has something to ask/.test(t),'asked, and in hand: '+t.slice(0,150));as(/What you know ?Bettany's oven/.test(t),'and what you know');
 as(/Helping with: The heavy loaf/.test(list()),'the list says so');
 talk('ivo');talk('ivo');g.say(/fern/);g.say(/Take/);t=open('ivo');as(/Gave you something for the shop: fern/.test(t),'what was given');talk('ivo');g.say(/Ask about Ottoline/);t=open('ivo');as(/What you know ?Ivo: the last afternoon/.test(t)&&!/You heard/.test(t),'a thing is said once');
 talk('gudrun');talk('gudrun');g.say(/full drawer/);g.say(/Take the/);talk('bettany');g.say(/letter/);g.say(/one place too many/);as(/You brought a letter/.test(open('bettany')),'a letter');
 e("S.st.steel=9;S.st.gear=9;S.st.spring=9;S.goods.governor=[0,1,0,0]");as(e("PPL.wantsYou('osk')")!=null,'');talk('bettany');g.say(/Fit the/);U.shut();e("done('loaf')");t=open('bettany');as(/You helped: The heavy loaf/.test(t)&&/A friend of yours/.test(t),'helped, and a friend');as(t.indexOf('You helped')<t.indexOf('You met.'),'the newest is first');
 // a job done with two people is in both, and only for those you have met
 S().met.hetty=S().met.lorna=1;e("S.q.tell=1;done('tell')");as(/You helped: Tell my sister/.test(open('hetty'))&&/Had a part in: Tell my sister/.test(open('lorna')),'one job, two people');
 e("S.q.clock=3;S.goal.clock='The clock runs.'");as(!/clock with no name/i.test(list()),'whose clock it is, is not told');delete S().goal.clock;
 // mended for somebody
 {const i=e("MEND.findIndex(m=>m[1]==='Ivo')");e(`S.mend={i:${i},done:0,t:0};S.mendn=0;S.st={gear:9,spring:9,brass:9,steel:9,wood:9,oil:9,glass:9,wool:9};S.stat.sold=9;UI.shut();UI.mendJob()`);g.click('[data-a="say:0"]');g.click('[data-a="say:0"]');as(/You mended: a walking stick/.test(open('ivo')),'a thing mended: '+open('ivo').match(/You mended[^A-Z]*/))}
 // days
 g.adv(26*3600e3);as(/Yesterday/.test(open('ivo'))&&!/Today/.test(body()),'yesterday');g.adv(9*24*3600e3);as(!/Yesterday|Today/.test(open('ivo'))&&/(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d/.test(body()),'and after that, the date');
 // the way there
 open('ivo');g.click('[data-a="pplead:ivo"]');as(!U.open&&S().lead&&S().lead.at[0]==='inn','lead me there');as(e('leadOk()')!=null,'and the arrow knows it');S().lead=null;
 // the page and back, where you were
 open('ivo');g.click('[data-a="pplall"]');as(rows().length>=5,'back to everybody');U.book('call');U.book('people');open('ivo');g.click('[data-a="tab:people"]');as(rows().length>=5,'the tab goes back too');U.shut();
 // kept, and a damaged log does no harm
 {const s=JSON.parse(e('GAME.json()')),h=await H({noimg:1,save:s});as(JSON.stringify(h.X.S.log)===JSON.stringify(s.log),'kept with the game, '+JSON.stringify(s.log).length+' letters');for(const bad of[[],7,'x',{ivo:3},{ivo:[1,null,['q'],['n',999,5],['g','nothing',5]]}]){const b=await H({noimg:1,save:{...s,log:bad}});b.X.UI.shut();b.X.UI.book('people');b.click('[data-a="ppl:ivo"]');b.X.UI.shut();b.X.evalIn("PPL.gave('fern');TALKTO('ivo')");as(!b.errs.length&&!/undefined|null/.test(b.text()),'damaged: '+JSON.stringify(bad).slice(0,40))}}
 // older games: everybody they had met, each with something true, no dates, nothing that wasn't there
 for(const f of fs.readdirSync(__dirname+'/saves').filter(f=>/json$/.test(f))){const s=load(f),h=await H({noimg:1,save:s,w:375,h:667}),E=h.X.evalIn,V=h.X.UI;V.shut();V.book('people');const want=Object.keys(s.met||{}).filter(k=>E(`!!NAME['${k}']`)),got=[...h.d.querySelectorAll('#body>.ppl button')].map(b=>b.dataset.a.split(':')[1]);const all=h.text();let bad='',n=0,helped=0;
  const look=(k,p,o)=>{V.sel.ppl=[k,p];V.redraw();const t=h.text();T.push(t);n++;if(/undefined|null|\[object|Today|Yesterday/.test(t)||!/You met\./.test(t))bad+=k+': '+t.slice(-160)+' ';for(const b of h.d.querySelectorAll('.plog b')){helped++;if(!Object.keys(o.q).some(q=>o.q[q]==='done'&&E(`QUEST['${q}']`)===b.textContent))bad+=k+' '+b.textContent}};
  for(const k of want)look(k,'',s);for(const p in s.others||{})for(const k of Object.keys(s.others[p].met||{}))look(k,p,s.others[p]);as(got.slice().sort().join()===want.slice().sort().join()&&!bad&&!h.errs.length,`${f}: ${n} people, ${helped} things done together ${bad.slice(0,300)} ${h.errs.slice(0,1)}`)}
 {const h=await H({noimg:1,save:load('full.json')}),E=h.X.evalIn;h.X.UI.shut();h.X.UI.book('people');const p0=E('performance.now()');for(let i=0;i<20;i++){h.X.UI.sel.ppl=null;h.X.UI.redraw()}as((E('performance.now()')-p0)/20<60,'quick to open');as(!h.X.S.log,'looking writes nothing')}
 as(T.every(t=>!/[\u2013\u2014]/.test(t)),'no dashes');as(!g.errs.length,'no errors '+g.errs[0]);process.exit()})().catch(e=>{console.log('FAIL',e);process.exit(1)});
