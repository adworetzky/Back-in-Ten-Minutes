// What you hear: nothing before the first touch, nothing with the sound off, nothing in a hushed place, and each place only what its story allows. No phone is asked: this stands in for one.
const H=require('./h.js'),fs=require('fs'),as=(c,m)=>{if(!c){console.log('FAIL',m);process.exitCode=1}else console.log('ok',m)};
const load=f=>({...JSON.parse(fs.readFileSync(__dirname+'/saves/'+f)),t:Date.now()});
// a stand-in for the phone's sound: it only writes down what it is given
const phone=(w,o={})=>{Object.defineProperty(w.document,'hidden',{value:false,configurable:true});const L=[];w.LOG=L;w.MADE=0;const par=()=>({value:0,setValueAtTime(){},exponentialRampToValueAtTime(){},setTargetAtTime(v){this.value=v}}),node=k=>({k,gain:par(),frequency:par(),threshold:par(),ratio:par(),playbackRate:par(),connect(n){this.to=n;return n},disconnect(){this.off=1},start(){if(o.breaks)throw Error('no');L.push(this)},stop(){this.done=1}});
 w.AudioContext=class{constructor(){w.MADE++;this.state='suspended';this.destination=node('end');w.CTX=this}get currentTime(){return w.Date.now()/1000}resume(){this.state='running';return Promise.resolve()}suspend(){this.state='suspended'}createBufferSource(){return node('buf')}createGain(){return node('gain')}createOscillator(){return node('osc')}createDynamicsCompressor(){return node('press')}createBuffer(c,n){const a=new Float32Array(n);return{length:n,getChannelData:()=>a}}}};
(async()=>{const g=await H({noimg:1,save:load('dw.json')}),{X,w,d}=g,e=X.evalIn,D=X.GAME.dbg,touch=()=>w.dispatchEvent(new w.Event('pointerup'));X.UI.shut();
 // the sounds themselves
 const all=e(`Object.entries({...SOUND,...BED}).map(([k,f])=>{const a=f();let p=0,bad=0,s=0;for(const v of a){if(!(Math.abs(v)<=1))bad++;p=Math.max(p,Math.abs(v));s+=v}return[k,a.length/RATE,p,bad,Math.abs(s/a.length)]})`);
 as(all.every(([k,n,p,bad,dc])=>!bad&&p>.5&&n>.04&&n<12&&dc<.05),`${all.length} sounds, none silent, none torn: `+all.filter(([k,n,p,bad,dc])=>bad||p<=.5||dc>=.05));
 as(e("Object.keys(SOUND).every(k=>LOUD[k])&&Object.keys(LOUD).every(k=>SOUND[k])&&Object.keys(BED).every(k=>BEDS[k])&&Object.values(HUMS).every(h=>SOUND[h[0]])"),'each has a loudness');
 {let least=1;for(const k of e('Object.keys(BED)')){const a=e(`BED.${k}()`),n=a.length;let j=0,s=0;for(let i=1;i<4000;i++)s=Math.max(s,Math.abs(a[i]-a[i-1]));j=Math.abs(a[0]-a[n-1]);if(j>s*1.05)least=0}as(least,'and what goes round has no click where it joins')}
 // nothing until you touch the screen, and a phone without sound is no trouble
 touch();g.run(2);as(!g.errs.length,'no sound on this phone, no trouble');phone(w);g.run(1);as(w.MADE===0,'nothing before the first touch');touch();as(w.MADE===1&&w.CTX.state==='running','then it wakes');touch();as(w.MADE===1,'once');
 const heard=()=>{const L=w.LOG.splice(0);return L},sum=a=>{let n=a.length;for(let i=40;i<900;i+=37)n+=a[i]*i;return n.toFixed(3)},T={},names=L=>L.map(s=>s.buffer?T[sum(s.buffer.getChannelData())]:'osc');for(const[k,a]of e('[...Object.entries(SOUND),...Object.entries(BED)].map(([k,f])=>[k,f()])'))T[sum(a)]=k;
 const go=async n=>{D.go(n);for(let i=0;i<40&&(D.fadeTo||i<6||X.GAME.scene.name!==n);i++){g.run(.3,1/10);await g.wait(10)}};
 const at=(n,o={})=>e(`SND.around(${JSON.stringify({name:n,out:0,hall:0,x:0,y:0,...o})})`),out=(n,x=0,y=0)=>at(n,{out:1,x,y}),say=o=>Object.keys(o).sort().join();
 // each place, before and after
 {const was=e('JSON.stringify(S)');e("S.over=0;S.place=undefined;delete S.place;S.windback=0;S.river=0;S.part={}");as(say(out('town',1700,644))==='','the village starts out without a sound of its own');e('S.windback=1');as(say(out('town',1700,644))==='wind','then the wind');e('S.river=1');as(say(out('town',1700,644))==='river,wind'&&say(out('town',400,1200))==='wind','then the river, near it');as(out('town',1700,700).river>out('town',1450,700).river,'louder the closer');
  e('S.part.gov=1');{const T=w.Date.now,ts=[0,1,2,3].map(i=>{w.Date.now=()=>i*3e5;return say(out('town'))});w.Date.now=T;as(ts.filter(s=>/rain/.test(s)).length===1,'rain only while it rains')}
  as(say(at('bakery'))==='fire'&&say(at('mill'))===''||/rain/.test(say(at('mill'))),'a fire where there is a fire');as(say(out('under'))==='deep'&&/bees|rain/.test(say(out('orchard'))),'under the cliff, and in the orchard');as(/sea/.test(say(out('salt')))&&say(out('fen'))==='wind','and in the villages by the sea and on the hill');
  e('S.nobed=1');as(say(out('town'))===''&&say(at('bakery'))==='','background off: none of it');e(`S=JSON.parse(${JSON.stringify(was)})`)}
 // a low corner of the map where nothing is to be heard, by design
 e("S.place='cor';S.over=0");heard();e("SND.play('done');ring(440);tickSound();SND.frame({name:'cor',out:1,x:0,y:0,ph:3,mv:1},1)");as(heard().length===0,'the hushed place stays hushed');e("delete S.place;S.over=1");
 // walking, doors and fires
 await go('town');heard();e('S.once.tipsnd=1');w.dispatchEvent(Object.assign(new w.Event('keydown'),{key:'ArrowLeft'}));for(let i=0;i<30;i++)g.run(.1,1/30);w.dispatchEvent(Object.assign(new w.Event('keyup'),{key:'ArrowLeft'}));{const L=names(heard()),n=L.filter(k=>k==='grit').length;as(n>=5&&n<=24,`three seconds of walking: ${n} steps`);as(!!e('SND.beds.wind'),'with the wind behind it')}
 await go('shop');{const L=names(heard());as(L.includes('door'),'a door')}
 // a full shop is three sounds at most
 e("S.put=['cutter','winder','saw','pot','table','press'].map((k,i)=>({u:700+i,k,c:(i%3)*3,r:3+2*Math.floor(i/3),busy:0}));for(const m of S.put){m.busy=recOf(m);m.pr=0}S.power='wind';S.vane=1;S.help=[]");heard();e("for(let i=0;i<600;i++){for(const m of S.put)m.busy=recOf(m);SND.frame({name:'shop',hall:1,x:60,y:150,ph:0,mv:0},.05)}");{const L=new Set(names(heard()));const M=['cutter','winder','sawing','pot','table','press'].filter(k=>L.has(k));as(M.length<=3&&M.length>0,'machines nearest you, three kinds at most: '+M)}
 e("for(const m of S.put)m.busy=0;0");heard();e("for(let i=0;i<200;i++){for(const m of S.put)m.busy=0;SND.frame({name:'shop',hall:1,x:60,y:150,ph:0,mv:0},.05)}");as(!names(heard()).some(k=>['cutter','winder','sawing','pot','table','press'].includes(k)),'stopped machines make none');
 // sales don't pile up
 g.adv(5000);heard();e("for(let i=0;i<50;i++)SND.sold(1)");as(names(heard()).filter(k=>k==='coin').length===1,'fifty sales at once are one coin');
 // by hand, in each trade
 for(const[k,want]of[['cut','cut'],['beat','tock'],['heat','bellows'],['saw','saw'],['fit','tick'],['wind','click']]){heard();g.adv(2000);e(`(()=>{const c=document.createElement('canvas').getContext('2d');const H=HAND.${k}();H.down(26,120);if(H.move)H.move(60,120);for(let i=0;i<6;i++)H.draw(c,.05);if(H.up)H.up()})()`);as(names(heard()).includes(want),`${k}: sounds like it`)}
 // off is off
 e('S.mute=1');heard();g.run(1);e("SND.play('done');ring(440);tickSound();0");as(heard().length===0&&e('Object.keys(SND.beds).length')===0,'sound off: nothing, and what was going on has stopped');e('S.mute=0');
 X.UI.book('save');as(/Sound is on/.test(g.text())&&/Background sound is on/.test(g.text()),'both switches are on the Save page');g.click('#sheet [data-a="nobed"]');as(e('S.nobed')===1&&/Background sound is off/.test(g.text()),'background off');g.click('#sheet [data-a="mute"]');as(!/Background sound/.test(g.text()),'all off');g.click('#sheet [data-a="mute"]');g.click('#sheet [data-a="nobed"]');X.UI.shut();
 // the phone put away and taken out
 Object.defineProperty(d,'hidden',{value:true,configurable:true});d.dispatchEvent(new w.Event('visibilitychange'));as(w.CTX.state==='suspended','put away, it stops');Object.defineProperty(d,'hidden',{value:false,configurable:true});d.dispatchEvent(new w.Event('visibilitychange'));as(w.CTX.state==='running','and comes back');
 as(!g.errs.length,'no errors '+g.errs[0]);
 // sound that breaks doesn't break the game, and somebody who turned it off stays that way
 const h=await H({noimg:1,save:load('f1.json')});phone(h.w,{breaks:1});h.w.dispatchEvent(new h.w.Event('pointerup'));h.X.UI.shut();h.run(3);h.X.evalIn("SND.play('done');ring(300);HAND.cut().down(5,5)");as(!h.errs.length,'broken sound breaks nothing');
 const m=await H({noimg:1,save:{...load('f1.json'),mute:1}});phone(m.w);m.w.dispatchEvent(new m.w.Event('pointerup'));m.X.UI.shut();m.run(3);as(!m.w.MADE,'sound turned off before stays off')})().catch(e=>{console.log(e);process.exit(1)});
