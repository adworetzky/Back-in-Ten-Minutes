// An improved machine looks improved: every machine, every number, on the floor, in the tray, on its own page and in Stats, and older games show it at once.
const H=require('./h.js'),fs=require('fs'),nc=require('@napi-rs/canvas'),as=(c,m)=>{if(!c){console.log('FAIL',m);process.exitCode=1}else console.log('ok',m)};
const load=f=>JSON.parse(fs.readFileSync(__dirname+'/saves/'+f));
(async()=>{const s0=load('dw.json');s0.t=Date.now();const g=await H({save:s0,w:390,h:700,dpr:2}),{X,d}=g,e=X.evalIn,raw=el=>Object.getPrototypeOf(nc.createCanvas(1,1).getContext('2d')).__get(el);X.UI.shut();
 for(const f of['items','more'])for(let i=0;i<80&&!X.GAME.art.IMG[f];i++)await g.wait(100);
 const L=e("Object.keys(MACH).filter(k=>MACH[k].make)"),SPR=X.GAME.art.SPR;as(L.length>8,'machines that can be improved: '+L.join(', '));
 const plain=(k,W,H,ax,ay)=>{const q=SPR[k],c=nc.createCanvas(W,H);c.getContext('2d').drawImage(X.GAME.art.IMG[q[0]].__raw,q[1],q[2],q[3],q[4],(ax-q[5])*4,(ay-q[6])*4,q[3],q[4]);return c};
 // compared at the size a phone shows: one pixel to a shop unit and a half, in light and dark alone, so that color is not doing the telling
 const small=(c,p)=>{const o=nc.createCanvas(130,170),x=o.getContext('2d');x.fillStyle='#b9a27a';x.fillRect(0,0,130,170);x.drawImage(c,(14-p.ax)*1.5,(108-p.ay)*1.5,p.w/4*1.5,p.h/4*1.5);const D=x.getImageData(0,0,130,170).data,G=[];for(let i=0;i<D.length;i+=4)G.push(D[i]*.3+D[i+1]*.59+D[i+2]*.11);return G};
 for(const k of L){as(!e(`grownPic('${k}',1)`),`${k}: number 1 is as it always was`);let prev=null,low=1e9,at=0,wide=0,foot=0;const q=SPR[k];
  for(let l=1;l<=12;l++){const p=l>1?e(`grownPic('${k}',${l})`):{ax:q[5],ay:q[6],w:q[3],h:q[4]};if(!p){as(0,`${k} ${l} has a picture`);continue}const G=small(l>1?raw(p.c):plain(k,q[3],q[4],q[5],q[6]),p);if(prev){const n=G.filter((v,i)=>Math.abs(v-prev[i])>28).length;if(n<low){low=n;at=l}}prev=G;
   if(l>1){const c=raw(p.c),D=c.getContext('2d').getImageData(0,0,p.w,p.h).data;let x0=1e9,x1=0,y1=0;for(let y=0;y<p.h;y++)for(let x=0;x<p.w;x++)if(D[(y*p.w+x)*4+3]>40){x0=Math.min(x0,x);x1=Math.max(x1,x);y1=Math.max(y1,y)}wide=Math.max(wide,-(x0/4-p.ax),x1/4-p.ax-(q[3]/4-q[5]));foot=Math.max(foot,y1/4-p.ay-(q[4]/4-q[6]))}}
  as(low>=22,`${k}: each number differs from the last in light and dark, least at ${at}: ${low} dots`);as(wide<=12&&foot<=4,`${k}: it keeps to its place on the floor (${wide.toFixed(1)} over, ${foot.toFixed(1)} under)`)}
 as(e('Object.keys(MACH).filter(k=>MACH[k].make).every(k=>upCost({k,l:1}).c>0)&&LVL_WORDS.length===LVL_TOP+1')&&e("[5,8,12].every(n=>LVL_WORDS[n])"),'a name for every new part');
 as(!e("grownPic('drive',4)")&&!e("grownPic('till',3)")&&e("grownPic('saw',40)===grownPic('saw',12)"),'nothing for things that cannot be improved, and nothing past the last');
 // an older game: what was improved before shows, and nothing in the game changed
 const had=s0.put.filter(m=>m.l>1);console.log('  already improved in this save:',had.map(m=>m.k+' '+m.l).join(', ')||'none');
 e(`S.ext=3;S.hall=1;S.windback=1;S.put=S.put.filter(o=>['bench','stove','till'].includes(o.k)&&0);S.box=[];let u=5000;for(let i=0;i<12;i++)S.put.push({u:u++,k:'cutter',c:i%4*2+(i%4>1?1:0),r:2+Math.floor(i/4)*3,l:i+1,off:1})`);
 const pics=[],o=X.GAME.art;const P_=Object.getPrototypeOf(nc.createCanvas(1,1).getContext('2d')),was=P_.drawImage;let seen=[];P_.drawImage=function(i,...a){if(i&&i.tagName==='CANVAS')seen.push(i);return was.call(this,i,...a)};
 const D=X.GAME.dbg,go=async n=>{D.go(n);for(let i=0;i<40&&(D.fadeTo||i<6||X.GAME.scene.name!==n);i++){g.run(.3,1/10);await g.wait(40)}};X.UI.fast=1;await go('shop');seen=[];g.run(.1);const shows=n=>seen.includes(e(`grownPic('cutter',${n})`).c);as([2,3,4,5,6,7,8,9,10,11,12].filter(shows).length>=5,'on the floor: '+[2,3,4,5,6,7,8,9,10,11,12].filter(shows).join(', '));if(process.argv[2])g.shot(process.argv[2]);
 e("S.put.forEach((m,i)=>{if(i%2)m.z='hall'})");await go('hall');seen=[];g.run(.1);as([2,4,6,8,10,12].some(shows),'and in the great hall: '+[2,4,6,8,10,12].filter(shows).join(', '));P_.drawImage=was;
 // the panels
 const css=n=>[...d.querySelectorAll('#sheet i.ic')].filter(i=>i.className.includes('lv-cutter'+n)).length;
 X.UI.machine(5000);as(css(2)===1&&!css(1)&&/It gets a riveted sill/.test(g.text()),'its page shows what the next one looks like: '+g.text().slice(-160).replace(/\s+/g,' '));
 e("S.p=1e9;for(const k in S.st)S.st[k]=999");X.UI.machine(5000);g.click('#sheet [data-a="up:5000"]');as(e("S.put.find(m=>m.u===5000).l")===2&&css(2)===1&&css(3)===1,'once improved, the page has the new one, and the one after');X.UI.shut();
 X.UI.machine(5011);as(css(12)===1&&/As fast as it goes/.test(g.text()),'the last one says so');X.UI.shut();
 X.UI.sel.money='work';X.UI.sel.wk='flow';X.UI.sales();as([...d.querySelectorAll('#sheet i.ic')].some(i=>/lv-cutter/.test(i.className)),'the Workshop page shows it');X.UI.shut();
 e("S.pin='u:5003'");as(/lv-cutter5/.test(e("PINS.u('5003').ic(40)")),'a pinned improvement shows what you are saving for');
 e("S.box.push({u:6000,k:'saw',l:4})");X.GAME.arrange(true);as(/lv-saw4/.test(d.getElementById('slots').innerHTML),'put away in the tray, it is still itself');X.GAME.arrange(false);
 as(d.querySelectorAll('style').length<40,'and one line of style each, however often a page is drawn');
 as(!g.errs.length,'no errors '+g.errs.slice(0,2).join());
 // if the pictures are not in yet, the plain one stands in
 const n=await H({noimg:1,save:{...load('dw.json'),t:Date.now()}});n.X.UI.shut();for(const f in n.X.GAME.art.IMG)delete n.X.GAME.art.IMG[f];as(!n.X.evalIn("grownPic('saw',3)")&&/items/.test(n.X.evalIn("thing('saw',40,3)"))&&!n.errs.length,'and before the pictures are in, the plain one');
 {const h=await H({noimg:1,save:{...load('f1.json'),t:Date.now()}}),e=h.X.evalIn;e("S.part={};S.over=0;S.gift={}");as(e('maxL()')===12,'number 12 is open from the start, and the price is what holds it back');e("var m_=S.put.find(o=>MACH[o.k]&&MACH[o.k].make);m_.l=5;delete m_.j;UI.machine(m_.u)");as(/Make it faster/.test(h.d.getElementById('sheet').textContent),'and a number 5 can be improved');}
 for(const f of['f1.json','sa.json','fe.json','co_.json','full.json']){const s={...load(f),t:Date.now()},h=await H({noimg:1,save:s});const lv=a=>JSON.stringify(a.map(m=>[m.u,m.k,m.c,m.r,m.l||1]));as(lv(h.X.S.put)===lv(s.put)&&!h.errs.length,`${f}: every machine where it was, at the number it was (${s.put.filter(m=>m.l>1).length} improved)`)}
 process.exit()})();
