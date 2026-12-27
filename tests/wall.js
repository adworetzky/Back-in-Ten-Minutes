// The back wall: what hangs there, hanging it by hand and by button, and everything on it still doing its work.
const H=require('./h.js'),fs=require('fs'),as=(c,m)=>{if(!c){console.log('FAIL',m);process.exitCode=1}else console.log('ok',m)};
const load=f=>({...JSON.parse(fs.readFileSync(__dirname+'/saves/'+f)),t:Date.now()});
(async()=>{const g=await H({save:load('dw.json'),w:390,h:760,dpr:2}),{X,d}=g,e=X.evalIn,D=X.GAME.dbg;X.UI.shut();X.UI.fast=1;for(let i=0;i<80&&!(X.GAME.art.IMG.items&&X.GAME.art.IMG.more);i++)await g.wait(100);
 const go=async n=>{D.go(n);for(let i=0;i<40&&(D.fadeTo||i<6||X.GAME.scene.name!==n);i++){g.run(.3,1/10);await g.wait(40)}};
 as(e("Object.keys(WALL).every(k=>(DECOR[k]||MACH[k])&&wallPic({k,c:3,r:-1})&&!size(k)[2])"),'everything that may hang has a picture for it: '+e("Object.keys(WALL).length"));
 // where: never over a window, never on top of another
 for(const ext of[0,3]){e(`S.ext=${ext};S.put=S.put.filter(o=>o.k==='bench'||o.k==='stove');S.box=[]`);const n=e(`(()=>{let n=0,p;const L=[];while((p=wallSpot('jar',L,dimOf('shop')))&&n<99){L.push({u:9000+n++,k:'jar',c:p[0],r:p[1]})}return L.some(o=>{const[x,y]=tileXY(o.c,o.r);return[[42,81],[194,234],[265,304]].some(([a,b])=>x+3<b&&x+23>a)||y>FY||y-27<33.9||x+26>FX+dimOf('shop')[0]*TL+1})?-1:n})()`);as(n===(ext?14:10),`room for ${n} small things, clear of the windows, shop ${ext}`)}
 as(!e("fits([],'cutter',3,-1,0)")&&!e("fits([],'shelf',6,-1,0)")&&!e("fits([],'ship',3,-2,0)")&&e("fits([],'ship',3,-1,0)")&&!e("fits([],'jar',3,-3,0)")&&!e("fits([{u:1,k:'ship',c:3,r:-1}],'jar',4,-2,0)"),'only what belongs there, where there is room');
 // by button
 await go('shop');e("S.box=[];S.put=S.put.filter(o=>o.k==='bench'||o.k==='stove');S.put[0].c=0;S.put[0].r=3;S.put[1].c=0;S.put[1].r=6;S.put.push({u:700,k:'shelf',c:4,r:3},{u:701,k:'cuckoo',c:7,r:5},{u:702,k:'cutter',c:4,r:7});GAME.shopped()");
 const n1=e("[shelfCap(),buyCost('shelf'),custRate()].join()");X.UI.machine(700);g.click('#sheet [data-a="hang:700"]');as(e("byU(700).r")<0&&e("[shelfCap(),buyCost('shelf'),custRate()].join()")===n1,'a shelf goes up, and holds what it held');
 let sp=X.GAME.scene.spots.find(s=>s.id==='shelf:700');as(sp&&sp.hung&&sp.hit[1]<90,'it can still be tapped');sp.act();as(/places full/.test(d.getElementById('sheet').textContent)&&/Take it down/.test(d.getElementById('sheet').textContent),'and still says what is for sale');X.UI.shut(true);
 // walk to it: with the floor clear, and with a machine standing in front
 for(const way of['clear','behind a machine']){if(way!=='clear')e("byU(702).c=byU(700).c;byU(702).r=0;GAME.shopped()");sp=X.GAME.scene.spots.find(s=>s.id==='shelf:700');as(e(`free(GAME.scene.g,${sp.at[0]},${sp.at[1]})`)&&sp.at[1]<(way==='clear'?125:170),`somewhere to stand in front of it, ${way}: ${sp.at.map(Math.round)}`)}
 as(e("guest&&true")&&(()=>{let ok=true;e("S.goods.mouse=[3,0,0,0]");for(let i=0;i<30;i++)try{g.run(2)}catch(x){ok=false}return ok&&!g.errs.length})(),'customers come in all the same');
 const page=X.GAME.scene.spots.find(s=>s.id==='cuckoo:701');page.act();as(/Hang it on the wall/.test(d.getElementById('sheet').textContent),'a clock says it can hang');[...d.querySelectorAll('#sheet button')].find(b=>/Hang it on/.test(b.textContent)).click();await g.wait(30);as(e("byU(701).r")===-1,'and does');
 e("ACT.unhang(701)");as(e("byU(701).r")>=0,'and comes down again');
 // by hand, in Arrange
 X.GAME.arrange(true);g.run(.3);const at=(x,y)=>{const c=X.GAME.cam||D.cam;return[x,y]};
 e("S.box.push({u:710,k:'mask'},{u:711,k:'saw'})");X.GAME.shopped();const tap=u=>{const b=d.querySelector(`#slots [data-u="${u}"]`);b.onclick({detail:0})};tap(710);as(e("byU(710)&&S.put.includes(byU(710))&&byU(710).r")<0,'a mask goes to the wall by itself');tap(711);as(e("S.put.includes(byU(711))&&byU(711).r")>=0,'a saw does not');X.GAME.arrange(false);
 // full wall
 e("for(let i=0;i<20;i++){const p=wallSpot('jar',S.put,dimOf('shop'));if(p)S.put.push({u:8000+i,k:'jar',c:p[0],r:p[1]})}");const was=e("byU(701).r");e("ACT.hang(701)");as(e("byU(701).r")===was,'a full wall says so, and nothing moves');
 // two in one, on the wall
 e("S.put=S.put.filter(o=>o.k!=='jar');S.box.push({u:720,k:'shelf'});ACT.joindo(700,720)");as(e("inOne(byU(700))")===2&&e("byU(700).r")<0&&e("wallPic(byU(700))!==wallPic({k:'shelf',c:3,r:-1})"),'two shelves in one stay up, and look it');X.UI.shut(true);
 // the hall, and the later villages
 e("S.hall=1;S.windback=1;S.box.push({u:730,k:'shelf'})");await go('hall');X.GAME.arrange(true);e("byU(730)");e("place(S.box.splice(S.box.findIndex(o=>o.u===730),1)[0],3,-1)");X.GAME.shopped();X.GAME.arrange(false);as(e("zOf(byU(730))")==='hall'&&X.GAME.scene.spots.some(s=>s.id==='shelf:730'&&s.hung),'in the great hall too');
 // closed and opened
 const s=JSON.parse(e('GAME.json()'));s.t=Date.now();const h=await H({noimg:1,save:s});const L=a=>JSON.stringify(a.map(o=>[o.u,o.k,o.c,o.r]));as(L(h.X.S.put)===L(s.put)&&!h.errs.length,'closed and opened, everything hangs where it hung');
 for(const p of['salt','fen','cor']){const f={salt:'sa.json',fen:'fe.json',cor:'co_.json'}[p],q=await H({noimg:1,save:load(f)});q.X.evalIn("S.put.push({u:9100,k:'shelf',c:5,r:-1})");const z=JSON.parse(q.X.evalIn('GAME.json()')),b=await H({noimg:1,save:z});as(b.X.S.put.some(o=>o.u===9100&&o.r===-1)&&!b.errs.length,p+': the wall works there')}
 as(!g.errs.length,'no errors '+g.errs.slice(0,2).join());process.exit()})();
