// The notice board: opened with the button on the screen, everything on it built, and still there the next time. And in every place, nothing you can look at opens a page that is gone again before you can read it.
const H=require('./h.js'),fs=require('fs'),z=require('zlib');let bad=0,built=0;const no=(...a)=>{bad++;console.log('FAIL',...a)};
(async()=>{
 const s=JSON.parse(fs.readFileSync(__dirname+'/saves/dw.json'));delete s.place;s.at=['town',1242,768];s.proj={hall:1};s.p=1e9;s.ver=/VER='([^']+)'/.exec(fs.readFileSync(__dirname+'/../save.js','utf8'))[1];s.notips=1;s.pin=null;
 let g=await H({noimg:1,save:s}),{X,d}=g,sh=d.getElementById('sheet');g.run(1);
 const shut=()=>{if(!sh.hidden)g.click('#close');g.run(.2)};shut();
 const ev=t=>X.evalIn(t),up=()=>ev('Object.keys(PROJ).filter(k=>PROJ[k].if()&&!S.proj[k])');const n=up().length;
 if(n<2)no('nothing on the board to test');
 for(let i=0;i<30;i++){g.run(.5);const b=d.getElementById('act');if(b.hidden||b.textContent!=='Read the notice board'){no('no button for the board',b.textContent);break}
  g.click(b);g.run(1);if(sh.hidden||!g.text()){no('the board shuts as soon as it opens');break}
  const k=up()[0];if(!k){if(!/blue glove|weather/.test(g.text()))no('an empty board says',g.text().slice(0,80));shut();break}
  const M=ev(`PROJ.${k}`),was=X.S.p;for(const q in M.m)X.S.st[q]=Math.max(X.S.st[q]||0,M.m[q]);ev('UI.redraw()');g.click('[data-a="proj:'+k+'"]');g.run(.3);
  built++;if(!X.S.proj[k]||X.S.p!==was-M.c)no(k,'was not built, or cost something else');if(sh.hidden||!g.text())no(k,'says nothing once built');shut()}
 if(up().length)no('left on the board',up());if(g.errs.length)no(g.errs[0]);
 // every place there is, in games from several stages
 let seen=0;const flash=new Set();
 for(const f of['v28.2-p3','v28.2-late','v28.2-end','v28.2-fen','v28.2-cor','v28.2-salt']){const o=JSON.parse(z.gunzipSync(fs.readFileSync(`${__dirname}/oldsaves/${f}.json.gz`)));g=await H({noimg:1,save:o.save||o.S||o});X=g.X;const el=g.d.getElementById('sheet');g.run(.5);
  const keep=JSON.stringify(X.S);let opened=0;const old=X.UI.sheet;X.UI.sheet=function(...a){opened++;return old.apply(this,a)};
  const names=[...new Set([X.GAME.scene.name,...Object.keys(X.LAND)])];
  for(const w of names){try{X.GAME.dbg.go(w)}catch{continue}g.run(1.2);if(!X.GAME.scene||X.GAME.scene.name!==w)continue;const ids=X.GAME.scene.spots.filter(p=>p.act&&p.label).map(p=>p.id);
   for(const id of ids){const p=X.GAME.scene.spots.find(p=>p.id===id);if(!p||X.GAME.scene.name!==w)continue;opened=0;X.UI.shut(true);const at=X.GAME.scene;try{p.act()}catch(e){no(f,w,id,e.message);continue}seen++;if(opened&&el.hidden)flash.add(w+' '+id);X.UI.shut(true);if(X.GAME.scene!==at||X.GAME.scene.name!==w){g.run(1);try{X.GAME.dbg.go(w)}catch{break}g.run(1.2)}}}
 }
 if(seen<100)no('only looked at',seen);if(flash.size)no('opens and is gone:',[...flash].join(', '));
 console.log(bad?'':`ok the notice board, ${built} things built from it, and ${seen} things looked at`);process.exit(bad?1:0)})();
