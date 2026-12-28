// Dwell: what you hear. Every sound is worked out here from numbers, so there are no sound files to fetch.
// SOUND: things that happen, once. BED: what goes on behind them. A place is as quiet as its story says: no wind, river, rain or bells until they are back, and none of it where hushed() (cor.js).
// S.mute: no sound at all. S.nobed: only the things that happen. S.vol: how loud, 1 to 5; 3 for anyone who hasn't chosen. Nothing in here may ever stop the game, so whatever touches the phone's sound is wrapped in try.
const RATE=24000;
const {SOUND,BED}=(()=>{let s=1;const seed=n=>{s=n},no=()=>{s=(s*16807)%2147483647;return s/1073741823.5-1}; // noise that comes out the same every time
 const make=(sec,f)=>{const a=new Float32Array(Math.round(sec*RATE));for(let i=0;i<a.length;i++)a[i]=f(i/RATE,i);return a};
 const low=(hz,q=0)=>{const k=1-Math.exp(-TAU*hz/RATE);return x=>q+=k*(x-q)},high=hz=>{const l=low(hz);return x=>x-l(x)},band=(a,b)=>{const h=high(a),l=low(b),m=low(b);return x=>m(l(h(x)))};
 // something struck: [pitch, how loud, how long it rings]
 const struck=(M,t)=>{if(t<0)return 0;let v=0;for(const[f,a,d]of M)if(t<d*7)v+=a*Math.exp(-t/d)*Math.sin(TAU*f*t);return v*Math.min(1,t*1500)};
 const wood=(f,d=.03)=>[[f,1,d],[f*2.57,.5,d*.6],[f*4.4,.25,d*.4]],metal=(f,d=.09)=>[[f,1,d],[f*1.51,.6,d*.8],[f*2.34,.5,d*.6],[f*3.62,.3,d*.4]],pluck=(f,d=.4)=>[[f,1,d],[f*2,.25,d*.5],[f*5.8,.14,d*.12]];
 const row=(L,sec)=>{seed(11);return make(sec,t=>L.reduce((v,[at,M,a=1])=>v+a*struck(M,t-at),0))},puff=(sec,f,env,n=5)=>{seed(n);return make(sec,t=>f(no())*env(t))},hump=(t,a,b)=>t<a?t/a:Math.exp(-(t-a)/b);
 const both=(...L)=>{const a=new Float32Array(Math.max(...L.map(x=>x.length)));for(const x of L)x.forEach((v,i)=>{a[i]+=v});return a},times=(a,k)=>a.map(v=>v*k);
 const bell=f=>[[f*.5,.35,1.6],[f,1,1.3],[f*1.19,.4,.9],[f*1.5,.25,.7],[f*2,.45,.6],[f*2.74,.2,.35],[f*4.1,.1,.18]];
 const S_={
  // feet
  floor:()=>both(row([[0,wood(310,.02)]],.12),times(puff(.05,low(900),t=>Math.exp(-t/.012)),1.6)),grit:()=>puff(.1,band(700,3600),t=>hump(t,.008,.022)*(no()>-.3?1:.3),3),snow:()=>puff(.16,band(500,2400),t=>hump(t,.03,.04)*(no()>.1?1:.25),8),
  // gathering
  chop:()=>both(row([[0,wood(330,.045)]],.25),times(puff(.05,high(900),t=>Math.exp(-t/.006)),.7)),pick:()=>both(row([[0,metal(1900,.06)]],.3),times(puff(.04,high(1500),t=>Math.exp(-t/.005)),.5)),scrap:()=>row([[0,metal(1240,.05)],[.045,metal(1730,.04),.7],[.1,metal(980,.05),.8],[.17,metal(2210,.03),.4]],.4),
  scoop:()=>puff(.24,band(500,3000),t=>hump(t,.07,.045),4),rustle:()=>puff(.3,high(1800),t=>hump(t,.05,.03)+(t>.13?.7*hump(t-.13,.04,.04):0),6),good:()=>row([[0,metal(2350,.12)],[.06,metal(3140,.14),.8]],.6),dull:()=>row([[0,wood(235,.045)]],.25),
  // the bench and the stove
  saw:()=>puff(.2,band(900,4200),t=>Math.sin(Math.PI*Math.min(1,t/.2))*(.6+.4*Math.sin(TAU*85*t)),7),cut:()=>row([[0,metal(2600,.012)],[.034,metal(2350,.012),.8],[.068,metal(2700,.012),.7]],.14),click:()=>row([[0,wood(1500,.008)]],.05),tock:()=>row([[0,wood(820,.022)]],.12),tick:()=>row([[0,wood(1900,.01)]],.06),bellows:()=>puff(.42,band(180,900),t=>hump(t,.13,.09),9),
  ratchet:()=>row([0,.07,.135,.195,.25,.3,.345].map((t,i)=>[t,wood(1100+i*70,.012),.7+i*.05]),.5),hammer:()=>row([[0,metal(1420,.09)],[.19,metal(1460,.12)]],.8),drop:()=>both(row([[0,wood(230,.045)]],.25),times(puff(.05,low(1200),t=>Math.exp(-t/.01)),.8)),
  rough:()=>row([[0,pluck(392,.25)]],.7),plain:()=>row([[0,pluck(587)],[.1,pluck(784)]],1.1),fine:()=>row([[0,pluck(587)],[.09,pluck(784)],[.18,pluck(988)]],1.4),best:()=>row([[0,pluck(587)],[.09,pluck(784)],[.18,pluck(988)],[.3,pluck(1175,.7)],[.3,pluck(1568,.6),.5]],2.2),done:()=>row([[0,pluck(392,.5)],[.14,pluck(587,.5)],[.28,pluck(784,.7)]],2),
  piece:()=>row([[0,bell(330)],[.02,bell(494),.4]],4),
  // the machines at work
  cutter:()=>row([0,.05,.1,.15].map((t,i)=>[t,metal(1500+i*40,.01),1-i*.15]),.25),winder:()=>row([0,.09,.16,.22,.27].map((t,i)=>[t,wood(700+i*60,.012),.8]),.35),sawing:()=>puff(.34,band(600,2600),t=>Math.sin(Math.PI*Math.min(1,t/.34))*(.7+.3*Math.sin(TAU*60*t)),12),pot:()=>row([[0,[[310,1,.04]]],[.06,[[420,1,.035]],.8],[.21,[[360,1,.04]],.7]],.4),table:()=>row([[0,wood(1250,.012)],[.3,wood(980,.014),.8]],.42),press:()=>both(row([[0,wood(230,.05)],[.12,metal(900,.03),.4]],.35),times(puff(.05,low(1000),t=>Math.exp(-t/.012)),.7)),steam:()=>puff(.5,high(1500),t=>hump(t,.06,.12),13),
  // people, doors and paper
  coin:()=>row([[0,metal(3100,.05)],[.075,metal(3900,.09),.8]],.5),shopbell:()=>row([[0,metal(1870,.22)],[.13,metal(1870,.26),.6]],1.4),door:()=>both(row([[0,wood(1400,.01),.5],[.09,wood(270,.045)]],.35),times(puff(.2,band(300,1200),t=>t<.09?0:hump(t-.09,.01,.03)),.6)),paper:()=>puff(.16,high(2200),t=>hump(t,.03,.025)+(t>.07?.5*hump(t-.07,.02,.025):0),14),tap:()=>row([[0,wood(520,.012)]],.06)};
 for(const[k,M,l]of[[0,pluck(1175,.35),.9],[1,pluck(784,.4),1],[2,pluck(587,.4),1.1],[3,wood(196,.07),.5]])S_['organ'+k]=()=>row([[0,M]],l);
 // a piece of noise that can go round and round: the end is mixed into the start
 const loop=(sec,f,n)=>{seed(n);const x=RATE>>1,a=make(sec+.5,f),L=a.length-x,b=a.slice(0,L);for(let i=0;i<x;i++){const k=i/x;b[i]=a[i]*Math.sqrt(k)+a[L+i]*Math.sqrt(1-k)}return b};
 const B_={
  wind:()=>{const f=band(160,520),g=band(700,1500);return loop(9,t=>{const n=no();return f(n)*(1+.5*Math.sin(TAU*t/9)+.3*Math.sin(TAU*t/3))+g(n)*.25*(1+Math.sin(TAU*t/4.5+1))},21)},
  river:()=>{const f=band(500,1700),g=low(9),h=band(1500,4000);return loop(7,()=>{const n=no();return f(n)*(1+g(no())*14)+h(n)*.35},22)},
  sea:()=>{const f=band(200,1100),h=band(900,4000);return loop(11,t=>{const n=no(),w=Math.pow(.5+.5*Math.sin(TAU*t/5.5),2.2);return f(n)*(.3+w)+h(n)*w*.7},23)},
  rain:()=>{const f=band(1200,6000);let d=0,q=0,p=0;return loop(6,()=>{const n=no();if(no()>.9985){d=1;q=1500+900*no()}d*=.994;p+=TAU*q/RATE;return f(n)*.7+d*.3*Math.sin(p)},24)},
  fire:()=>{const f=low(420);let d=0;const h=high(1200);return loop(8,()=>{if(no()>.9993)d=.5+.5*Math.abs(no());d*=.985;return f(no())*.5+h(no())*d},25)},
  bees:()=>loop(6,t=>{let v=0;for(const[f,p]of[[214,0],[226,2],[239,4]]){const u=(f*t+.35*Math.sin(TAU*t/1.5+p)*3)%1;v+=(u*2-1)*(.5+.5*Math.sin(TAU*t/3+p))}return v},26),
  deep:()=>{const f=low(140);return loop(8,t=>f(no())*2+.35*Math.sin(TAU*110*t)*(1+.4*Math.sin(TAU*t/4))+.2*Math.sin(TAU*165*t)*(1+Math.sin(TAU*t/8)),27)}};
 // each one is worked out the first time it is wanted, as loud as it can go, and then kept
 const kept=(T,top)=>{const K={};return Object.fromEntries(Object.keys(T).map(k=>[k,()=>{if(K[k])return K[k];const a=T[k]();let m=0;if(top)for(const v of a)m=Math.max(m,Math.abs(v));else{for(const v of a)m+=v*v;m=Math.sqrt(m/a.length)*5}for(let i=0;i<a.length;i++)a[i]=Math.max(-1,Math.min(1,a[i]/(m||1)*.98));return K[k]=a}]))};
 return{SOUND:kept(S_,1),BED:kept(B_,0)}})();
// how loud each is, how soon it may come again (in seconds), and how much it varies
const LOUD={floor:[.05,.1,.09],grit:[.045,.1,.12],snow:[.06,.1,.12],chop:[.2,.05,.07],pick:[.12,.05,.05],scrap:[.11,.05,.1],scoop:[.13,.05,.1],rustle:[.09,.05,.1],good:[.1,0,0],dull:[.16,0,0],saw:[.1,.11,.08],cut:[.12,.05,.05],click:[.09,.03,.02],tock:[.16,.05,0],tick:[.08,.03,.04],bellows:[.13,.05,.06],ratchet:[.15,.2,0],hammer:[.11,.1,.02],drop:[.2,.05,.05],rough:[.09,0,0],plain:[.085,0,0],fine:[.09,0,0],best:[.1,0,0],done:[.09,.5,0],piece:[.17,1,0],
 organ0:[.07,0,0],organ1:[.08,0,0],organ2:[.08,0,0],organ3:[.13,0,0],cutter:[.05,0,.04],winder:[.05,0,.05],sawing:[.045,0,.05],pot:[.05,0,.08],table:[.045,0,.02],press:[.07,0,.04],steam:[.03,0,.05],coin:[.075,.12,.03],shopbell:[.05,4,.01],door:[.15,.3,.04],paper:[.05,.15,.08],tap:[.06,.05,.04]};
const BEDS={wind:.035,river:.05,sea:.05,rain:.04,fire:.045,bees:.016,deep:.05};
// which machine sounds like what, and how often
const HUMS={cutter:['cutter',1.3],winder:['winder',1.9],saw:['sawing',1.25],pot:['pot',2.1],table:['table',1.7],press:['press',2.3],pit:['press',3.1],bigpress:['press',1.6],boiler:['steam',2.8]};
const vol=()=>S.vol||3,LEVEL=[0,.1,.18,.32,.56,1]; // 5 dB a step
let AC=null;const SND=(()=>{let out=null,all=null,mix=null,last={},T={},beds={},half=0,bufs={},wait=9,sold=0;
 const quiet=()=>!S||!!S.mute||hushed(),on=()=>{if(!AC||AC.state!=='running'||quiet())return false;all.gain.value=LEVEL[vol()];return true};
 // a phone keeps sound back until it has been touched once. 'ambient' lets music from elsewhere play on, and minds the silent switch
 const wake=()=>{try{if(quiet()||document.hidden)return;if(!AC){const C=window.AudioContext||window.webkitAudioContext;if(!C)return;try{if(navigator.audioSession)navigator.audioSession.type='ambient'}catch{}AC=new C();out=AC.createDynamicsCompressor();out.threshold.value=-14;out.ratio.value=6;all=AC.createGain();all.gain.value=LEVEL[vol()];out.connect(all);all.connect(AC.destination);mix=AC.createGain();mix.gain.value=2.2;mix.connect(out)}if(AC.state!=='running'){const p=AC.resume();if(p&&p.catch)p.catch(()=>{})}}catch{}};
 const buf=(k,f)=>{if(bufs[k])return bufs[k];const a=f(),b=AC.createBuffer(1,a.length,RATE);b.getChannelData(0).set(a);return bufs[k]=b};
 const play=(k,v=1,rate=1)=>{try{if(!on()||!SOUND[k])return false;const[g0,gap,wob]=LOUD[k],t=AC.currentTime;if(last[k]!=null&&t-last[k]<gap)return false;last[k]=t;const s=AC.createBufferSource(),g=AC.createGain();s.buffer=buf(k,SOUND[k]);s.playbackRate.value=rate*(1+wob*(Math.random()*2-1));g.gain.value=g0*v;s.connect(g);g.connect(mix);s.start();return true}catch{return false}};
 // a bed comes up and goes down slowly, and is let go when it has been silent for a while
 const bed=(k,v,dt)=>{let b=beds[k];if(!b){if(!v)return;const s=AC.createBufferSource(),g=AC.createGain();s.buffer=buf('bed-'+k,BED[k]);s.loop=true;g.gain.value=0;s.connect(g);g.connect(mix);s.start(0,Math.random()*3);b=beds[k]={s,g,v:-1,idle:0}}if(Math.abs(b.v-v)>.002){b.v=v;b.g.gain.setTargetAtTime(v,AC.currentTime,v?.7:.35)}b.idle=v?0:b.idle+dt;if(b.idle>4){b.s.stop();b.g.disconnect();delete beds[k]}};
 const hush=()=>{for(const k in beds){try{beds[k].s.stop();beds[k].g.disconnect()}catch{}}beds={}};
 // what goes on in the place you're in: each bed, and how loud. Tests ask this too
 const around=o=>{const n=o.name,R={};if(S.nobed)return R;
  if(o.out){const w=S.windback||VIL[n]?1:0;if(n==='under')R.deep=1;else{if(w)R.wind=(n==='moor'||n==='fen'?1.25:n==='salt'?.7:.8)*(1+Math.min(1,o.gust||0)*.8);if(raining()&&!winter()&&!VIL[n])R.rain=1;if(n==='orchard'&&!R.rain)R.bees=1;if(n==='salt')R.sea=.8;
   if(n==='town'&&S.river){let d=1e9;for(const[x,y]of RIVER)d=Math.min(d,Math.hypot(x-o.x,y-o.y));R.river=Math.max(0,1-Math.max(0,d-60)/420)}}}
  else{const fix=ROOM[n]&&ROOM[n].fix||[],hot=fix.some(f=>f[0]==='oven'||f[0]==='stove_hot'||f[0]==='hearth'),z=zoneOf(n),busy=o.hall&&powered()&&S.put.some(m=>zOf(m)===z&&m.busy&&!m.off&&['pot','kiln','muffle','pit'].includes(m.k));if(hot)R.fire=1;else if(busy||o.hall&&S.work&&REC[S.work.r].at==='stove')R.fire=.6;if(raining()&&!winter()&&!vilOf(n))R.rain=.3}
  for(const k in R)if(!(R[k]>.02))delete R[k];else if(o.busy)R[k]*=.6;return R};
 const works=(o,dt)=>{const z=zoneOf(o.name),near={};for(const m of S.put){const h=HUMS[m.k];if(!h||zOf(m)!==z||m.off||!(m.busy||m.k==='bigpress'||m.k==='boiler'&&power()==='steam'))continue;const[x,y]=tileXY(m.c,m.r),d=Math.hypot(x+12-o.x,y-o.y);if(!near[h[0]]||near[h[0]][0]>d)near[h[0]]=[d,h,m]}
  // the three nearest, of different kinds, so that a full shop is not a din
  for(const[d,h,m]of Object.values(near).sort((a,b)=>a[0]-b[0]).slice(0,3)){T[m.u]=(T[m.u]==null?Math.random()*h[1]:T[m.u])-dt;if(T[m.u]<=0){T[m.u]=h[1]/(1+.05*((m.l||1)-1))*(.96+.08*Math.random());play(h[0],(o.busy?.5:1)/(1+(d/80)*(d/80)))}}};
 const frame=(o,dt)=>{try{if(!on()){if(AC&&quiet())hush();return}if((wait+=dt)>.2){const R=around(o);for(const k in BEDS)if(R[k]||beds[k])bed(k,(R[k]||0)*BEDS[k],wait);wait=0}
  const h=Math.floor(o.ph*2);if(h!==half){half=h;if(o.mv&&!S.nobed)play(o.out?o.name==='fen'?'snow':'grit':'floor')}
  if(o.hall&&!S.nobed&&powered())works(o,dt)}catch{}};
 for(const e of['pointerup','touchend','click','keydown'])addEventListener(e,wake,true);
 document.addEventListener('visibilitychange',()=>{try{if(AC)document.hidden?AC.suspend():wake()}catch{}});
 // any button, and any page
 document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('button'))play('tap')},true);
 return{play,frame,around,wake,on,get out(){return out},get beds(){return beds},
  gather(k){const N=NODE[k];play(N.tool==='axe'?'chop':N.tool==='pick'?'pick':N.give==='scrap'?'scrap':['sand','clay','charcoal'].includes(N.give)?'scoop':'rustle')},
  made(x){if(x)play(isGood(x.k)?['rough','plain','fine','best'][x.q]:'tock')},
  // a sale: in the shop, or heard from outside it. Late in the game there are many a minute, so not every one
  sold(inn){const t=AC?AC.currentTime:0;if(t-sold<2.5&&t>=sold)return;sold=t;play('coin',inn?1:.6);if(inn)play('shopbell')}}})();
{const sh=UI.sheet;UI.sheet=(...a)=>{SND.play('paper');return sh.apply(UI,a)}}
function ring(f,v=.12){try{SND.wake();if(!SND.on())return;const t=AC.currentTime;[[1,1],[2.01,.4],[2.76,.25],[5.4,.1]].forEach(([m,a])=>{const o=AC.createOscillator(),g=AC.createGain();o.frequency.value=f*m;g.gain.setValueAtTime(v*a*.7,t);g.gain.exponentialRampToValueAtTime(.0001,t+1.6/m);o.connect(g);g.connect(SND.out);o.start(t);o.stop(t+1.7)})}catch{}}
function tickSound(f=1800,v=.03){try{if(!SND.on())return;const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type='square';o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+.04);o.connect(g);g.connect(SND.out);o.start(t);o.stop(t+.05)}catch{}}
// the hand work sounds like what it is
for(const k in HAND){const mk=HAND[k];HAND[k]=(...a)=>{const H=mk(...a),{down,move,up,draw}=H;let on=0,t=0,x0=0,y0=0;
 H.down=function(x,y){on=1;t=0;x0=x;y0=y;if(this.res==null)SND.play({cut:'cut',beat:'tock',heat:'bellows'}[k]||'click');return down&&down.call(this,x,y)};
 if(move)H.move=function(x,y){if(on&&this.res==null&&Math.hypot(x-x0,y-y0)>(k==='fit'?9:14)){x0=x;y0=y;SND.play(k==='saw'?'saw':'tick')}return move.call(this,x,y)};
 if(up)H.up=function(...q){on=0;return up.apply(this,q)};
 if(k==='wind')H.draw=function(g,dt){if(on&&this.res==null&&(t+=dt)>.1){t=0;SND.play('click')}return draw.call(this,g,dt)};return H}}
