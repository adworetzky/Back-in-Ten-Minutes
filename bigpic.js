// Dwell: what the big builds look like, cut like the machines are. Every stage puts another part on. What stands still is drawn once and kept, what moves is drawn over it.
// Drawn in shop units: x from the left edge, 72 wide, y up from the floor.
const BIGPIC=(()=>{const K=4,TOP=104,LOW=6,PAD=3,WIDE=72,kept=new Map(),css={},TALL={shaft:86,show:92,tubes:94,organ:94,cards:90,stars:92};
 const cogs=(W,g,x,y,r,col,n=9)=>{const P=[];for(let i=0;i<n*4;i++){const a=i/n/4*TAU,q=i%4<2?r:r*.8;P.push([x+q*Math.cos(a),y+q*Math.sin(a)])}W.form(g,P,col,1.5,.6);W.dot(g,x,y,r*.2)};
 // the first day: planks, a crate, and a rolled-up drawing
 const start=(W,g)=>{const{form,box,stroke}=W;form(g,box(8,-7,54,6),'o',1.6,1);form(g,box(12,-13,46,6),'o',1.6,1);form(g,box(4,-19,50,6),'o',1.6,1);form(g,box(40,-40,24,21),'t',1.7,1);stroke(g,[[41,-39],[63,-20]],1.6);stroke(g,[[63,-39],[41,-20]],1.6);form(g,[[10,-24],[32,-28],[33,-23],[11,-19]],'p',1.4,.6);stroke(g,[[20,-26],[21,-21.4]],2,'r')};
 const ART={
  shaft(W,g,s,d){const{form,box,stroke,oval,dot}=W;for(const x of[3,62]){form(g,box(x,-78,7,77),'r',1.7,1);form(g,[[x-3,-1],[x+10,-1],[x+8,-7],[x-1,-7]],'o',1.4,.6)}form(g,box(0,-86,72,8),'o',1.8,1);stroke(g,[[10,-66],[20,-78]],3);stroke(g,[[62,-66],[52,-78]],3);if(s<2){stroke(g,[[36,-78],[36,-60]],1.2);form(g,box(33,-60,6,7),'t',1.2,.4);return}
   stroke(g,[[8,-56],[64,-56]],4.4);form(g,box(9,-22,54,21),'t',1.7,1);form(g,box(7,-26,58,5),'o',1.5,.8);
   if(s>2){g.strokeStyle=W.C.i;for(const[x,r]of[[20,9],[36,12],[52,7.5]]){stroke(g,[[x-r*.8,-52],[x-3,-25]],2);stroke(g,[[x+r*.8,-52],[x+3,-25]],2)}}
   form(g,box(12,-18,9,14),'p',1.3,.4);const m=d.m==='quick'?-.7:d.m==='slow'?.7:0;stroke(g,[[16.5,-11],[16.5-8*Math.sin(m),-11-15*Math.cos(m)]],2.4);dot(g,16.5-8*Math.sin(m),-11-15*Math.cos(m),3.2,'r');
   if(s>3){W.dial(g,42,-12,7,-.6,1);cogs(W,g,56,-12,5.6,'r',7)}},
  show(W,g,s,d){const{form,box,stroke,oval,dot}=W;form(g,box(4,-22,64,21),'t',1.8,1);for(const x of[20,36,52])stroke(g,[[x,-20],[x,-3]],1.1);form(g,box(1,-27,70,6),'o',1.6,1);if(s<1)return;g.fillStyle=W.C.i;W.cut(g,box(8,-74,56,47));g.fill();form(g,box(3,-78,7,51),'o',1.6,.8);form(g,box(62,-78,7,51),'o',1.6,.8);form(g,[[0,-76],[8,-86],[36,-92],[64,-86],[72,-76]],'r',1.8,1);dot(g,36,-83,3.4,'o');
   if(s>1){form(g,[[10,-76],[22,-76],[16,-50],[10,-32]],'r',1.5,.6);form(g,[[62,-76],[50,-76],[56,-50],[62,-32]],'r',1.5,.6);for(let i=0;i<5;i++)form(g,oval(16+i*10,-75,5.4,4.4),'r',1.2,.3);for(const x of[18,36,54])form(g,oval(x,-28.4,3,2.2,10),'o',1.1,.2)}
   if(s>3){form(g,box(16,-18,40,13),'p',1.4,.5);for(let i=0;i<14;i++)dot(g,20+(i%7)*5.4,-14.6+(i>6?5.6:0)+(i*7%3)-1,1,i%3?'i':'r')}},
  tubes(W,g,s,d){const{form,box,stroke,oval,dot}=W;form(g,box(3,-34,24,33),'t',1.8,1);form(g,box(1,-38,28,5),'o',1.5,.8);W.dial(g,15,-22,7,.6,1);for(const y of[-9,-5])stroke(g,[[6,y],[24,y]],1);form(g,box(7,-50,16,12),'r',1.6,.8);stroke(g,[[15,-50],[15,-57]],3);if(s<2)return;
   const N=s>3?3:s>2?2:1;for(let i=0;i<N;i++){const x=39+i*12,h=-94+i*7;stroke(g,[[x,-22],[x,h+7],[x-6,h],[15,h],[12,h+5],[12,-50]].slice(0,i?4:6),6.4);stroke(g,[[x,-22],[x,h+7],[x-6,h],[15,h],[12,h+5],[12,-50]].slice(0,i?4:6),3.4,['o','p','r'][i]);form(g,box(x-4.4,-60+i*6,8.8,4),'o',1.2,.3)}
   form(g,box(31,-22,40,21),'r',1.8,1);form(g,box(29,-26,43,5),'o',1.5,.8);for(let i=0;i<N;i++){g.fillStyle=W.C.i;W.cut(g,oval(39+i*12,-13,4.4,5));g.fill();stroke(g,[[35+i*12,-19.6],[43+i*12,-19.6]],1.6,'p')}
   if(s>2){stroke(g,[[68,-26],[68,-52]],2.6);form(g,[[68,-52],[56,-55],[56,-49],[68,-46]],'r',1.3,.4)}if(s>3){for(let i=0;i<3;i++)form(g,[[33+i*13,-31],[41+i*13,-31],[41+i*13,-26],[33+i*13,-26]],'o',1.3,.4)}},
  organ(W,g,s,d){const{form,box,stroke,oval,dot}=W;form(g,box(4,-34,64,33),'r',1.9,1.1);form(g,box(1,-39,70,6),'o',1.6,.9);form(g,box(1,-5,70,4),'o',1.4,.6);if(s<1)return;form(g,box(4,-82,64,43),'t',1.8,1);form(g,[[0,-81],[12,-88],[36,-94],[60,-88],[72,-81]],'o',1.8,1);dot(g,36,-86,3,'r');
   g.fillStyle=W.C.i;W.cut(g,box(8,-78,56,38));g.fill();if(s>1)for(let i=0;i<11;i++){const x=10.4+i*4.9,h=35-Math.abs(i-5)*3.6;form(g,box(x,-40-h,4,h),i%3===1?'p':'o',1.1,.3);g.fillStyle=W.C.i;W.cut(g,box(x+.9,-40-h*.42,2.2,2));g.fill()}
   g.fillStyle=W.C.i;W.cut(g,box(10,-29,s>4?24:52,18));g.fill();if(s>4){W.cut(g,box(38,-29,24,18));g.fill()}
   if(s>3){for(const x of[-2,68])form(g,[[x,-32],[x+6,-32],[x+6,-12],[x,-12]],'p',1.3,.3);for(const x of[-2,68])for(let i=0;i<4;i++)stroke(g,[[x,-28+i*4.6],[x+6,-28+i*4.6]],1)}},
  cards(W,g,s,d){const{form,box,stroke,oval,dot}=W;form(g,box(2,-84,68,83),'i',1.9,.6);for(const x of[2,64])form(g,box(x,-86,6,85),'o',1.6,.8);form(g,box(0,-90,72,6),'o',1.7,.9);form(g,box(0,-5,72,5),'o',1.6,.8);if(s<2){for(const y of[-64,-44,-24])stroke(g,[[8,y],[64,y]],2,'o');return}
   for(let r=0;r<(s>3?4:3);r++)for(let c=0;c<6;c++)cogs(W,g,13+c*9.2,-76+r*11.6,4.9,['o','r','t','p'][(r*2+c)%4],7);
   if(s>2){form(g,box(8,-34,56,28),'t',1.7,.9);g.fillStyle=W.C.i;W.cut(g,box(16,-27,40,5));g.fill();form(g,[[20,-38],[52,-39],[53,-24],[21,-24]],'p',1.4,.4);for(let i=0;i<9;i++)if(i*5%7!==2)dot(g,25+(i%5)*6,-34+Math.floor(i/5)*5,1.2);for(let i=0;i<4;i++)dot(g,18+i*12,-12,2.2,i%2?'r':'o')}
   if(s>4){stroke(g,[[36,-90],[36,-95]],2);form(g,[[28,-94],[31,-101],[41,-101],[44,-94]],'o',1.5,.5);dot(g,36,-92.6,1.8,'r')}},
  stars(W,g,s,d){const{form,box,stroke,oval,dot}=W;for(const[a,b]of[[36,8],[36,64],[36,36]])stroke(g,[[a,-40],[b,-2]],4.6,'i');for(const[a,b]of[[36,8],[36,64]])stroke(g,[[a,-40],[b,-2]],2.2,'o');for(const x of[8,36,64])form(g,oval(x,-2.4,4,2.6,10),'r',1.3,.4);form(g,box(26,-44,20,7),'t',1.6,.8);stroke(g,[[21,-20],[51,-20]],2.4);if(s<2)return;
   form(g,oval(36,-64,22,21,26),'t',2,1);stroke(g,[[14.6,-64],[57.4,-64]],2.6,'o');stroke(g,[[36,-85],[36,-43]],1.4);for(const[x,y]of[[24,-74],[30,-79],[45,-77],[50,-70],[22,-56],[31,-52],[44,-53],[51,-58],[38,-71],[28,-68]])dot(g,x,y,1.5,s>2?'p':'i');form(g,oval(36,-86,5,3.4,12),'o',1.4,.4);
   if(s>2){form(g,box(47,-30,20,14),'r',1.5,.7);W.dial(g,57,-23,4.6,.4,0)}}};
 const MOVE={
  shaft(W,c,s,d,t){if(s<2)return;const on=powered()&&S.big.shaft===d,w=shaftWay(d),v=on?w==='quick'?5:w==='slow'?1.6:3:0;for(const[x,r]of[[20,9],[36,12],[52,7.5]]){W.seed(4);W.form(c,W.oval(x,-56,r,r,18),x===36?'r':'o',1.6,0);for(let i=0;i<3;i++){const a=t*v*9/r+i*TAU/3;W.stroke(c,[[x,-56],[x+r*.7*Math.cos(a),-56+r*.7*Math.sin(a)]],1.5)}W.dot(c,x,-56,2)}},
  show(W,c,s,d,t){if(s<3)return;const live=Date.now()<d.e,P=(i)=>live?Math.sin(t*2.4+i*2)*1.8:0;W.seed(9);
   W.form(c,W.oval(24+P(0),-37,5,6.4,12),'o',1.2,.3);W.form(c,W.oval(24+P(0),-46,4,4,12),'p',1.1,.2);for(const q of[-3.4,3.4])W.form(c,W.oval(24+P(0)+q,-50,2.2,2.2,8),'o',1,0);
   W.form(c,[[33,-30],[41,-30],[40,-44+P(1)],[34,-44+P(1)]],'t',1.2,.3);W.form(c,W.oval(37,-48+P(1),4,4.2,12),'p',1.1,.2);W.form(c,W.box(33.4,-57+P(1),7.2,5),'r',1.1,.2);
   W.form(c,W.oval(50-P(2),-35,5,4.6,12),'r',1.2,.3);W.form(c,W.oval(50-P(2),-43,3.6,3.6,12),'p',1.1,.2);W.stroke(c,[[50-P(2),-47],[50-P(2),-51]],1.2)},
  tubes(W,c,s,d,t){if(s<2)return;for(let i=0;i<tubesN(d);i++){const l=d.l[i];if(!l)continue;const u=(t*.22+i*.37)%1.6;if(u>1)continue;const x=39+i*12;W.seed(3);W.form(c,W.box(x-2.4,-26-u*52,4.8,7),'r',1.1,0)}},
  organ(W,c,s,d,t){if(s<3)return;const L=s>4?[[10,24],[38,24]]:[[10,52]];L.forEach(([x,w],j)=>{W.seed(6);W.form(c,W.box(x+1,-27.6,w-2,15),'o',1.3,0);c.fillStyle=W.C.i;for(let y=0;y<4;y++)for(let i=0;i<8;i++)if(d.p[y*8+i]==='1'){const u=((i/8+t*.12+j*.5)%1)*(w-6);c.beginPath();c.arc(x+3+u,-25.4+y*3.7,1.2,0,TAU);c.fill()}})}};
 const sig=(k,d,s)=>k+s+(k==='shaft'?d.m:''),blank={m:'even',p:'',l:[],e:0};
 // the picture of one: as it stands, or finished if you have not begun
 const pic=(k,all)=>{const d=S&&S.big&&S.big[k],s=all||!d?BIG[k].st.length:d.s,id=sig(k,d||blank,s);if(kept.has(id))return kept.get(id);const c=document.createElement('canvas'),lay=document.createElement('canvas');c.width=lay.width=(WIDE+PAD*2)*K;c.height=lay.height=(TOP+LOW)*K;const g=lay.getContext('2d');g.setTransform(K,0,0,K,PAD*K,TOP*K);g.lineJoin='round';WOOD.seed(k.length*733+s*17+5);if(s)ART[k](WOOD,g,s,d||blank);else start(WOOD,g);WOOD.grain(g,lay.width,lay.height);
  const q=c.getContext('2d');WOOD.rim(q,lay,1.4*K);q.drawImage(lay,0,0);const r={c,w:c.width,h:c.height,ax:PAD,ay:TOP,K,id};kept.set(id,r);return r};
 return{pic,spr:k=>['items',0,0,WIDE*K,TALL[k]*K,PAD,TALL[k],K],on:k=>typeof k==='string'&&k[1]==='_'&&k[0]==='b'&&Object.hasOwn(BIG,k.slice(2)),
  move(c,P,ox,oy,x,y,k,t){const d=S.big&&S.big[k];if(!d||!MOVE[k])return;const z=P(1);c.save();c.translate(P(x)-ox,P(y)-oy);c.scale(z,z);c.lineJoin='round';MOVE[k](WOOD,c,d.s,d,t);c.restore()},
  // for the panels: one rule in the page's style for each picture, cut to what is on it
  icon(k,z){const p=pic(k),h=TALL[k],s=z/Math.max(WIDE,h);if(!css[p.id])try{const e=document.createElement('style');e.textContent=`.bp-${p.id}{background-image:url(${p.c.toDataURL()});background-repeat:no-repeat}`;document.head.append(e);css[p.id]=1}catch{}
   return`<i class="ic bp-${p.id}" style="width:${(WIDE*s).toFixed(1)}px;height:${((h+3)*s).toFixed(1)}px;background-size:${((WIDE+PAD*2)*s).toFixed(1)}px auto;background-position:${(-PAD*s).toFixed(1)}px ${(-(TOP-h)*s).toFixed(1)}px"></i>`}}})();
