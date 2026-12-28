// Dwell: walking, looking, drawing, and keeping the game.
const GAME={};
{
const cv=$('c'),cx=cv.getContext('2d'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let vw=0,vh=0,dpr=1,Z=1.3,zr=1,scene=null,cam={x:0,y:0},look={x:0,y:0},path=[],goalS=null,mark=null,keys={},trail=[],fade=0,fadeTo=null,arranging=false,drag=null,az=1,ap={x:0,y:0},pan=null,dim={},t=0,gath=null,floats=[],near=null,simT=0,saveT=0,liveT=0,gustT=0,ready=false,stick=null,pinch=null;
const ptr=new Map(),pl={x:0,y:0,vx:0,vy:0,d:'f',ph:0,mv:0},tu={x:0,y:0,d:'s',ph:0,mv:0};

// ---------- pictures. the far sheet is always there; the near ones come and go as you walk
const IMG={},SPR={},TILE={};for(const k in ATLAS)for(const n in ATLAS[k])if(!SPR[n]||k==='items')SPR[n]=[k,...ATLAS[k][n]];
GAME.art={IMG,SPR};hclockArt();
SPR.oilpress=['lands',...ATLAS.lands.press];for(const[a,b]of[['doll','dollchair'],['sclock','gclock'],['map2','globe'],['gbolt','jar'],['cask','barrels'],['clicks','rack'],['trunk','crate'],['down','stairs'],['sbed','bed']])SPR[a]=SPR[b];
const files=['people','items','outdoors','icons','faces','people2','more','lands','houses','icons2','faces2'],asked={},near2=n=>{const v=VIL[n]?n:vilOf(n);return v&&VIL[v].sheets||[]};
const load=f=>asked[f]||(asked[f]=(async()=>{for(let n=0;;n++)try{const im=new Image();im.src=`img/${f}.webp`;await im.decode();IMG[f]=im;return}catch(e){if(n>2){delete asked[f];throw e}await new Promise(r=>setTimeout(r,700))}})());
const roomPic=n=>'room-'+n+(isShop(n)&&extN()||'');
const pics=n=>[...(LAND[n]?[LAND[n].far,...(LAND[n].far2?[LAND[n].far2]:[])]:[roomPic(n)]),...near2(n)];
function tile(r,q){const k=scene.pre+r+'_'+q;let o=TILE[k];if(!o){o=TILE[k]={t:0,ok:false};const im=new Image();im.src=`img/${scene.pre}${r}${q}.webp`;im.decode().then(()=>{o.im=im;o.ok=true}).catch(()=>{delete TILE[k]})}o.t=t;return o.ok?o.im:null}
function prune(){const K=Object.keys(TILE);if(K.length>16)K.sort((a,b)=>TILE[a].t-TILE[b].t).slice(0,K.length-14).forEach(k=>delete TILE[k])}

// ---------- the town
const LS={};for(const n in LAND)LS[n]={name:n,...LAND[n],out:1,g:null,spr:[],spots:[]};const town=LS.town;LS_=n=>LS[n];
const folk=[['fenna',[[1016,744],[960,650],[1040,590],[940,530],[880,650],[930,850]]],['mara',[[740,700],[750,560],[640,510],[800,540],[704,900],[540,820]]],['joss',[[560,1226],[690,1180],[700,1010],[700,1300],[430,1240]]],['cato',[[620,1210],[560,1310],[704,1060],[736,760],[700,1180]],()=>partsN()>=2],['zz',[[404,900]]],['pip',[[404,900],[520,860],[704,900],[740,700],[600,850]],()=>S.hire.pip]].map(([k,w,if_])=>{const[x,y]=O(...w[0]);return{k,w,i:0,x,y,d:'f',ph:0,mv:0,wait:2+Math.random()*4,path:[],land:'town',if:if_}}).filter(f=>f.k!=='zz');
for(const[k,w,land,if_]of ROAM)folk.push({k,w,i:0,x:w[0][0],y:w[0][1],d:'f',ph:0,mv:0,wait:2+Math.random()*4,path:[],land,if:if_});
const here=()=>folk.filter(f=>f.land===scene.name&&(!f.if||f.if()));
const HUT=[960,440];
// people, houses, gates and finds, for any place under the sky
function kit(L){const add=(id,hit,at,label,act,o={})=>L.spots.push({id,hit,at,label,act,...o});return{add,
 look:(id,x,y,w,h,ax,ay,label,fn)=>add(id,[x,y,w,h],[ax,ay],label,()=>UI.talk('',fn())),
 put:(k,x,y,o={})=>{L.spr.push({k,x,y,tall:TALLS.has(k),sway:/^(pine|tree|nut|blos|rowan|weed)/.test(k),...o});const b=BASE[k];if(b&&!o.free)rect(L.g,x+b[0],y+b[1],b[2],b[3])},
 house:(k,room,x,y,w,label)=>{L.spr.push({k,x,y,tall:1});if(room)add(room,[x-8,y-110,w+20,116],[x+38,y+12],label||'Go in: '+PLACE[room].replace(/^The /,'the '),()=>go(room),{door:[x+38,y],place:room})},
 who:(k,x,y,at)=>{L.spr.push({k:k+'_f',x,y});rect(L.g,x-10,y-8,20,12);add(k,[x-20,y-60,40,66],at||[x,y+20],'Talk to '+(S.met[k]?NAME[k]:STRANGER[k]||'a stranger'),()=>TALKTO(k))}}}
const nodesOf=(L,add)=>NODES.forEach(([k,,,land],i)=>{if((land||'town')!==L.name||k==='clay'&&L===town&&!S.pump)return;const[X,Y]=npos(i),h=k==='ash'?84:k==='rpine'?92:k==='nut'?70:/^hulk/.test(k)?70:44;L.spr.push({k,x:X,y:Y,node:i,tall:TALLS.has(k),sway:k==='ash'||k==='rpine'||k==='nut'});add('n'+i,[X-26,Y-h+8,52,h],[X,Y+18],NODE[k].v+' the '+NODE[k].n,()=>gather(i),{node:i})});
function buildLand(n){const L=LS[n];L.spr=[];L.spots=[];L.g=landGrid(n);const K=kit(L);for(const[k,x,y]of L.deco||[])L.spr.push({k,x,y,tall:TALLS.has(k),sway:/^(pine|tree|nut|blos|rowan)/.test(k),flat:k==='pondlily'});nodesOf(L,K.add);
 for(const w of WAY)if(w[0]===n)K.add('to-'+w[1],[w[2]-10,w[3]-10,w[4]+20,w[5]+20],[w[2]+w[4]/2,w[3]+w[5]/2],'Go to '+(PLACE[w[1]]||'Dwell'),()=>go(w[1]),{way:1});
 if(SITE[n])SITE[n](K,L);return L}
function buildTown(){town.g=townGrid();town.spr=[];town.spots=[];const add=(id,hit,at,label,act,o={})=>town.spots.push({id,hit,at,label,act,...o}),talk=(fn)=>()=>UI.talk('',fn());
 for(const[k0,x,y]of DECO){const k=k0==='tower'&&S.part.dial?'tower2':k0==='lamppost'&&S.proj.lamps?'lampon':k0==='coach'&&S.proj.coach?'coach2':k0,[X,Y]=O(x,y);town.spr.push({k,x:X,y:Y,tall:TALLS.has(k),sway:/pine|tree/.test(k)})}
 nodesOf(town,add);const K=kit(town);SITE.town(K,town);
 for(const k of['shop','bakery','inn','post','forge']){const[x,y,w,h]=HOUSE[k],[X,Y]=O(x,y),[a,b]=O(...DOOR[k]);add(k,[X-8,Y-h,w+20,h+6],[a,b+12],'Go in: '+PLACE[k].replace(/^The /,'the '),()=>go(k),{door:[a,b],place:k})}
 {const[X,Y]=O(150,770);add('hetty',[X-8,Y-118,76,124],[X+40,Y+12],'Knock on the left door',()=>TALKTO('hetty'));add('lorna',[X+68,Y-118,86,124],[X+106,Y+12],'Knock on the right door',()=>TALKTO('lorna'))}
 {const[X,Y]=O(...DOOR.tower),open=st('loaf')===5||S.windback;add('tower',[X-32,Y-250,72,256],[X,Y+14],open?'Go round to the coal door':'Look at the tower door',()=>asks('tower').length?UI.talk('',LOOK.tower()):open?go('tower'):UI.talk('',LOOK.tower()),{door:open?[X,Y]:null})}
 const L=(id,x,y,w,h,ax,ay,label,fn)=>{const[X,Y]=O(x,y),[a,b]=O(ax,ay);add(id,[X,Y,w,h],[a,b],label,talk(LOOK[fn||id]))};
 L('well',636,520,66,56,668,584,'Look in the well');L('stone',190,332,36,44,206,384,'Look at the flat stone');L('coach',288,1226,100,62,330,1296,'Look at the coach');L('line',40,882,96,50,86,944,'Look at the washing line');L('mill',1236,366,130,140,1304,514,'Look at the mill');L('bridge',1050,520,60,80,1086,562,S.bridge?'Look at your bridge':'Look at the broken bridge');
 {const[X,Y]=O(64,812);town.spr.push({k:S.cart?'cart':'cart_',x:X,y:Y});rect(town.g,X-30,Y-12,58,16);add('cart',[X-44,Y-40,96,46],[X,Y+18],S.cart?'Look at your handcart':'Look at the broken handcart',talk(LOOK.cart))}
 [[604,196],[206,470],[672,906],[1012,520],[752,1420],[-250,930]].forEach(([x,y],i)=>L('sign'+i,x-20,y-44,44,50,x,y+16,'Read the sign','s'+i));
 {const[X,Y]=O(500,1254);add('stall',[X-36,Y-58,76,64],[X,Y+18],'Buy and sell at the stall',()=>UI.stall())}
 {const[X,Y]=O(1348,536);rect(town.g,X-10,Y-8,20,12);town.spr.push({k:'osk_f',x:X,y:Y});add('osk',[X-20,Y-60,40,66],[X,Y+20],'Talk to '+(S.met.osk?'Osk':'the miller'),()=>TALKTO('osk'))}
 for(const w of WAY)if(w[0]==='town'&&S.open[w[1]])add('to-'+w[1],[w[2]-10,w[3]-10,w[4]+20,w[5]+20],[w[2]+w[4]/2,w[3]+w[5]/2],'Go to '+PLACE[w[1]],()=>go(w[1]),{way:1});
 if(S.bridge){const[X,Y]=O(1101,537);town.spr.push({k:'span',x:X,y:Y,flat:1})}}
const folkSpot=f=>({id:f.k,hit:[f.x-20,f.y-56,40,62],at:[f.x,f.y+4],label:'Talk to '+(S.met[f.k]?NAME[f.k]:STRANGER[f.k]||'a neighbor'),act:()=>{f.d=pl.y>f.y+2?'f':pl.x<f.x?'l':'s';TALKTO(f.k)},folk:1});

// ---------- rooms
const rooms={},DTEXT={chair:'You sit for a minute. It helps.',lamp:'You pull the cord. Click. It is a very good click.',fern:'You give it some water. It says nothing, gratefully.',bird:'You wind it. It turns, clicks twice, and stops in the same place.',cuckoo:'The little door stays shut. Somebody is home, though.',horn:'You hum into it. It hums back, half a note lower.',gclock:'Ten to six, and very sure of itself.',rug:''};Object.assign(DTEXT,DTEXT2);
function build(name){const D=ROOM[name],R=rooms[name]=rooms[name]||{name},sh=isShop(name),[COLS,RWS]=sh?dimOf('shop'):[9,D.rows],FW=COLS*TL;R.pic=roomPic(name);R.rows=RWS;R.hall=sh||name==='hall';R.w=FX+FW+20;R.h=FY+RWS*TL+40;const FH=RWS*TL,g=R.g=grid(R.w,R.h);g.a.fill(1);rect(g,FX+4,FY+6,FW-8,FH-8,0);rect(g,122,FY+FH-12,32,R.h-FY-FH+12,0);R.spr=[];R.spots=[];
 const add=(k,c,r,o,label,act,flat,obj)=>{if(obj&&hung(obj)){hang(R,obj,label,act);return}const[x,y]=tileXY(c,r),w=widthOf(k),q=SPR[k]||[0,0,0,0,0,0,18];if(SPR[k])R.spr.push({k,x,y,flat,item:1,obj,u:obj&&obj.u});if(!flat&&SPR[k])rect(g,x-2,y-20,w*TL+2,24);R.spots.push({id:k+':'+(obj?obj.u:c+'-'+r),hit:[x-2,y-q[6],w*TL+2,q[6]+4],at:[x+w*TL/2,y+13],label,act,flat})};
 const tellWho=k=>{const w=D.who[0]?D.who[0][0]:k;return S.met[w]||!S.place?NAME[w]:STRANGER[w]||'somebody'};
 const LAB={oven:'Look at the oven',counter:'Talk to Bettany',plates:'Look at the table',scales:'Look at the scales',bar:'Talk to '+tellWho('salome'),mugs:'Look at the mugs',stove_hot:'Stand by the fire',chair:'Look at the armchair',fern:'Look at the fern',drawers:'Look at the drawers',pcount:'Talk to '+tellWho('gudrun'),crate:'Look in the crate',hearth:'Look at the hearth',anvil:'Talk to Una',tea:'Look at the cup',stairs:'Look up the stairs',pend:'Look at the pendulum',...LAB2};
 for(const[k0,c,r]of fixOf(name,D)){if(k0==='fern'&&S.got.includes('fern'))continue;if(k0==='chair'&&S.got.includes('chair'))continue;const k=k0==='pend'&&S.windback?'pend_on':k0==='door9'&&S.part.esc?'door9_':k0==='lens_'&&S.salt&&S.salt.lens?'lens':k0;add(k,c,r,0,LAB[k0]||'Look',()=>{const p=ROOMLOOK[k0]?ROOMLOOK[k0]():pg("Nothing you hadn't noticed already.");if(p)UI.talk('',p)});R.spots[R.spots.length-1].id=k0+':'+c+'-'+r}
 if(R.hall)for(const o of inZ(name==='hall'?'hall':'shop')){const k=o.k,m=MACH[k],flat=size(k)[2];add(k,o.c,o.r,0,k==='bench'?'Work at the bench':k==='stove'?'Use the stove':k==='drive'?(power()!=='weights'?'Look at the drive':'Wind the drive'):k==='till'||k==='shelf'?'See what is for sale':k==='crate'?'Look in the stores':m||k==='oldcutter'?'See to the '+nameOf(k).toLowerCase():'Look at the '+DECOR[k][0].toLowerCase(),k==='bench'?()=>{GAME.step('bench');UI.make('bench')}:k==='stove'?()=>UI.make('stove'):m?()=>UI.machine(o.u):k==='oldcutter'?()=>UI.oldcut():flat?null:()=>UI.talk('',thingPage(o,DTEXT[k])),flat,o)}
 for(const[k,x,y,at]of whoIn(name,D)){rect(g,x-9,y-8,18,12);R.spr.push({k:k+'_f',x,y});R.spots.push({id:k,hit:[x-20,y-58,40,64],at:at||[x,y+18],label:'Talk to '+(S.met[k]?NAME[k]:STRANGER[k]||'somebody'),act:()=>TALKTO(k)})}
 R.spots.push({id:'out',hit:[110,FY+FH-4,54,R.h-FY-FH+10],at:[137,R.h-8],label:D.up?'Go back down':'Go outside',act:()=>go(outOf_(name))});if(ROOMX[name])ROOMX[name](R,add);if(R.hall){for(const s of R.spots)if(s.hung){let y=s.at[1];while(y<FY+FH-10&&!free(g,s.at[0],y))y+=4;s.at[1]=y}crew(R)}return R}
// something on the wall: it is behind everything, in nobody's way, and you go and stand under it
function hang(R,o,label,act){const a=wallPic(o),[x,y]=tileXY(o.c,o.r),[w,h]=WALL[o.k];R.spr.push({k:o.k,x,y,item:1,obj:o,u:o.u,art:a,hung:1});R.spots.push({id:o.k+':'+o.u,hit:[x,y-h*27,w*TL,h*27+2],at:[x+w*TL/2,FY+16],label,act,hung:1})}
const outOf_=n=>ROOM[n].up?ROOM[n].up[0]:landOf(n);
self.TALKTO=k=>{metAgain(k);UI.talk(k,TALK[k]());return undefined};
let wait4=false,endT=0;function go(to){if(fadeTo)return;fadeTo=to;if(!LAND[to]||!scene.out)SND.play('door');const miss=pics(to).filter(f=>!IMG[f]);wait4=miss.length>0;if(wait4)Promise.all(miss.map(load)).then(()=>{wait4=false}).catch(()=>{fadeTo=null;wait4=false;UI.toast('That place did not load. Try the door again.')});path=[];goalS=null;stick=null;gath=null}
function enter(to){const from=scene.name;guests=[];if(GAME.swap){const f=GAME.swap;GAME.swap=null;f()}
 if(LAND[to]){scene=to==='town'?(buildTown(),town):buildLand(to);const w=WAY.find(w=>w[0]===from&&w[1]===to);let a,b;if(w)[a,b]=[w[6],w[7]];else if(VIL[to]&&vilOf(from)!==to)[a,b]=VIL[to].at;else if(to==='town'&&VIL[from])[a,b]=O(350,1318);else if(to==='under')[a,b]=S.once.cellar&&from==='bakery'?[850,662]:[500,800];else{const q=portOf(from);[a,b]=[q[1],q[2]+18]}pl.x=a;pl.y=b;pl.d='f'}
 else{const up=ROOM[from]&&ROOM[from].up&&ROOM[from].up[0]===to?ROOM[from].up:null;scene=build(to);pl.x=up?up[1]:137;pl.y=up?up[2]:scene.h-28;pl.d=up?'f':'b';if(up&&!free(scene.g,pl.x,pl.y)){pl.x=137;pl.y=scene.h-28}if(scene.hall){const had=bagN();if(had){const l=unload();UI.toast(l?'Some of it won\'t fit in the stores.':'You empty your bag into the stores.')}GAME.step('shop')}}
 pl.vx=pl.vy=0;tu.x=pl.x-12;tu.y=pl.y+(scene.out?2:12);trail=[];mark=null;zr=1;fit();snap();zone='';if(to!=='town')banner(isShop(to)&&!VIL[to]?S.place?PLACE[to]:shopName():PLACE[to]);chrome();GAME.save();if(ENTER[to])ENTER[to]();if(isShop(to))nudge()}
// said once each, when it starts to matter
function nudge(){if(st('start')!=='done'||!S.once.called)return;if(partsN()>=2&&!S.help.length&&!S.once.tiphelp){S.once.tiphelp=1;tip('You can build a helper now, to fetch things for you. Tap Build, then Helpers.',9)}else if(!extN()&&S.p>=EXT[1].c&&!S.once.tipext){S.once.tipext=1;tip('You could afford to make the shop bigger. Tap Build, then More room.',9)}else if(!S.sty&&S.stat.sold>=STYLE_AT&&!S.once.tipsty){S.once.tipsty=1;tip('You can say what this workshop is for now. Tap Arrange, then Room, then Style.',9)}}
function chrome(){$('top').classList.toggle('away',arranging);$('zoom').hidden=arranging;$('zin').hidden=$('zout').hidden=!(scene.out||scene.w>RW||scene.h>540);const s=scene.hall&&!arranging;$('arrange').hidden=$('build').hidden=!s;UI.hud()}

let guests=[];function guest(s){const Z=inZ('shop').map(o=>hung(o)?{...o,r:0}:o),T=Z.find(o=>o.k==='till')||Z.find(o=>o.k==='shelf')||Z.find(o=>o.k==='bench');if(!T)return;const[x,y]=tileXY(T.c,T.r),k=['mara','joss','fenna'].filter(k=>!guests.some(v=>v.k===k))[Math.floor(Math.random()*2)],v={k,x:137,y:scene.h-8,d:'b',ph:0,mv:0,wait:0,s};v.path=route(scene.g,v,{x:x+widthOf(T.k)*TL/2+(guests.length?22:-16)+(Math.hypot(pl.x-x,pl.y-y)<60?30:0),y:y+15});if(v.path.length)guests.push(v);else if(s)float(137,scene.h-60,`${ITEM[s[0]][0]}, ${s[2]}p`)}

// ---------- signs on the screen
let zone='',bt=0,tt=0;const banner=s=>{$('place').textContent=s;$('place').classList.add('on');bt=2.2};
const ZONES=[["Tinker's Row",(x,y)=>x>20&&x<700&&y>640&&y<900],['Clock Square',(x,y)=>x>480&&x<1060&&y>300&&y<660],['Coach Yard',(x,y)=>x>260&&x<640&&y>1040&&y<1340],['Hush Wood',(x,y)=>x<430&&y<620],['Copper Cut',(x,y)=>x<80&&y>1430],['Millside',(x,y)=>x>1180&&y<900],['The scrap ground',(x,y)=>x>1440&&y>1000&&y<1260],['The river',(x,y)=>x>960&&x<1100&&y>880&&y<1120],['Under the cliff',(x,y)=>x>500&&x<1100&&y<230]];
const tip=(s,d=6,must)=>{if(s&&S.notips&&!must)s='';$('tip').textContent=s;$('tip').hidden=!s;tt=d};
const float=(x,y,s)=>floats.push({x,y,s,t:0});

// ---------- gathering
const back=i=>NODE[NODES[i][0]].back*1000*(G('wanderer',2,0)?.5:1)*(S.part.gov?.7:1)*(cozy('green')?.9:1),up=i=>!(S.nodes[i]>Date.now());
function gather(i){if(gath||!up(i))return;if(bagN()>=bagCap()){UI.toast('Your bag is full. Empty it at the shop.');return}const N=NODE[NODES[i][0]],[X]=npos(i);pl.d=X<pl.x-4?'l':X>pl.x+4?'s':'b';gath={i,p:0,dur:1.5/(N.tool?1+.35*(S.tool[N.tool]-1):1),hit:0,good:0};if(!S.once.ring){S.once.ring=1;tip('Tap again as the ring reaches the red for one extra.',5)}}
function strike(){if(!gath||gath.good)return;if(gath.p>.68&&gath.p<.9)gath.good=1;else gath.good=-1;SND.play(gath.good>0?'good':'dull')}
function gathered(){const i=gath.i,k=NODES[i][0],N=NODE[k];let n=N.lo+Math.floor(RND()*(N.hi-N.lo+1))+(gath.good>0?1:0)+(N.tool?S.tool[N.tool]-1:0)+(G('wanderer',1,1)?1:0)+(G('wanderer',7,0)?2:0)+(k==='scrap'&&S.scrapPlus?2:0);if((N.give==='silver'||N.give==='tin')&&G('sleuth',3,0))n+=2;if(N.tool==='pick'&&G('wanderer',3,0))n++;n=Math.min(n,bagCap()-bagN());S.bag[N.give]=n0(S.bag,N.give)+n;S.nodes[i]=Date.now()+back(i);S.fetched=n0(S,'fetched')+1;addXp('wanderer',gath.good>0?3:2);const[X,Y]=npos(i);float(X,Y-30,`${n} ${ITEM[N.give][0].toLowerCase()}`);gatherMore(i,N.give,()=>NODES.map((m,j)=>j).filter(j=>j!==i&&NODES[j][0]===k&&nland(j)===nland(i)&&up(j)&&Math.hypot(npos(j)[0]-X,npos(j)[1]-Y)<220)).forEach(([q,m],j)=>float(X,Y-50-20*j,`${m} ${ITEM[q][0].toLowerCase()}`));gath=null;UI.hud();GAME.step('gather');if(!S.place&&S.fetched>=12&&!S.once.tipfetch&&partsN()<2&&!S.help.length&&st('start')==='done'){S.once.tipfetch=1;tip(`Your back aches. ${S.windback?'Once two pieces of the great clock are home':'Later on'}, you can build a helper to do the fetching.`,9)}}

// ---------- what to do first
const G0={0:'Find your shop, on Tinker\'s Row. Tap Map to see where you are. If there is lamplight on a step, that door is open.',1:'Look at the bench.',2:'Make something and sell it. A wind-up mouse wants gears and a spring. Gears come from brass, and brass comes from scrap, at the stove. There is a scrap heap along the Row.',3:'Somebody will come in and buy it, or the stall by the inn takes anything. Sell three things.',get 4(){return oldCut()?'Build a weight drive, which turns the machines. Then mend the old gear cutter in your shop, and let it do the dull part.':'Build a weight drive, then a machine, and let it do the dull part.'}};
GAME.step=e=>{const q=S.q.start;if(q==='done')return;let n=q;if(q===0&&e==='shop')n=1;if(q===1&&e==='bench'){n=2;note('start','The letter: "The shop is yours. Mend what is in front of you."')}if(q===2&&e==='made')n=3;if(q<=3&&q>=2&&S.stat.sold>=3)n=4;if(q===4&&S.put.some(o=>MACH[o.k]&&MACH[o.k].make)&&powered()){done('start','engineer',15);learn('timer');return}
 if(n!==q||e==='begin'){S.q.start=n;goal('start',G0[n])}
 if(!S.call.length&&S.stat.sold>=3&&!S.once.called&&!UI.open&&scene.name!=='x'){S.once.called=1;UI.pick=[];UI.callings()}};
// what to do now, in a few words, and where that is
const TRK=['start','loaf','clock','cart','bridge','bells','osk','song','una','star','letters','wind'];
const tracked=()=>{const g=S.goal||{};if(g.start)return S.track&&g[S.track]&&S.q.start>=4?S.track:'start';return S.track&&g[S.track]?S.track:TRK.find(q=>g[q]&&!waitq(q))||ORDER.find(q=>g[q]&&!waitq(q))||TRK.find(q=>g[q])||ORDER.find(q=>g[q])||Object.keys(g)[0]};GAME.tracked=tracked;GAME.toward=id=>now(id);GAME.next=()=>now(null,1);
// nobody is asking for anything: the shut gates, then what the village could use
const nextVil=()=>VORD.find(p=>VIL[p]&&VIL[p].open()&&!vstate(p))||VORD.find(p=>vstate(p)&&!vdone(p)&&p!==S.place),toCoach=()=>{const p=nextVil();return p?{t:vstate(p)?`${VIL[p].n} is not finished with you. The coach goes there`:`The coach goes to ${VIL[p].n} now`,...(S.place?aim(VIL[S.place].coach):aimWho('coach'))}:null};
function idle_(){if(S.place)return S.over?toCoach():null;if(!S.windback)return null;for(const[l,w,t]of[['moor','moorgate','There is a shut gate on the moor road, past the north end of the square'],['orchard','orchgate','A white gate, south of the village, is humming to itself'],['works','worksgate','There is a chained iron gate east of the river']])if(!S.open[l])return{t,...(aimWho(w)||{})};
 const k=Object.keys(PROJ).find(k=>PROJ[k].if()&&!S.proj[k]&&S.p>=PROJ[k].c);return k?{t:`The village could use ${PROJ[k].n[0].toLowerCase()+PROJ[k].n.slice(1)}. See the notice board`,...(aimWho('notice')||{})}:S.once.passed&&nextVil()?toCoach():S.over&&S.ending&&ROAD[n0(S,'roads')]&&S.p>=ROAD[n0(S,'roads')][2]?{t:`You could open the road to ${ROAD[n0(S,'roads')][0].replace('The city','the city')}. Ask at the coach`,...aim(['town',...O(330,1296)])}:null}
function now(q0,own){if(!q0){const l=!own&&leading();if(l)return l;const g=!own&&pinGoal();if(g)return g}let q=q0||tracked();if(!q0&&q&&Q[q]&&!S.track&&waitq(q)&&(openers().length||idle_()))q=null;if(!q&&st('loaf')==='done'&&partsN()>=2&&!S.open.moor&&!S.place)return idle_();if(q&&Q[q])return goalFor(q);if(!q){const n=openers()[0];if(n&&(st('loaf')||S.place)){const w=Q[n].s[0].w,a=aimWho(w)||{};return{t:NAME[w]?`${CALLED[w]||NAME[w].split(' ')[0]} has something to ask you`:Q[n].hint||'Something wants looking at',...a}}const L=[[!st('clock'),'There is a wrapped clock on your bench','shop','bench'],[!st('loaf')&&S.stat.made>=5,'Bettany could use a hand at the bakery','bakery'],[!st('letters')&&S.stat.sold>=4,'Gudrun has a full drawer at the post office','post'],[!st('song')&&S.stat.made>=8,'Salome is humming something at the inn','inn'],[!st('bells'),'Ivo at the inn wants a hand','inn']].find(l=>l[0]);return L&&!S.place?{t:L[1],...aim([L[2],0,0,L[3]]),item:L[3]}:idle_()}const g=goalT(q)||'',s=st(q),T=(...a)=>O(...a),sh=T(...DOOR.shop),A=(t,p,item)=>({q,t,p,item}),A_=(t,g)=>({q,t,...g,item:null}),one=g.split(/(?<!\b[DM]rs?\.)(?<=[.!?]) /)[0];
 if(q==='start'){if(s===0)return A('Find your shop, on Tinker\'s Row',sh);if(s===1)return A('Look at the bench',sh,'bench');if(s===2||s===3&&!goodsN()){if(have('gear')&&have('spring'))return A(S.stat.made?'Make another wind-up mouse':'Put a wind-up mouse together',sh,'bench');if(!have('spring'))return have('steel')?A('Wind a spring, at the bench',sh,'bench'):A('Buy steel at the stall',T(500,1272));if(have('brass'))return A('Cut some gears, at the bench',sh,'bench');if(have('scrap')>=2)return A('Melt scrap into brass, at the stove',sh,'stove');return A('Pick over a scrap heap',heap())}
  if(s===3)return A(`Wait for a buyer. ${Math.min(3,S.stat.sold)} of 3 sold`,null);for(const o of S.box)if(o.k==='oldcutter'||MACH[o.k]&&(o.k==='drive'||MACH[o.k].make))return A(`Set the ${nameOf(o.k).toLowerCase()} down: tap Arrange`,sh);
  const k=count('drive')?'cutter':'drive';if(k==='drive'||!S.put.some(o=>MACH[o.k]&&MACH[o.k].make)){const old=k==='cutter'&&oldCut(),M=old?{m:OLDCUT}:MACH[k],c=old?0:buyCost(k),n=old?'the old gear cutter':'a '+M.n.toLowerCase(),miss=Object.keys(M.m).find(q=>have(q)<M.m[q]);if(miss)return part(miss,sh,`${M.m[miss]-have(miss)} more ${ITEM[miss][0].toLowerCase().replace(M.m[miss]-have(miss)===1&&ITEM[miss][1]==='part'?/([^s])s$/:/$^/,'$1')} for ${n}`);if(S.p<c)return goodsN()>2?A(`Sell more for ${n}: ${fmt(S.p)} of ${c} pennies`,sh):have('gear')>(M.m.gear||0)&&have('spring')>(M.m.spring||0)?A(`Make more to sell. ${fmt(S.p)} of ${c} pennies for ${n}`,sh,'bench'):have('spring')<=(M.m.spring||0)?part('spring',sh,'springs, for more things to sell'):part('gear',sh,'gears, for more things to sell');return old?A('Mend the old gear cutter',sh,'oldcutter'):A(`Build ${n}: tap Build`,sh)}
  return S.wind>0?null:A('Wind the drive',sh,'drive')}
 // a job that wants something made: the arrow goes to what is still to be found for it, and only then to the bench
 const d_=jobStep(q),b_=one.replace(/:.*$/,'').replace(/\.$/,'');
 if(d_&&!d_.r){const r=toGather(asksOf(q)[0][0]).find(r=>r[0]===d_.k),g=srcOf(d_.k);if(r&&g)return A_(`${b_}. First, ${nice(d_.k)}: ${fmt(r[1])} of ${fmt(r[2])}`,g)}
 if(d_&&d_.r&&d_.path.length>1)return A(`${b_}. First, make ${nice(d_.k)}`,sh,REC[d_.r].at);
 // somebody new is sent to the right doors, but not told which
 if(q==='clock'&&s===3&&hintsOn())return S.notes.some(n=>n[0]==='clock'&&/Tinker's Row|her wool red|wasn't hers/.test(n[1]))?A_('Somebody on Tinker\'s Row is missing a clock',aimWho('hetty')):A_('Ask Bettany, at the bakery, whose clock it is',aimWho('bettany'));
 const P={clock:s===1&&!S.once.mended?[sh,'bench']:null,loaf:s===1?have('governor')?[T(...DOOR.bakery)]:[sh,'bench']:s===2||s===3?[T(...DOOR.bakery)]:s===5?[T(...DOOR.tower)]:null,cart:[T(64,826)],bridge:[T(1086,562)],osk:have('closer')>=4?[T(1348,556)]:[sh,'bench'],song:have('music')?[T(...DOOR.inn)]:[sh,'bench'],una:atLeast('music',2)+atLeast('mouse',2)?[T(...DOOR.forge)]:[sh,'bench'],star:have('sight')?[[folk[0].x,folk[0].y]]:[sh,'bench'],letters:s===2?[T(...DOOR.post)]:null,wind:[sh]}[q];const z=P&&scene!==town&&aim(['town',...P[0]])||{};return{...A(one.replace(/\.$/,''),scene===town?P&&P[0]:z.p,P&&P[1]),...(z.spot&&!P[1]?{spot:z.spot}:{}),...(z.at?{at:z.at}:{})}}
// how to come by one more of something, from what is in store
const at_=(w,s)=>`At the ${w}, ${/^melt/.test(s)?'':'make '}${s}`;
function part(k,sh,why){const A=(t,p,item)=>({q:'start',t,p,item}),stall=O(500,1272);if(k==='brass')return have('scrap')>=2?A(at_('stove',why==='gears'?'brass':why),sh,'stove'):A(`Pick over a scrap heap, for brass`,heap());if(k==='gear')return have('brass')?A(at_('bench',why),sh,'bench'):part('brass',sh,'melt scrap into brass');if(k==='spring')return have('steel')?A(at_('bench',why),sh,'bench'):A('Buy steel at the stall, for springs',stall);return A(why,sh)}
const heap=()=>{let b=null,bd=1e9;NODES.forEach(([k,x,y],i)=>{if(k!=='scrap'||NODES[i][3]||!up(i)||x>1200)return;const[X,Y]=O(x,y),d=Math.hypot(X-pl.x,Y-pl.y);if(d<bd){bd=d;b=[X,Y]}});return b};
let way=null,wt=0;function goalLine(){way=now();const s=way?way.t:'',e=$('goal');const m=!!(way&&way.q&&isMain(way.q)),k=(m?'*':'')+s;if(e.dataset.t!==k){e.dataset.t=k;e.innerHTML=(m?CLKMARK(19):'')+esc(s)}e.hidden=!s||arranging;UI.pinLine(arranging);if(!UI.open)plot()}
GAME.made=x=>{SND.made(x);if(x&&isGood(x.k))GAME.step('made');UI.hud()};
GAME.stop=()=>{path=[];stick=null;goalS=null;keys={};tip('');$('act').hidden=true};
GAME.onPart=k=>{const L={2:'weather',3:'birdbox',4:'watch',5:'station',7:'orrery'}[partsN()];if(L)learn(L)};
GAME.fit=()=>fit();
GAME.after=()=>{chrome();if(!scene.out)build(scene.name);GAME.step('');goalLine()};
GAME.rebuild=()=>{if(scene===town)buildTown();else if(scene.out)buildLand(scene.name);else build(scene.name);UI.hud()};
GAME.gust=()=>{gustT=6};

// ---------- view
// what the buttons cover, in pixels: money, notes and goal line at the top, the button row at the bottom, and the phone's own notch and bar
const rim={t:112,b:86,n:0};
function rims(){const f=(id,k,d)=>{const v=parseFloat(getComputedStyle($(id))[k]);return v>=0?v:d};rim.n=f('top','top',10)-10;rim.t=rim.n+(pinOut()&&!(innerHeight<=480)?162:112);rim.b=f('bottom','bottom',20)+66}
const trayH=()=>UI.open&&UI.open.cls==='peek'?$('sheet').offsetHeight:$('tray').offsetHeight;
const baseZ=()=>scene.out?Math.max(1.12,Math.min(1.95,Math.min(vw/318,vh/470))):arranging?Math.min(vw/scene.w,(vh-trayH()-rim.n-8)/(scene.h-40),2.7)*az:Math.min(vw/RW,vh/(Math.min(scene.h,470)+16),2.7),allZ=()=>Math.min(1,Math.min(vw/scene.w,(vh-rim.t-rim.b)/scene.h)/baseZ());
const minZ=()=>(scene===town?Math.max(vw/scene.w,vh/scene.h,.2):Math.max(vw/scene.w,vh/scene.h*.72,.2))/baseZ();
function fit(){vw=innerWidth;vh=innerHeight;rims();dpr=Math.min(devicePixelRatio||1,2.5);const w=Math.round(vw*dpr),h=Math.round(vh*dpr);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}if(scene)Z=baseZ()*(scene.out?Math.max(S.z,minZ()):zr)}
function zoom(f,px,py){if(scene.out){S.z=clamp(S.z*f,minZ(),2.2)}else if(arranging)az=clamp(az*f,1,2.6);else zr=clamp(zr*f,allZ(),2.4);fit();if(f<1||1)cam=want()}
// the far edges can be pulled clear of the buttons, inside and out
function want(){const hw=vw/2/Z,hh=vh/2/Z,w=scene.w,h=scene.h;if(!scene.out&&arranging){const T=trayH(),n=rim.n+8,X=Math.max(0,(w-vw/Z)/2),Y=Math.max(0,(h-40-(vh-T-n)/Z)/2);ap.x=clamp(ap.x,-X,X);ap.y=clamp(ap.y,-Y,Y);return{x:w/2+ap.x,y:(h+12)/2+(T-n)/2/Z+ap.y}}
 const lo=hh-rim.t/Z+(scene.out?-24:scene.hall?24:0),hi=h+rim.b/Z-hh;return{x:hw*2>=w-1?w/2:clamp(pl.x+(scene.out?look.x:0),hw,w-hw),y:lo>=hi?(lo+hi)/2:clamp(pl.y+(scene.out?look.y-18:scene.hall?-hh*.3:-20),lo,hi)}}
const snap=()=>{look={x:0,y:0};cam=want()},toWorld=(x,y)=>({x:(x-vw/2)/Z+cam.x,y:(y-vh/2)/Z+cam.y}),toScreen=(x,y)=>[(x-cam.x)*Z+vw/2,(y-cam.y)*Z+vh/2];
addEventListener('resize',()=>{fit();snap()});
$('zin').onclick=()=>zoom(1.35);$('zout').onclick=()=>zoom(1/1.35);
cv.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(-e.deltaY*.0016))},{passive:false});

// ---------- finger and keys
const inHit=(s,p,m=0)=>p.x>s.hit[0]-m&&p.x<s.hit[0]+s.hit[2]+m&&p.y>s.hit[1]-m&&p.y<s.hit[1]+s.hit[3]+m;
const spots=()=>scene.out?[...here().map(folkSpot),...scene.spots.filter(s=>s.node==null||up(s.node))]:scene.spots;
function spotAt(p){const L=spots().filter(s=>s.act&&inHit(s,p));return L.sort((a,b)=>(b.folk|0)-(a.folk|0)||(a.flat|0)-(b.flat|0)||a.hit[2]*a.hit[3]-b.hit[2]*b.hit[3])[0]||null}
const TUP=()=>{const g=Object.values(S.goal||{}),n=S.once.tup=(S.once.tup||0)+1;return pg(n%3===0||!g.length?['Tuppence looks up at you and ticks. It is the same tick as always. It is very good company.','Tuppence has found a screw. She gives it to you. You give it back. This could go on.','She has one ear up. She has had one ear up since the evening Ottoline left.'][(n/3|0)%3]:`Tuppence taps your notebook with one brass paw.\n\n"${g[n%g.length]}"`)};
function send(p){gath=null;const s=!spotAt(p)&&Math.abs(p.x-tu.x)<13&&p.y>tu.y-34&&p.y<tu.y+5?{id:'tup',at:[pl.x,pl.y],hit:[tu.x-12,tu.y-30,24,34],folk:1,act:()=>UI.talk('',TUP())}:spotAt(p),q=s?{x:s.at[0],y:s.at[1]}:p;goalS=s;path=route(scene.g,pl,q);if(!path.length)return s&&arrive();mark=s?null:{...path[path.length-1],t:0}}
function use(s){goalS=null;path=[];const mx=s.hit[0]+s.hit[2]/2;if(!s.folk)pl.d=s.at[1]>s.hit[1]+s.hit[3]-6&&Math.abs(mx-pl.x)<s.hit[2]/2+6?'b':mx<pl.x?'l':'s';s.act()}
function arrive(){let s=goalS;goalS=null;if(!s)return;if(s.folk&&s.id!=='tup'&&scene.out){const f=here().find(f=>f.k===s.id);if(f){s=folkSpot(f);if(Math.hypot(pl.x-f.x,pl.y-f.y)>40&&(s.n=(arrive.n=(arrive.n||0)+1))%8){f.wait=Math.max(f.wait,3);goalS=s;path=route(scene.g,pl,{x:f.x,y:f.y+4});if(path.length)return;goalS=null}}}if(Math.hypot(pl.x-s.at[0],pl.y-s.at[1])>(s.folk?56:34)){tip(scene===town&&!S.bridge&&s.at[0]>O(1100,0)[0]?'That is on the other side of the water.':'You can\'t reach that from here.',3,1);return}use(s)}
const spread=()=>{const[a,b]=[...ptr.values()];return Math.hypot(a.x-b.x,a.y-b.y)};
cv.addEventListener('pointerdown',e=>{e.preventDefault();cv.focus({preventScroll:true});try{cv.setPointerCapture(e.pointerId)}catch{}if(fadeTo||!ready)return;ptr.set(e.pointerId,{x:e.clientX,y:e.clientY});tip('');
 if(ptr.size===2){pinch={d:spread(),z:1};stick=null;path=[];pan=null;if(drag)drop();return}if(ptr.size>2)return;
 if(arranging){lift(toWorld(e.clientX,e.clientY),e);if(!drag)pan={x:e.clientX,y:e.clientY,ax:ap.x,ay:ap.y};return}
 if(gath){strike();return}
 stick={x0:e.clientX,y0:e.clientY,x:e.clientX,y:e.clientY,on:false,t:0}});
addEventListener('pointermove',e=>{const p=ptr.get(e.pointerId);if(p){p.x=e.clientX;p.y=e.clientY}if(drag&&(p||drag.id===e.pointerId)){drag.sx=e.clientX;drag.sy=e.clientY;if(drag.pend&&Math.hypot(drag.sx-drag.x0,drag.sy-drag.y0)>7)liftNow();return}
 if(pan&&p&&ptr.size===1){if(az>1&&Math.hypot(e.clientX-pan.x,e.clientY-pan.y)>7)pan.go=1;if(pan.go){ap.x=pan.ax-(e.clientX-pan.x)/Z;ap.y=pan.ay-(e.clientY-pan.y)/Z}return}
 if(pinch&&ptr.size===2){const d=spread();if(pinch.d>0)zoom(d/pinch.d);pinch.d=d;return}
 if(stick&&p){stick.x=e.clientX;stick.y=e.clientY;const dx=stick.x-stick.x0,dy=stick.y-stick.y0,l=Math.hypot(dx,dy);if(l>9)stick.on=true;if(l>64){stick.x0=stick.x-dx/l*64;stick.y0=stick.y-dy/l*64}}});
const lifted=e=>{const had=ptr.delete(e.pointerId);if(drag&&(had||drag.id===e.pointerId)){drag.pend?pick():drop();return}if(pinch){if(ptr.size<2)pinch=null;stick=null;return}if(pan&&had){const q=pan;pan=null;if(!q.go&&e.type==='pointerup')putAt(toWorld(q.x,q.y));return}if(stick&&had){const s=stick;stick=null;if(!s.on&&e.type==='pointerup')send(toWorld(s.x,s.y))}};
addEventListener('pointerup',lifted);addEventListener('pointercancel',lifted);
addEventListener('pointerdown',()=>{GAME.down=true},true);addEventListener('pointerup',()=>{GAME.down=false},true);addEventListener('pointercancel',()=>{GAME.down=false},true);
const KEYS={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0],w:[0,-1],s:[0,1],a:[-1,0],d:[1,0]},keyOf=e=>e.key.length===1?e.key.toLowerCase():e.key;
addEventListener('keydown',e=>{const k=keyOf(e);if(/TEXTAREA|INPUT/.test(e.target.tagName))return;if(k==='Escape'&&UI.open){UI.shut();return}if(UI.open||(e.target.tagName==='BUTTON'&&(k===' '||k==='Enter')))return;if(k==='+'||k==='=')zoom(1.2);if(k==='-')zoom(1/1.2);if(k==='b')UI.book();if(KEYS[k]&&!arranging){keys[k]=1;path=[];goalS=null;gath=null;e.preventDefault()}if((k===' '||k==='e'||k==='Enter')&&!arranging){e.preventDefault();act()}});
addEventListener('keyup',e=>{delete keys[keyOf(e)]});addEventListener('blur',()=>{keys={};stick=null;ptr.clear()});
function act(){if(S.hint)S.hint.used=1;if(gath){strike();return}if(near)use(near)}
$('act').onclick=act;$('book').onclick=()=>UI.book('notes');$('build').onclick=()=>UI.build();$('bag').onclick=()=>scene.hall&&(count('drive')||power()!=='weights')?UI.power():UI.book('stores');$('money').onclick=()=>UI.sales();

// ---------- arranging the shop
function lift(p,e){const L=scene.spr.filter(s=>s.item).map(s=>{if(s.hung){const[w,h]=WALL[s.k];return{s,hit:[s.x,s.y-h*27,w*TL,h*27+2]}}const w=widthOf(s.k)*TL,q=SPR[s.k];return{s,hit:[s.x-3,s.y-q[6],w+4,q[6]+(s.flat?6:4)]}}).filter(o=>inHit(o,p)).sort((a,b)=>(a.s.flat|0)-(b.s.flat|0)||b.s.y-a.s.y);if(!L.length)return;const s=L[0].s,o=s.obj;drag={o,k:o.k,from:[o.c,o.r],ox:p.x-s.x,oy:p.y-s.y,sx:e.clientX,sy:e.clientY,x0:e.clientX,y0:e.clientY,id:e.pointerId,pend:1,touch:e.pointerType==='touch'}}
// it only comes up once the finger has moved. A tap picks it out instead
function liftNow(){delete drag.pend;ARR.sel=0;ARR.keep(Zn());drag.at=S.put.indexOf(drag.o);S.put.splice(drag.at,1);build(scene.name);tools()}
function pick(){const o=drag.o;drag=null;ARR.sel=ARR.sel===o.u?0:o.u;tray()}
// the thing you picked goes to the spot you tap, or the nearest place to it with room
function putAt(p){const o=mine().find(o=>o.u===ARR.sel);if(!o)return;const[w,d]=size(o.k),W=WALL[o.k],up=p.y<FY-2&&W,dim=dimOf(Zn()),q=mine().filter(x=>x!==o),c=up?Math.round((p.x+5-FX)/TL-W[0]/2):Math.round((p.x-FX)/TL-w/2),r=up?(W[1]>1?-1:p.y<FY-34?-2:-1):Math.floor((p.y-FY)/TL)+(d>1?1:0);let b=null,bd=2.6;
 for(let i=-2;i<3;i++)for(let j=up?0:-2;j<(up?1:3);j++){const n=Math.hypot(i,j);if(n<bd&&(up||r+j>=0)&&fits(q,o.k,c+i,r+j,o.u,dim)){bd=n;b=[c+i,r+j]}}
 if(!b){say('There is no room for it there.');return}ARR.keep(Zn());SND.play('drop');o.c=b[0];o.r=b[1];build(scene.name);tray();GAME.save()}
const spotFor=()=>{const p=toWorld(drag.sx,drag.sy),x=p.x-drag.ox,y=p.y-drag.oy-8-(drag.touch?Math.min(26,Math.hypot(drag.sx-drag.x0,drag.sy-drag.y0)*.5)/Z:0);let r=Math.round((y+3-FY)/TL)-1;const W=WALL[drag.k],up=r<0&&W;if(!W)r=Math.max(r,0);else if(up)r=W[1]>1?-1:Math.max(-2,r);return{x,y,c:Math.round((x+(up?5:0)-FX)/TL),r,up}};
const Zn=()=>scene.name==='hall'?'hall':'shop',mine=()=>inZ(Zn());function place(o,c,r){SND.play('drop');o.c=c;o.r=r;if(Zn()==='hall')o.z='hall';else delete o.z;if(drag_at>=0){S.put.splice(drag_at,0,o);drag_at=-1}else S.put.push(o)}let drag_at=-1;
function drop(){const d=drag;drag_at=d.tray||d.at==null?-1:d.at;if(d.tray&&Math.hypot(d.sx-d.x0,d.sy-d.y0)>=9)ARR.keep(Zn());const over=d.sy>vh-$('tray').offsetHeight,tap=d.tray&&Math.hypot(d.sx-d.x0,d.sy-d.y0)<9;if(tap){drag=null;setDown(d.o.u);return}const s=spotFor();drag=null;const onto=!over&&canJoin(d.o)&&!fits(mine(),d.k,s.c,s.r,0,dimOf(Zn()))&&mine().find(o=>o.k===d.k&&inOne(o)+inOne(d.o)<=MOST&&cellsOf(o).some(q=>cellsOf({k:d.k,c:s.c,r:s.r}).some(p=>p[0]===q[0]&&Math.abs(p[1]-q[1])<=1)));if(onto){if(!d.tray)place(d.o,...d.from);build(scene.name);tray();UI.merge(onto.u,d.o.u);return}if(d.tray){if(!over&&fits(mine(),d.k,s.c,s.r,0,dimOf(Zn()))){S.box.splice(S.box.indexOf(d.o),1);place(d.o,s.c,s.r)}}else if(over&&!(d.k==='bench'||d.k==='stove')){delete d.o.z;S.box.push(d.o)}else if(!over&&fits(mine(),d.k,s.c,s.r,0,dimOf(Zn())))place(d.o,s.c,s.r);else place(d.o,...d.from);drag_at=-1;build(scene.name);tray();GAME.save()}
function firstFit(k){let best=null,bs=1e9;const used=new Set(),[w,,fl]=size(k),Q=mine(),[COLS,ROWS]=dimOf(Zn());for(const o of Q)if(fl||!size(o.k)[2])for(const q of cellsOf(o))used.add(q+'');for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){if(!fits(Q,k,c,r,0,[COLS,ROWS]))continue;let n=0;for(const[x,y]of cellsOf({k,c,r}))for(let i=-1;i<2;i++)for(let j=-2;j<3;j++)if(used.has([x+i,y+j]+''))n+=Math.abs(j)===2?1:2;const s=n*3+Math.abs(r-4)*.6+(c===0||c+w===COLS?-1:0);if(s<bs){bs=s;best=[c,r]}}return best}
const spotOf=k=>WALLISH.has(k)&&wallSpot(k,mine(),dimOf(Zn()))||firstFit(k)||wallSpot(k,mine(),dimOf(Zn()));
function setDown(u){const i=S.box.findIndex(o=>o.u==u);if(i<0)return;const f=spotOf(S.box[i].k);if(f){ARR.keep(Zn());place(S.box.splice(i,1)[0],...f);build(scene.name);tray();GAME.save()}else say('There is no room for that. Move something first'+(scene.name!=='hall'&&extN()<3?', or make the shop bigger: tap Build.':'.'))}
const PAGE=10;let said='';const say=s=>{said=s;$('say').textContent=s};GAME.say=say;GAME.zone=()=>Zn();
function tray(){const B=S.box,n=B.length,many=n>PAGE,per=many?PAGE-1:PAGE,P_=many?Math.ceil(n/per):1;ARR.page=ARR.page%P_;$('slots').innerHTML=B.slice(ARR.page*per,ARR.page*per+per).map(o=>`<button data-u="${o.u}" aria-label="${nameOf(o.k)}, put it in the shop">${thing(o.k,56,o.l,inOne(o))}</button>`).join('')+(many?`<button id="more">More<small>${ARR.page+1} of ${P_}</small></button>`:'');
 for(const b of $('slots').querySelectorAll('[data-u]')){const o=B.find(q=>q.u==b.dataset.u);b.onpointerdown=e=>{e.preventDefault();try{b.releasePointerCapture(e.pointerId)}catch{}ARR.sel=0;drag={o,k:o.k,ox:widthOf(o.k)*TL/2,oy:-10,sx:e.clientX,sy:e.clientY,x0:e.clientX,y0:e.clientY,tray:1,id:e.pointerId}};b.onclick=e=>{if(!e.detail)setDown(o.u)}}
 if(many)$('more').onclick=()=>{ARR.page++;tray()};said='';const news=cornerNews(Zn());tools();if(news)say(news);fit()}
// what can be done now: with the thing you picked, or with the room
function tools(){const o=mine().find(o=>o.u===ARR.sel),z=Zn(),M=o&&MACH[o.k]&&MACH[o.k].make;if(!o)ARR.sel=0;const L=o?[...(o.k==='bench'||o.k==='stove'?[]:[['away','Put it away']]),...(WALL[o.k]?[['up',hung(o)?'Take it down':'Hang it up']]:[])]:[...(ARR.can(z)?[['undo','Undo']]:[]),['lays','Room'],...(ARR.pairs(mine()).length||mine().filter(o=>MACH[o.k]&&MACH[o.k].make).length>1?[['links',ARR.show?'Hide links':'Links']]:[])];
 $('atools').innerHTML=L.map(([k,t])=>`<button class="q" data-t="${k}">${t}</button>`).join('');for(const b of $('atools').children)b.onclick=()=>TOOL[b.dataset.t]();
 const h=ARR.show&&!o?new Set(ARR.pairs(mine()).flat()).size:0;if(!said)$('say').textContent=o?`${nameOf(o.k)}: tap where it should go.${M&&ARR.kin(o,mine()).length?' The rings mark what it works with.':''}`:ARR.show?(h?`A line joins machines that help each other. Both run a quarter faster.`:'No machine helps another yet. Put one right beside a machine it feeds.'):S.box.length?'Tap a thing to put it in the room, or drag it to a spot.':'Drag things, or tap one and then a spot. Two fingers bring it closer.'}
const TOOL={undo(){ARR.undo(Zn());build(scene.name);tray();GAME.save()},lays(){UI.layouts()},links(){ARR.show=!ARR.show;said='';tools()},
 away(){const o=mine().find(o=>o.u===ARR.sel);if(!o)return;ARR.keep(Zn());S.put.splice(S.put.indexOf(o),1);delete o.z;S.box.push(o);ARR.sel=0;build(scene.name);tray();GAME.save()},
 up(){const o=mine().find(o=>o.u===ARR.sel);if(!o)return;const p=hung(o)?firstFit(o.k):wallSpot(o.k,mine().filter(q=>q!==o),dimOf(Zn()));if(!p){say(hung(o)?'There is no room on the floor.':'There is no room on the wall. Take something down first.');return}ARR.keep(Zn());o.c=p[0];o.r=p[1];build(scene.name);tray();GAME.save()}};
// rings and lines: what works with what, and what already helps
function links(){const L=mine(),d=drag&&!drag.pend&&(!drag.tray||Math.hypot(drag.sx-drag.x0,drag.sy-drag.y0)>8)?drag:null,sp=d&&spotFor(),z=Zn()==='hall'?'hall':undefined,o=d?{...d.o,c:sp.c,r:sp.r,z}:L.find(o=>o.u===ARR.sel),all=d?[...L,o]:L,mid=o=>{const[x,y]=tileXY(o.c,o.r);return[P(x+widthOf(o.k)*TL/2)-ox,P(y-13)-oy]};
 if(o&&MACH[o.k]&&MACH[o.k].make){cx.setLineDash([P(4),P(3)]);for(const q of ARR.kin(o,L)){const[x,y]=mid(q);cx.beginPath();cx.ellipse(x,y+P(7),P(widthOf(q.k)*TL/2+3),P(13),0,0,TAU);cx.lineWidth=P(4);cx.strokeStyle=PAP;cx.stroke();cx.lineWidth=P(1.8);cx.strokeStyle=TEAL_;cx.stroke()}cx.setLineDash([])}
 if(!ARR.show&&!o)return;for(const[a,b]of ARR.pairs(all)){if(!ARR.show&&a!==o&&b!==o)continue;const[x,y]=mid(a),[X,Y]=mid(b);cx.lineCap='round';for(const[w,c]of[[6.4,INK],[4,PAP],[2,TEAL_]]){cx.lineWidth=P(w);cx.strokeStyle=c;cx.beginPath();cx.moveTo(x,y);cx.lineTo(X,Y);cx.stroke()}for(const[u,v]of[[x,y],[X,Y]]){cx.beginPath();cx.arc(u,v,P(3.6),0,TAU);cx.fillStyle=TEAL_;cx.fill();cx.lineWidth=P(1.6);cx.strokeStyle=INK;cx.stroke()}}}
const TEAL_='#2a6f6d';
GAME.shopped=()=>{if(scene&&scene.hall){build(scene.name);if(arranging)tray()}};GAME.arranging=()=>arranging;GAME.floorFor=k=>firstFit(k);
GAME.extend=()=>{if(isShop(scene.name))go(scene.name);else GAME.save()};
GAME.arrange=on=>{if(!scene.hall||on&&fadeTo)return;arranging=on;path=[];stick=null;$('tray').hidden=!on;tip('');ARR.sel=0;ARR.past=[];ARR.show=false;ARR.page=0;az=1;ap={x:0,y:0};pan=null;if(on){tray();$('found');near=null;$('act').hidden=true}else{drag=null;build(scene.name);GAME.step('')}if(on&&(!free(scene.g,pl.x,pl.y)||pl.y<scene.h-60)){pl.x=137;pl.y=scene.h-26;tu.x=127;tu.y=scene.h-14;trail=[]}zr=1;fit();snap();chrome()};
$('arrange').onclick=()=>GAME.arrange(true);$('done').onclick=()=>GAME.arrange(false);

// ---------- each frame
const face4=(o,dx,dy)=>{const v=o.d==='f'||o.d==='b';o.d=Math.abs(dy)>Math.abs(dx)*(v?.8:1.35)?(dy<0?'b':'f'):dx<0?'l':'s'};
function step(o,dx,dy){const g=scene.g,l=Math.hypot(dx,dy);if(!l)return 0;for(const a of[0,.45,-.45,.9,-.9,1.3,-1.3]){const c=Math.cos(a),s=Math.sin(a),X=dx*c-dy*s,Y=dx*s+dy*c,k=Math.cos(a)*.55+.45;if(free(g,o.x+X*k,o.y+Y*k)&&free(g,o.x+X*k+Math.sign(X)*3,o.y+Y*k)){o.x+=X*k;o.y+=Y*k;return k}}return 0}
let leftGate=true,dt_=0,newsT_=0;function tickFrame(dt){t+=dt;dt_=dt;if(bt>0&&(bt-=dt)<=0)$('place').classList.remove('on');if(tt>0&&(tt-=dt)<=0)$('tip').hidden=true;if(mark)mark.t+=dt;gustT=Math.max(0,gustT-dt);
 for(const f of floats)f.t+=dt;floats=floats.filter(f=>f.t<1.7);
 if(UI.open&&UI.open.frame)UI.open.frame(dt);
 // the shop goes on
 simT+=dt;if(simT>=.5){keepBack();tick(simT,Date.now(),s=>{const inn=isShop(scene.name);youOut=!scene.hall;if(s&&(inn||scene===home()))SND.sold(inn);if(inn&&guests.length<2&&!arranging)guest(s);else if(!s)return;else if(inn)float(137,scene.h-60,`${ITEM[s[0]][0]}, ${s[2]}p`);else if(scene===home()){const q=portOf(homeShop());float(q[1],q[2]-60,`${s[2]}p`)}if(s){UI.hud();GAME.step('sold')}});S.t=Date.now();simT=0;
  if(S.part.click&&!S.once.fin&&!UI.open&&!fadeTo&&!S.place){if(++endT>5){endT=0;if(S.over)S.once.fin=1;else ending1()}}else endT=0}
 const W=S.work;if(W&&scene.hall){const R=REC[W.r];W.pr+=dt/(R.t/9)*(G('maker',2,1)?2:1);if(W.pr>=1){const x=craft(W.r,null);W.pr=0;W.n--;GAME.made(x);if(!x||W.n<=0){S.work=null;if(x)UI.toast(`${nameOf(x.k)} done`)}}}
 liveT+=dt;if(liveT>.4){liveT=0;freed();goalLine();UI.live();if(!UI.open){UI.hud();if((newsT_+=1)>20){newsT_=0;crewNews();callNews()}}}saveT+=dt;playT+=dt;if(saveT>8){saveT=0;GAME.save()}
 if(fadeTo){fade=Math.min(1,fade+dt*(calm?9:4.6));if(fade>=1&&!wait4){const f=fadeTo;fadeTo=null;enter(f)}return}else fade=Math.max(0,fade-dt*4.2);
 if(gath){gath.p+=dt/gath.dur;const h=Math.floor(gath.p*3);if(h>gath.hit){gath.hit=h;SND.gather(NODES[gath.i][0])}if(gath.p>=1)gathered()}
 // you
 const pace=VIL[scene.name]&&VIL[scene.name].pace?VIL[scene.name].pace(pl.x,pl.y):1,walk=(scene.out?104:88)*pace,run=(scene.out?178:120)*(G('wanderer',1,0)?1.25:1)*pace;let tx=0,ty=0;const ox=pl.x,oy=pl.y;
 if(!UI.open&&!arranging){let kx=0,ky=0;for(const k in keys){kx+=KEYS[k]?KEYS[k][0]:0;ky+=KEYS[k]?KEYS[k][1]:0}
  if(kx||ky){const l=Math.hypot(kx,ky);tx=kx/l*run;ty=ky/l*run}
  else if(stick&&stick.on){const dx=stick.x-stick.x0,dy=stick.y-stick.y0,l=Math.hypot(dx,dy);if(l>7){const v=walk*.62+(run-walk*.62)*clamp((l-10)/44);tx=dx/l*v;ty=dy/l*v;path=[];goalS=null;mark=null;gath=null}}
  if(path.length){const far=path.reduce((a,p,i)=>a+Math.hypot(p.x-(i?path[i-1].x:pl.x),p.y-(i?path[i-1].y:pl.y)),0),v=far>70?run:walk;let left=v*dt;while(left>0&&path.length){const p=path[0],dx=p.x-pl.x,dy=p.y-pl.y,l=Math.hypot(dx,dy);if(l<=left){pl.x=p.x;pl.y=p.y;left-=l;path.shift()}else{pl.x+=dx/l*left;pl.y+=dy/l*left;left=0}if(l>.6)face4(pl,dx,dy)}pl.vx=pl.vy=0;if(!path.length){mark=null;arrive()}}
  else{const k=1-Math.exp(-dt*(tx||ty?13:18));pl.vx+=(tx-pl.vx)*k;pl.vy+=(ty-pl.vy)*k;if(Math.hypot(pl.vx,pl.vy)>5){const m=step(pl,pl.vx*dt,pl.vy*dt);face4(pl,pl.vx,pl.vy);if(!m){pl.vx=pl.vy=0}if(tx||ty)lead(tx,ty)}else pl.vx=pl.vy=0}}
 const dist=Math.hypot(pl.x-ox,pl.y-oy);const sp=dist/dt;pl.mv=dist>dt*8?1:0;pl.ph+=dist/(38+sp*.24);look.x+=(clamp((pl.x-ox)/dt*.3,-60,60)-look.x)*Math.min(1,dt*2.4);look.y+=(clamp((pl.y-oy)/dt*.3,-80,80)-look.y)*Math.min(1,dt*2.4);
 if(!scene.out&&pl.y>scene.h-10&&!fadeTo&&!arranging)go(outOf_(scene.name));if(scene.out&&!fadeTo&&!UI.open)for(const w of WAY)if(w[0]===scene.name&&(scene!==town||S.open[w[1]])&&pl.x>w[2]&&pl.x<w[2]+w[4]&&pl.y>w[3]&&pl.y<w[3]+w[5]){if(leftGate)go(w[1]);break}leftGate=!(scene.out&&WAY.some(w=>w[0]===scene.name&&pl.x>w[2]&&pl.x<w[2]+w[4]&&pl.y>w[3]&&pl.y<w[3]+w[5]));crewTick(scene,dt);
 // Tuppence walks where you walked, a little behind
 if(pl.mv){const l=trail[trail.length-1];if(!l||Math.hypot(l.x-pl.x,l.y-pl.y)>=3)trail.push({x:pl.x,y:pl.y})}
 tu.mv=0;const keep=scene.out?11:8;if(trail.length>keep){let left=Math.max(sp,60)*dt*(trail.length>keep+4?1.5:1.02);const x0=tu.x,y0=tu.y;while(left>0&&trail.length>keep){const q=trail[0],dx=q.x-tu.x,dy=q.y-tu.y,l=Math.hypot(dx,dy);if(l<=left){tu.x=q.x;tu.y=q.y;left-=l;trail.shift()}else{tu.x+=dx/l*left;tu.y+=dy/l*left;left=0}}const dx=tu.x-x0,dy=tu.y-y0,m=Math.hypot(dx,dy);if(m>.05){tu.d=dy<0&&-dy>Math.abs(dx)*1.2?'b':Math.abs(dx)<.03?(tu.d==='b'?'s':tu.d):dx<0?'l':'s';tu.mv=1;tu.ph+=m/(24+m/dt*.27)}}
 for(const v of guests){v.mv=0;if(v.wait>0){v.wait-=dt;if(v.wait<=0&&!v.out){if(v.s)float(v.x,v.y-58,`${ITEM[v.s[0]][0]}, ${v.s[2]}p`);v.out=1;v.path=route(scene.g,v,{x:137,y:scene.h-6})}continue}if(!v.path.length){if(v.out)v.gone=1;else{v.wait=1.5+Math.random()*1.4;v.d='b'}continue}const p=v.path[0],dx=p.x-v.x,dy=p.y-v.y,l=Math.hypot(dx,dy),q=62*dt;if(l<=q){v.x=p.x;v.y=p.y;v.path.shift()}else{v.x+=dx/l*q;v.y+=dy/l*q;face4(v,dx,dy)}v.mv=1;v.ph+=q/46}
 guests=guests.filter(v=>!v.gone);
 // neighbors on their rounds
 if(scene.out&&!UI.open)for(const f of here()){f.mv=0;if(Math.hypot(pl.x-f.x,pl.y-f.y)<34){f.wait=Math.max(f.wait,1.2);continue}if(f.wait>0){f.wait-=dt;continue}if(!f.path.length){f.i=(f.i+1)%f.w.length;const[x,y]=f.land==='town'?O(...f.w[f.i]):f.w[f.i];f.path=route(scene.g,f,{x,y});if(!f.path.length){f.wait=3;continue}}const p=f.path[0],dx=p.x-f.x,dy=p.y-f.y,l=Math.hypot(dx,dy),s=38*dt;if(l<=s){f.x=p.x;f.y=p.y;f.path.shift();if(!f.path.length){f.wait=4+Math.random()*7;f.d='f'}}else{f.x+=dx/l*s;f.y+=dy/l*s;face4(f,dx,dy);f.mv=1;f.ph+=s/42}}
 if(scene===town){const X=pl.x-560,Y=pl.y-140,z=ZONES.find(z=>z[1](X,Y));if(z&&z[0]!==zone){zone=z[0];banner(zone)}}
 // what is within reach
 let b=null;if(!UI.open&&!arranging&&!path.length){let bd=scene.out?44:34;for(const s of spots()){if(!s.act||s.flat||s.way)continue;const d=Math.hypot(s.at[0]-pl.x,(s.at[1]-pl.y)*1.1)-(s.folk||s.door?8:0)+(s.hung?9:0);if(d<bd){bd=d;b=s}}}
 near=b;const lab=gath?'Now':b?b.label:'';if($('act').dataset.l!==lab){$('act').dataset.l=lab;$('act').textContent=lab;$('act').hidden=!lab}else if(lab&&$('act').hidden)$('act').hidden=false;
 const w=want(),k=calm?1:1-Math.exp(-dt*6.5);cam.x+=(w.x-cam.x)*k;cam.y+=(w.y-cam.y)*k;SND.frame({name:scene.name,out:scene.out,hall:scene.hall,x:pl.x,y:pl.y,ph:pl.ph,mv:pl.mv,gust:gustT,busy:!!UI.open},dt);try{HINT.tick(dt)}catch(e){console.error(e)}}
// pushing up against an open door goes in
function lead(dx,dy){if(!scene.out||dy>-40)return;for(const s of scene.spots)if(s.door&&s.id!=='tower'&&Math.abs(pl.x-s.door[0])<16&&pl.y<s.door[1]+15&&pl.y>s.door[1])go(s.id)}

const P=v=>v*Z*dpr;let ox=0,oy=0;
function spr(n,x,y,a=1,shear=0,l=0){const q=SPR[n];if(!q)return;const up=l&&l.c?l:l>1&&grownPic(n,l);if(up){const z=Z*dpr/up.K,w=up.w*z,h=up.h*z,X=P(x-up.ax)-ox,Y=P(y-up.ay)-oy;if(X>cv.width||Y>cv.height||X+w<0||Y+h<0)return;cx.globalAlpha=a;cx.drawImage(up.c,X,Y,w,h);cx.globalAlpha=1;return}const[k,sx,sy,sw,sh,ax,ay,K]=q,z=Z*dpr,w=sw/K*z,h=sh/K*z,X=(x-ax)*z-ox,Y=(y-ay)*z-oy;if(X>cv.width+40||Y>cv.height||X+w<-40||Y+h<0)return;if(!IMG[k])return;cx.globalAlpha=a;if(shear){const by=y*z-oy;cx.setTransform(1,0,-shear,1,shear*by,0);cx.drawImage(IMG[k],sx,sy,sw,sh,X,Y,w,h);cx.setTransform(1,0,0,1,0,0)}else cx.drawImage(IMG[k],sx,sy,sw,sh,X,Y,w,h);cx.globalAlpha=1}
const walker=(n,o)=>`${n}_${o.d}${o.mv?Math.floor(o.ph*8)%8:''}`;
function text(s,x,y,z,c=INK,halo=PAP){cx.font=`700 ${z*dpr}px "Zilla Slab",Rockwell,serif`;cx.textAlign='center';cx.lineJoin='round';cx.lineWidth=z*dpr*.34;cx.strokeStyle=halo;cx.strokeText(s,x,y);cx.fillStyle=c;cx.fillText(s,x,y)}
const breeze=()=>S.windback?(calm?.25:1)*(1+gustT*.6):0;
// past the edge of the land, the picture folds back on itself
function fold(y){const W=cv.width,top=y>0&&y<cv.height/2,H=top?y:Math.min(cv.height-y,y);if(H<1||y<1)return;cx.save();cx.setTransform(1,0,0,-1,0,2*y);cx.drawImage(cv,0,top?y:y-H,W,H,0,top?y:y-H,W,H);cx.restore()}
function draw(){ox=Math.round(cam.x*Z*dpr-cv.width/2);oy=Math.round(cam.y*Z*dpr-cv.height/2);cx.imageSmoothingQuality='high';cx.fillStyle=scene.bg||'#262125';cx.fillRect(0,0,cv.width,cv.height);const far=Z<.72;
 if(scene.out){if(IMG[scene.far])cx.drawImage(IMG[scene.far],P(0)-ox,P(0)-oy,P(scene.w),P(scene.h));if(Z*dpr>1.05)for(let r=Math.max(0,Math.floor((oy/dpr/Z)/400));r<Math.ceil(scene.h/400)&&r*400*Z*dpr<oy+cv.height;r++)for(let q=Math.max(0,Math.floor((ox/dpr/Z)/400));q<Math.ceil(scene.w/400)&&q*400*Z*dpr<ox+cv.width;q++){const im=tile(r,q);if(im)cx.drawImage(im,P(q*400)-ox,P(r*400)-oy,im.width/3*Z*dpr,im.height/3*Z*dpr)}if(GROUND[scene.name])GROUND[scene.name](cx,P,ox,oy);if(scene.h*Z>=vh){fold(-oy);fold(Math.round(P(scene.h))-oy)}}
 else if(IMG[scene.pic])cx.drawImage(scene.hall&&roomArt(scene,Zn())||IMG[scene.pic],P(0)-ox,P(0)-oy,P(scene.w),P(scene.h));
 const L=[...scene.spr],b=breeze();
 L.push({k:walker('you',pl),x:pl.x,y:pl.y+2,me:1},{k:walker('tup',tu),x:tu.x,y:tu.y+3});for(const f of scene.out?here():guests)L.push({k:walker(f.k,f),x:f.x,y:f.y+2});for(const h of crewNow(scene)){const k=walker('h'+h.m[0].replace('s',h.m==='silver'?'v':'s'),h.at);L.push({k,x:h.at.x,y:h.at.y+2,art:helperArt(h.h,h.at.d,k.split('_')[1].slice(1))})}
 for(const s of L)if(s.flat)spr(s.k,s.x,s.y);
 if(arranging)grids();
 if(mark){const k=Math.min(1,mark.t*5),r=P(4+2.4*Math.sin(mark.t*5));cx.lineWidth=P(1.6);cx.strokeStyle=INK;cx.beginPath();cx.ellipse(P(mark.x)-ox,P(mark.y)-oy,r*k*1.5,r*k,0,0,TAU);cx.stroke()}
 for(const s of L.filter(s=>!s.flat).sort((p,q)=>p.y-q.y)){let k=s.k,a=1;if(s.node!=null&&!up(s.node))k=NODE[k].left;if(k==='none')continue;if(s.paint){s.paint(cx,P,ox,oy,t);continue}const q=SPR[k];if(!q)continue;
  if(s.tall){const w=q[3]/q[7],h=q[4]/q[7],id=s.k+s.x,hid=pl.y<s.y-4&&pl.y>s.y-h+6&&pl.x>s.x-q[5]-6&&pl.x<s.x-q[5]+w+6;dim[id]=(dim[id]??1)+((hid?.34:1)-(dim[id]??1))*.16;a=dim[id]}
  let sh=0;if(b&&s.sway)sh=(Math.sin(t*1.5+s.x*.012)*.035+.02+Math.sin(t*3.7+s.x*.05)*.012)*b;if(gath&&s.node===gath.i)sh+=Math.sin(t*34)*.03*(gath.p*3%1<.3?1:0);
  spr(k==='stove'&&S.work&&REC[S.work.r].at==='stove'?'stove_hot':k,s.x,s.y,a,sh,s.art||s.k==='oldcutter'&&oldPic()||s.obj&&(s.obj.j&&pilePic(s.k,s.obj.l,inOne(s.obj))||s.obj.l));if(s.obj&&!far)works(s)}
 if(scene===town){if(S.vane)vane(...O(470,650));if(b)gusts(b)}
 if(arranging)links();if(gath)ringAt(gath.i);if(drag&&!drag.pend&&(!drag.tray||Math.hypot(drag.sx-drag.x0,drag.sy-drag.y0)>8)){const s=spotFor();spr(drag.k,s.x,s.y,.95,0,s.up?wallPic({...drag.o,r:-1}):drag.o.j&&pilePic(drag.k,drag.o.l,inOne(drag.o))||drag.o.l)}
 if(near&&near.node==null&&!UI.open&&scene===town&&!far){}
 for(const f of floats){cx.globalAlpha=clamp((1.7-f.t)*2);text(f.s,P(f.x)-ox,P(f.y-f.t*16)-oy,16);cx.globalAlpha=1}
 if(SKY)SKY(cx,cv,P,ox,oy,t,pl,scene,dt_);if(far&&scene.out)labels();if(way&&(!S.noway||way.lead)&&!UI.open&&!arranging)pointer();
 if(stick&&stick.on&&!UI.open){const X=stick.x0*dpr,Y=stick.y0*dpr;cx.globalAlpha=.5;cx.lineWidth=2.4*dpr;cx.strokeStyle=PAP;cx.beginPath();cx.arc(X,Y,40*dpr,0,TAU);cx.stroke();cx.globalAlpha=.8;cx.fillStyle=PAP;cx.strokeStyle=INK;cx.beginPath();cx.arc(X+(stick.x-stick.x0)*dpr*.62,Y+(stick.y-stick.y0)*dpr*.62,15*dpr,0,TAU);cx.fill();cx.stroke();cx.globalAlpha=1}
 if(fade>0){cx.fillStyle=INK;const h=cv.height*fade/2;cx.fillRect(0,0,cv.width,h+1);cx.fillRect(0,cv.height-h-1,cv.width,h+2)}}
// a small red mark over the place, or at the edge of the screen, pointing at it
let lead_=null;
function plot(){lead_=null;if(!way||!way.p||!scene.out||S.noway&&!way.lead)return;const L=route(scene.g,pl,{x:way.p[0],y:way.p[1]+12});let d=0,a=pl;for(const p of L){const l=Math.hypot(p.x-a.x,p.y-a.y);if(d+l>=95){const k=(95-d)/l;lead_=[a.x+(p.x-a.x)*k,a.y+(p.y-a.y)*k];return}d+=l;a=p}lead_=way.p}
function pointer(){let p=null,h=0;GAME.arrowAt=null;if(scene.out)p=way.p;else if(way.spot){const s=scene.spots.find(s=>s.id===way.spot||s.id.replace(/:.*$/,'')===way.spot);if(!s)return;p=[s.hit[0]+s.hit[2]/2,s.hit[1]+s.hit[3]];h=s.hit[3]}else if(scene.hall&&way.item){const o=mine().find(o=>o.k===way.item);if(!o)return;const[x,y]=tileXY(o.c,o.r);p=[x+widthOf(o.k)*TL/2,y];h=SPR[o.k][6]}
 if(!p)return;const X=P(p[0])-ox,Y=P(p[1]-(h||62))-oy;let x=X,y=Y,a=Math.PI/2;if(X>24*dpr&&X<cv.width-24*dpr&&Y>70*dpr&&Y<cv.height-60*dpr)y-=(12+(calm?0:Math.abs(Math.sin(t*2.6))*6))*dpr;
 else{if(!lead_)return;a=Math.atan2(lead_[1]-pl.y,lead_[0]-pl.x);x=P(pl.x)-ox+Math.cos(a)*66*dpr;y=P(pl.y-22)-oy+Math.sin(a)*66*dpr}
 GAME.arrowAt=[x/dpr,y/dpr];cx.save();cx.translate(x,y);cx.rotate(a);cx.scale(dpr,dpr);cx.beginPath();cx.moveTo(13,0);cx.lineTo(-8,-11);cx.lineTo(-4,0);cx.lineTo(-8,11);cx.closePath();cx.lineJoin='round';cx.lineWidth=7;cx.strokeStyle=INK;cx.stroke();cx.lineWidth=3.4;cx.strokeStyle=PAP;cx.stroke();cx.fillStyle=REDD;cx.fill();cx.restore()}
// zoomed out, the valley is its own map
// on the map, a red dot where somebody has something for you
let askT=-9,askL=[];function asking(){if(Math.abs(t-askT)<1.5&&askL.n===scene.name)return askL;askT=t;askL=[];askL.n=scene.name;const seen={};for(const id of ORDER){const s=typeof S.q[id]==='number'?stepOf(id):S.q[id]?null:Q[id].s[0],w=s&&s.w;if(!w||seen[w]||Q[id].quiet)continue;const g=wants(w);if(!g||Q[g].quiet)continue;seen[w]=1;const f=folk.find(f=>f.k===w&&(!f.if||f.if())),a=f?[f.land,f.x,f.y]:AT[w];if(!a)continue;const q=ROOM[a[0]]?portOf(a[0]):a;if(q&&q[0]===scene.name)askL.push([q[1],q[2],mainWant(w)])}return askL}
function labels(){for(const[x,y,m]of asking()){const X=P(x)-ox,Y=P(y-54)-oy;if(m){cx.save();cx.translate(X,Y);cx.scale(dpr,dpr);clkPaint(cx,0,0);cx.restore();continue}cx.beginPath();cx.arc(X,Y,6*dpr,0,TAU);cx.fillStyle='#b93a26';cx.fill();cx.lineWidth=2*dpr;cx.strokeStyle=PAP;cx.stroke()}const z=clamp(13+Z*6,12,17);if(scene!==town){for(const[s,x,y]of LABELS[scene.name]||[])text(s,P(x)-ox,P(y)-oy,z);for(const s of scene.spots)if(s.place)text(isShop(s.place)?shopName():PLACE[s.place],P(s.hit[0]+s.hit[2]/2)-ox,P(s.hit[1]-6)-oy,z-1.5,PAP,INK);youHere();return}for(const[s,x,y]of LABELS.town)text(s,P(x)-ox,P(y)-oy,z);
 for(const[s,x,y,w]of[['Stillmoor',545,196,'moor'],['Old Works',1770,1090,'works'],['Orchard',800,1850,'orchard']])if(S.open[w])text(s,P(O(x,y)[0])-ox,P(O(x,y)[1])-oy,z);for(const k of['shop','bakery','post','inn','forge']){if(k==='forge'&&!S.bridge)continue;const[x,y,w,h]=HOUSE[k],[X,Y]=O(x+w/2,y-h);text({shop:shopName(),bakery:'Bakery',post:'Post',inn:'Inn',forge:'Forge'}[k],P(X)-ox,P(Y-8)-oy,z-1.5,PAP,INK)}
 if(S.pins)for(const[k,x,y]of[['bird',206,360],['lamp',668,550],['horn',330,1250]])if(!S.got.includes(k)){const[X,Y]=O(x,y);cx.fillStyle=REDD;cx.strokeStyle=PAP;cx.lineWidth=2*dpr;cx.beginPath();cx.arc(P(X)-ox,P(Y)-oy,6*dpr,0,TAU);cx.fill();cx.stroke()}
 youHere()}
function youHere(){const z=1;const X=P(pl.x)-ox,Y=P(pl.y)-oy-24*dpr;cx.fillStyle=REDD;cx.strokeStyle=PAP;cx.lineWidth=3*dpr;cx.beginPath();cx.moveTo(X,Y+13*dpr);cx.lineTo(X-9*dpr,Y-5*dpr);cx.lineTo(X+9*dpr,Y-5*dpr);cx.closePath();cx.stroke();cx.fill();text('You',X,Y-10*dpr,14)}
// a machine shows its work: a turning wheel, or the thing it is waiting for
function works(s){const o=s.obj,M=MACH[o.k];if(!M||!M.make||arranging)return;const w=M.w*TL,X=P(s.x+w-6)-ox,Y=P(s.y-6)-oy,z=Z*dpr;if(o.off)return;if(o.busy&&powered()){cx.save();cx.translate(X,Y);cx.scale(z*.17,z*.17);gear(cx,0,0,34,9,t*2.2*speed(o),OCHR,0,.3);cx.restore();const bx=P(s.x+3)-ox,by=P(s.y+2)-oy;cx.fillStyle=INK;cx.fillRect(bx,by,P(w-20),P(3.4));cx.fillStyle=PAP;cx.fillRect(bx+z*.8,by+z*.8,P((w-21.6)*clamp(o.pr||0)),P(1.8))}
 else if(o.why){const k=o.why==='wind'?'spring':o.why==='full'?null:o.why,q=k&&ATLAS.icons['i_'+k];cx.fillStyle=PAP;cx.strokeStyle=INK;cx.lineWidth=z*1.4;cx.beginPath();cx.arc(X,Y-P(26),P(9),0,TAU);cx.fill();cx.stroke();if(q){const f=P(12)/Math.max(q[2],q[3]);cx.drawImage(IMG.icons,q[0],q[1],q[2],q[3],X-q[2]*f/2,Y-P(26)-q[3]*f/2,q[2]*f,q[3]*f)}else text('full',X,Y-P(23),7*Z)}}
function vane(x,y){const X=P(x)-ox,Y=P(y)-oy,z=Z*dpr;cx.save();cx.translate(X,Y);cx.scale(z,z);line(cx,[[0,0],[0,-40]],3.4);for(let i=0;i<5;i++){const a=t*2.6+i*TAU/5;cx.beginPath();cx.moveTo(2*Math.cos(a),-40+2*Math.sin(a));cx.lineTo(21*Math.cos(a-.2),-40+21*Math.sin(a-.2));cx.lineTo(21*Math.cos(a+.24),-40+21*Math.sin(a+.24));cx.closePath();cx.fillStyle=PAP;cx.fill();cx.lineWidth=1.7;cx.strokeStyle=INK;cx.stroke()}disc(cx,0,-40,4,REDD,1.6);cx.restore()}
function gusts(b){const n=calm?3:7;cx.strokeStyle=PAP;cx.lineCap='round';for(let i=0;i<n;i++){const sp=70+i*13,u=((t*sp+i*331)%(vw+260))-130,y=((i*137+Math.sin(t*.4+i)*24+i*i*41)%vh+vh)%vh,l=26+i%3*18,a=Math.sin(clamp((u+130)/(vw+260))*Math.PI);cx.globalAlpha=.55*a;cx.lineWidth=(1.6+i%2)*dpr;cx.beginPath();cx.moveTo(u*dpr,y*dpr);cx.quadraticCurveTo((u+l*.5)*dpr,(y-7)*dpr,(u+l)*dpr,(y+Math.sin(t*2+i)*4)*dpr);cx.stroke()}cx.globalAlpha=1}
function ringAt(i){const[X,Y]=npos(i),x=P(X)-ox,y=P(Y-22)-oy,r=P(26);cx.lineCap='butt';cx.lineWidth=P(6);cx.strokeStyle=PAP;cx.beginPath();cx.arc(x,y,r,0,TAU);cx.stroke();const A=q=>-Math.PI/2+TAU*q;cx.strokeStyle=REDD;cx.beginPath();cx.arc(x,y,r,A(.68),A(.9));cx.stroke();cx.lineWidth=P(3);cx.strokeStyle=INK;cx.beginPath();cx.arc(x,y,r,A(0),A(Math.min(1,gath.p)));cx.stroke();if(gath.good>0)text('Clean',x,y-r-6*dpr,15)}
function grids(){const q=ARR.sel&&!drag&&mine().find(o=>o.u===ARR.sel);if(q){const[w,d]=hung(q)?WALL[q.k]:size(q.k),[x,y]=tileXY(q.c,q.r),h=hung(q)?27:TL;cx.fillStyle='rgba(241,230,203,.78)';cx.strokeStyle=INK;cx.lineWidth=P(1.8);cx.fillRect(P(x)-ox,P(y-d*h+(hung(q)?0:3))-oy,P(w*TL),P(d*h));cx.strokeRect(P(x+1.5)-ox,P(y-d*h+(hung(q)?1.5:4.5))-oy,P(w*TL-3),P(d*h-3))}if(!drag||drag.pend)return;if(az>1&&drag.sy<vh-$('tray').offsetHeight){const e=44,v=3/Z;if(drag.sx<e)ap.x-=v;if(drag.sx>vw-e)ap.x+=v;if(drag.sy<rim.n+8+e)ap.y-=v;if(drag.sy>vh-$('tray').offsetHeight-e)ap.y+=v}const s=spotFor();if(s.up&&drag.sy<=vh-$('tray').offsetHeight){const[w,h]=WALL[drag.k],n=dimOf(Zn())[0],ok=fits(mine(),drag.k,s.c,s.r,0,dimOf(Zn())),c=clamp(s.c,0,n-w),y=FY-7+(s.r+1)*27;cx.fillStyle=ok?'rgba(241,230,203,.78)':'rgba(184,60,40,.55)';cx.fillRect(P(tileXY(c,-1)[0])-ox,P(y-h*27)-oy,P(w*TL),P(h*27));return}const[w,d]=size(drag.k),[COLS,ROWS]=dimOf(Zn());if(drag.sy>vh-$('tray').offsetHeight)return;const ok=fits(mine(),drag.k,s.c,s.r,0,[COLS,ROWS]),c=clamp(s.c,0,COLS-w),r=clamp(s.r,d-1,ROWS-1);cx.fillStyle=ok?'rgba(241,230,203,.78)':'rgba(184,60,40,.55)';cx.fillRect(P(FX+c*TL)-ox,P(FY+(r-d+1)*TL)-oy,P(w*TL),P(d*TL));cx.lineWidth=P(1.8);cx.strokeStyle=INK;cx.strokeRect(P(FX+c*TL+1.5)-ox,P(FY+(r-d+1)*TL+1.5)-oy,P(w*TL-3),P(d*TL-3))}

// ---------- keeping the game
// hold: nothing is written while a damaged game waits for you to choose
let hold=false,playT=0,aside=true,asked_=0;
GAME.json=()=>{LEDGER.tidy();S.t=Date.now();S.play=Math.round(playT);S.at=[scene.name,Math.round(pl.x),Math.round(pl.y)];const up=drag&&!drag.pend&&!drag.tray&&!S.put.includes(drag.o)&&drag.o;if(up)S.put.push(up);const j=JSON.stringify(S);if(up)S.put.pop();return j};
GAME.played=()=>playT;
const fuss=on=>{if(on===!!GAME.trouble)return;GAME.trouble=on;$('warn').hidden=!on;if(!on)UI.toast('The game is being kept again.')};
GAME.save=now=>{if(!ready||hold)return false;const ok=VAULT.write(GAME.json(),playT,now===true);fuss(!ok);if(ok&&playT>120&&!asked_){asked_=1;try{navigator.storage.persist().catch(()=>{})}catch{}}return ok};
// a code is for copying by hand, so it goes without the ledger
GAME.code=()=>VAULT.encode(JSON.stringify(JSON.parse(GAME.json()),(k,v)=>k==='led'?undefined:v));
const reload=d=>{GAME.settled=true;S=loadGame(d,Date.now());playT=S.play||0;UI.shut(true);UI.sure=0;UI.sel.kept=0;arranging=false;$('tray').hidden=true;begin(true);for(const f of new Set([...pics(scene.name),...pics(landOf(scene.name))]))if(!IMG[f])load(f).catch(()=>{});GAME.save(true)};
// another game takes this one's place. this one is kept first, or nothing happens
const spareMe=why=>hold||playT<60&&S.q.start!=='done'||VAULT.keep(GAME.json(),why);
GAME.bring=(d,why)=>{if(!spareMe(why))return'full';if(aside)hold=false;else if(hold)fuss(true);reload(d);return true};
GAME.restore=(x,why='code')=>{const d=VAULT.decode(x);if(!d)return false;try{loadGame(JSON.parse(JSON.stringify(d)),Date.now())}catch{return false}return GAME.bring(d,why)};
GAME.wipe=()=>{if(!spareMe('fresh'))return false;reload(null);return true};
GAME.unhold=()=>{if(aside)hold=false;else fuss(true);reload(null)};
$('warn').onclick=()=>UI.book('save');
addEventListener('visibilitychange',()=>{if(document.hidden)GAME.save(true);else back_()});addEventListener('pagehide',()=>GAME.save(true));
function back_(){if(!ready||hold)return;const o=VAULT.elsewhere(S.t);if(o){reload(o);UI.toast('You played on in another window. Here it is.');return}const gone=(Date.now()-S.t)/1000;if(gone<90)return;keepBack();const a=away(Date.now());if(a&&a.gone>600&&(a.sold||a.made||S.stat.made))UI.awayCard(a);UI.hud()}
$('goal').onclick=()=>way&&way.lead?UI.map(1):S.pin&&S.pin.go&&pinned()?UI.pinned():UI.book('notes');$('pinb').onclick=()=>UI.pinned();$('pinc').onclick=$('pinf').onclick=()=>ACT.pinfold();
$('map').onclick=()=>UI.map();
cv.addEventListener('touchmove',e=>e.preventDefault(),{passive:false});
Object.defineProperty(GAME,'scene',{get:()=>scene});
let last=0;function loop(n){const dt=Math.min(.05,(n-last)/1000||0);last=n;requestAnimationFrame(loop);if(dt>0){tickFrame(dt);draw();prune()}}
function begin(again){ready=true;dress();const isNew=!S.at;buildTown();const at=S.at||['town',...O(446,1306)];
 if(ROOM[at[0]])scene=build(at[0]);else if(LAND[at[0]]&&at[0]!=='town')scene=buildLand(at[0]);else scene=town;if(free(scene.g,at[1],at[2])){pl.x=at[1];pl.y=at[2]}else if(scene.out){[pl.x,pl.y]=scene===town?O(446,1306):[VIL[scene.name]?[0,0,0,0,0,0,...VIL[scene.name].at]:WAY.find(w=>w[1]===scene.name)||[0,0,0,0,0,0,300,900]].map(w=>[w[6],w[7]])[0]}else{pl.x=137;pl.y=scene.h-28}
 pl.vx=pl.vy=0;pl.d='f';tu.x=pl.x-16;tu.y=pl.y+4;trail=[];path=[];zone='';fit();S.z=clamp(S.z||1,minZ(),2.2);fit();snap();chrome();UI.badge();
 if(isNew){GAME.step('begin');GAME.opening()}
 else if(!again){const a=away(Date.now());if(a&&a.gone>600&&(a.sold||a.made||S.stat.made))UI.awayCard(a);else if(S.q.start===0&&!S.goal)GAME.step('begin')}
 if(S.q.start!=='done'&&!(S.goal&&S.goal.start))GAME.step('begin')}
GAME.opening=()=>{UI.talk('',pg('The coach sets you down in Dwell at ten to six in the evening.\n\nIt has been ten to six here for eleven years.',['Go on',()=>pg('You have a key, and a letter in a hand you know. "The shop is yours. Mend what is in front of you."\n\nOttoline Brack taught you everything. Then she put you on a coach, and that same evening she walked out of her shop and was never seen again.',['Go on',()=>pg('A small brass thing with one ear has come down to the yard to meet you. It seems to know who you are.',['Go on',()=>yearsPage(()=>{UI.you();return undefined})])])],['I have a game already',()=>{UI.bring();return undefined}]))};
async function start(h){let d=h&&h.S,how='ok';if(!d){const r=await VAULT.start();d=r.d;how=r.state;aside=r.aside}try{S=loadGame(d,Date.now())}catch{how='broken';aside=VAULT.keep(JSON.stringify(d),'broken');S=loadGame(null,Date.now())}
 playT=S.play||0;hold=how==='broken'||how==='gone';if(hold)S.at=['town',...O(446,1306)];
 let n=0;try{const at=S.at||['town'],first=[...files,...pics(at[0]),...(LAND[at[0]]?[]:pics(landOf(at[0])))];await Promise.all(first.map(async f=>{await load(f);$('bar').style.width=++n/first.length*100+'%'}))}catch{$('lt').textContent='Some pictures did not load. Close this and open it again.';return}
 begin(hold);if(hold)UI.mishap(how);else if(how==='second')UI.toast('The saved game was damaged, so this is the second copy of it.');else if(!remind())hearing();$('load').classList.add('off');requestAnimationFrame(loop)}
// said once to somebody who played before there was any sound
function hearing(){if(S.once.tipsnd||S.mute||st('start')!=='done')return;setTimeout(()=>{if(UI.open||S.mute)return;S.once.tipsnd=1;tip('There is something to hear now. To turn it down or off, tap Notes, then Save.',9)},4000)}
// once in a long while, a word about keeping a file
function remind(){const f=VAULT.filed(),at=Math.max(f.play||0,f.nagPlay||0),wait=f.t||f.nagT?[5*3600,7]:[2400,0];if(playT<at)return false;if(playT-at<wait[0]||Date.now()-Math.max(f.t||0,f.nagT||0)<wait[1]*864e5)return false;VAULT.file_({nagT:Date.now(),nagPlay:playT});setTimeout(()=>{if(!UI.open)tip('You have put some hours into this. To be sure of it, save a file: tap Notes, then Save.',10,1)},3500);return true}
GAME.land=n=>{const L=LS[n];if(scene!==L){if(L===town)buildTown();else buildLand(n)}return L};
GAME.dbg={backOf:i=>back(i),gather,now,load,pics,get fadeTo(){return fadeTo},get way(){return way},guests:()=>guests,get pl(){return pl},get cam(){return cam},get Z(){return Z},get path(){return path},get near(){return near},get gath(){return gath},folk,town,rooms,send,toScreen,spots,use,go,zoom,tu,strike,get arranging(){return arranging}};
const hot=window.claude&&window.claude.hot;try{hot&&hot.snapshot&&hot.snapshot(()=>({S}))}catch{}
if(hot&&hot.ready)hot.ready(start);else start(hot&&hot.data);
}
