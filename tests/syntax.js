const fs=require('fs'),r=f=>fs.readFileSync(__dirname+'/../'+f,'utf8');
const F=[...r('index.html').matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);for(const f of F){try{new Function(r(f))}catch(e){console.log(f,e.message);process.exitCode=1}}
let em=0;for(const f of F)if(/\u2014|\u2013/.test(r(f)))console.log('dash in',f);console.log('ok',F.length)
