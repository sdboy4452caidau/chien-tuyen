'use strict';
/* ===== ĐỊA HÌNH ===== */
/* mi/mv: chi phí đi của bộ binh/xe (0 = chặn), cov: che chắn mọi hướng, dc: che chắn theo hướng, los: cản tầm nhìn, bul: chặn đạn */
const GR=0,WALL=1,WIN=2,FLR=3,RUB=4,TRE=5,BAG=6,WIRE=7,WAT=8,TREE=9,HEDGE=10,CRA=11,HOG=12,BUN=13,SHAL=14,WRK=15,EMB=16,STUMP=17,LOW=18,CAR=19;
const C=[
 {mi:1,mv:1,cov:0,dc:0,los:0,bul:0,hp:0},{mi:0,mv:0,cov:0,dc:.9,los:1,bul:1,hp:110},{mi:0,mv:0,cov:0,dc:.72,los:0,bul:.4,hp:60},
 {mi:1,mv:0,cov:.3,dc:0,los:0,bul:0,hp:0},{mi:1.7,mv:2.4,cov:.58,dc:.5,los:.08,bul:.1,hp:0},{mi:1.25,mv:2,cov:.82,dc:0,los:0,bul:0,hp:0},
 {mi:2.2,mv:1.8,cov:.35,dc:.68,los:0,bul:.12,hp:70},{mi:7,mv:1.3,cov:0,dc:0,los:0,bul:0,hp:30},{mi:0,mv:0,cov:0,dc:0,los:0,bul:0,hp:0},
 {mi:1.3,mv:4,cov:.3,dc:.45,los:.3,bul:.18,hp:55},{mi:2.4,mv:2.2,cov:.35,dc:.4,los:.5,bul:.1,hp:35},{mi:1.4,mv:1.5,cov:.52,dc:0,los:0,bul:0,hp:0},
 {mi:1.6,mv:0,cov:.3,dc:.42,los:0,bul:.12,hp:150},{mi:0,mv:0,cov:0,dc:.95,los:1,bul:1,hp:420},{mi:2.3,mv:3,cov:.08,dc:0,los:0,bul:0,hp:0},
 {mi:1.8,mv:0,cov:.4,dc:.65,los:.45,bul:.5,hp:300},{mi:0,mv:0,cov:0,dc:.9,los:0,bul:.45,hp:320},{mi:1.2,mv:1.6,cov:.2,dc:.32,los:.08,bul:.1,hp:30},
 {mi:2.4,mv:3.2,cov:.3,dc:.78,los:.12,bul:.55,hp:75},{mi:0,mv:0,cov:0,dc:.66,los:.15,bul:.4,hp:85}];
const cl=(v,a,b)=>v<a?a:v>b?b:v,ci=(x,y)=>cl(y/T|0,0,GH-1)*GW+cl(x/T|0,0,GW-1),cx=c=>(c%GW)*T+10,cy=c=>(c/GW|0)*T+10;
const R0=Math.random,rr=(a,b)=>a+R0()*(b-a),pick=a=>a[R0()*a.length|0],hyp=Math.hypot,PI2=Math.PI*2;
const gau=()=>(R0()+R0()+R0()-1.5)*1.15,adf=(a,b)=>{let d=(b-a)%PI2;if(d>Math.PI)d-=PI2;if(d<-Math.PI)d+=PI2;return d};
let G=null;
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}

function genMap(kind,seed){
 const r=rng(seed),M={ty:new Uint8Array(N),gn:new Uint8Array(N),blds:[],hills:[],roads:[],water:[],fields:[],pts:[],mines:new Map(),biome:'grass',rail:null,HQ:[[800,2230],[800,170]]};
 const ty=M.ty,ok=(x,y)=>x>=0&&y>=0&&x<GW&&y<GH,R=(a,b)=>a+(b-a)*r(),I=(a,b)=>R(a,b+1)|0;
 const set=(x,y,t)=>{x|=0;y|=0;if(ok(x,y))ty[y*GW+x]=t},get=(x,y)=>ok(x|0,y|0)?ty[(y|0)*GW+(x|0)]:-1;
 const line=(p,f)=>{for(let i=0;i<p.length-1;i++){const[a,b]=p[i],[c,d]=p[i+1],n=Math.ceil(hyp(c-a,d-b)*1.5)||1;for(let j=0;j<=n;j++)f(a+(c-a)*j/n,b+(d-b)*j/n,i)}};
 const road=(p,w=3)=>{M.roads.push({p:p.map(q=>[q[0]*T,q[1]*T]),w:w*T*.8});line(p,(x,y)=>{for(let i=-w>>1;i<=w>>1;i++)for(let j=-w>>1;j<=w>>1;j++)if(ok(x+i|0,y+j|0))M.gn[(y+j|0)*GW+(x+i|0)]=1})};
 const onRoad=(x,y)=>ok(x,y)&&M.gn[y*GW+x]===1;
 const zig=(y,x0,x1,amp=2,st=5)=>{const p=[];for(let x=x0;x<=x1;x+=st)p.push([x,y+((x/st|0)%2?amp:-amp)/2+R(-.7,.7)]);return p};
 const tr=p=>line(p,(x,y)=>{if(get(x,y)===GR||get(x,y)===CRA||get(x,y)===STUMP||get(x,y)===WIRE)set(x,y,TRE)});
 const on=(t,gap=0)=>p=>line(p,(x,y)=>{if(get(x,y)===GR&&!onRoad(x|0,y|0)&&r()>gap)set(x,y,t)});
 const bld=(x,y,w,h,o={})=>{for(let i=0;i<w;i++)for(let j=0;j<h;j++){if(!ok(x+i,y+j)||onRoad(x+i,y+j))return null;const t=get(x+i,y+j);if(t===WALL||t===WIN||t===FLR||t===WAT||t===BUN)return null}
  const b={x,y,w,h,roof:!o.ruin,col:o.col||pick(['#7d4a3a','#6d5d4c','#5c6268']),big:o.big,n0:0,c:[]},wt=o.bun?BUN:WALL,wn=o.bun?EMB:WIN;
  const dr=o.bun?[[w>>1,h-1]]:[[w>>1,h-1],[w>>1,0],[0,h>>1]];
  for(let i=0;i<w;i++)for(let j=0;j<h;j++){const e=!i||!j||i===w-1||j===h-1,co=(!i||i===w-1)&&(!j||j===h-1);let t=FLR;
   if(e){t=wt;if(!co&&(i+j)%2===(o.bun?1:0))t=wn;if(o.bun&&!co&&j===h-1&&!o.all)t=wt;if(dr.some(d=>d[0]===i&&d[1]===j))t=FLR;if(o.ruin&&r()<.38)t=RUB}
   else{if(o.big&&(i%6===0&&j%5!==2||0))t=WALL;if(o.ruin&&r()<.25)t=RUB}
   set(x+i,y+j,t);if(e&&t!==FLR&&t!==RUB){b.n0++;b.c.push((y+j)*GW+x+i)}}
  b.bun=o.bun;M.blds.push(b);return b};
 const blob=(x,y,R1,t,d)=>{for(let i=-R1;i<=R1;i++)for(let j=-R1;j<=R1;j++)if(hyp(i,j)<R1*R(.75,1.05)&&r()<d&&get(x+i,y+j)===GR&&!onRoad(x+i|0,y+j|0))set(x+i,y+j,t)};
 const scat=(n,t,y0=0,y1=GH)=>{for(let i=0;i<n;i++){const x=I(0,GW-1),y=I(y0,y1-1);if(get(x,y)===GR&&!onRoad(x,y))set(x,y,t)}};
 const crat=(n,y0,y1)=>{for(let i=0;i<n;i++){const x=I(1,GW-2),y=I(y0,y1);if(get(x,y)===GR){set(x,y,CRA);if(r()<.4&&get(x+1,y)===GR){set(x+1,y,CRA);if(get(x,y+1)===GR)set(x,y+1,CRA);if(get(x+1,y+1)===GR)set(x+1,y+1,CRA)}}}};
 const pt=(x,y,n,own=1,rad=90)=>M.pts.push({x:x*T,y:y*T,n,own,r:rad,p:0,cap:-1});
 const hill=(x,y,rad,h=1)=>M.hills.push({x:x*T,y:y*T,r:rad*T,h});
 const field=(x,y,w,h,c)=>M.fields.push({x:x*T,y:y*T,w:w*T,h:h*T,c,a:r()<.5});
 const depth=(x,y0,y1)=>tr([[x,y0],[x+R(-2,2),(y0+y1)/2],[x+R(-1,1),y1]]);
 const river=(y,w,sh)=>{for(let x=0;x<GW;x++)for(let j=0;j<GH;j++){const c=y+Math.sin(x*.09)*4;const d=Math.abs(j-c);if(d<w)set(x,j,d>w-sh?SHAL:WAT)}};
 const town=(x0,y0,x1,y1,st,ruin,cols,dens=.85)=>{for(let y=y0;y<y1;y+=st+4)for(let x=x0;x<x1;x+=st+4){if(r()<dens){const w=I(st-3,st),h=I(st-3,st);bld(x+I(0,2),y+I(0,2),w,h,{ruin:r()<ruin,col:cols[I(0,cols.length-1)]})}else if(r()<.5)blob(x+4,y+4,3,TREE,.5)}};
 /* trang trí theo bối cảnh: tường rào, xe hơi, chợ, nhà máy */
 const dress=()=>{M.deco=[];const b=M.biome,free=(x,y)=>get(x,y)===GR&&!onRoad(x|0,y|0),urban=b==='desert'||b==='ash'||b==='snow'||b==='sg';
  const L=M.blds.filter(q=>!q.bun&&!q.big);for(const q of L){if(r()<({desert:.55,grass:.35,snow:.15,ash:.2,sand:.4,sg:.06,red:.1}[b]||.2)){const g=2+(r()*2|0),x0=q.x-g,y0=q.y-g,x1=q.x+q.w+g-1,y1=q.y+q.h+g-1,gap=r()*4|0;for(let x=x0;x<=x1;x++)for(let y=y0;y<=y1;y++){if(x!==x0&&x!==x1&&y!==y0&&y!==y1)continue;const mid=gap===0?y===y1&&Math.abs(x-(x0+x1)/2)<1.6:gap===1?y===y0&&Math.abs(x-(x0+x1)/2)<1.6:gap===2?x===x0&&Math.abs(y-(y0+y1)/2)<1.6:x===x1&&Math.abs(y-(y0+y1)/2)<1.6;if(!mid&&r()>.05&&free(x,y))set(x,y,LOW)}if(b==='desert')for(let i=0;i<4;i++){const x=I(x0+1,x1-1),y=pick([y0+1,y1-1]);if(free(x,y))set(x,y,TREE)}}}
  if(urban){for(const w of M.roads){let n=0;for(let i=0;i<w.p.length-1;i++){const[a,c]=w.p[i],[d,e]=w.p[i+1],l=hyp(d-a,e-c);for(let t=60;t<l;t+=150+r()*220){const s=r()<.5?1:-1,k=w.w*.5+13,x=a+(d-a)*t/l-(e-c)/l*k*s,y=c+(e-c)*t/l+(d-a)/l*k*s,X=x/T|0,Y=y/T|0;if(free(X,Y)&&n++<16){set(X,Y,CAR)}}}}}
  if(b==='desert')for(const q of M.pts)for(let i=0;i<9;i++){const x=q.x+R(-q.r-40,q.r+40),y=q.y+R(-q.r-40,q.r+40);if(free(x/T|0,y/T|0))M.deco.push([2,x,y,r()*6,1,r()*4|0])}
  if(b==='snow'||b==='ash')for(let i=0;i<9;i++){const x=I(6,GW-8),y=I(18,GH-26);let ok_=true;for(let u=-1;u<3;u++)for(let v=-1;v<3;v++)if(!free(x+u,y+v))ok_=false;if(!ok_)continue;if(i%3){set(x,y,WALL);M.deco.push([3,x*T+10,y*T+10,0,1,y*GW+x])}else{for(const c of[[0,0],[1,0],[0,1],[1,1]])set(x+c[0],y+c[1],WALL);M.deco.push([4,x*T+20,y*T+20,0,1,y*GW+x])}}
  if(b==='grass'||b==='steppe')for(const f of M.fields)for(let i=0;i<5;i++){const x=f.x+r()*f.w,y=f.y+r()*f.h;if(free(x/T|0,y/T|0))M.deco.push([5,x,y,r()*6,1,0])}};
 const K={
 verdun(){M.biome='mud';road([[40,119],[38,96],[44,78],[40,60],[42,0]],3);hill(22,56,13);hill(60,60,13);
  bld(17,52,11,9,{bun:1,all:1});bld(56,57,10,8,{bun:1,all:1});pt(22.5,56.5,'Fort',0,120);pt(61,61,'Hill 304',0,115);pt(41,78,'Sacred Way',0,100);
  tr(zig(46,2,37));tr(zig(47,45,78));tr(zig(70,2,38));tr(zig(71,46,78));depth(12,46,70);depth(32,47,70);depth(50,47,71);depth(70,47,71);
  on(WIRE,.18)(zig(39,1,79,1));on(BAG,.2)([[30,76],[37,75]]);on(BAG,.2)([[46,75],[54,76]]);town(28,88,70,104,8,.5,['#7d4a3a','#5f5a52'],.4);crat(240,4,84);scat(230,STUMP,2,95);blob(10,96,7,TREE,.5)},
 somme(){M.biome='mud';road([[40,119],[40,98]],3);road([[41,0],[41,34]],3);tr(zig(98,1,79));tr(zig(106,4,76));depth(14,98,106);depth(40,98,106);depth(66,98,106);
  const L=[[58,'First trench'],[40,'Second trench'],[22,'Montauban village']];for(const[y]of L)tr(zig(y,1,79));depth(12,40,58);depth(36,40,58);depth(62,40,58);depth(22,22,40);depth(55,22,40);
  on(WIRE,.22)(zig(65,0,80,1));on(WIRE,.3)(zig(67,0,80,1));on(WIRE,.35)(zig(46,0,80,1));for(const x of[14,38,62])bld(x,53,6,4,{bun:1});bld(24,35,6,4,{bun:1});bld(52,35,6,4,{bun:1});
  town(20,10,64,20,7,.6,['#7d4a3a','#5f5a52'],.7);pt(40,58,'First trench');pt(40,40,'Second trench');pt(40,20,'Montauban village');crat(300,42,96);scat(140,STUMP,20,96)},
 cambrai(){M.biome='grass';road([[40,119],[36,80],[42,50],[40,0]],3);tr(zig(101,4,76));tr(zig(60,1,79,3));tr(zig(52,1,79,3));depth(20,52,60);depth(58,52,60);tr(zig(28,4,76));
  for(const y of[70,72,73.5])on(WIRE,.06)(zig(y,0,80,1));for(const x of[16,60])bld(x,47,6,4,{bun:1});town(24,34,60,44,8,.3,['#7d4a3a','#80563c'],.75);pt(40,56,'Hindenburg Line');pt(41,39,'Ribécourt village');pt(40,26,'Flesquières Ridge');hill(40,22,16);
  field(4,80,24,14,'#7a7040');field(50,82,24,12,'#6c6a3a');field(6,6,20,14,'#75703f');blob(10,36,7,TREE,.55);blob(70,34,8,TREE,.6);blob(66,96,5,TREE,.5);crat(40,40,75);scat(50,HEDGE)},
 stalin(){M.biome='snow';road([[0,60],[80,62]],4);road([[40,119],[38,62],[40,0]],4);road([[0,28],[80,27]],3);road([[0,90],[80,91]],3);for(let x=0;x<GW;x++)for(let y=115;y<GH;y++)if(!onRoad(x,y))set(x,y,y<117?SHAL:WAT);
  bld(43,71,16,11,{col:'#8a6a50',big:1});pt(51,76,'Pavlov’s House',0,130);bld(12,69,18,13,{col:'#5a5f63',big:1});pt(21,75,'Factory',0,130);tr([[51,82],[50,88]]);tr([[50,94],[52,104],[44,112]]);on(BAG,.2)([[42,68],[60,68]]);on(BAG,.2)([[10,66],[30,66]]);
  town(3,34,36,56,10,.75,['#6b5a4c','#5c5f62']);town(45,34,78,56,10,.75,['#6b5a4c','#5c5f62']);town(3,3,36,24,10,.6,['#6b5a4c']);town(45,3,78,24,10,.6,['#6b5a4c']);town(3,95,35,112,9,.6,['#6b5a4c'],.6);town(58,95,78,112,9,.6,['#6b5a4c'],.6);bld(65,72,11,10,{ruin:1});crat(130,20,110);scat(130,RUB,20,110);scat(24,HOG,56,68)},
 kursk(){M.biome='steppe';road([[14,119],[18,70],[12,0]],3);M.rail=[[62*T,0],[60*T,60*T],[64*T,2400]];hill(36,58,15);hill(58,30,11);pt(36,58,'Height 252.2',-1,110);
  field(20,70,26,18,'#8d7d4a');field(2,36,24,20,'#857747');field(34,16,22,20,'#91814e');field(48,84,26,18,'#837549');blob(8,86,7,TREE,.6);blob(70,58,7,TREE,.55);blob(26,34,5,TREE,.6);blob(48,66,4,TREE,.6);bld(66,70,8,7,{col:'#7d4a3a'});bld(6,58,7,7,{col:'#7d4a3a'});
  tr([[24,96],[34,95],[46,97]]);on(HEDGE,.3)([[2,57],[26,56]]);scat(90,HEDGE);crat(60,20,90)},
 omaha(){M.biome='sand';M.HQ[0]=[800,1960];for(let y=0;y<GH;y++)for(let x=0;x<GW;x++){const e=104+Math.sin(x*.2)*1.3;if(y>e+5)set(x,y,WAT);else if(y>e)set(x,y,SHAL);M.gn[y*GW+x]=y>66?2:0}
  scat(110,HOG,82,104);on(BAG,.16)(zig(76,1,79,1));on(WIRE,.3)(zig(72,1,79,1));M.bluff=62*T;hill(18,50,14);hill(62,50,14);
  for(const x of[8,24,50,66])bld(x,58,6,4,{bun:1,all:1});tr(zig(53,2,36));tr(zig(53,44,78));road([[40,74],[40,40],[36,20],[40,0]],3);tr([[33,60],[34,52]]);pt(17,56,'Strongpoint WN-65');pt(62,56,'Strongpoint WN-62');pt(38,30,'Colleville village');
  town(24,20,58,36,8,.25,['#7d5a48','#6b6660'],.8);blob(8,28,7,TREE,.5);blob(72,26,7,TREE,.5);on(HEDGE,.1)([[4,42],[34,43]]);on(HEDGE,.1)([[46,43],[78,41]]);crat(140,52,100);for(let i=0;i<26;i++)M.mines.set(I(66,70)*GW+I(2,77),1)},
 himlam(){M.biome='jungle';M.HQ[0]=[800,2230];hill(20,52,12);hill(56,46,13);hill(40,24,12);pt(20,52,'Hilltop 1');pt(56,46,'Hilltop 2');pt(40,24,'Hilltop 3');road([[74,119],[72,70],[76,0]],3);
  for(const[x,y]of[[20,52],[56,46],[40,24]]){const p=[];for(let a=0;a<=12;a++)p.push([x+Math.cos(a/12*PI2)*8,y+Math.sin(a/12*PI2)*6]);tr(p);bld(x-3,y-3,6,5,{bun:1,all:1});const q=p.map(z=>[x+(z[0]-x)*1.45,y+(z[1]-y)*1.5]);on(WIRE,.15)(q);tr([[x,y+2],[x+1,y+7]])}
  tr(zig(92,6,66,3,6));tr([[24,92],[20,84],[25,76],[21,70]]);tr([[52,92],[56,82],[50,74],[56,66]]);tr([[38,104],[36,92]]);blob(8,80,8,TREE,.6);blob(66,86,7,TREE,.6);blob(12,104,9,TREE,.65);blob(62,106,9,TREE,.65);blob(10,18,9,TREE,.6);blob(66,16,8,TREE,.5);scat(170,TREE,60);scat(70,HEDGE);crat(70,20,80)},
 a1(){M.biome='mud';hill(40,48,20);hill(40,46,10,1.3);pt(40,46,'A1 summit',1,110);pt(40,29,'Underground bunker',1,90);const ring=(a,b)=>{const p=[];for(let i=0;i<=16;i++)p.push([40+Math.cos(i/16*PI2)*a*R(.93,1.07),47+Math.sin(i/16*PI2)*b*R(.93,1.07)]);return p};
  tr(ring(9,6));tr(ring(17,11));on(WIRE,.2)(ring(21,14.5));on(WIRE,.3)(ring(23,16.5));bld(37,42,7,5,{bun:1,all:1});bld(26,50,6,4,{bun:1});bld(49,50,6,4,{bun:1});bld(36,26,8,6,{bun:1,all:1});tr([[40,38],[40,32]]);
  tr(zig(78,4,76,3,6));tr([[20,78],[24,70],[21,63]]);tr([[58,78],[55,70],[59,64]]);tr([[40,78],[37,72],[41,66]]);tr([[40,100],[42,90],[38,78]]);tr([[14,100],[18,88],[15,78]]);road([[4,0],[10,30],[4,62],[6,119]],3);crat(330,24,86);scat(120,STUMP,20,100);blob(66,104,8,TREE,.6);blob(16,108,7,TREE,.6);scat(60,TREE,88)},
 e73(){M.biome='desert';M.pts.length=0;pt(40,40,'73 Easting',1,120);for(let i=0;i<9;i++)hill(R(8,72),R(16,96),R(6,11),.6);for(const[x,y]of[[18,44],[34,38],[50,42],[64,36],[26,26],[56,24]])for(let i=-2;i<=2;i++){set(x+i,y+2,BAG);if(Math.abs(i)===2)set(x+i,y+1,BAG)}tr(zig(48,24,58,2,6));bld(36,30,7,6,{col:'#a08d66'});scat(50,HEDGE);crat(40,16,80);for(let i=0;i<20;i++)M.mines.set(I(54,57)*GW+I(8,72),1)},
 fallu(){M.biome='desert';road([[40,119],[40,0]],4);road([[0,84],[80,84]],4);road([[0,58],[80,58]],3);road([[0,32],[80,32]],4);road([[19,100],[19,0]],2);road([[61,100],[61,0]],2);const c=['#b09a70','#a28c66','#bba57c'];
  for(const[a,b]of[[3,17],[22,37],[44,59],[64,78]])for(const[d,e]of[[4,29],[35,55],[62,81],[88,98]])town(a,d,b,e,6,.14,c,.92);pt(29,72,'Jolan District');pt(52,46,'Mosque');pt(28,45,'Market');pt(51,18,'Industrial zone');scat(90,RUB,4,98);scat(40,BAG,4,80);scat(50,TREE);for(let i=0;i<14;i++)M.mines.set(I(10,80)*GW+I(38,42),1)},
 /* bản đồ giao tranh tự do */
 village(){M.biome=M.B||'grass';road([[40,119],[42,84],[38,60],[41,34],[40,0]],3);road([[0,62],[80,58]],3);town(24,48,58,72,8,.12,['#7d4a3a','#80563c','#5c6268'],.8);pt(39,60,'Crossroads',-1,110);pt(14,60,'Farm',-1,95);pt(66,59,'Forest edge',-1,95);bld(8,52,8,7,{});bld(6,64,7,6,{});blob(70,50,8,TREE,.55);blob(72,70,7,TREE,.5);
  for(const s of[0,1]){const f=y=>s?GH-y:y;blob(12,f(30),6,TREE,.55);blob(64,f(26),6,TREE,.55);tr(zig(f(34),26,54));field(s?2:52,f(s?40:46),20,12,'#8c7f42');hill(s?20:58,f(40),10)}on(HEDGE,.15)([[2,42],[24,44]]);on(HEDGE,.15)([[54,78],[78,76]]);scat(90,HEDGE);scat(60,TREE);crat(40,30,90)},
 trenches(){M.biome='mud';pt(40,60,'No man’s land',-1,110);pt(14,60,'Great crater',-1,95);pt(66,60,'Ruined church',-1,95);for(const s of[0,1]){const f=y=>s?GH-y:y;tr(zig(f(38),1,79));tr(zig(f(26),4,76));depth(18,f(26),f(38));depth(60,f(26),f(38));on(WIRE,.25)(zig(f(46),0,80,1));bld(26,s?80:36,6,4,{bun:1,all:1});bld(48,s?80:36,6,4,{bun:1,all:1})}bld(62,56,9,8,{ruin:1});road([[40,119],[40,86]],3);road([[40,34],[40,0]],3);crat(320,34,86);scat(200,STUMP)},
 city(){M.biome=M.B||'ash';road([[40,119],[40,0]],4);road([[0,60],[80,60]],4);road([[0,30],[80,30]],3);road([[0,90],[80,90]],3);town(3,6,36,26,9,.4,['#6b5a4c','#5c5f62']);town(45,6,78,26,9,.4,['#6b5a4c','#5c5f62']);town(3,34,36,56,9,.4,['#6b5a4c','#7d5a48']);town(45,34,78,56,9,.4,['#6b5a4c','#7d5a48']);town(3,64,36,86,9,.4,['#6b5a4c','#7d5a48']);town(45,64,78,86,9,.4,['#6b5a4c','#7d5a48']);town(3,94,34,112,9,.4,['#6b5a4c']);town(47,94,78,112,9,.4,['#6b5a4c']);
  pt(40,60,'Square',-1,110);pt(18,60,'West Street',-1,95);pt(62,60,'East Street',-1,95);scat(120,RUB,10,110);scat(30,HOG,50,70);crat(80,20,100)},
 };
 if(typeof VMAP==='function')Object.assign(K,VMAP(M,{r,R,I,set,get,road,zig,tr,on,bld,blob,scat,crat,pt,hill,field,depth,town,onRoad,ty}));
 if(kind.includes(':')){const[k,b]=kind.split(':');M.B=b;K[k]();if(b)M.biome=b}else K[kind]();
 dress();
 // dọn khu HQ
 for(const[x,y]of M.HQ){const a=x/T|0,b=y/T|0;for(let i=-6;i<=6;i++)for(let j=-3;j<=3;j++)if(ok(a+i,b+j)&&hyp(i,j*1.6)<6.5){const t=get(a+i,b+j);if(t!==WAT)set(a+i,b+j,GR)}M.blds=M.blds.filter(q=>q.c.every(c=>[WALL,WIN,BUN,EMB].includes(ty[c])))}
 if(M.deco0)M.deco.push(...M.deco0);M.deco0=null;M.seed=seed;return M}
