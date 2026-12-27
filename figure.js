// Dwell: what a helper looks like as it grows, and what it wears. Drawn over its own picture once for each step it takes, and kept.
// By skill: 2 a scarf, 4 a painted hem, 6 a patch, 8 a cut pattern round the hem, 10 a painted crown, and its own clock on its chest.
const HINK={brass:['t','r'],copper:['t','o'],steel:['r','o'],silver:['r','t']};
const helperLook=h=>{const g=hgr(h),n=[1,3,5,7,9].filter(v=>g>=v).length,c=h.sk&&h.sk[0]===1?1:0;return[h.m in METAL?h.m:'brass',n,n?c:0,h.own?1:0,...Object.keys(FITS).map(p=>h.fit&&h.fit[p]||'')].join('.')};
let helperArt=()=>null,helpPic=(h,z)=>ic('helper',z),fitPic=(k,z)=>'',hclockArt=()=>{};
{
const art=new Map(),css=new Map(),MOST=170;
// things to wear, drawn at the size of a helper. d: which way it faces. fine: the better one has a band of another color
const DRAW={
 basket(g,W,d,f){const{form,box,stroke}=W,b=d==='b',x=b?-5.8:d==='s'?-10:d==='l'?5.8:-7.9,w=b?11.6:d==='f'?15.8:4.6,y=-15,h=b?9.5:8.5;form(g,[[x,y],[x+w,y],[x+w-.8,y+h],[x+.8,y+h]],'o',1,.5);for(let i=1;i<4;i++)stroke(g,[[x+1,y+h*i/4],[x+w-1,y+h*i/4]],.6);for(let i=1;i<w/2.9;i++)stroke(g,[[x+i*2.9,y+1],[x+i*2.9,y+h-1]],.6);form(g,box(x-.6,y-1.2,w+1.2,2),f?'r':'t',.9,.3)},
 satchel(g,W,d,f){const{form,box,stroke,dot}=W,m=d==='b'?-1:1;stroke(g,[[-5.6*m,-15.6],[4.4*m,-8]],1.3);const x=d==='s'?-3.6:d==='l'?-.4:m>0?1.8:-7;form(g,box(x,-9,5.2,4.8),f?'r':'t',1,.4);stroke(g,[[x+.3,-8.6],[x+2.6,-6.4],[x+4.9,-8.6]],.8);dot(g,x+2.6,-6.2,.6,'o')},
 tools(g,W,d,f){const{form,box,stroke}=W,ham=(x,y)=>{stroke(g,[[x,y],[x,y-5.6]],1.1);form(g,box(x-1.7,y-7.4,3.4,2),'p',.9,.2)};if(d==='b'){ham(-3.6,-13);stroke(g,[[0,-13],[0,-17.6]],1.1);stroke(g,[[3.4,-13],[3.4,-18.6]],1.1);form(g,box(-6,-14,12,4.4),f?'r':'t',1,.4);for(const x of[-3,2])stroke(g,[[x,-13.8],[x,-9.8]],1);return}
  const X=d==='s'?-7.4:d==='l'?7.4:-7;ham(X,-15);form(g,box(X-1.8,-15.6,3.6,6.4),f?'r':'t',1,.3);stroke(g,[[X-1.6,-12.6],[X+1.6,-12.6]],.8)},
 boots(g,W,d,f,L){for(const[x,y]of L)W.form(g,W.oval(x,-.9+y,2.7,1.5),f?'o':'r',1,.2)},
 heels(g,W,d,f,L){const{stroke,form,box}=W;for(const[x,y]of L){stroke(g,[[x-1.3,-2+y],[x+1.3,-2.7+y],[x-1.3,-3.4+y],[x+1.3,-4.1+y]],1);form(g,box(x-2.5,-.7+y,5,1.3),f?'r':'o',.9,.1)}},
 lamp(g,W,d,f){const{form,oval,stroke,box}=W;const x=d==='s'?3.2:d==='l'?-3.2:0;stroke(g,[[-5,-25],[-2,-26.3],[2.4,-26.3],[5.4,-24.8]],1.3);if(d==='b')return form(g,box(-1.2,-27.2,2.4,2),f?'r':'o',.9,.2);form(g,oval(x,-26.4,2.1),f?'r':'o',1,.3);form(g,oval(x,-26.4,.95),'p',.5,0)},
 lens(g,W,d,f){const{oval,stroke,C,cut}=W;if(d==='b')return stroke(g,[[-6,-21.6],[5,-21.6]],1.2);const x=d==='s'?1.7:d==='l'?-1.6:0;stroke(g,[[-6.2,-21.8],[x-4,-21.6]],1.2);stroke(g,[[x+4,-21.6],[6,-21.8]],1.2);for(const[w,c]of[[2.5,C.i],[1.2,C[f?'r':'o']]]){g.strokeStyle=c;g.lineWidth=w;cut(g,oval(x,-21.5,3.9),1,.15);g.stroke()}},
 cap(g,W,d,f){const{form,stroke}=W;form(g,[[-5.4,-25],[-5.6,-26.6],[-3,-28.4],[.4,-28.8],[4,-28.2],[6,-26.4],[5.8,-25]],f?'r':'t',1,.4);if(d!=='b'){const q=d==='l'?-1:1,x=d==='f'?0:2.4*q;form(g,[[x-4.6,-25],[x+4.6,-25],[x+3.6,-23.9],[x-3.6,-23.9]],f?'o':'i',.8,.1)}else stroke(g,[[-4,-26],[4,-26]],.7)}};
// where the feet are, a step at a time
const feet=(d,n)=>{const w=n===''?0:+n/8*TAU,u=Math.sin(w);return d==='f'||d==='b'?[[-2.5,u>0?-u*1.9:0],[2.5,u<0?u*1.9:0]]:n===''?[[-1.6,0],[2,0]]:[[-2.1*Math.cos(w)*.9,0],[2.1*Math.cos(w)*.9,0]]};
const grow=(g,W,d,L,mt)=>{const[n,c,own]=L,[A,B]=HINK[mt],a=c?B:A,b=c?A:B,{form,box,stroke,C,cut}=W,fx=d==='s'?1:d==='l'?-1.4:0,paint=(P,k)=>{cut(g,P,1,.25);g.fillStyle=C[k];g.fill()};
 if(n>1)paint([[-5.9,-7.2],[4,-7.2],[3.4,-5.2],[-5.3,-5.2]],b);
 if(n>3)for(let i=0;i<4;i++)paint([[-4.9+i*2.3,-5.5],[-3.2+i*2.3,-5.5],[-4.05+i*2.3,-7]],'p');
 if(n>4)paint([[-5.2,-24.4],[-3.6,-26],[-1.2,-26.7],[1.6,-26.4],[3,-25],[2.6,-24.2]],b);
 if(n>0){form(g,[[-6.2,-17],[0,-16.4],[6.4,-17],[6.5,-15.1],[0,-14.4],[-6.3,-15.1]],a,.9,.3);const x=d==='l'?3:d==='b'?-2.6:-3.4;form(g,[[x-1.1,-14.9],[x+1.1,-14.8],[x+1.3,-10.6],[x-1.4,-10.3]],a,.9,.3)}
 if(n>2&&d!=='b'&&!own){const x=1.4+fx;form(g,box(x-1.3,-12.2,2.8,2.6),b==='p'?'o':b,.8,.2);stroke(g,[[x-.6,-10.9],[x+.8,-10.9]],.6,'p')}
 if(own&&d!=='b'){const x=1.2+fx,y=-10.6;form(g,W.oval(x,y,2.6),'p',1,.3);stroke(g,[[x,y],[x-.9,y-1.2]],.8,'r');stroke(g,[[x,y],[x+1.3,y-.5]],.8,'i')}};
const parse=k=>{const[m,n,c,own,...f]=k.split('.'),W={};Object.keys(FITS).forEach((p,i)=>{const q=fitOf({fit:{[p]:f[i]}},p);if(q)W[p]=q});return{m,L:[+n,+c,+own],W}};
// one step of one helper. K: how fine, in dots to the unit
helperArt=(h,d,n,K=4)=>{const look=helperLook(h);if(/^\w+\.0\.0\.0\.\.\.$/.test(look)&&K<5)return null;const id=look+d+n+K,had=art.get(id);if(had){art.delete(id);art.set(id,had);return had}
 const{m,L,W}=parse(look),{IMG,SPR}=GAME.art,q=SPR['h'+(m==='silver'?'v':m[0])+'_'+d+n];if(!q||!IMG[q[0]]||!WOOD)return null;const[f,sx,sy,sw,sh,ax,ay,k]=q,S0=5,U=4,z=K/k,w=Math.round((sw/k+S0*2)*K),hh=Math.round((sh/k+U+2)*K),mk=()=>{const c=document.createElement('canvas');c.width=w;c.height=hh;return c},out=mk(),c=out.getContext('2d'),X=ax+S0,Y=ay+U;
 const layer=fn=>{const l=mk(),g=l.getContext('2d');g.setTransform(K,0,0,K,X*K,Y*K);WOOD.seed(77);fn(g);WOOD.grain(g,w,hh);c.globalCompositeOperation='destination-over';WOOD.rim(c,l,.8*K);c.globalCompositeOperation='source-over';c.drawImage(l,0,0)},put=(p,g)=>{if(W[p])DRAW[W[p][0]](g,WOOD,d,W[p][1],feet(d,n))},behind=d!=='b'&&W.back&&W.back[0]!=='satchel';
 c.drawImage(IMG[f],sx,sy,sw,sh,S0*K,U*K,sw*z,sh*z);if(behind){const l=mk(),g=l.getContext('2d');g.setTransform(K,0,0,K,X*K,Y*K);WOOD.seed(77);put('back',g);WOOD.grain(g,w,hh);c.globalCompositeOperation='destination-over';c.drawImage(l,0,0);WOOD.rim(c,l,.8*K);c.globalCompositeOperation='source-over'}
 layer(g=>{put('feet',g);if(!behind)put('back',g);grow(g,WOOD,d,L,m);put('head',g)});
 const a={c:out,w,h:hh,ax:X,ay:Y,K};art.set(id,a);if(art.size>MOST)art.delete(art.keys().next().value);return a};
const rule=(id,a)=>{if(!css.has(id))try{const st=document.createElement('style'),n='hp'+css.size;st.textContent=`.${n}{background:url(${a.c.toDataURL()}) 0 0/100% 100% no-repeat}`;document.head.append(st);css.set(id,n)}catch{return''}return css.get(id)};
const pic=(cls,a,z)=>{const s=z/Math.max(a.w,a.h);return`<i class="ic ${cls}" style="width:${(a.w*s).toFixed(1)}px;height:${(a.h*s).toFixed(1)}px"></i>`};
helpPic=(h,z)=>{const m=h.m in METAL?h.m:'brass',a=helperArt(h,'f','',7);if(a){const c=rule(helperLook(h),a);if(c)return pic(c,a,z)}
 const f='people2',q=ATLAS[f]&&ATLAS[f]['h'+(m==='silver'?'v':m[0])+'_f'];if(!q)return ic('helper',z);const[x,y,w,hh]=q,s=z/Math.max(w,hh);return`<i class="ic" style="width:${(w*s).toFixed(1)}px;height:${(hh*s).toFixed(1)}px;background:url(img/${f}.webp) ${(-x*s).toFixed(1)}px ${(-y*s).toFixed(1)}px/${(2048*s).toFixed(1)}px auto"></i>`};
// a part by itself, for its button: [middle x, middle y, how big across]
const VIEW={basket:['b',0,-10.8,15],satchel:['f',0,-10,14],tools:['b',0,-14.6,15],heels:['f',0,-2,10],boots:['f',0,-1.4,10],lamp:['f',0,-25.8,13],lens:['f',0,-21.6,14],cap:['f',0,-26.3,14]};
fitPic=(k,z)=>{const V=VIEW[k];if(!V||!WOOD)return'';const id='f:'+k;let a=null;if(!css.has(id)){const w=132,K=w/V[3],l=document.createElement('canvas');l.width=l.height=w;const g=l.getContext('2d');g.setTransform(K,0,0,K,w/2-V[1]*K,w/2-V[2]*K);WOOD.seed(77);DRAW[k](g,WOOD,V[0],0,[[-2.7,0],[2.7,0]]);WOOD.grain(g,w,w);a={c:l}}const c=rule(id,a);return c?`<i class="ic ${c}" style="width:${z}px;height:${z}px"></i>`:''};
// the clock a helper makes, to stand in the shop
hclockArt=()=>{const{IMG,SPR}=GAME.art;if(IMG.hclk||!WOOD)return;const K=4,w=26*K,h=34*K,o=document.createElement('canvas'),l=document.createElement('canvas');o.width=l.width=w;o.height=l.height=h;const g=l.getContext('2d'),c=o.getContext('2d'),{form,box,oval,stroke,dot}=WOOD;g.setTransform(K,0,0,K,13*K,31*K);WOOD.seed(913);
 for(const x of[-5,5])form(g,oval(x,-1.4,2.6,1.9),'i',1.4,.3);form(g,[[-8,-2.6],[8,-2.6],[7,-14],[-7,-14]],'o',1.7,.9);stroke(g,[[-7.4,-5.6],[7.4,-5.6]],1.1);stroke(g,[[-7,-11.6],[7,-11.6]],1.1);form(g,[[-7.6,-14],[-7,-20],[-3.6,-24],[0,-25],[3.6,-24],[7,-20],[7.6,-14]],'t',1.7,.9);WOOD.dial(g,0,-18,5,-.5,1);stroke(g,[[0,-25],[0,-27.4]],1.6);form(g,oval(.5,-28.4,1.5,1.8),'r',1,.2);for(const x of[-3,0,3])dot(g,x,-8.6,1,'i');WOOD.grain(g,w,h);WOOD.rim(c,l,1.3*K);c.drawImage(l,0,0);
 IMG.hclk=o;SPR.hclock=['hclk',0,0,w,h,13,31,K];rule('hclock',{c:o})};
CREWUI.clock=z=>{hclockArt();const n=css.get('hclock');return n?pic(n,{w:104,h:136},z):''};
}
DECOR.hclock=['Small clock',1];
