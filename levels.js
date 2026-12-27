// Dwell: what an improved machine looks like. The plain picture is number 1. Each improvement adds a part, or changes one for a better one,
// and it stays on. Everything is drawn over the machine's own picture, once, and kept.
// 2 a riveted sill, 3 a dial, 4 a governor, 5 straps, 6 a better sill, 7 a better dial, 8 a better governor, 9 a new coat, 10, 11, 12 the best of each.
const LVL_TOP=12,LVL_WORDS=['','','a riveted sill','a dial','a governor on top','a pair of straps','a second step under it','a bigger dial','a lamp on top','a new coat of color','feet, and a cut pattern','a second dial','a sun on top'];
let grownPic=()=>null,grownCss=()=>'',pilePic=()=>null,WOOD=null;
{
const C={r:'#c14830',o:'#dd9934',t:'#34756a',p:'#f0e6cb',i:'#221c22'},SIDE=10,DOWN=3;
// where each part goes on each machine, in shop units: x from its left edge, y up from the floor.
// s: sill from, to, color. d: dial, and its second. g: governor. b: straps. c: the coat, from one color to another. h: where a new coat gets its cut lines
const AT={
 saw:{s:[4,47,'r'],d:[41,-38,31.5],g:[20,-52],b:[[4,-31.5,5,9],[40,-31.5,5,9]],bc:'t',c:['o','t'],h:[[11,-24.5,7,4,0,2,-2.4]]},
 cutter:{s:[4,46,'r'],d:[27,-49,-29],g:[11,-52.5],b:[[1,-22,5.4,9],[41,-22,5.4,9]],bc:'o',c:['t','r'],h:[[9,-14.6,8,4,0,2,-2.6]]},
 winder:{s:[4,46,'o'],d:[9,-35,-29],g:[29,-46],b:[[10,-17,4.5,14],[31,-17,4.5,14]],bc:'o',c:['o','r'],h:[[35.6,-35,4,.3,3.8,2.6,-1.4]]},
 pot:{s:[5,45,'o'],d:[32,-24,-29],g:[24,-49],b:[[6.5,-36,36,5.4]],bc:'o',c:['i','r'],m:[[6,-37],[3.4,-28],[4.4,-19],[9.5,-12.6],[35,-12.6],[39.6,-19],[41,-28],[38,-36],[32,-34],[24,-33],[14,-34]],h:[[10,-15,6,3.4,0,1.8,-3.4]]},
 kiln:{s:[3,47,'o'],d:[24,-42,-29],g:[24.5,-64],b:[[4,-27,10,5.6],[36,-27,10,5.6]],bc:'r',c:['p','o'],f:[[10,-36],[24,-52],[8,-10]],h:[[8,-34,3,1.2,-3.6,5,-.8]]},
 table:{s:[6,70,'o'],d:[13,-27,-29],g:[30,-55],b:[[2,-35,4.6,17],[71,-35,4.6,17]],bc:'o',c:['t','r'],h:[[8,-13.4,15,4,0,2,-2.8]]},
 muffle:{s:[2,46,'o'],d:[24,-44,-29],g:[16,-51],b:[[4,-15,35,4.6]],bc:'o',c:['r','t'],h:[[7,-22,5,0,-4,3.6,-1.6]]},
 pit:{s:[6,68,'o'],d:[14,-62,-29],g:[5,-71],b:[[15,-18,4.6,12],[56,-18,4.6,12]],bc:'r',c:['p','t'],f:[[66,-17],[39,-29]],h:[[65,-16.6,3,.4,3.2,3.4,-1.4]]},
 press:{s:[4,46,'r'],d:[25,-60,-29],g:[10,-66],b:[[6,-30,4.6,14],[40,-30,4.6,14]],bc:'r',c:['t','r'],h:[[8,-13,9,4,0,2,-2.8]]}};
let rnd=1;const R=()=>(rnd=(rnd*16807)%2147483647)/2147483647-.5;
// the knife wanders a little
const cut=(c,P,shut=1,j=.35)=>{c.beginPath();const n=P.length;for(let i=0;i<n-(shut?0:1);i++){const a=P[i],b=P[(i+1)%n],l=Math.hypot(b[0]-a[0],b[1]-a[1]),m=Math.max(1,Math.round(l/5));for(let k=0;k<m;k++){const u=k/m,x=a[0]+(b[0]-a[0])*u+R()*j,y=a[1]+(b[1]-a[1])*u+R()*j;i+k?c.lineTo(x,y):c.moveTo(x,y)}}if(shut)c.closePath();else c.lineTo(...P[n-1])};
const oval=(x,y,r,q=r,n=16)=>Array.from({length:n},(_,i)=>[x+r*Math.cos(i/n*TAU),y+q*Math.sin(i/n*TAU)]),box=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]];
// ink under, a sliver of bare paper at the upper left, the color, the outline
const form=(c,P,col,w=1.6,dx=1.1)=>{const s=rnd;c.lineJoin='round';c.fillStyle=C.i;c.save();c.translate(dx,dx*.5);cut(c,P);c.fill();c.restore();rnd=s;cut(c,P);c.fillStyle=C.p;c.fill();c.save();c.clip();c.translate(.8,.7);rnd=s;cut(c,P);c.fillStyle=C[col];c.fill();c.restore();rnd=s;cut(c,P);c.lineWidth=w;c.strokeStyle=C.i;c.stroke()};
const stroke=(c,P,w,col='i')=>{c.lineCap=c.lineJoin='round';cut(c,P,0,.25);c.lineWidth=w;c.strokeStyle=C[col];c.stroke()},dot=(c,x,y,r,col='i')=>{cut(c,oval(x,y,r,r,8),1,.15);c.fillStyle=C[col];c.fill()};
const dial=(c,x,y,r,a,brass)=>{if(brass)form(c,oval(x,y,r+2.2),'o',1.6,1);form(c,oval(x,y,r),'p',brass?1.2:1.7,brass?0:1);for(let i=0;i<3;i++){const b=Math.PI*(1.05+i*.45);stroke(c,[[x+Math.cos(b)*r*.62,y+Math.sin(b)*r*.62],[x+Math.cos(b)*r*.8,y+Math.sin(b)*r*.8]],1)}stroke(c,[[x,y],[x+Math.cos(a)*r*.62,y+Math.sin(a)*r*.62]],1.7,'r');dot(c,x,y,1.1)};
const PART={
 sill(c,A,n){const[a,b,col]=A.s,h=n?5:5.6;if(n>1)for(const x of[a-.5,b+.5])form(c,oval(x,-.4,4.4,4,14),col==='o'?'r':'o',1.6,.7);
  if(n)form(c,box(a+3,-7.9,b-a-6,4.8),col==='o'?'t':'o',1.5,.8);form(c,box(a,n?-3.4:-4,b-a,h),col,1.6,1);const m=Math.round((b-a)/9);for(let i=0;i<=m;i++)dot(c,a+3.2+(b-a-6.4)*i/m,n?-.8:-1.2,1.1,col==='o'?'i':'p');
  if(n>1)for(let i=0,q=Math.round((b-a)/8);i<q;i++){const x=a+7+(b-a-14)*i/(q-1);c.fillStyle=C.p;cut(c,[[x-2.2,-5.6],[x,-7],[x+2.2,-5.6],[x,-4.2]],1,.15);c.fill()}},
 dial(c,A,n){const[x,y,p]=A.d,r=n?6.2:6;if(p>0)stroke(c,[[x,y],[x,-p]],3);if(n>1){const q=x>30?-1:1;dial(c,x+q*12.5,y+1,4.6,-2.2,0)}dial(c,x,y,r,-.9-(n?.5:0),n)},
 gov(c,A,n){const[x,y]=A.g;
  if(n>1){const P=[];for(let i=0;i<=20;i++){const a=Math.PI+Math.PI*i/20,r=i%2?9:14.5;P.push([x+r*Math.cos(a),y-4+r*Math.sin(a)])}form(c,P,'o',1.6,.8);form(c,oval(x,y-7,4.4),'r',1.3,.4)}
  stroke(c,[[x,y+2],[x,y-(n===1?17:13)]],2.4);form(c,box(x-4.4,y-2,8.8,4),'o',1.5,.8);
  stroke(c,[[x-7,y-6],[x,y-12],[x+7,y-6]],1.7);for(const q of[-7.4,7.4])form(c,oval(x+q,y-5,2.9,2.9,10),'r',1.4,.5);
  if(n===1){form(c,[[x-3,y-13],[x+3,y-13],[x+3.6,y-20],[x-3.6,y-20]],'o',1.4,.5);form(c,[[x-4.8,y-20],[x+4.8,y-20],[x,y-25]],'t',1.4,.5);stroke(c,[[x,y-15],[x,y-18]],1.6,'p')}else if(!n)dot(c,x,y-13,2)},
 straps(c,A){for(const[x,y,w,h]of A.b){form(c,box(x,y,w,h),A.bc,1.4,.5);const l=w>h;dot(c,l?x+2.4:x+w/2,l?y+h/2:y+2.6,.9,A.bc==='o'?'i':'p');dot(c,l?x+w-2.4:x+w/2,l?y+h/2:y+h-2.6,.9,A.bc==='o'?'i':'p')}}};
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
// a new coat: the machine's main color, printed again in another, with the grain left in. Only inside m, or only what can be reached from f without crossing ink
function coat(c,w,h,A,X,Y,K){let D;try{D=c.getImageData(0,0,w,h)}catch{return}const d=D.data,[from,to]=A.c,a=hex(C[from]),b=hex(C[to]),far=['r','o','t','p','i'].filter(k=>k!==from).map(k=>hex(C[k])),near=(i,k)=>(d[i]-k[0])**2+(d[i+1]-k[1])**2+(d[i+2]-k[2])**2;let on=null;
 if(A.m){const P=A.m.map(([x,y])=>[(x+X)*K,(y+Y)*K]);on=new Uint8Array(w*h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){let n=0;for(let i=0,j=P.length-1;i<P.length;j=i++)if(P[i][1]>y!==P[j][1]>y&&x<(P[j][0]-P[i][0])*(y-P[i][1])/(P[j][1]-P[i][1])+P[i][0])n^=1;on[y*w+x]=n}}
 else if(A.f){on=new Uint8Array(w*h);const Q=A.f.map(([x,y])=>Math.round((y+Y)*K)*w+Math.round((x+X)*K)),ink=hex(C.i);while(Q.length){const q=Q.pop();if(on[q])continue;on[q]=1;if(d[q*4+3]>200&&near(q*4,a)<near(q*4,ink))Q.push(q-1,q+1,q-w,q+w)}}
 for(let i=0;i<d.length;i+=4){if(d[i+3]<200||on&&!on[i/4])continue;const m=near(i,a);let o=1e9;for(const k of far)o=Math.min(o,near(i,k));const f=Math.min(1,Math.max(0,(o-m)/(o+m+1)*2.2));if(f>0)for(let j=0;j<3;j++)d[i+j]+=(b[j]-a[j])*f}
 c.putImageData(D,0,0)}
const made={},cls={};
grownPic=(k,l)=>{l=Math.min(l||1,LVL_TOP);const A=AT[k];if(!A||l<2)return null;const id=k+l;if(made[id])return made[id];const{IMG,SPR}=GAME.art,q=SPR[k];if(!q||!IMG[q[0]])return null;
 const[f,sx,sy,sw,sh,ax,ay,K]=q,UP=Math.ceil(l<4?3:Math.max(3,(l>11?22:l>7?28:17)-A.g[1]-ay)),W=Math.round(sw+SIDE*2*K),H=Math.round(sh+(UP+DOWN)*K),cv=document.createElement('canvas'),lay=document.createElement('canvas');cv.width=lay.width=W;cv.height=lay.height=H;const c=cv.getContext('2d'),g=lay.getContext('2d'),X=ax+SIDE,Y=ay+UP,rank=[2,3,4].map(n=>l<n?-1:Math.floor((l-n)/4));
 c.drawImage(IMG[f],sx,sy,sw,sh,SIDE*K,UP*K,sw,sh);if(l>=9)coat(c,W,H,A,X,Y,K);
 g.setTransform(K,0,0,K,X*K,Y*K);rnd=k.charCodeAt(0)*991+k.length*77;const each=(n,fn)=>{rnd=n*7919+k.charCodeAt(1)*31;fn()};
 if(l>=5)each(1,()=>PART.straps(g,A));if(l>=9)each(5,()=>{for(const[x,y,n,sx,sy,dx,dy]of A.h)for(let i=0;i<n;i++)stroke(g,[[x+sx*i,y+sy*i],[x+sx*i+dx,y+sy*i+dy]],1.5,'p')});if(rank[2]>=0)each(2,()=>PART.gov(g,A,rank[2]));if(rank[1]>=0)each(3,()=>PART.dial(g,A,rank[1]));if(rank[0]>=0)each(4,()=>PART.sill(g,A,rank[0]));
 // the grain of the wood, over the new parts only
 g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-atop';rnd=4242;for(let i=0;i<W*H/260;i++){const x=(R()+.5)*W,y=(R()+.5)*H;g.globalAlpha=.1+(R()+.5)*.16;g.fillStyle=i%3?C.p:C.i;g.fillRect(x,y,5+(R()+.5)*22,1)}g.globalAlpha=1;g.globalCompositeOperation='source-over';
 // bare paper round whatever sticks out
 c.globalCompositeOperation='destination-over';const rim=document.createElement('canvas');rim.width=W;rim.height=H;const m=rim.getContext('2d');for(let i=0;i<16;i++)m.drawImage(lay,Math.cos(i/16*TAU)*1.5*K,Math.sin(i/16*TAU)*1.5*K);m.globalCompositeOperation='source-in';m.fillStyle=C.p;m.fillRect(0,0,W,H);c.drawImage(rim,0,0);c.globalCompositeOperation='source-over';c.drawImage(lay,0,0);
 return made[id]={c:cv,w:W,h:H,ax:X,ay:Y,K}};
// the same picture for the panels: one rule in the page's style for each machine and number, so a panel can be drawn again and again for nothing
grownCss=(k,l,n=1)=>{const g=n>1?pilePic(k,l,n):grownPic(k,l);if(!g)return'';const id=k+Math.max(1,Math.min(l||1,LVL_TOP))+(n>1?'n'+n:'');if(!cls[id])try{const st=document.createElement('style');st.textContent=`.lv-${id}{background:url(${g.c.toDataURL()}) 0 0/100% 100% no-repeat}`;document.head.append(st);cls[id]=g}catch{return''}return'lv-'+id};
// several in one: the others stand close behind, a little higher each, and a small plate says how many
pilePic=(k,l,n)=>{l=Math.max(1,Math.min(l||1,LVL_TOP));if(!(n>1)||!MACH[k])return null;const id=k+l+'n'+n;if(made[id])return made[id];const{IMG,SPR}=GAME.art,q=SPR[k];if(!q||!IMG[q[0]])return null;const up=grownPic(k,l),K=up?up.K:q[7],w=up?up.w:q[3],h=up?up.h:q[4],ax=up?up.ax:q[5],ay=up?up.ay:q[6],DX=k==='crate'?1.4:2.6,DY=k==='crate'?10:7.5,m=n-1,W=Math.round(w+DX*m*K),H=Math.round(h+DY*m*K),mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c},cv=mk(),c=cv.getContext('2d'),X=ax,Y=ay+DY*m;
 for(let i=m;i>=0;i--){const x=DX*i*K,y=DY*(m-i)*K;if(up&&!i)c.drawImage(up.c,x,y,w,h);else c.drawImage(IMG[q[0]],q[1],q[2],q[3],q[4],x+(ax-q[5])*K,y+(ay-q[6])*K,q[3],q[4]);if(i){c.globalCompositeOperation='source-atop';c.globalAlpha=.16*i;c.fillStyle=C.i;c.fillRect(0,0,W,H);c.globalAlpha=1;c.globalCompositeOperation='source-over'}}
 const lay=mk(),g=lay.getContext('2d'),r=4.2+n*2.2;g.setTransform(K,0,0,K,(X+ (MACH[k].w*24-4)/2)*K,(Y-2)*K);rnd=k.length*311+n;form(g,box(-r,-4.4,r*2,8.4),'o',1.5,.8);for(let i=0;i<n;i++)stroke(g,[[-r+4.2+i*(r*2-8.4)/(n-1),-2],[-r+4.2+i*(r*2-8.4)/(n-1),2]],1.9);c.drawImage(lay,0,0);
 return made[id]={c:cv,w:W,h:H,ax:X,ay:Y,K}};
// the same knife, for whoever else needs it
WOOD={C,cut,oval,box,form,stroke,dot,dial,seed:n=>{rnd=n},grain(g,W,H){g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-atop';rnd=4242;for(let i=0;i<W*H/260;i++){const x=(R()+.5)*W,y=(R()+.5)*H;g.globalAlpha=.1+(R()+.5)*.16;g.fillStyle=i%3?C.p:C.i;g.fillRect(x,y,5+(R()+.5)*22,1)}g.globalAlpha=1;g.globalCompositeOperation='source-over'},
 rim(c,lay,r){const m=document.createElement('canvas');m.width=lay.width;m.height=lay.height;const g=m.getContext('2d');for(let i=0;i<16;i++)g.drawImage(lay,Math.cos(i/16*TAU)*r,Math.sin(i/16*TAU)*r);g.globalCompositeOperation='source-in';g.fillStyle=C.p;g.fillRect(0,0,m.width,m.height);c.drawImage(m,0,0)}};
}
