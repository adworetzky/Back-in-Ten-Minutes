// a backup code made by one copy of the game opens in a brand new game here, by the same taps a player makes.
// node carryover.js saves/*.json     FROM=/path/to/another/copy makes the code there instead
const {execFileSync}=require('child_process'),fs=require('fs');
if(process.argv[2]==='code'){const H=require('./h.js');(async()=>{const g=await H({noimg:1,save:JSON.parse(fs.readFileSync(process.argv[3]))});g.X.UI.shut();g.run(.3);g.click('#book');g.say(/^Save$/);process.stdout.write(g.d.getElementById('code').value);process.exit()})()}
else(async()=>{const H=require('./h.js');let bad=0;for(const f of process.argv.slice(2)){
 const code=execFileSync(process.execPath,[__filename,'code',f],{env:{...process.env,GAME:process.env.FROM||''},maxBuffer:1e8,stdio:['ignore','pipe','ignore']}).toString();
 const g=await H({noimg:1}),{d,X,run,say,click,btns}=g,taps=[];run(.5);
 for(let i=0;i<12&&X.UI.open;i++){const L=btns(),b=L.find(b=>/^(That|Done|Off)/.test(b.textContent))||L[0]||d.getElementById('close');taps.push(b.textContent.slice(0,30));click(b);run(.4);await g.wait(20)}
 click('#book');say(/^Save$/);d.getElementById('back').value=code+'\n';say(/^Use this code$/);run(.5);
 const want=JSON.parse(Buffer.from(code.split('.')[1],'base64')),S=X.S,flat=(k,v)=>JSON.stringify(k==='put'?v.map(o=>[o.u,o.k,o.c,o.r,o.z]):v),same=k=>flat(k,S[k])===flat(k,want[k]);
 const kept=['put','box','tool','rec','part','ext','got','met','q','place','name'].filter(k=>!(k==='q'?Object.keys(want.q).every(i=>S.q[i]===want.q[i]):same(k)));
 X.GAME.save();const stored=JSON.parse(g.w.localStorage.getItem('dwell-1'));
 const ok=!kept.length&&S.p>=want.p&&stored.p===S.p&&!g.errs.length;if(!ok)bad++;
 console.log(ok?'ok ':'BAD',f.split('/').pop(),'code',code.length,'pennies',Math.round(want.p),'>',Math.round(S.p),'differs:',kept.join(' ')||'none',g.errs.slice(0,1).join(''));if(f===process.argv[2])console.log('   opening taps:',taps.join(' / '))}
 // and the pictures for wherever you were come with it
 for(const f of process.argv.slice(2)){const g=await H({dpr:1}),D=JSON.parse(fs.readFileSync(f));delete D.t;D.t=Date.now();g.X.GAME.restore('DWELL1.'+Buffer.from(JSON.stringify(D)).toString('base64'));const G=g.X.GAME;for(let i=0;i<40&&!G.dbg.pics(G.scene.name).every(p=>G.art.IMG[p]);i++)await g.wait(50);const miss=G.dbg.pics(G.scene.name).filter(p=>!G.art.IMG[p]);if(miss.length)bad++;console.log(miss.length?'BAD':'ok ',f.split('/').pop(),'pictures for',G.scene.name,miss.join(' '))}
 process.exit(bad?1:0)})().catch(e=>{console.log(e);process.exit(1)});
