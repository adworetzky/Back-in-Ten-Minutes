// Dwell: if the page came up with old and new parts mixed, get every part afresh and open once more. After that, say so plainly.
addEventListener('load',()=>{const ok=typeof GAME!=='undefined'&&typeof UI!=='undefined',tried=(()=>{try{return sessionStorage.getItem('dwell-again')}catch{return 1}})();
 if(ok){try{sessionStorage.removeItem('dwell-again')}catch{}return}
 if(!tried){sessionStorage.setItem('dwell-again','1');Promise.all([...document.scripts].filter(s=>s.src).map(s=>fetch(s.src,{cache:'reload'}))).then(()=>location.reload(),()=>location.reload());return}
 const p=document.querySelector('#load p');if(p)p.textContent="The game didn't open. Your save is safe. Close this and try again in a few minutes."});
