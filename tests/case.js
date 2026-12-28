// The opening: what you came to find out, what she left lying about, who can be asked, and the callings after the first neighbor. Older games are asked nothing.
const H=require('./h.js'),fs=require('fs'),as=(c,m)=>{if(!c){console.log('FAIL',m);process.exitCode=1}else console.log('ok',m)};
const load=f=>({ver:'9999-1-1.1',...JSON.parse(fs.readFileSync(__dirname+'/saves/'+f)),t:Date.now()});
const go=async(g,n)=>{const D=g.X.GAME.dbg;D.go(n);for(let i=0;i<40&&(D.fadeTo||i<4||g.X.GAME.scene.name!==n);i++){g.run(.3,1/10);await g.wait(5)}};
(async()=>{const g=await H({noimg:1,w:375,h:667}),{X,d}=g,e=X.evalIn,U=X.UI,S=()=>X.S,D=X.GAME.dbg,place=()=>d.getElementById('place').textContent,notes=()=>{U.shut();U.book('notes');const t=g.text().replace(/\s+/g,' ');U.shut();return t},T=[];
 const use=re=>{const s=D.spots().find(s=>re.test(s.id));if(!s)throw Error('no '+re);D.use(s);g.run(.1)};
 // the first pages: no more of them than there were, a reason to be here, and a name
 let n=0;T.push(g.text());while(U.open&&U.open.page&&n<9){g.click('[data-a="say:0"]');n++;T.push(g.text())}as(n===5&&d.getElementById('myname'),`${n} taps to the coat`);as(/find out/.test(T[2])&&/"Tuppence"/.test(T[2]),'why you came, and who meets you');U.shut();
 let t=notes();as(/^What happened to Ottoline\?/.test(t)&&/get the shop working/.test(t)&&!/What you know so far/.test(t),'the question is first in the notes: '+t.slice(0,60));
 // seen once each, with no page of their own
 await go(g,'shop');as(/Back in ten minutes/.test(place())&&!U.open,'the card on the door, under the name of the shop');await go(g,'town');await go(g,'shop');as(!/ten minutes/.test(place()),'once');
 use(/^stove/);as(/kettle/.test(g.text()),'the stove');g.run(1);as(/kettle/.test(g.text()),'and it stays while you look');U.shut();use(/^stove/);as(!/kettle/.test(g.text()),'once');U.shut();
 use(/^oldcutter/);as(/one word/.test(g.text()),'the old gear cutter');U.shut();use(/^oldcutter/);as(/one word/.test(g.text()),'the label is still in it, until it is mended');U.shut();
 t=notes();as(/What you know so far \(3\)/.test(t)&&S().notes.filter(n=>n[0]==='case').length===3,'three things in the notes');
 // no callings before you have helped somebody, whatever you sell
 S().stat.sold=5;S().stat.made=6;X.GAME.step('sold');g.run(8,1/10);as(!U.open&&!S().call.length&&!S().once.called,'nobody asks what you are good at yet');U.book('call');as(/Help one of your neighbors/.test(g.text())&&!d.querySelector('[data-a="choose"]'),'and the page says when');U.shut();
 e("S.q.start='done';delete S.goal.start");t=notes();as(/people will talk to you/.test(t),'the shop runs, and the line moves on');
 // people to ask
 for(const[w,room]of[['bettany','bakery'],['ivo','inn'],['salome','inn'],['gudrun','post']]){S().met[w]=1;U.talk(w,X.TALK[w]());as(g.btns().length<=6,w+': no more than six things to say, '+g.btns().length);g.say(/Ask about Ottoline/);T.push(g.text());U.shut()}
 t=notes();as(/What you know so far \(7\)/.test(t),'seven things now');e("for(const k in ASKED)TALK[k]();TALK.bettany().o.find(o=>/Ottoline/.test(o[0]))[1]()");as(/\(7\)/.test(notes()),'asking twice adds nothing');
 // the first neighbor
 S().xp.maker=60;e("friend('bettany')");X.GAME.down=true;g.run(4,1/10);as(!U.open,'not while a finger is down');X.GAME.down=false;g.run(3,1/10);as(U.open&&/good at/.test(d.getElementById('title').textContent)&&/counts/.test(g.text()),'the first neighbor helped, and then the callings');as(/You have made a start/.test(d.querySelector('[data-a="cpick:maker"]').textContent)&&!/start/.test(d.querySelector('[data-a="cpick:sleuth"]').textContent),'what you have done so far shows');
 U.shut();g.run(8,1/10);as(!U.open,'asked once');U.book('call');g.say(/Choose two/);g.click('[data-a="cpick:maker"]');g.click('[data-a="cpick:neighbor"]');g.say(/That/);as(S().call.join()==='maker,neighbor'&&d.querySelector('[data-a="gift:maker:1:0"]'),'and it can be done later, with the practice counted');U.shut();
 // every line, in order, and nothing before its time
 {const L=[];const at=s=>{e(s);const t=e('caseSays()');as(!L.includes(t)&&t.length<215,`${s.slice(0,40)}: ${t.length} letters`);L.push(t);return t};as(!/great clock|piece/i.test(at("0")),'the clock is not named');as(!/great clock|piece/i.test(at("S.q.loaf=4")),'nor with something in your hands');at("S.q.loaf='done';S.windback=1");at("S.clue.tags=1");at("S.clue.clicks=S.clue.apprentice=1");at("S.clue.fifteen=1");at("S.clue.two=1");T.push(...L)}
 as(e("askAfter('ivo').length")===0,'with the first piece back, Ivo has more to talk about');e('S.over=1');t=notes();as(!/^What happened/.test(t)&&/What happened to Ottoline \(7 clues\)/.test(t),'when it is over, it goes with the finished things');
 as(T.every(t=>!/[\u2013\u2014]/.test(t)),'no dashes');as(!g.errs.length,'no errors '+g.errs[0]);
 // a game saved halfway through the start, and every older one
 for(const q of[0,1,2,3,4]){const s=load('f1.json');Object.assign(s,{q:{start:q},call:[],once:{},friend:{},notes:[],goal:{},part:{},windback:0,clue:{},hint:{}});s.stat={...s.stat,sold:q>3?3:0,made:1};const h=await H({noimg:1,save:s});h.run(3,1/10);h.X.UI.shut();h.X.UI.book('notes');as(/^What happened to Ottoline\?/.test(h.text())&&!h.errs.length,'halfway, at step '+q+' '+h.errs.slice(0,1));h.X.UI.shut()}
 {const s=load('f1.json');Object.assign(s,{call:[]});s.once={...s.once,called:1};const h=await H({noimg:1,save:s});h.X.UI.shut();h.run(6,1/10);as(!h.X.UI.open,'somebody who put the callings off is not asked again');h.X.UI.book('call');as(/Choose two/.test(h.text()),'and can still choose');h.X.UI.shut()}
 for(const f of fs.readdirSync(__dirname+'/saves').filter(f=>/json$/.test(f))){const s=load(f),h=await H({noimg:1,save:s}),pl=h.X.S.place,E=h.X.evalIn;h.X.UI.shut();const n=E('S.notes.length');h.run(6,1/10);await go(h,E('homeShop()'));as(!h.X.UI.open&&E('S.notes.length')===n&&!/ten minutes/.test(h.d.getElementById('place').textContent),f+': nothing asked, nothing found lying about');h.X.UI.book('notes');as((!pl&&!h.X.S.over)===/^What happened to Ottoline\?/.test(h.text())&&!/undefined/.test(h.text())&&!h.errs.length,`${f} ${pl||'dwell'}: ${h.text().slice(26,110)}`)}
 process.exit()})().catch(e=>{console.log('FAIL',e);process.exit(1)});
