// The puzzles say what you have been told, and who hasn't been asked, without giving away what you haven't found.
const H=require('./h.js'),fs=require('fs'),as=(c,m)=>{if(!c){console.log('FAIL',m);process.exitCode=1}else console.log('ok',m)};
const base=()=>JSON.parse(fs.readFileSync('saves/dw.json'));
(async()=>{let s=base();s.q.peal=2;s.row=[3,6,1,7,2,5,4];s.notes=s.notes.filter(n=>n[0]!=='peal');delete s.kit?.tuner;s.goal.peal='x';
 s.notes.push(['peal','Ivo: it goes in on 3 and out on 4.']);
 let g=await H({noimg:1,save:s,w:320,h:568});const{X}=g,ev=X.evalIn;X.UI.shut();ev("S.kit&&delete S.kit.tuner");
 const row=ev('S.row').slice();as(row.join()==='3,6,1,7,2,5,4','a save in the middle of the tune loads, tune and all');
 const tips=()=>[...g.d.querySelectorAll('#body .n,#body .tip')].map(p=>p.textContent).join(' | ');
 X.UI.peal();let t=tips();console.log('  ',t);as(/Ivo: it goes in on 3/.test(t),'the found clue is there');as(/Bettany or Salome/.test(t)&&/floor/.test(t)&&!/Ivo[^:]*might/.test(t),'and who is left');
 as(!/[125-7]/.test(t),'no numbers that weren\'t found');X.UI.shut();
 for(const k of['bettany','salome']){ev(`{const p=TALK.${k}();const o=p.o.find(q=>/old peal/.test(q[0]));if(!o)throw Error('no peal from ${k}');o[1]()}`)}
 ev('ROOMLOOK.marks()');as(ev("S.notes.filter(n=>n[0]==='peal').length")===4,'the floor is in the notes too');ev('ROOMLOOK.marks()');as(ev("S.notes.filter(n=>n[0]==='peal').length")===4,'once');
 X.UI.peal();t=tips();console.log('  ',t);as(/enough/.test(t)&&!/might/.test(t),'nobody left to ask');
 const read=()=>{const n=t.match(/Ivo: it goes in on (\d) and out on (\d)/),b=t.match(/Bettany: (\d), (\d), (\d)/),c=t.match(/fifth is (\d)/),f=t.match(/next to last is (\d)/);return[n[1],b[1],b[2],b[3],c[1],f[1],n[2]].join()};as(read()===row.join(),'and the notes are the whole tune');
 X.UI.shut();
 // the moor
 ev("S.q.moon=0;delete S.q.moon;S.open.moor=1;S.notes=S.notes.filter(n=>n[0]!=='moon');S.q.moon=1;moonPick();S.sight=[];if(S.carry)delete S.carry.moon");
 const page=ev("(()=>{const p=LOOK.standing('widow');return p.t})()");console.log('  ',page);as(/Dorrit is certain/.test(page)&&/still in the peat/.test(page),'the stones say what you know');as(/peat/.test(ev("goalT('moon')")),'the goal says go and read');
 ev('LOOK.cuts()');as(ev("S.notes.filter(n=>n[0]==='moon').length")===2,'both looks are in the notes');as(/in your notes/.test(ev("goalT('moon')")),'the goal moves on');console.log('  ',ev("LOOK.standing('widow').t"),'|',ev("goalT('moon')"));
 // the nine lamps
 ev("S.clue={};S.q.door=1;S.nine=0");console.log('  ',ev("goalT('door')"),'|',ev("Q.door.s[1].wait()"));as(!/undefined|The /.test(ev("untold().join(' ')")),'who to ask');
 for(const n of[0,1,2]){ev(`S.nine=${n};UI.nine()`);t=tips();console.log('  ',n,t);const right=[0,1,2].map(i=>X.NINE[n*3+i]).map(q=>q[1][q[2]]);as(!right.some(r=>t.includes(r)),'doesn\'t say the answers');ev('UI.shut()')}
 ev("S.clue={dam:1,annis:1,fish:1};S.nine=1;UI.nine()");as(tips().trim().endsWith('in your notes.'),'nothing to add once you know');ev('UI.shut()');
 ev("UI.book('notes')");as(/What Tuppence's drum has said/.test(g.text()),'her voice is in the notes');as(!g.errs.length,'no errors '+g.errs.join());process.exit()})();
