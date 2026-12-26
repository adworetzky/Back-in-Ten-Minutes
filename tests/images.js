// every picture the game can ask for is here, in the same letter case, and nothing extra is
const H=require('./h.js'),fs=require('fs');(async()=>{const g=await H({noimg:1}),ev=g.X.evalIn,D=__dirname+'/../',want=new Set();
for(const n of[...ev('Object.keys(LAND)'),...ev('Object.keys(ROOM)')])for(const f of g.X.GAME.dbg.pics(n))want.add(f+'.webp');
for(const n of fs.readdirSync(D).filter(f=>/\.(js|css|html|webmanifest)$/.test(f)))for(const m of fs.readFileSync(D+n,'utf8').matchAll(/img\/([\w-]+\.\w+)/g))want.add(m[1]);
for(const n of['shop','saltshop','fenshop','corshop'])for(const i of[1,2,3])want.add(`room-${n}${i}.webp`);
const files=ev("(()=>{const o=[];for(const k in ATLAS)o.push(k);return o})()");for(const f of files)want.add(f+'.webp');
for(const n of ev('Object.keys(LAND)')){const L=ev(`LS_('${n}')`),w=Math.ceil(L.w/400),h=Math.ceil(L.h/400);for(let r=0;r<h;r++)for(let q=0;q<w;q++){want.add(`${L.pre}${r}${q}.webp`);if(n==='fen')want.add(`e${r}${q}.webp`)}}
const have=new Set(fs.readdirSync(D+'img')),miss=[...want].filter(f=>!have.has(f)),extra=[...have].filter(f=>!want.has(f));console.log('wanted',want.size,'missing',miss.join(' ')||'none','extra',extra.join(' ')||'none');process.exit(miss.length||extra.length?1:0)})()
