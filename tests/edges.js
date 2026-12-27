// Doors, gates and people at the edge of a place are never under the buttons, on any phone, at any zoom or shop size.
const H=require('./h.js'),fs=require('fs');
const PHONES=[['SE in Safari',375,553,0,0],['SE on the Home Screen',375,667,0,0],['mini in Safari',375,629,0,0],['15 in Safari',393,659,0,0],['15 on the Home Screen',393,852,59,34],['Pro Max on the Home Screen',430,932,59,34],['small',320,568,0,0]];
const only=process.argv[2]?PHONES.filter(p=>p[0].includes(process.argv[2])):PHONES;
(async()=>{let bad=0,n=0;const no=(...a)=>{if(bad++<25)console.log('BAD',...a)};
for(const[name,w,h,st,sb]of only)for(const f of['full.json','sa.json','fe.json','co_.json'])for(const pin of/Safari$/.test(name)&&w<393||w===430?[0]:[0,1]){
 const g=await H({noimg:1,w,h,save:JSON.parse(fs.readFileSync(__dirname+'/saves/'+f))}),{X,d}=g,D=X.GAME.dbg,ev=X.evalIn;X.UI.shut();d.getElementById('top').style.top=10+st+'px';d.getElementById('bottom').style.bottom=Math.max(20,sb)+'px';
 if(pin)ev("S.pin={id:'m:till',n:1,was:PINS.m('till').was};GAME.fit()");const T=st+(pin?158:108),B=h-Math.max(20,sb)-57;
 const settle=()=>{g.w.dispatchEvent(new g.w.Event('resize'))};
 const see=(what,x,y0,y1)=>{n++;const a=D.toScreen(x,y0)[1],b=D.toScreen(x,y1)[1],X_=D.toScreen(x,y1)[0];if(b>B+.5||a<T-.5||X_<0||X_>w)no(name,f,what,'from',a|0,'to',b|0,'clear',T,B)};
 const go=s=>{D.go(s);for(let i=0;i<14;i++)g.run(.2,1/10);X.UI.shut();return X.GAME.scene.name===s};
 for(const r of ev('Object.keys(ROOM)')){if(!go(r))continue;const shop=X.GAME.scene.hall&&r!=='hall';for(const e of shop?[0,1,2,3]:[0]){if(shop){ev(`S.ext=${e}`);X.GAME.rebuild()}const sc=X.GAME.scene;
  for(const z of[1,.05,1.6,9]){D.pl.x=137;D.pl.y=sc.h-28;settle();D.zoom(.001);if(z!==.05){D.zoom(1/(D.Z/Math.min(w/274,D.Z*99))*z)}settle();const o=sc.spots.find(s=>s.id==='out'),W=`${r} ext ${e} zoom ${D.Z.toFixed(2)}`;
   see(W+' door',137,sc.h-28,sc.h+2);see(W+' you',D.pl.x,D.pl.y-36,D.pl.y);if(z===.05){const a=D.toScreen(0,0),b=D.toScreen(sc.w,sc.h);if(b[1]>B+9||a[1]<T-9-(sc.hall?24*D.Z:0)||a[0]<-1||b[0]>w+1)no(W,'zoomed right out, the whole room',a,b)}
   D.pl.y=110;settle();see(W+' back wall',137,70,110)}
  if(sc.hall){D.pl.y=sc.h-28;Object.defineProperty(d.getElementById('tray'),'offsetHeight',{value:170,configurable:true});X.GAME.arrange(true);const c0=ev(`dimOf('${r==='hall'?'hall':'shop'}')`),a=D.toScreen(20,32)[1],b=D.toScreen(20,96+c0[1]*26)[1];n++;if(a<st-2||b>h-170)no(name,r,e,'arranging: top of the wall',a|0,'last row',b|0,'tray at',h-170);X.GAME.arrange(false)}}
  if(shop){ev('S.ext=3');X.GAME.rebuild()}
  // push down, and you are outside
  if(st===0&&w===375&&h===553){const sc=X.GAME.scene;D.pl.x=137;D.pl.y=sc.h-40;const c=d.getElementById('c');g.ev('pointerdown',180,300,c);g.ev('pointermove',180,364,c);g.run(1.5);g.ev('pointerup',180,364,c);g.run(1.5);n++;if(X.GAME.scene.name===r&&!D.fadeTo)no(r,'pushing down did not go out');await g.wait(5);g.run(2)}}
 for(const s of['town','moor','works','orchard','under','salt','fen','cor']){if(!go(s))continue;const sc=X.GAME.scene;for(const z of[.001,1,99]){D.zoom(99);D.zoom(.001);if(z>.001)D.zoom(z===1?1/ev('S.z'):99);
  const at=(what,x,y)=>{D.pl.x=x;D.pl.y=y;settle();see(`${s} zoom ${D.Z.toFixed(2)} ${what}`,x,y-36,y)};
  for(const o of X.WAY.filter(q=>q[0]===s))at('way to '+o[1],Math.min(sc.w-10,Math.max(10,o[2]+o[4]/2)),Math.min(sc.h-6,Math.max(12,o[3]+o[5]/2)));at('bottom edge',sc.w/2,sc.h-8);at('top edge',sc.w/2,14);for(const q of D.spots().filter(q=>q.act&&q.at)){at(q.id,q.at[0],q.at[1])}}}
 if(g.errs.length)no(f,g.errs[0])}
console.log(n,'looked at,',bad,'covered');process.exit(bad?1:0)})()
