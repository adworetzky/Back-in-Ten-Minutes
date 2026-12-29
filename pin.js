// Dwell: one thing you are saving up for, pinned to the screen, with what it still wants while you're out.
// S.pin={id:'r:casting',n:how many,was:what it looked like when pinned,fold,go,keep}
const VANE={n:'Roof vane',c:600,m:{brass:10,wood:16,gear:12},d:'Catches the wind and turns every machine in the shop for good. No more winding.'};
const helpMat=m=>({...helpCost().m,...{copper:{copper:12},steel:{steel:12},silver:{silver:8}}[m]||{brass:12}});
const toolCost=k=>({c:[0,150,700][S.tool[k]],m:{steel:S.tool[k]*5,brass:S.tool[k]*3}});
// a pinned job shows who it is for, and once you have it all, says to take it to them
const pinWho=id=>{const w=askWho(id),r=jobReady(id)||'',to=/^Take .* to (.+)$/.exec(r);return{ic:NAME[w]&&['faces','faces2','faces3'].some(f=>ATLAS[f]&&ATLAS[f][w])?z=>face(w,z):z=>ic('letter',z),ready:to?`Ready. Take it to ${to[1]}`:'You have what it takes',say:r}};
// each kind of thing: its name, picture, what it takes, and a number that changes once it has been done
const PINS={
 r:k=>{if(!REC[k]||ITEM[outOf(k)][1]==='kit'&&kitN(k))return null;return{t:recName(k),ic:z=>ic(outOf(k),z),m:REC[k].in,out:REC[k].out,many:ITEM[outOf(k)][1]!=='kit',at:REC[k].at,rec:k,ready:known(k)?'Ready to make':'You have what it takes'}},
 m:k=>{const b=z=>thing(k,z);if(k==='vane')return S.vane?null:{t:VANE.n,ic:b,m:VANE.m,c:VANE.c,was:0,ready:'Ready to build'};if(k==='ext'){const e=extNext();return e?{t:e.n,ic:EXTIC,m:e.m,c:e.c,was:extN(),ready:'Ready to build'}:null}
  return MACH[k]?{t:MACH[k].n,ic:b,m:MACH[k].m,c:buyCost(k),was:count(k)+boxN(k),ready:'Ready to build'}:null},
 u:u=>{const m=S.put.find(o=>o.u==u),c=m&&MACH[m.k]&&MACH[m.k].make&&lowL(m)<maxL()?upCost(m):null;return c?{t:'A faster '+MACH[m.k].n.toLowerCase(),ic:z=>thing(m.k,z,Math.max(m.l||1,lowL(m)+1),inOne(m)),...c,was:turns(m)*2-1,ready:'Ready to improve'}:null},
 h:m=>METAL[m]&&S.help.length<8?{t:`A ${m} helper`,ic:z=>ic('helper',z),m:helpMat(m),c:helpCost().c,was:S.help.length,ready:'Ready to build'}:null,
 f:k=>FIT[k]?{t:FIT[k].n,ic:z=>fitPic(k,z),m:FIT[k].m,was:fitN(k),ready:'Ready. Make it on a helper\'s page'}:null,
 t:k=>S.tool[k]&&S.tool[k]<3?{t:'A better '+k,ic:z=>ic(k,z),...toolCost(k),was:S.tool[k],ready:'Ready. Una can make it'}:null,
 p:k=>PROJ[k]&&!S.proj[k]?{t:PROJ[k].n,ic:z=>thing('notice',z),m:PROJ[k].m,c:PROJ[k].c,was:0,ready:'Ready, at the notice board'}:null,
 d:i=>ROAD[i]&&n0(S,'roads')===+i?{t:'The road to '+low1(ROAD[i][0]),ic:z=>thing('coach',z),m:ROAD[i][3],c:ROAD[i][2],was:+i,ready:'Ready, at the coach'}:null,
 j:id=>{const o=OLDNEED[id],s=stepOf(id);if(o&&S.q[id]===o[0])return{t:QUEST[id],...pinWho(id),m:{[o[1]]:o[2]},q:o[3]||0,was:o[0]};const m=s&&val(s.need);return m&&Object.keys(m).length?{t:QUEST[id],...pinWho(id),m,q:s.q||0,was:S.q[id]}:null}};
const pinLook=id=>{const[,a,k]=/^(\w):(.+)$/.exec(id)||[],f=PINS[a];if(!f||k in{})return null;const p=f(k);return p&&{...p,id,was:p.was||0}};
const pinned=()=>{const p=S.pin&&pinLook(S.pin.id);if(!p||p.was!==n0(S.pin,'was'))return null;const n=p.many?Math.max(1,S.pin.n||1):1;p.n=n;p.m=Object.fromEntries(Object.entries(p.m).map(([k,v])=>[k,v*n]));return p};
// what you have of a thing, counting only the good ones where only good ones will do
const inHand=(k,q)=>q&&isGood(k)?atLeast(k,q):have(k);
const recFor=k=>k==='charcoal'?k:Object.keys(REC).find(r=>outOf(r)===k);
// what is left to pick up, buy or be shown, once everything you hold and everything you can make has been used. [[what, have, need]]
function toGather(m,q){const left={},raw={},go=(k,n,q)=>{if(!(k in left))left[k]=inHand(k,q);const a=Math.min(left[k],n);left[k]-=a;n-=a;if(n<=0)return;const r=recFor(k);if(!r||!known(r)){raw[k]=(raw[k]||0)+n;return}const b=Math.ceil(n/REC[r].out);for(const i in REC[r].in)go(i,REC[r].in[i]*b)};
 for(const k in m)go(k,m[k],q);return Object.keys(raw).map(k=>[k,have(k),have(k)+raw[k]])}
const pinState=p=>{const L=Object.keys(p.m).map(k=>[k,inHand(k,p.q),p.m[k]]),miss=L.filter(l=>l[1]<l[2]),raw=toGather(p.m,p.q),poor=p.c&&S.p<p.c;return{L,miss,raw,poor,ready:!miss.length&&!poor}};
const whereText=k=>{const r=recFor(k);if(r&&!known(r)){const L=lesson(r);return L.who+(L.t?` Next: ${L.t.replace(/([^.?!"]|[^?!]")$/,'$1.')}`:'')}if(r)return k==='charcoal'?'Burn wood at your stove.':`You make ${ITEM[k][1]==='good'||/[^s]s$/.test(ITEM[k][0])?'them':'it'} at the ${REC[r].at}.`;return S.place?vil().stall[k]?'The stall sells it.':'It is out there somewhere.':WHERE[k]||''};

// ---- the strip under the goal, or a small button in the top row when it's folded
const pinOut=()=>!!(S&&S.pin&&!S.pin.fold);
UI.pinLine=arr=>{const p=S.pin&&pinned();if(S.pin&&!p){const o=S.pin;S.pin=null;if(PINS[o.id[0]])UI.toast('Done with what you had pinned. The pin is off.');GAME.fit()}
 const a=$('pin'),b=$('pinc');a.hidden=!p||arr||S.pin.fold;b.hidden=!p||arr||!S.pin.fold;document.body.classList.toggle('pinned',!a.hidden);if(!p)return;const s=pinState(p),inn=GAME.scene&&GAME.scene.hall,set=(e,h)=>{if(e.dataset.h!==h){e.dataset.h=h;e.innerHTML=h}};
 a.classList.toggle('ok',s.ready);b.classList.toggle('ok',s.ready);if(S.pin.fold){set(b,p.ic(26));return}
 const L=inn||!s.raw.length?s.miss:s.raw,f=Math.max(2,Math.floor((innerWidth-168)/60)),it=([k,h,n])=>`<span>${ic(k,20)}${fmt(h)}/${fmt(n)}</span>`;
 const say=s.ready?p.ready:!L.length?`<span>${ic('penny',20)}${fmt(S.p)}/${fmt(p.c)}</span>`:!inn&&!s.raw.length?'All gathered. Make the rest':L.slice(0,f).map(it).join('')+(L.length>f?`<span>+${L.length-f}</span>`:'');
 set($('pinb'),`${p.ic(26)}${say[0]==='<'?say:`<b>${say}</b>`}`)};
const pinBtn=id=>S.pin&&S.pin.id===id&&pinned()?btn('pin:'+id,'Pinned','pinb on'):btn('pin:'+id,'Pin','pinb');
const headed=(t,id)=>`<div class="hd"><h3>${t}</h3>${pinBtn(id)}</div>`;
const pinRow=(k,h,n,say)=>`<div class="${h>=n?'got':''}">${ic(k,30)}<span><b>${ITEM[k]?nice(k)[0].toUpperCase()+nice(k).slice(1):k}</b> ${fmt(h)} of ${fmt(n)}${h<n&&say?`<br><small>${esc(say)}</small>`:''}</span>${h>=n?'<em>&#10003;</em>':''}</div>`;
UI.pinned=()=>UI.sheet(()=>{const p=pinned();if(!p)return null;const s=pinState(p),made=s.miss.some(([k])=>{const r=recFor(k);return r&&known(r)});
 return{t:'Pinned',b:`<div class="mach">${p.ic(46)}<div><h3>${p.t}</h3><p>${s.ready?(p.say||p.ready)+'.':p.q>1?'It has to be fine, or better.':p.out>1?`Makes ${p.out*p.n}.`:'What it takes, and what you have.'}</p></div></div>${p.many?`<div class="dial"><span>How many times</span>${btn('pinn:-1','&minus;','q',p.n<2)}<b>${p.n}</b>${btn('pinn:1','+','q',p.n>98)}</div>`:''}${p.rec&&!known(p.rec)?`<div class="about">${lessonText(p.rec)}</div>`:''}
  <div class="rows pins">${s.L.map(l=>pinRow(...l,made||!s.raw.length?(r=>r&&known(r)?whereText(l[0]):s.raw.some(x=>x[0]===l[0])?'':whereText(l[0]))(recFor(l[0])):whereText(l[0]))).join('')}${p.c?`<div class="${s.poor?'':'got'}">${ic('penny',30)}<span><b>Pennies</b> ${fmt(S.p)} of ${fmt(p.c)}</span>${s.poor?'':'<em>&#10003;</em>'}</div>`:''}</div>
  ${made&&s.raw.length?`<h3>Still to find, for all of it</h3><div class="rows pins">${s.raw.map(l=>pinRow(...l,whereText(l[0]))).join('')}</div>`:''}
  ${S.put.some(o=>MACH[o.k]&&MACH[o.k].make)||S.help.length?`<div class="dial"><span>Set aside from the machines</span>${btn('pinkeep',S.pin.keep!==0?'Yes':'No',S.pin.keep!==0?'on':'q')}</div>`:''}`,
  f:btn('pingo',S.pin.go?'Stop pointing':'Point the way',S.pin.go?'on':'')+btn('pinfold',S.pin.fold?'Show it again':'Fold it away','q')+btn('unpin','Take the pin off','q')}},{live:1});
const setPin=id=>{const p=id&&pinLook(id),old=S.pin;S.pin=p?{id,n:1,was:p.was}:null;UI.toast(p?`Pinned: ${p.t.toLowerCase()}`:'The pin is off.');keepBack();GAME.fit();GAME.save();return old};
Object.assign(ACT,{pinsee(){UI.pinned()},pin(...a){const id=a.join(':');setPin(S.pin&&S.pin.id===id&&pinned()?null:id);UI.redraw();GAME.after()},unpin(){setPin(null);UI.shut()},pinn(d){if(!S.pin)return;S.pin.n=Math.max(1,Math.min(99,(S.pin.n||1)+ +d));keepBack();UI.redraw()},pinkeep(){if(!S.pin)return;S.pin.keep=S.pin.keep===0?1:0;keepBack();UI.redraw()},
 pingo(){if(!S.pin)return;S.pin.go=S.pin.go?0:1;S.pin.go?UI.shut():UI.redraw();GAME.after()},pinfold(){if(!S.pin)return;S.pin.fold=S.pin.fold?0:1;UI.shut();GAME.fit();GAME.after()}});
// the arrow, when you've asked it to point at the next thing the pin wants
const pinGoal=()=>{if(!S.pin||!S.pin.go)return null;const p=pinned();if(!p)return null;const s=pinState(p),home=at=>aim([homeShop(),0,0,at])||{};if(s.raw.length){const l=s.raw.find(l=>srcOf(l[0]))||s.raw[0],g=srcOf(l[0])||{},r=recFor(l[0]),L=r&&lesson(r);return{t:`${cap1(nice(l[0]))}: ${fmt(l[1])} of ${fmt(l[2])}${L&&L.t?`. ${L.t.split(': "')[0]}`:''}`,p:g.p,spot:g.spot,at:g.at,item:null}}
 if(s.miss.length){const r=recFor(s.miss[0][0]);return{t:`Make ${nice(s.miss[0][0])}: ${fmt(s.miss[0][1])} of ${fmt(s.miss[0][2])}`,...home(REC[r].at),item:REC[r].at}}
 if(s.poor)return{t:`${fmt(S.p)} of ${fmt(p.c)} pennies`};if(p.rec)return{t:known(p.rec)?`${p.t}: ready to make`:`${p.t}: you have what it takes`,...home(p.at),item:p.at};if(/^j:/.test(p.id)){const id=p.id.slice(2);return Q[id]&&(Q[id].place||'')!==(S.place||'')?null:GAME.toward(id)}return{t:`${p.t}: ${p.ready[0].toLowerCase()+p.ready.slice(1)}`,...(/^b:/.test(p.id)?{...home('bench'),item:'bench'}:/^[muhsl]:/.test(p.id)?home():/^t:/.test(p.id)?aim(['forge']):/^p:/.test(p.id)?aimWho('notice'):aimWho('coach'))}};
// making the pinned thing counts it off, and the last one takes the pin down
{const f=craft;craft=function(r,score){const x=f(r,score);if(x&&S.pin&&S.pin.id==='r:'+r){S.pin.n=(S.pin.n||1)-1;if(S.pin.n<1){S.pin=null;UI.toast('That was the pinned one. The pin is off.');GAME.fit()}}return x}}
