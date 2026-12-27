// Which jobs lead to the great clock: marked and listed first, nothing said before the first piece, and a next step when there is none.
const H=require('./h.js'),fs=require('fs'),as=(c,m)=>{if(!c){console.log('FAIL',m);process.exitCode=1}else console.log('ok',m)};
const load=f=>JSON.parse(fs.readFileSync(__dirname+'/saves/'+f));
(async()=>{let g=await H({noimg:1,save:load('full.json'),w:375,h:667}),{X}=g,ev=X.evalIn;const body=()=>g.text().replace(/\s+/g,' ').trim(),notes=()=>{X.UI.shut();X.UI.tab='notes';X.UI.book('notes');return body()};
 const set=(s='')=>ev(`{UI.shut();S.place='';S.over=0;S.q={start:'done',loaf:'done'};S.goal={};S.part={bob:1};S.windback=1;S.open={};S.lead=null;S.pin=null;S.track=null;S.met={osk:1,una:1,bettany:1,ivo:1,gudrun:1,salome:1};S.stat.made=20;S.stat.sold=20;S.friend={};S.notes=[];${s}}`);
 as(ev("[...MAINQ].sort().join()")==='bells,chain,door,gov,last,letters,loaf,moon,moorroad,osk,peal,plate,return,sale,seven,shadow,song,una,wheel','the jobs that lead there: '+ev("[...MAINQ].join()"));
 // against the jobs themselves: with every marked job done and nothing else, every piece can be started
 set("for(const id of MAINQ)if(!PIECES.some(p=>p[1]===id))S.q[id]='done';S.open={moor:1,belfry:1};S.friend={a:1,b:1,c:1,d:1};S.part={bob:1,click:1,esc:1,x1:1,x2:1}");as(ev("PIECES.filter(([p,q])=>!Q[q].if()).join()")==='','with those done, every piece can be started');
 // before the first piece nothing is given away
 set("S.windback=0;S.part={};S.q={start:'done',loaf:1};S.goal={loaf:'x',osk:'Make four closers'};S.q.osk=1");let t=notes();as(!/great clock/i.test(t)&&!g.d.querySelector('.clkm')&&!ev("Object.keys(Q).some(isMain)"),'before the first piece, not a word');
 // after it: marked, first, and where the next one starts
 set("S.q.star=1;S.q.osk=1;S.goal={star:'Make a sighting glass',osk:'Make four closers'}");t=notes();const hs=[...g.d.querySelectorAll('.quest h3')].map(h=>[h.textContent,!!h.querySelector('.clkm')]);as(hs[0][1]&&/Doors/.test(hs[0][0])&&!hs[1][1],'the main one is first, and marked: '+JSON.stringify(hs));as(/The great clock: 1 of 8 pieces/.test(t)&&/You could also start here/.test(t),t.slice(0,150));
 set();t=notes();as(/Your next piece starts here: Talk to Ivo/.test(t),'with none in the notes, where one starts: '+t.slice(0,170));g.click(g.d.querySelector('[data-a="mainlead:0"]'));as(X.S.lead&&X.S.lead.at[0]==='inn'&&!X.UI.open,'and the arrow leads there');
 set("S.part={bob:1,hammer:1};S.q.bells=S.q.peal='done'");t=notes();as(/shut gate on the moor road/.test(t)&&/miller|Osk/.test(t),'two pieces back, two roads: '+t.slice(0,220));as(!/moon|wheel|dial/i.test(t.slice(0,220)),'and neither is named');
 set("S.part={bob:1,hammer:1,moon:1,wheel:1,dial:1,gov:1,chain:1};for(const id of MAINQ)S.q[id]=['door','seven','last'].includes(id)?0:'done';S.open={moor:1,belfry:1}");t=notes();as(/7 of 8 pieces/.test(t)&&/one more door/.test(t),'then the door');ev("S.part.esc=1;S.q.door='done'");t=notes();as(/8 of 8/.test(t)&&/Una/.test(t),'then the last of it: '+t.slice(0,120));
 ev("S.over=1");as(!/8 of 8/.test(notes()),'and when it is over, no more of that');
 // the map
 set();X.UI.shut();X.UI.map();let M=X.UI.mapDbg().M,who=M.P.flatMap(p=>p.who.map(w=>w.w+(w.main?'*':'')));as(who.includes('ivo*')&&who.includes('fenna')&&!who.includes('fenna*'),'on the map, a clock for some and a dot for others: '+who);as(M.P.some(p=>p.marks.includes('main'))&&M.P.some(p=>p.marks.includes('who')),'both marks are drawn');as(/For the great clock|has something to ask you/.test(body()),'and said');X.UI.shut();
 // every place in the story, and the later villages
 for(const f of fs.readdirSync(__dirname+'/saves')){g=await H({noimg:1,save:load(f)});g.X.UI.shut();g.X.UI.tab='notes';g.X.UI.book('notes');const b=g.text(),pl=g.X.S.place;g.X.UI.shut();g.X.UI.map();g.run(.5);const m=g.d.querySelectorAll('.clkm').length;as(!g.errs.length&&!/undefined|\[object/.test(b)&&!(pl&&/great clock: /.test(b)),`${f} ${pl||'dwell'}: ${b.slice(0,90)} ${g.errs.slice(0,1)}`)}
 process.exit()})().catch(e=>{console.log('FAIL',e);process.exit(1)})
