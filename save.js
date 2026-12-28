// Dwell: keeping the game. The game itself, earlier copies of it, a second copy somewhere else, and a file you can hold on to.
// A saved game is one JSON object. v is the format, t when it was saved, play how many seconds it has been played, seed which game it is.
const VER='2026-12-28.20'; // change this when the game changes, and a copy is taken before the new one touches anything
const VAULT=(()=>{
const KEY='dwell-1',OLD='dwell-walk-1',PRE='dwell-keep-',FILE='dwell-file';let last=null,otherT=0,seen={},idbT=0,idb=null,keptPlay=0;
const get=k=>{try{return localStorage.getItem(k)}catch{return null}},drop=k=>{try{localStorage.removeItem(k)}catch{}};
const good=x=>{try{const d=typeof x==='string'?JSON.parse(x):x;return d&&typeof d==='object'&&!Array.isArray(d)&&(d.v===1||d.v===2)?d:null}catch{return null}};
const keys=()=>{const L=[];try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k.startsWith(PRE))L.push(k)}}catch{}return L};
const gid=d=>{const T=d.others&&d.others.town||d;return T.seed||0};
// what a copy is, without opening it twice
function meta(k){if(seen[k])return seen[k];const x=get(k),i=x?x.indexOf('|'):-1,d=i>0?good(x.slice(i+1)):null,why=i>0?x.slice(0,i):'';const T=d&&(d.others&&d.others.town||d);
 return seen[k]={k,id:+k.slice(PRE.length),why,ok:!!d,t:d&&d.t||+k.slice(PRE.length),play:d&&d.play||0,game:d?gid(d):0,p:d&&d.p||0,place:d&&d.place||'',n:T&&T.part?Object.keys(T.part).filter(q=>PART_N[q]).length:0}}
const list=()=>keys().map(meta).sort((a,b)=>b.id-a.id);
// which copies to let go of: the newest few, one for each earlier day, the longest-played of each game, and the ones taken before anything risky all stay
function spare(tight){const L=list(),stay=new Set(),day=new Set(),far={},R=['open','auto'];const auto=L.filter(m=>m.ok&&R.includes(m.why)),risk=L.filter(m=>m.ok&&!R.includes(m.why)),bad=L.filter(m=>!m.ok);
 risk.slice(0,tight?2:6).forEach(m=>stay.add(m.k));bad.slice(0,2).forEach(m=>stay.add(m.k));auto.slice(0,tight?1:4).forEach(m=>stay.add(m.k));
 if(!tight){let n=0;for(const m of auto){const q=new Date(m.t).toDateString()+m.game;if(day.has(q))continue;day.add(q);if(n++<7)stay.add(m.k)}}
 for(const m of L)if(m.ok&&(!far[m.game]||m.play>far[m.game].play))far[m.game]=m;Object.values(far).sort((a,b)=>b.play-a.play).slice(0,3).forEach(m=>stay.add(m.k));
 return L.filter(m=>!stay.has(m.k)).reverse()}
function put(k,x){for(let tight=0;tight<2;tight++)for(;;){try{localStorage.setItem(k,x);return localStorage.getItem(k)===x}catch{const m=spare(tight).filter(m=>m.k!==k)[0];if(!m)break;drop(m.k);delete seen[m.k]}}return false}
// a second copy, kept another way, in case the first is lost or damaged
const ask=r=>new Promise((y,n)=>{r.onsuccess=()=>y(r.result);r.onerror=()=>n(r.error)});
const open_=()=>idb||(idb=(async()=>{const r=indexedDB.open('dwell',1);r.onupgradeneeded=()=>r.result.createObjectStore('k');return ask(r)})());
const second=async(k,x)=>{try{const D=await open_(),o=D.transaction('k',x===undefined?'readonly':'readwrite').objectStore('k');return await ask(x===undefined?o.get(k):o.put(x,k))}catch{return null}};
const soon=(p,ms)=>Promise.race([p,new Promise(y=>setTimeout(()=>y(null),ms))]);
const mirror=()=>{const O={};for(const k of keys())O[k]=get(k);second('keep',O)};
function keep(x,why){if(!x)return false;const L=list(),d=good(x);if(why==='auto'||why==='open'){const m=L.find(m=>m.ok&&m.game===gid(d||{}));if(m&&Math.abs(m.play-(d.play||0))<60&&d.play)return true}
 if(L[0]&&get(L[0].k)===why+'|'+x)return true;let id=Date.now();while(get(PRE+id)!=null)id++;if(!put(PRE+id,why+'|'+x))return false;for(const m of spare(0))if(m.k!==PRE+id){drop(m.k);delete seen[m.k]}keptPlay=d&&d.play||0;mirror();return true}
// opening: what is here, what is damaged, and what can stand in for it
async function start(){let raw=get(KEY)??get(OLD);const now=await soon(second('now'),1500);let d=good(raw),b=good(now),state='ok',aside=true;last=get(KEY);
 if(!keys().length){const K=await soon(second('keep'),1500);if(K)for(const k in K)if(k.startsWith(PRE)&&typeof K[k]==='string')put(k,K[k])}
 if(raw&&!d){aside=keep(raw,'broken');state='broken'}
 if(b&&(!d||(b.t||0)>(d.t||0)+5000)){if(d)keep(raw,'other');else if(raw)state='second';d=b;raw=now}
 else if(!d){if(state!=='broken')state=list().some(m=>m.ok)?'gone':'new'}
 const was=get('dwell-ver')||'';if(d){if(was!==VER)keep(raw,'update');else keep(raw,'open')}put('dwell-ver',VER);keptPlay=d&&d.play||0;return{d,state,aside,was}}
// saving. it says so when it can't
function write(x,play,now_){const cur=get(KEY);if(cur!=null&&last!=null&&cur!==last&&Date.now()-otherT>6e5&&good(cur)){otherT=Date.now();keep(cur,'other')}
 const ok=put(KEY,x);if(ok)last=x;if(now_||!ok||Date.now()-idbT>3e4){idbT=Date.now();second('now',x)}if(ok&&play-keptPlay>=600)keep(x,'auto');return ok}
const elsewhere=t=>{const cur=get(KEY),d=cur!==last&&good(cur);if(!d||!(d.t>t))return null;last=cur;return d};
const text=id=>{const x=get(PRE+id);return x?x.slice(x.indexOf('|')+1):null};
// codes and files are the same thing with different wrapping
const encode=x=>{const B=new TextEncoder().encode(x);let s='';for(let i=0;i<B.length;i+=8192)s+=String.fromCharCode(...B.subarray(i,i+8192));return'DWELL1.'+btoa(s)};
const decode=x=>{x=String(x||'');for(const m of[x.match(/DWELL1\.([A-Za-z0-9+/=\s]+)/),x.match(/DWELL1\.([A-Za-z0-9+/=]+)/)])if(m)try{const d=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(atob(m[1].replace(/\s+/g,'')),q=>q.charCodeAt(0))));if(d&&d.v===2)return d}catch{}
 try{const d=JSON.parse(x);if(d&&d.v===2)return d}catch{}return null};
const two=n=>String(n).padStart(2,'0'),fname=t=>{const D=new Date(t);return`back-in-ten-minutes-${D.getFullYear()}-${two(D.getMonth()+1)}-${two(D.getDate())}-${two(D.getHours())}${two(D.getMinutes())}.txt`};
const filed=()=>{try{return JSON.parse(get(FILE))||{}}catch{return{}}},file_=o=>put(FILE,JSON.stringify({...filed(),...o}));
// the share sheet on a phone, a download anywhere else. it has to be called straight from a tap
async function toFile(x,t=Date.now(),dull){const body=dull?x:`Back in Ten Minutes: a saved game, ${when(t)}.\nTo use it, open the game and tap Notes, then Save, then Open a file.\n\n${encode(x)}\n`,name=fname(t);
 try{const f=new File([body],name,{type:'text/plain'});if(matchMedia('(pointer:coarse)').matches&&navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]});return'shared'}catch(e){if(e&&e.name==='AbortError')return'no'}}}catch{}
 try{const a=document.createElement('a'),u=URL.createObjectURL(new Blob([body],{type:'text/plain'}));a.href=u;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),6e4);return'saved'}catch{return'fail'}}
const when=t=>{const D=new Date(t),N=new Date(),days=Math.round((new Date(N).setHours(0,0,0,0)-new Date(t).setHours(0,0,0,0))/864e5),h=D.toLocaleTimeString([],{hour:'numeric',minute:'2-digit'});return`${days<=0?'Today':days===1?'Yesterday':D.toLocaleDateString('en-US',{month:'short',day:'numeric',...(D.getFullYear()!==N.getFullYear()?{year:'numeric'}:{})})}, ${h}`};
return{KEY,start,write,keep,list,text,good,encode,decode,toFile,when,filed,file_,elsewhere,second}})();

// ---------- the page for it
const WHYKEPT={update:'before the game was updated',code:'before you used a code',file:'before you opened a file',fresh:'before you started over',back:'before you went back',other:'from another window'};
const keptRows=(L,n=99)=>`<div class="rows kept">${L.slice(0,n).map(m=>`<div><span><b>${VAULT.when(m.t)}</b><br><small>${m.ok?`${esc(m.place&&VIL[m.place]?VIL[m.place].n:'Dwell')}, ${fmt(m.p)} pennies${m.n?`, ${m.n} clock piece${m.n>1?'s':''}`:''}${m.play>=3600?`, ${Math.floor(m.play/3600)} h played`:''}`:'Damaged, and won\'t open'}${WHYKEPT[m.why]?`<br>Kept ${WHYKEPT[m.why]}`:''}</small></span>${m.ok?btn('goback:'+m.id,'Go back','q'):btn('filebad:'+m.id,'To a file','q')}</div>`).join('')}</div>`;
const bringBack=()=>`${btn('openfile','Open a file','q')}<details class="codes"><summary>Use a code</summary><textarea id="back" rows="2" placeholder="Paste a code here"></textarea>${btn('restore','Use this code','q')}</details>`;
const savePage=()=>{const L=VAULT.list(),f=VAULT.filed(),more=UI.sel.kept;return`${GAME.trouble?`<p class="no"><b>The game isn't being kept just now.</b> This phone may be full, or in private browsing. Save a file before you close it.</p>`:''}<p>The game keeps itself here as you play. A file is safer: put it in Files or iCloud Drive, and it opens on any phone.</p>${btn('tofile','Save a file')}<p class="dim">${f.t?`Last file: ${VAULT.when(f.t)}.`:'No file yet.'}</p>${btn('openfile','Open a file','q')}
<h3>Earlier copies</h3>${L.length?`<p>Kept here by themselves. If you go back to one, the game you have now is kept too.</p>${keptRows(L,more?99:3)}${L.length>3&&!more?btn('morekept',`Show all ${L.length}`,'q'):''}`:'<p>None yet. The first is kept after ten minutes or so.</p>'}
<details class="codes"><summary>Use a code instead</summary><textarea id="code" rows="3" readonly>${GAME.code()}</textarea>${btn('copy','Copy the code','q')}<textarea id="back" rows="2" placeholder="Paste a code here"></textarea>${btn('restore','Use this code','q')}</details>
<h3>Settings</h3><span class="two">${btn('mute',S.mute?'Sound is off':'Sound is on','q')}${S.mute?'':btn('nobed',S.nobed?'Background sound is off':'Background sound is on','q')}${btn('noway',S.noway?'Directions are off':'Directions are on','q')}${btn('notips',S.notips?'Tips are off':'Tips are on','q')}</span>${S.mute?'':`<div class="vol" role="group" aria-label="Volume"><b>Volume</b>${[1,2,3,4,5].map(n=>`<button data-a="vol:${n}" class="${n===vol()?'on':'q'}" aria-label="${n} of 5" aria-pressed="${n===vol()}">${n}</button>`).join('')}</div>`}${btn('you','Your name and coat','q')}
<details class="over"${UI.sure?' open':''}><summary>Start over</summary><p>A new game, from the coach. This one goes in the list of earlier copies first.</p>${btn('fresh',UI.sure?'Tap again to start a new game':'Start a new game','q')}</details>`};
const said={shared:'Your file is on its way.',saved:'Saved to your downloads.',fail:'That didn\'t work here. Copy the code instead.',no:'No file saved.'};
const brought=r=>UI.toast(r===true?'Welcome back.':r==='full'?'There is no room to keep the game you have, so nothing was changed. Save it to a file first.':'There is no game in that.');
Object.assign(ACT,{
 async tofile(){const t=Date.now(),r=await VAULT.toFile(GAME.json(),t);UI.toast(said[r]);if(r==='shared'||r==='saved'){VAULT.file_({t,play:GAME.played()});if(UI.open)UI.redraw()}},
 async filebad(id){UI.toast(said[await VAULT.toFile(VAULT.text(id),+id,1)])},
 openfile(){const e=$('file');e.value='';e.onchange=async()=>{const f=e.files&&e.files[0];if(!f)return;let x='';try{x=await f.text()}catch{}brought(GAME.restore(x,'file'))};e.click()},
 goback(id){const x=VAULT.text(id),d=VAULT.good(x),m=VAULT.list().find(m=>m.id==id);if(!d){UI.toast('That copy won\'t open.');return}const r=GAME.bring(d,'back');if(r===true)UI.toast(`Back to ${VAULT.when(m.t).replace(/^./,c=>/^[TY]/.test(c)?c.toLowerCase():c)}. The other one is in the list too.`);else brought(r)},
 morekept(){UI.sel.kept=1;UI.redraw()},
 restore(){brought(GAME.restore($('back').value,'code'))},
 fresh(){if(!UI.sure){UI.sure=1;UI.redraw();return}if(GAME.wipe())UI.toast('Your old game is in the list of earlier copies.');else{UI.sure=0;brought('full')}},
 newgame(){GAME.unhold();UI.toast('A new game.')},
 bring(){UI.bring()},back0(){UI.shut()}});
// a new player who isn't new: bring the game over from wherever it was
UI.bring=()=>{const L=VAULT.list();UI.sheet(()=>({t:'Bring a game over',b:`<p>Every browser keeps a game of its own, and so does the icon on the Home Screen. To move yours, open the old one and tap Notes, then Save, then <b>Save a file</b>. Then open that file here.</p>${bringBack()}${L.length?`<h3>Earlier copies</h3>${keptRows(L,5)}`:''}`,f:btn('back0','Never mind','q')}),{close(){if(!GAME.settled)setTimeout(()=>{if(!UI.open)GAME.opening()},0)}});GAME.settled=false};
// the game that was here won't open, or isn't here. nothing is written until you choose
UI.mishap=how=>{const go=()=>{const L=VAULT.list();UI.sheet(()=>({t:how==='gone'?'The game isn\'t here':'The game won\'t open',b:`<p>${how==='gone'?'The game this phone was keeping has gone, but there are earlier copies of it.':'The saved game on this phone is damaged. It has been put to one side, and nothing has been written over it.'}</p>${L.some(m=>m.ok)?'<h3>Earlier copies</h3>':''}${L.length?keptRows([...L.filter(m=>m.ok),...L.filter(m=>!m.ok)]):''}${bringBack()}`,f:btn('newgame','Start a new game instead','q')}),{close(){if(!GAME.settled)setTimeout(()=>{if(!GAME.settled&&!UI.open)go()},0)}})};GAME.settled=false;go()};
