'use strict';
/* ===== MÔ PHỎNG ===== */
let mI=new Float32Array(N),mV=new Float32Array(N),UID=1;
const snd=(k,x,y,u)=>{if(typeof playS==='function')playS(k,x,y,u)};
function say(m,t,p=.35){if(R0()<p&&G.fl.length<26&&(m.side===0||m.seen[0]>G.t-1))G.fl.push({x:m.x,y:m.y-12,t:G.t,s:t,side:m.side})}
function note(t,k,x,y){G.log.push({t:G.t,s:t,k,x,y});if(typeof onNote==='function')onNote(t,k,x,y)}
function upd(c){const f=C[G.ty[c]],rd=G.gn[c];mI[c]=f.mi&&(G.ty[c]===GR?(rd===1?.85:rd===2?1.1:1):f.mi);let v=f.mv;if(v){if(G.ty[c]===GR&&rd===1)v=.6;const x=c%GW;if((x>0&&!C[G.ty[c-1]].mv)||(x<GW-1&&!C[G.ty[c+1]].mv)||(c>=GW&&!C[G.ty[c-GW]].mv)||(c<N-GW&&!C[G.ty[c+GW]].mv))v+=2.5}mV[c]=v}
function setC(c,t){const o=G.ty[c];if(o===t)return;G.ty[c]=t;G.hp[c]=C[t].hp;upd(c);const x=c%GW;if(x)upd(c-1);if(x<GW-1)upd(c+1);if(c>=GW)upd(c-GW);if(c<N-GW)upd(c+GW);G.dirty.push([c,o,t]);
 if(o===WALL||o===WIN||o===BUN||o===EMB){const b=G.blds.find(b=>b.c.includes(c));if(b){b.lost=(b.lost||0)+1;if(b.roof&&b.lost>b.n0*(b.bun?.5:.34))collapse(b)}}}
function collapse(b){b.roof=false;const X=(b.x+b.w/2)*T,Y=(b.y+b.h/2)*T;snd('fall',X,Y);if(G.net===2){shake(X,Y,9);return}for(let i=0;i<b.w;i++)for(let j=0;j<b.h;j++){const c=(b.y+j)*GW+b.x+i;if(G.ty[c]===FLR&&R0()<.55)setC(c,RUB);if(R0()<.5)puff(cx(c),cy(c),pick(['#8d8274','#6f675c']),14,2.6)}
 for(const m of G.men)if(!m.dead&&m.x>b.x*T&&m.x<(b.x+b.w)*T&&m.y>b.y*T&&m.y<(b.y+b.h)*T){m.sp=1;if(R0()<.6)hurt(m,rr(20,90),0,null)}shake(X,Y,9)}
function los(x0,y0,x1,y1){const d=hyp(x1-x0,y1-y0),n=Math.ceil(d/11);if(n<2)return 1;let o=0,pc=-1;const a=ci(x0,y0),b=ci(x1,y1),dx=(x1-x0)/n,dy=(y1-y0)/n;for(let i=1;i<n;i++){const c=ci(x0+dx*i,y0+dy*i);if(c===pc||c===a||c===b)continue;pc=c;o+=C[G.ty[c]].los+G.smk[c]*.8;if(o>=1)return 0}return 1-o}
const elev=(x,y)=>{let e=0;for(const h of G.hills){const d=hyp(x-h.x,y-h.y)/h.r;if(d<1)e=Math.max(e,(1-d*d)*h.h)}return e};

/* A* */
const gS=new Float32Array(N),fS=new Float32Array(N),cf=new Int32Array(N),st=new Uint32Array(N),cd_=new Uint32Array(N);let stm=0;const hp_=new Int32Array(N*4);
function nearFree(c,K){if(K[c])return c;const x=c%GW,y=c/GW|0;for(let r=1;r<9;r++){let b=-1,bd=99;for(let i=-r;i<=r;i++)for(let j=-r;j<=r;j++){const X=x+i,Y=y+j;if(X<0||Y<0||X>=GW||Y>=GH||!K[Y*GW+X])continue;const d=hyp(i,j);if(d<bd){bd=d;b=Y*GW+X}}if(b>=0)return b}return -1}
function clear(x0,y0,x1,y1,K,mx){const d=hyp(x1-x0,y1-y0),n=Math.ceil(d/7);for(let i=0;i<=n;i++){const k=K[ci(x0+(x1-x0)*i/n,y0+(y1-y0)*i/n)];if(!k||k>mx)return false}return true}
function findPath(x0,y0,x1,y1,veh,dg){
 const K=veh?mV:mI;let s=nearFree(ci(x0,y0),K),e=nearFree(ci(x1,y1),K);if(s<0||e<0)return null;if(K[ci(x1,y1)]===0){x1=cx(e);y1=cy(e)}
 if(!dg&&clear(x0,y0,x1,y1,K,veh?1.1:1.45))return[[x1,y1]];if(s===e)return[[x1,y1]];
 stm++;let hn=0;const ex=e%GW,ey=e/GW|0,hh=c=>{const a=Math.abs(c%GW-ex),b=Math.abs((c/GW|0)-ey);return(Math.max(a,b)+.414*Math.min(a,b))*(veh?.6:.85)};
 const push=c=>{if(hn>=hp_.length-1)return;let i=hn++;while(i){const p=i-1>>1;if(fS[hp_[p]]<=fS[c])break;hp_[i]=hp_[p];i=p}hp_[i]=c},pop=()=>{const r=hp_[0],l=hp_[--hn];let i=0;for(;;){let k=i*2+1;if(k>=hn)break;if(k+1<hn&&fS[hp_[k+1]]<fS[hp_[k]])k++;if(fS[hp_[k]]>=fS[l])break;hp_[i]=hp_[k];i=k}hp_[i]=l;return r};
 gS[s]=0;fS[s]=hh(s);st[s]=stm;cf[s]=-1;push(s);let best=s,bh=hh(s);
 while(hn){const c=pop();if(cd_[c]===stm)continue;cd_[c]=stm;if(c===e){best=e;break}const h=hh(c);if(h<bh){bh=h;best=c}const X=c%GW,Y=c/GW|0;
  for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){if(!i&&!j)continue;const a=X+i,b=Y+j;if(a<0||b<0||a>=GW||b>=GH)continue;const n=b*GW+a;if(!K[n]||cd_[n]===stm)continue;if(i&&j&&(!K[Y*GW+a]||!K[b*GW+X]))continue;
   const g=gS[c]+(i&&j?1.414:1)*(K[n]+(dg?dg[n]:0));if(st[n]!==stm||g<gS[n]){st[n]=stm;gS[n]=g;fS[n]=g+hh(n);cf[n]=c;push(n)}}}
 const p=[];let c=best;while(c>=0&&c!==s){p.push([cx(c),cy(c)]);c=cf[c]}p.reverse();if(best===e&&p.length)p[p.length-1]=[x1,y1];
 if(p.length>2&&!dg){const o=[];let ax=x0,ay=y0,i=0;while(i<p.length){let j=Math.min(i+9,p.length-1);while(j>i&&!clear(ax,ay,p[j][0],p[j][1],K,veh?1.1:1.3))j--;o.push(p[j]);[ax,ay]=p[j];i=j+1}return o}return p.length?p:null}

/* che chắn */
function prot(x,y,a){const c=C[G.ty[ci(x,y)]].cov,d=C[G.ty[ci(x+Math.cos(a)*19,y+Math.sin(a)*19)]].dc;return c>d?c:d}
function cover(m,x0,y0,R,a,near=.25){let b=null,bs=-1e9;const X=x0/T|0,Y=y0/T|0;for(let i=-R;i<=R;i++)for(let j=-R;j<=R;j++){const u=X+i,v=Y+j;if(u<0||v<0||u>=GW||v>=GH)continue;const c=v*GW+u;if(!mI[c]||G.ty[c]===WIRE||G.ty[c]===SHAL||(G.occ[c]&&G.occ[c]!==m.id))continue;const x=cx(c),y=cy(c),p=prot(x,y,a),s=p*75-hyp(x-x0,y-y0)*near-hyp(x-m.x,y-m.y)*.1+R0()*4;if(s>bs){bs=s;b=[x,y,p]}}return b}
function go(m,x,y,tmp){if(m.oc>=0&&G.occ[m.oc]===m.id)G.occ[m.oc]=0;m.oc=ci(x,y);G.occ[m.oc]=m.id;m.gx=x+rr(-3,3);m.gy=y+rr(-3,3);m.tmp=!!tmp;m.path=null;if(!m.pq){m.pq=1;G.pq.push(m)}}
const front=s=>s===0?-Math.PI/2:Math.PI/2;
function threat(side,x,y){let b=null,bd=520;for(const k of G.known[side].values()){const d=hyp(k.x-x,k.y-y);if(d<bd){bd=d;b=k}}return b?Math.atan2(b.y-y,b.x-x):front(side)}

/* tạo đơn vị */
function mkMan(q,wi,x,y){const o=WP[wi];const m={id:UID++,side:q.side,q,x,y,a:front(q.side),hp:100,sp:0,pose:0,w:o,mag:o.mag,res:o.mag*(o.k==='b'?(o.b>5?(o.mag>120?1:4):4):o.k==='m'?0:4),rl:0,cd:rr(0,1),tT:rr(0,.5),gr:q.s.gr??2,path:null,oc:-1,gx:x,gy:y,sx:x,sy:y,seen:[-9,-9],lf:-9,mv:0,wk:0,still:0,dead:0,down:0,thr:front(q.side),tk:-9,sk:rr(.85,1.2),kills:0};if(o.k==='m')m.res=o.mag;G.men.push(m);return m}
function spawn(side,k,x,y,ox,oy){const S=G.side[side],s=S.sp[k];if(!s)return null;const q={id:UID++,side,s,k,m:[],ord:'hold',ox:ox??x,oy:oy??y,mor:100,ct:-9,bg:0,bT:0,tk:rr(0,.5),n0:s.men?s.men.length:1,born:G.t,v:null,xp:0,num:++S.num};
 if(s.veh){const d=VH[s.veh];q.v={id:UID++,veh:1,side,q,d,x,y,a:front(side),ta:front(side),hp:d.hp,am:d.gun?30:0,mr:600,rl:0,mrl:0,mb:0,path:null,seen:[-9,-9],lf:-9,trk:0,sp:0,tgt:null,tT:0,load:d.logi?d.cap:0,sm:G.era==='mod'&&!d.logi?2:0,wk:0};G.vs.push(q.v)}
 else s.men.forEach((w,i)=>q.m.push(mkMan(q,w,x+(i%4-1.5)*13+rr(-3,3),y+(i/4|0)*13+rr(-3,3))));
 G.sq.push(q);order(q,'hold',q.ox,q.oy);return q}
const alive=q=>q.v?(q.v.dead?0:1):q.m.reduce((a,m)=>a+(!m.dead&&!m.down?1:0),0);
function cen(q){if(q.v)return[q.v.x,q.v.y];let x=0,y=0,n=0;for(const m of q.m)if(!m.dead){const w=m.down?.01:1;x+=m.x*w;y+=m.y*w;n+=w}return n?[x/n,y/n]:[q.ox,q.oy]}
/* ord: adv = tiến có chiến thuật, run = chạy nhanh, hold = giữ, ret = rút, bld = xây */
function order(q,k,x,y,foc){q.ord=k;q.ox=x=cl(x,14,W-14);q.oy=y=cl(y,14,H-14);q.foc=foc||null;q.bT=0;q.arr=0;if(k!=='bld')q.job=null;
 if(q.v){q.v.man=1;vgo(q.v,x,y);return}
 const a=threat(q.side,x,y),L=q.m.filter(m=>!m.dead&&!m.down&&!m.ctl&&!m.net);const n=L.length,px=-Math.sin(a),py=Math.cos(a);for(const m of L)if(m.oc>=0&&G.occ[m.oc]===m.id)G.occ[m.oc]=0;
 L.forEach((m,i)=>{const o=(i-(n-1)/2)*15,X=cl(x+px*o,10,W-10),Y=cl(y+py*o,10,H-10),c=cover(m,X,Y,k==='run'?1:2,a)||[X,Y];m.sx=c[0];m.sy=c[1];go(m,c[0],c[1])})}
function stopV(q){q.v.path=null;q.v.pq=0;q.ord='hold';q.ox=q.v.x;q.oy=q.v.y;if(q.v.d.logi)q.auto=1}
function vgo(v,x,y){if(v.ctl)return;if(v.pq)return void(v.gx=x,v.gy=y);v.gx=x;v.gy=y;v.pq=1;G.pq.push(v)}

/* sát thương */
function hurt(m,d,a,by){if(m.dead)return;if(m.ctl||m.net){d*=[.2,.32,.55][G.diff];m.thr=a+Math.PI;if(m.hp-d<=0&&!m.down)d=m.hp+2}m.hp-=d;m.sp=Math.min(1,m.sp+.4);m.tk=G.t;const vis=m.side===0||m.seen[0]>G.t-1||G.demo;if(vis&&G.fx.length<500)for(let i=0;i<3;i++)G.fx.push({k:'d',x:m.x,y:m.y,vx:Math.cos(a+Math.PI+rr(-.6,.6))*rr(20,60),vy:Math.sin(a+Math.PI+rr(-.6,.6))*rr(20,60),z:4,vz:20,t:0,l:.4,c:'#5a1a14',r:1.1});
 if(m.hp<=0){if(m.down||m.hp<-45||R0()<.4)die(m,by);else{m.down=1;m.bl=rr(28,50);m.hp=1;m.path=null;m.pose=2;m.q.mor-=6;say(m,pick(['Medic!','I’m hit!','Help me!']),.7);if(by)G.st[by.side].k++;if(m.oc>=0)G.occ[m.oc]=0}}}
function die(m,by){if(m.dead)return;if(!m.down&&by)G.st[by.side].k++;m.dead=1;m.down=0;G.st[m.side].l++;if(m.oc>=0&&G.occ[m.oc]===m.id)G.occ[m.oc]=0;m.q.mor-=11;danger(m.side,m.x,m.y,1.4);G.bod.push(m);m.tD=G.t;if(typeof bakeBody==='function')bakeBody(m);G.loot.push({x:m.x,y:m.y,t:G.t,n:3})}
function danger(s,x,y,v){const D=G.dng[s],X=x/T|0,Y=y/T|0;for(let i=-5;i<=5;i++)for(let j=-5;j<=5;j++){const a=X+i,b=Y+j;if(a<0||b<0||a>=GW||b>=GH)continue;const d=hyp(i,j);if(d<5.5)D[b*GW+a]=Math.min(9,D[b*GW+a]+v*(1-d/6))}}
function armor(v,a,p,dist,w){/* a: hướng đạn bay */let r=Math.abs(adf(v.a,a+Math.PI)),f=r<.85?0:r>2.45?2:1,no=f===0?r:f===2?Math.PI-r:Math.abs(r-Math.PI/2);let ar=w.top?v.d.ar[0]*.25:v.d.ar[f];const eff=ar/Math.max(.45,Math.cos(Math.min(no,1.1)));const pp=p*(w.at&&w.k==='s'?1:1-.28*Math.min(1,dist/w.rng))*rr(.9,1.12);return{ok:pp>=eff,over:pp/Math.max(1,eff),f,eff,pp}}
function hitV(v,a,w,dist,by){const r=armor(v,a,w.pen,dist,w);v.tk=G.t;v.thr=a+Math.PI;spark(v.x-Math.cos(a)*10,v.y-Math.sin(a)*10,a+Math.PI,w.k==='b'?3:9);
 if(!r.ok){if(w.k!=='b'){fl(v,['Ricochet!','No penetration!'][R0()*2|0]);snd('clang',v.x,v.y)}else if(R0()<.22)snd('ric',v.x,v.y);return false}
 let d=w.k==='b'?(v.d.ar[0]<3?w.dmg*.1:w.dmg*.14)*Math.min(2,r.over):w.dmg*rr(.75,1.25)*Math.min(1.5,.7+r.over*.25)*(r.f===2?1.5:r.f===1?1.2:1);
 if(w.k!=='b'||w.pen>15){const q=R0();if(q<.16&&!v.trk&&!v.d.f){v.trk=18;fl(v,'Track broken!')}else if(q<.24&&w.k!=='b'&&v.d.ar[0]>12){d*=3;fl(v,'Ammo rack hit!')}else if(w.k!=='b')snd('pen',v.x,v.y),fl(v,r.f?'Penetrated the '+(r.f===1?'side!':'rear!'):'Penetrated!')}
 v.hp-=d;if(v.hp<=0)killV(v,by);return true}
function fl(v,s){if(G.demo||v.side===0||v.seen[0]>G.t-1)G.fl.push({x:v.x,y:v.y-22,t:G.t,s,side:2})}
function killV(v,by){if(v.dead)return;v.dead=1;G.st[v.side].vl++;if(by)G.st[by.side].vk++;danger(v.side,v.x,v.y,2.5);const big=!v.d.f&&v.d.st!=='bike'&&v.d.st!=='wagon';boom(v.x,v.y,big?46:20,big?60:15,-1,{nc:1});if(big)snd('fuel',v.x,v.y);if(big&&!v.d.logi&&R0()<.35){G.fx.push({k:'tur',x:v.x,y:v.y,vx:rr(-30,30),vy:rr(-30,30),z:5,vz:rr(90,150),t:0,l:3,a:v.ta,va:rr(-6,6),v})}
 G.wr.push({v,x:v.x,y:v.y,a:v.a,ta:v.ta,t:G.t,burn:big?rr(35,80):4});if(big){for(const o of[-9,9]){const c=ci(v.x+Math.cos(v.a)*o,v.y+Math.sin(v.a)*o);if([GR,CRA,BAG,HEDGE,WIRE,STUMP,RUB].includes(G.ty[c]))setC(c,WRK)}
  if(!v.d.logi&&R0()<.6){/* tổ lái thoát ra */const q={id:UID++,side:v.side,s:{k:'crew',n:'Crew survived',men:['pist'],gr:0},k:'crew',m:[],ord:'ret',mor:0,ct:-9,bg:0,bT:0,tk:0,n0:3,born:G.t,crew:1,num:0};for(let i=0;i<2+(R0()*2|0);i++)q.m.push(mkMan(q,'pist',v.x+rr(-18,18),v.y+rr(-18,18)));G.sq.push(q);order(q,'ret',...G.HQ[v.side])}}}
function boom(x,y,r,dmg,side,o={}){
 const cz=ci(x,y),R=Math.ceil(r/T);snd('boom:'+(r|0),x,y);if(!o.q)fxBoom(x,y,r);shake(x,y,r*.13);
 for(let i=-R;i<=R;i++)for(let j=-R;j<=R;j++){const X=(x/T|0)+i,Y=(y/T|0)+j;if(X<0||Y<0||X>=GW||Y>=GH)continue;const c=Y*GW+X,d=hyp(cx(c)-x,cy(c)-y);if(d>r+8)continue;const f=1-d/(r+12),t=G.ty[c];
  if(C[t].hp){G.hp[c]-=dmg*f*(t===BUN||t===EMB?.55:1.25);if(G.hp[c]<=0){if(t===CAR){const X_=cx(c),Y_=cy(c);G.ev.push({t:G.t+rr(.05,.5),f:()=>{boom(X_,Y_,34,60,-1,{nc:1});G.wr.push({car:1,x:X_,y:Y_,t:G.t,burn:rr(25,50),v:{d:{ar:[9]},side:0}})}})}setC(c,t===CAR?WRK:t===LOW?RUB:t===WALL||t===WIN||t===BUN||t===EMB?RUB:t===TREE?STUMP:t===BAG&&R0()<.4?CRA:GR)}}
  if(!o.nc&&r>=30&&d<r*.3&&(G.ty[c]===GR||G.ty[c]===STUMP)&&G.gn[c]!==1)setC(c,CRA);
  if(G.mines.has(c)&&d<r*.6)G.mines.delete(c)}
 if(!o.nc&&typeof bakeCrater==='function')bakeCrater(x,y,r);
 const L=r*2.4;for(const m of G.men){if(m.dead)continue;const d=hyp(m.x-x,m.y-y);if(d>L)continue;m.sp=Math.min(1,m.sp+(1-d/L)*.75);m.tk=G.t;if(d<r){const a=Math.atan2(y-m.y,x-m.x);let q=C[G.ty[ci(m.x,m.y)]].cov*.72;if(d>16&&los(x,y,m.x,m.y)<.05)q=.88;let e=dmg*1.25*(1-d/r*.85)*(1-q)*(m.pose===2?.55:m.pose?.8:1);if(e>8)hurt(m,e,a,side<0?null:{side})}}
 for(const v of G.vs){if(v.dead)continue;const d=hyp(v.x-x,v.y-y);if(d<r+10){const f=1-d/(r+14),p=dmg*.17*f*(o.pm||1);if(p>v.d.ar[1]*.8){v.hp-=dmg*f*(v.d.ar[0]<3?.75:.45);if(v.hp<=0)killV(v,side<0?null:{side})}else if(f>.6&&R0()<.2&&!v.d.f&&!v.trk&&dmg>90)v.trk=14}}
 for(const e of G.dep)if(!e.dead&&hyp(e.x-x,e.y-y)<r+14){e.hp-=dmg*.5;if(e.hp<=0){e.dead=1;if(e.k==='dep'){boom(e.x,e.y,70,130,-1);note(e.side?'Enemy ammo depot destroyed!':'Our ammo depot blew up!',e.side?'g':'b',e.x,e.y)}}}}
function shake(x,y,a){if(typeof cam==='undefined')return;const d=hyp(x-cam.x,y-cam.y);if(d<700)cam.sh=Math.min(10,cam.sh+a*(1-d/700))}
/* hạt */
const puff=(x,y,c,r,l,o)=>{if(G.fx.length<(typeof FXM==='function'?FXM()*.8:620))G.fx.push({k:'p',x:x+rr(-4,4),y:y+rr(-4,4),vx:rr(-9,9)+G.wind[0],vy:rr(-9,9)+G.wind[1],t:0,l:l*rr(.8,1.2),c,r,s:(R0()*4)|0,...o})};
function spark(x,y,a,n){for(let i=0;i<n&&G.fx.length<600;i++)G.fx.push({k:'s',x,y,vx:Math.cos(a+rr(-.9,.9))*rr(60,200),vy:Math.sin(a+rr(-.9,.9))*rr(60,200),t:0,l:rr(.1,.3)})}
function fxBoom(x,y,r){const n=r/7|0;G.fx.push({k:'fl',x,y,r:r*2.4,t:0,l:.22});G.fx.push({k:'ring',x,y,r:r*1.7,t:0,l:.3});for(let i=0;i<n;i++)G.fx.push({k:'f',x:x+rr(-r,r)*.25,y:y+rr(-r,r)*.25,vx:rr(-r,r)*1.1,vy:rr(-r,r)*1.1-10,r:r*rr(.2,.42),t:0,l:rr(.25,.5)});
 for(let i=0;i<n*1.8&&G.fx.length<560;i++){const a=rr(0,PI2),v=rr(30,130);G.fx.push({k:'d',x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,z:3,vz:rr(50,150),t:0,l:rr(.6,1.2),c:G.dirt,r:rr(1,2.6)})}
 for(let i=0;i<n*.7;i++)puff(x+rr(-r,r)*.4,y+rr(-r,r)*.4,pick(['#4a443c','#6b6255',G.dirt]),r*rr(.35,.65),rr(1.6,3.6))}

/* bắn */
function shoot(u,w,a,tg,tx,ty,mx,my){G.st[u.side].s++;u.lf=G.t;const side=u.side;
 if(w.k==='b'){G.pr.push({k:'b',x:mx,y:my,x0:mx,y0:my,vx:Math.cos(a)*w.v,vy:Math.sin(a)*w.v,l:w.rng*1.25,side,w,by:u,tr:w.b>4?R0()<.5:R0()<.75})}
 else if(w.k==='m'){const e=w.a*(1+u.sp*1.2),d=hyp(tx-u.x,ty-u.y);G.pr.push({k:'m',sx:u.x,sy:u.y,x:u.x,y:u.y,tx:tx+gau()*e*(.6+d/600),ty:ty+gau()*e*(.6+d/600),t:0,du:1.2+d/280,h:90+d*.18,side,w,by:u})}
 else{const d=hyp(tx-mx,ty-my);G.pr.push({k:'s',x:mx,y:my,x0:mx,y0:my,vx:Math.cos(a)*w.v,vy:Math.sin(a)*w.v,l:tg&&tg.veh?w.rng*1.15:d+rr(-7,7),side,w,by:u,ro:w.at,tg:w.top?tg:null});for(let i=0;i<(w.at?6:4);i++)puff(mx-(w.at?Math.cos(a)*14:0),my-(w.at?Math.sin(a)*14:0),'#a79f92',7,1)}
 G.fx.push({k:'mz',x:mx,y:my,a,r:w.k==='b'?(w.b>4?9:7):w.k==='m'?12:24,t:0,l:.07});if(w.snd)snd(w.id||'pist',mx,my,u)}
function burst(m,w,a,tx,ty){for(let i=0;i<w.b&&m.mag>0;i++){m.mag--;G.q.push({t:G.t+i*(w.b>4?.075:.1),m,w,tx,ty,tg:m.tgt})}}

/* phát hiện địch */
function spot(q){const side=q.side,E=1-side,V=q.v?[q.v]:q.m.filter(m=>!m.dead&&!m.down);if(!V.length)return;const e=pick(V),o=V.length>1?pick(V):e,vm=G.vm[side]*(q.k==='snp'?1.35:1)*(1+elev(e.x,e.y)*.25);
 const f=(t,veh)=>{if(t.dead||t.side!==E)return;const d=hyp(t.x-e.x,t.y-e.y);const b=(veh?430:350)*vm;if(d>b*1.2)return;let k=1;if(!veh){const cv=C[G.ty[ci(t.x,t.y)]].cov;k=G.t-t.lf<1.5?1.15:t.mv?.95:cv>.4||t.pose===2?(t.q.k==='snp'?.35:.62):.85}else k=G.t-t.lf<2?1.2:1;if(d>b*k)return;const c=R0()<.5?e:o;if(d>45&&los(c.x,c.y,t.x,t.y)<.08)return;t.seen[side]=G.t;G.known[side].set(t.q.id,{x:t.x,y:t.y,t:G.t,q:t.q})};
 for(const t of G.men)f(t);for(const t of G.vs)f(t,1);
 for(const c of G.mines.keys())if(G.mines.get(c)===E&&q.s.eng&&hyp(cx(c)-e.x,cy(c)-e.y)<70)G.mk.add(c)}
const vis=(t,s)=>!t.dead&&t.seen[s]>G.t-1.6;

/* người lính suy nghĩ */
function think(m){const q=m.q,t=G.t,side=m.side;m.tT=rr(.3,.55);
 if(air(m))return;
 // ném trả, né lựu đạn
 for(const g of G.pr)if(g.k==='g'&&g.land&&!g.bk&&!g.at&&hyp(g.x-m.x,g.y-m.y)<20&&R0()<.3&&g.by&&g.t<g.du+g.fu*.6){g.bk=1;g.land=0;const a=Math.atan2(g.sy-m.y,g.sx-m.x),d=Math.min(110,hyp(g.sx-m.x,g.sy-m.y));g.sx=m.x;g.sy=m.y;g.tx=m.x+Math.cos(a)*d+gau()*16;g.ty=m.y+Math.sin(a)*d+gau()*16;g.t=0;g.du=.5+d/170;g.fu=.35;g.side=side;g.by=m;say(m,'Throw it back!',1);return}
 for(const g of G.pr)if(g.k==='g'&&g.land&&hyp(g.x-m.x,g.y-m.y)<42&&R0()<.65){const a=Math.atan2(m.y-g.y,m.x-g.x),c=cover(m,m.x+Math.cos(a)*55,m.y+Math.sin(a)*55,1,a+Math.PI);if(c){go(m,c[0],c[1],1);say(m,'Grenade!',.6);m.dg=t+1.6;return}}
 for(const v of G.vs)if(!v.dead&&v.side!==side&&v.sp>5&&!v.d.logi&&hyp(v.x-m.x,v.y-m.y)<34){const a=v.a+(R0()<.5?1.6:-1.6),c=cover(m,m.x+Math.cos(a)*45,m.y+Math.sin(a)*45,1,a+Math.PI);if(c){go(m,c[0],c[1],1);m.dg=t+1.5;return}}
 if(m.aid){const p=m.aid;if(p.dead||!p.down||m.sp>.8){m.aid=null}else{const d=hyp(p.x-m.x,p.y-m.y);if(m.dr){if(!m.path&&!m.pq)m.dr=null;return}if(d<16&&!p.drg&&t-m.tk<9&&prot(p.x,p.y,m.thr)<.45){p.drg=1;const c=cover(m,p.x,p.y,4,m.thr,.3);if(c&&c[2]>.5){m.dr=p;go(m,c[0],c[1],1);say(m,'Drag him to cover!',.9);return}}if(d<16){m.path=null;m.pose=1;p.ai=(p.ai||0)+(q.s.med?.42:.16)*(m.tT/.42);if(p.ai>1.6){p.down=0;p.hp=q.s.med?60:35;p.ai=0;p.sp=.3;p.sx=p.x;p.sy=p.y;if(p.q.ord==='adv'||p.q.ord==='run')slot(p);m.aid=null;say(m,'You’re OK, get up!',.6);G.st[side].h++}}else if(!m.path&&!m.pq)go(m,p.x,p.y,1);return}}
 // chọn mục tiêu
 const wp=m.w;let b=null,bs=-1e9;
 const ar=wp.at||(wp.pen>15&&wp.k==='b'),fo=q.foc,smk=wp.k==='m';
 if(wp.k==='m'){let c=0;for(const e of G.men){if(e.side===side||e.dead||e.down||!vis(e,side))continue;const d=hyp(e.x-m.x,e.y-m.y);if(d>wp.rng||d<wp.min)continue;let n=0;for(const f of G.men)if(f.side!==side&&!f.dead&&vis(f,side)&&Math.abs(f.x-e.x)<45&&Math.abs(f.y-e.y)<45)n++;for(const f of G.men)if(f.side===side&&!f.dead&&hyp(f.x-e.x,f.y-e.y)<60)n-=3;const s=n+R0()+(fo===e.q?4:0);if(n>0&&s>bs){bs=s;b=e}if(++c>14)break}}
 else{const cand=[];if(!wp.at||!G.vs.some(v=>v.side!==side&&vis(v,side)&&hyp(v.x-m.x,v.y-m.y)<wp.rng))for(const e of G.men){if(e.side===side||e.dead||e.down||!vis(e,side))continue;const d=hyp(e.x-m.x,e.y-m.y);if(d>wp.rng*1.03)continue;if(wp.at&&d>150)continue;cand.push([e,140-d*.4+(e.mv?14:0)+(e.w.b>5?22:0)+(e.q.k==='mor'||e.q.k==='at'?8:0)-prot(e.x,e.y,Math.atan2(m.y-e.y,m.x-e.x))*45+(fo===e.q?60:0)+(m.tgt===e?18:0)+(wp.set&&wp.rng>430&&e.w.b>5?30:0)+R0()*12])}
  for(const v of G.vs){if(v.side===side||!vis(v,side))continue;const d=hyp(v.x-m.x,v.y-m.y);if(d>wp.rng)continue;const a=Math.atan2(v.y-m.y,v.x-m.x),r=armor(v,a,wp.pen,d,wp);if(r.pp<r.eff*.8&&!(ar&&fo===v.q))continue;cand.push([v,(ar?260:v.d.ar[0]<10?60:20)-d*.4+(fo===v.q?60:0)])}
  cand.sort((a,b)=>b[1]-a[1]);for(let i=0;i<Math.min(4,cand.length);i++){const e=cand[i][0];if(los(m.x,m.y,e.x,e.y)>.08){b=e;break}}}
 if(b!==m.tgt){m.tgt=b;if(b)m.cd=Math.max(m.cd,rr(.15,.7)/m.sk)}
 if(b){m.thr=Math.atan2(b.y-m.y,b.x-m.x);q.ct=t;m.tk=t}else if(t-m.tk<2)q.ct=t;
 // lựu đạn
 if(b&&!b.veh&&m.gr>0&&m.sp<.6&&t>(q.gT||0)){const d=hyp(b.x-m.x,b.y-m.y);if(d<(q.s.ast?125:100)&&d>32&&(prot(b.x,b.y,Math.atan2(m.y-b.y,m.x-b.x))>.35||R0()<.12)&&!G.men.some(f=>f.side===side&&!f.dead&&hyp(f.x-b.x,f.y-b.y)<34)){m.gr--;q.gT=t+rr(2.2,4.5);say(m,'Throwing grenade!',.4);G.pr.push({k:'g',sx:m.x,sy:m.y,x:m.x,y:m.y,tx:b.x+gau()*12,ty:b.y+gau()*12,t:0,du:.5+d/170,h:34,fu:rr(.7,1.3),side,w:{r:34,dmg:105},by:m})}}
 if(b&&b.veh&&b.d.ar[2]<90&&m.gr>1&&t>(q.gT||0)&&hyp(b.x-m.x,b.y-m.y)<46){m.gr-=2;q.gT=t+3;say(m,'Satchel charge!',.9);G.pr.push({k:'g',sx:m.x,sy:m.y,x:m.x,y:m.y,tx:b.x,ty:b.y,t:0,du:.4,h:16,fu:.9,at:b,side,w:{r:30,dmg:120},by:m})}
 // tư thế
 const mov=m.path&&canMove(m),p=prot(m.x,m.y,m.thr);m.pose=mov?(m.sp>.55?1:0):m.sp>.7?2:t-m.tk<6||q.ct>t-6?(p>.6?1:p>.3?1:2):(m.still>4?1:0);if(q.k==='snp'&&!mov)m.pose=2;
 if(m.sp>.85&&R0()<.04)say(m,pick(['We’re pinned!','Get down!','Cover me!']),.8);
 // tự tìm chỗ nấp khi đang giữ vị trí
 if(!m.path&&!m.pq&&(q.ord==='hold')&&t-m.tk<3&&p<.35&&t>(m.cT||0)){m.cT=t+rr(3,6);const c=cover(m,m.x,m.y,4,m.thr,.35);if(c&&c[2]>p+.2)go(m,c[0],c[1])}
 // tự đào công sự
 if(!m.path&&m.still>18&&q.ord==='hold'&&G.ty[ci(m.x,m.y)]===GR&&p<.3&&G.gn[ci(m.x,m.y)]!==1&&t-m.tk>4&&R0()<.05)setC(ci(m.x,m.y),CRA);
 // cứu đồng đội
 if(m.sp<.5&&!m.path){const R=q.s.med?190:55;if(q.s.med||(!b&&t-m.tk>5)){let bd=R,z=null;for(const f of G.men)if(f.side===side&&f.down&&!f.dead&&(!f.hel||f.hel.dead||f.hel.aid!==f)){const d=hyp(f.x-m.x,f.y-m.y);if(d<bd){bd=d;z=f}}if(z){m.aid=z;z.hel=m}}}
 // nhặt đạn
 if(m.w.k==='b'&&m.res<m.w.mag&&!m.path){const i=G.loot.findIndex(l=>hyp(l.x-m.x,l.y-m.y)<70);if(i>=0){const l=G.loot[i];if(hyp(l.x-m.x,l.y-m.y)<18){m.res+=m.w.mag*2;if(--l.n<=0)G.loot.splice(i,1);say(m,'Picked up ammo',.5)}else if(m.sp<.5)go(m,l.x,l.y,1)}}}
function slot(m){go(m,m.sx,m.sy)}
function canMove(m){const q=m.q;if(m.sp>.9)return false;if(m.dg>G.t||m.aid||m.tmp)return true;if(q.ord==='adv'&&G.t-q.ct<3.5&&!q.foc_)return (q.m.indexOf(m)&1)===q.bg;return true}

/* lính nghe thấy drone, trực thăng: bắn hạ hoặc nằm xuống */
function air(m){if(m.w.k!=='b'||m.mag<1)return false;for(const d of G.dr){if(d.side===m.side)continue;const q=hyp(d.x-m.x,d.y-m.y);if(q>170)continue;m.a+=adf(m.a,Math.atan2(d.y-m.y,d.x-m.x))*.7;if(q<48){m.pose=2;m.sp=Math.max(m.sp,.6);say(m,'Drone! Get down!',.6)}else if(R0()<.2)say(m,'Drone! Shoot it down!',1);aa(m,d.x,d.y);d.hp=(d.hp??3)-(R0()<(m.w.b>1?.16:.07)?1:0);if(d.hp<=0)d.dn=1;return true}
 if(!m.tgt)for(const p of G.pl){if(!p.heli||p.side===m.side)continue;const q=hyp(p.x-m.x,p.y-m.y);if(q>270)continue;aa(m,p.x,p.y);p.hp=(p.hp??100)-(m.w.b>5?.8:.25)*(m.w.pen>15?4:1);return false}return false}
function aa(m,x,y){const a=Math.atan2(y-m.y,x-m.x)+gau()*.08;m.mag--;m.lf=G.t;G.fx.push({k:'aa',x:m.x+Math.cos(a)*9,y:m.y+Math.sin(a)*9,vx:Math.cos(a)*520,vy:Math.sin(a)*520,t:0,l:.32});G.fx.push({k:'mz',x:m.x+Math.cos(a)*9,y:m.y+Math.sin(a)*9,a,r:7,t:0,l:.06,o:m});snd(m.w.id,m.x,m.y,m)}
function manTick(m,dt){if(m.dead)return;const t=G.t;if(m.rp){if(t<m.rp+1.7)return;m.rp=0;slot(m)}
 if(m.down){m.bl-=dt*(m.ai?.2:1);m.pose=2;if(m.bl<=0)die(m,null);return}
 if(m.ctl){ctlTick(m,dt);return}if(m.net){m.sp=Math.max(0,m.sp-dt*.5);m.path=null;m.tgt=null;if(t-m.tk>5)m.hp=Math.min(100,m.hp+dt*12);if(t-m.nt>4){m.net=0;m.q.pl=0}return}
 m.sp=Math.max(0,m.sp-dt*(t-m.tk>1.5?.24:.1));m.cd-=dt;if((m.tT-=dt)<=0)think(m);
 let mv=0;if(m.path){if(canMove(m)){const p=m.path[0],dx=p[0]-m.x,dy=p[1]-m.y,d=hyp(dx,dy);const c=ci(m.x,m.y),k=mI[c]||1.2,pinned=t-m.q.ct<4;let v=(pinned||m.q.ord==='run'||m.q.ord==='ret'||m.dg>t?46:31)*(1-m.sp*.45)/Math.max(.8,k)*(m.w.set||m.w.k==='m'?.78:1);const s=v*dt;if(d<=s+2){m.path.shift();if(!m.path.length){m.path=null;if(m.tmp)m.tmp=false}}else{m.x+=dx/d*s;m.y+=dy/d*s;const A=Math.atan2(dy,dx);if(!m.tgt||pinned&&m.q.ord!=='adv')m.a+=adf(m.a,A)*Math.min(1,dt*9);m.wk+=s}mv=1;const cc=ci(m.x,m.y);if(!mI[cc]&&mI[c]){m.x-=dx/d*s;m.y-=dy/d*s;m.path=null;if(!m.pq){m.pq=1;G.pq.push(m)}}
   if(G.mines.size&&G.mines.has(cc)&&G.mines.get(cc)!==m.side){if(m.q.s.eng){G.mines.delete(cc)}else{G.mines.delete(cc);boom(m.x,m.y,30,120,1-m.side)}}}}
 if(m.dr){const p=m.dr;if(p.dead||!p.down||(!m.path&&!m.pq))m.dr=null;else{const d=hyp(p.x-m.x,p.y-m.y);if(d>8){p.x+=(m.x-p.x)/d*(d-8);p.y+=(m.y-p.y)/d*(d-8)}}}
 if(mv&&typeof bakeFoot==='function'&&(m.ft=(m.ft||0)+dt)>.34){m.ft=0;bakeFoot(m)}
 m.mv=mv;m.still=mv?0:m.still+dt;
 const w=m.w;if(m.rl>0){m.rl-=dt;if(m.rl<=0){const n=Math.min(w.mag,m.res);m.mag=n;m.res-=n}return}
 if(m.mag<=0){if(m.res>0){m.rl=w.rl*rr(.9,1.2);snd('re:'+w.id,m.x,m.y,m);say(m,'Reloading!',.12)}else if(m.w.k!=='m'&&R0()<.002)say(m,'Out of ammo!',1);return}
 const g=m.tgt;if(g&&!m.aid&&m.dg>t!==true){if(g.dead||g.down){m.tgt=null;return}const A=Math.atan2(g.y-m.y,g.x-m.x);m.a+=adf(m.a,A)*Math.min(1,dt*10);
  if(m.cd<=0&&m.sp<.88&&Math.abs(adf(m.a,A))<.3&&vis(g,m.side)&&(!w.set||m.still>w.set)&&!(mv&&w.k!=='b')){const hot=m.sp>.5?1.6:1;m.cd=w.d*rr(.8,1.35)*hot*(hyp(g.x-m.x,g.y-m.y)>w.rng*.75?1.25:1);if(w.k==='b')burst(m,w,A,g.x,g.y);else{m.mag--;const e=w.a*(1+m.sp*2)/m.sk;shoot(m,w,A+gau()*(e||0)*(w.k==='m'?0:1),g,g.x,g.y,m.x+Math.cos(A)*10,m.y+Math.sin(A)*10);if(w.k==='s')m.cd=w.d}}}}
function fireQ(){const L=G.q;for(let i=L.length-1;i>=0;i--){const e=L[i];if(e.t>G.t)continue;L.splice(i,1);const m=e.m;if(m.dead||m.down)continue;const g=e.tg||{x:e.tx,y:e.ty},A=Math.atan2(g.y-m.y,g.x-m.x);const err=e.w.a*(1+(m.sp||0)*2.2)*(m.mv?2:1)*(m.pose===2?.75:m.pose===1?.88:1)/(m.sk||1);const mx=m.x+Math.cos(A)*(e.o||11),my=m.y+Math.sin(A)*(e.o||11);shoot(m,e.w,A+gau()*err,g,g.x,g.y,mx,my)}}

/* đạn bay */
function projs(dt){const P=G.pr,B=new Map();for(const m of G.men)if(!m.dead){const k=(m.y/64|0)*99+(m.x/64|0);let a=B.get(k);if(!a)B.set(k,a=[]);a.push(m)}
 for(let i=P.length-1;i>=0;i--){const p=P[i];let end=false;
  if(p.k==='b'||p.k==='s'){if(p.tg&&!p.tg.dead){const A=Math.atan2(p.tg.y-p.y,p.tg.x-p.x);p.vx=Math.cos(A)*p.w.v;p.vy=Math.sin(A)*p.w.v}
   const s=p.w.v*dt,n=Math.max(1,Math.ceil(s/9)),dx=p.vx*dt/n,dy=p.vy*dt/n,A=Math.atan2(p.vy,p.vx);
   for(let j=0;j<n&&!end;j++){p.x+=dx;p.y+=dy;p.l-=s/n;const fr=hyp(p.x-p.x0,p.y-p.y0);if(p.x<0||p.y<0||p.x>W||p.y>H){end=true;break}
    const c=ci(p.x,p.y);if(c!==p.c){p.c=c;const f=C[G.ty[c]];if(f.bul&&fr>26&&!p.tg&&!(p.air&&p.l>25)&&R0()<f.bul*(p.k==='s'?(f.bul>.9?1:.3):1)){end=true;if(p.k==='b'){if(C[G.ty[c]].hp){G.hp[c]-=p.w.dmg*.012;}puff(p.x,p.y,'#9b9183',3,.5)}else expl(p);break}}
    if(p.k==='b'){const X=p.x/64|0,Y=p.y/64|0;for(let u=-1;u<2&&!end;u++)for(let v=-1;v<2&&!end;v++){const L=B.get((Y+v)*99+X+u);if(L)for(const m of L){if(m.side===p.side||m.dead)continue;const d=hyp(m.x-p.x,m.y-p.y);if(d<26&&p.nm!==m.id){p.nm=m.id;m.sp=Math.min(1,m.sp+(p.w.b>5?.085:.07)*(1-C[G.ty[ci(m.x,m.y)]].cov*.3));m.tk=G.t;if(!m.tgt)m.thr=A+Math.PI}if(d<(m.pose===2?3.6:m.pose?4.8:6.4)){if(p.hm===m.id)continue;p.hm=m.id;if(m.down&&R0()<.8)continue;const pr=prot(m.x,m.y,A+Math.PI);if(R0()<pr*(m.pose?1:.75)){puff(p.x,p.y,G.dirt,3,.4);if(pr>.6){end=true;break}continue}hurt(m,p.w.dmg*rr(.7,1.15)*(1-.25*fr/p.w.rng),A,p.by);end=true;break}}}
     if(!end)for(const v of G.vs)if(v.side!==p.side&&!v.dead&&hyp(v.x-p.x,v.y-p.y)<v.d.B*.62){hitV(v,A,p.w,fr,p.by);end=true;break}}
    else for(const v of G.vs)if(v.side!==p.side&&!v.dead&&hyp(v.x-p.x,v.y-p.y)<v.d.B*.62+3){const ok=hitV(v,A,p.w,fr,p.by);boom(p.x,p.y,(p.w.r||18)*.6,p.w.dmg*.35,-1,{nc:1});end=true;break}
    if(!end&&p.l<=0){end=true;if(p.k==='s')expl(p);else if(R0()<.4)puff(p.x,p.y,G.dirt,3,.5)}}
   if(p.k==='s'&&p.ro&&!end)puff(p.x,p.y,'#b7b0a4',4,.9)}
  else if(p.k==='m'||p.k==='g'){p.t+=dt;const f=Math.min(1,p.t/p.du);p.x=p.sx+(p.tx-p.sx)*f;p.y=p.sy+(p.ty-p.sy)*f;p.z=p.h*4*f*(1-f);if(f>=1){if(p.k==='g'){p.land=1;if(p.at&&!p.at.dead){p.x=p.at.x;p.y=p.at.y}if(p.t>p.du+p.fu){end=true;if(p.at&&!p.at.dead&&hyp(p.at.x-p.x,p.at.y-p.y)<20)hitV(p.at,p.at.a,{k:'s',pen:70,dmg:130,rng:99,at:1},0,p.by);boom(p.x,p.y,p.w.r,p.w.dmg,p.side,{nc:1})}}else{end=true;expl(p)}}}
  if(end){P[i]=P[P.length-1];P.pop()}}}
function expl(p){boom(p.x,p.y,p.w.r||20,p.w.dmg,p.side,{pm:p.w.pen>50&&p.k==='s'?1:1})}

/* xe */
function vTick(v,dt){if(v.dead)return;const d=v.d,t=G.t,q=v.q;v.rl-=dt;v.mrl-=dt;if(v.trk>0){v.trk-=dt;if(v.trk<0)v.trk=0}
 if(v.ctl){v.tgt=null}else if((v.tT-=dt)<=0){v.tT=.4;vThink(v)}
 let want=0,rev=false;if(v.ctl){const I=FP.in;v.path=null;q.ord='hold';if(!v.trk){want=Math.min(1,Math.abs(I.f)+(Math.abs(I.s)>.3?.12:0));rev=I.f<-.1;v.a+=I.s*d.tr*dt*(rev?-1:1)}}else if(v.path&&!v.trk){const p=v.path[0],dx=p[0]-v.x,dy=p[1]-v.y,ds=hyp(dx,dy);let A=Math.atan2(dy,dx),df=adf(v.a,A);
  if((q.ord==='ret'||v.bk)&&Math.abs(df)>1.9&&!d.logi){rev=true;df=adf(v.a,A+Math.PI)}
  const last=v.path.length===1;if(ds<(last?7:15)){v.path.shift();if(!v.path.length){v.path=null;if(q.ord==='adv'||q.ord==='run'||q.ord==='ret')q.ord='hold';v.bk=0}}
  else{v.a+=cl(df,-d.tr*dt,d.tr*dt);if(Math.abs(df)<.55)want=1;else if(Math.abs(df)<1.1)want=.3;if(v.tgt&&d.gun&&q.ord==='adv'&&!v.bk)want*=v.tgt.veh?0:.4}}
 else if(v.fa!=null&&!v.path){v.a+=cl(adf(v.a,v.fa),-d.tr*dt*.7,d.tr*dt*.7)}
 for(const o of G.vs)if(o!==v&&!o.dead){const D=hyp(o.x-v.x,o.y-v.y);if(D<(d.L+o.d.L)*.42&&D>0){const f=(1-D/((d.L+o.d.L)*.42))*20*dt;const nx=v.x+(v.x-o.x)/D*f,ny=v.y+(v.y-o.y)/D*f;if(mV[ci(nx,ny)]){v.x=nx;v.y=ny}if(want&&Math.abs(adf(v.a,Math.atan2(o.y-v.y,o.x-v.x)))<.7&&v.id>o.id)want*=.15}}
 const c=ci(v.x,v.y),k=mV[c]||2,tv=want*d.spd*(rev?.55:1)/Math.max(.62,Math.min(k,2.2));v.sp+=cl(tv-v.sp,-60*dt,d.spd*.7*dt);
 if(v.sp>.5){const s=v.sp*dt*(rev?-1:1),nx=v.x+Math.cos(v.a)*s,ny=v.y+Math.sin(v.a)*s,nc=ci(nx,ny);if(mV[nc]){v.x=nx;v.y=ny}else{v.sp=0;v.stk=(v.stk||0)+1;if(v.stk>25){v.stk=0;if(mV[c]){v.x+=(cx(c)-v.x)*.5;v.y+=(cy(c)-v.y)*.5}vgo(v,v.gx,v.gy)}}
  v.wk+=Math.abs(s);if(nc!==c){const ty=G.ty[nc];if(ty===LOW){setC(nc,RUB);snd('rub',v.x,v.y)}if(ty===WIRE||ty===BAG||ty===HEDGE||ty===STUMP||(ty===TREE&&d.ar[0]>10))setC(nc,GR);if(ty===TREE)snd('wood',v.x,v.y);if(G.mines.has(nc)&&G.mines.get(nc)!==v.side){G.mines.delete(nc);boom(v.x,v.y,34,60,1-v.side);v.hp-=d.ar[0]>50?70:110;v.trk=22;fl(v,'Hit a mine!');if(v.hp<=0)killV(v,{side:1-v.side})}}
  if(typeof bakeTrack==='function'&&(v.tkD=(v.tkD||0)+Math.abs(s))>5){v.tkD=0;bakeTrack(v)}
  if(R0()<.09&&!d.f)puff(v.x-Math.cos(v.a)*d.L*.5,v.y-Math.sin(v.a)*d.L*.5,G.dirt,6,1.1);
  if(!d.logi&&!d.f)for(const m of G.men)if(m.side!==v.side&&!m.dead&&hyp(m.x-v.x,m.y-v.y)<d.B*.45&&R0()<.1)hurt(m,120,v.a,v)}
 if(v.hp<d.hp*.35&&R0()<dt*4)puff(v.x,v.y,'#2e2b28',8,1.8);
 const g=v.tgt;if(g&&!g.dead){const A=Math.atan2(g.y-v.y,g.x-v.x),tur=d.st==='tank'||d.st==='mbt'||d.st==='ifv'||d.st==='car'||d.st==='small';
  if(tur)v.ta+=cl(adf(v.ta,A),-1.5*dt,1.5*dt);else if(d.f){if(!v.path){v.a+=cl(adf(v.a,A),-.9*dt,.9*dt)}v.ta=v.a}else{const l=d.st==='rhomb'?2.2:d.st==='half'?3.2:.9;v.ta=v.a+cl(adf(v.a,A),-l,l);if(!v.path&&d.gun)v.a+=cl(adf(v.a,A),-d.tr*dt,d.tr*dt)}
  const al=Math.abs(adf(v.ta,A)),D=hyp(g.x-v.x,g.y-v.y);
  if(d.gun&&v.rl<=0&&v.am>0&&al<.06&&vis(g,v.side)&&(g.veh||v.mrl>-9)){const w=WP[d.gun],use=g.veh||D>60;if(use&&D<w.rng&&!(d.f&&(v.path||v.sp>1))){v.am--;v.rl=w.d*rr(.9,1.2);const e=w.a*(v.sp>4?2.6:1);shoot(v,w,A+gau()*e,g,g.x+gau()*8,g.y+gau()*8,v.x+Math.cos(v.ta)*d.L*.7,v.y+Math.sin(v.ta)*d.L*.7);v.rc=1}}
  if(d.mg&&v.mrl<=0&&v.mr>0&&al<.35&&!g.veh){const w=WP[d.mg];if(D<w.rng){v.mrl=w.d*rr(1,1.8);for(let i=0;i<5;i++){v.mr--;G.q.push({t:t+i*.08,m:v,w,tx:g.x,ty:g.y,tg:g,o:14})}}}}
 else if(v.ctl)vctl(v,dt);else if(!v.path||d.logi)v.ta+=adf(v.ta,v.a)*dt;else v.ta+=adf(v.ta,v.a)*dt*1.5;
 v.rc=Math.max(0,(v.rc||0)-dt*4)}
function vThink(v){const d=v.d,q=v.q,side=v.side,t=G.t;if(d.logi)return logi(v);let b=null,bs=-1e9;const w=d.gun?WP[d.gun]:WP[d.mg],cand=[];
 for(const e of G.vs)if(e.side!==side&&vis(e,side)){const D=hyp(e.x-v.x,e.y-v.y);if(D>w.rng)continue;const a=Math.atan2(e.y-v.y,e.x-v.x),r=armor(e,a,w.pen,D,w);cand.push([e,(r.pp>r.eff*.85?300:80)-D*.3+(e.d.gun?40:0)+(q.foc===e.q?100:0)+(v.tgt===e?30:0)])}
 for(const e of G.men)if(e.side!==side&&!e.down&&vis(e,side)){const D=hyp(e.x-v.x,e.y-v.y);if(D<Math.max(w.rng*.85,300))cand.push([e,130-D*.3+(e.w.at?110:0)+(e.w.b>5?20:0)+(q.foc===e.q?100:0)+(v.tgt===e?20:0)])}
 cand.sort((a,b)=>b[1]-a[1]);for(let i=0;i<Math.min(4,cand.length);i++)if(los(v.x,v.y,cand[i][0].x,cand[i][0].y)>.05){b=cand[i][0];break}
 v.tgt=b;if(b)q.ct=t;v.fa=null;if(!v.path){if(b&&b.veh)v.fa=Math.atan2(b.y-v.y,b.x-v.x);else if(v.tk>t-3)v.fa=v.thr}
 // hỏng nặng: thả khói, lùi về sửa
 if(v.hp<d.hp*.38&&!v.fled&&!d.f){v.fled=1;if(v.sm>0){v.sm--;smoke(v.x+Math.cos(v.thr||0)*40,v.y+Math.sin(v.thr||0)*40,55)}if(side===1||G.demo||q.ord!=='hold'){order(q,'ret',G.HQ[side][0]+rr(-60,60),G.HQ[side][1]);fl(v,'Fall back!')}}
 if(q.foc&&(!v.path)&&alive(q.foc)&&q.ord==='hold'&&!v.tgt){const[a,c]=cen(q.foc);if(hyp(a-v.x,c-v.y)<700&&G.known[side].has(q.foc.id))order(q,'adv',a,c,q.foc)}}
/* hậu cần: xe tự tìm đơn vị thiếu đạn */
const fullR=w=>w.mag*(w.k==='m'?1:w.b>5&&w.mag>120?1:4);
function need(q){if(q.v){const v=q.v;return v.d.logi?0:(1-v.am/30)*(v.d.gun?.9:0)+(v.mr<200?.3:0)}let a=0,n=0;for(const m of q.m)if(!m.dead){n++;a+=1-Math.min(1,(m.w.k==='m'?m.mag:m.res)/fullR(m.w))}return n?a/n:0}
function refill(q,mx,side){let u=0;if(q.v){const v=q.v;const k=Math.min(mx/2,30-v.am);if(v.d.gun&&k>0){v.am+=k;u+=k*2}if(v.mr<600){v.mr=600;u+=4}}else for(const m of q.m){if(m.dead||u>=mx)continue;const f=fullR(m.w);if(m.w.k==='m'){if(m.mag<f){u+=(f-m.mag)*1.4;m.mag=f}}else if(m.res<f){u+=(1-m.res/f)*(m.w.k==='m'?26:m.w.k==='s'?12:2.4);m.res=f}m.gr=Math.max(m.gr,q.s.gr??2)}return u}
function logi(v){const q=v.q,S=G.side[v.side],H0=G.HQ[v.side],t=G.t;if(v.conv){if(!v.path&&!v.pq){if(!v.dl){if(hyp(v.x-H0[0],v.y-H0[1])<110){v.dl=1;const k=v.conv;S.sup+=k.sup;S.ammo+=k.ammo;S.fuel+=k.fuel;S.man+=k.man;if(v.side===0&&!G.demo){note('Delivered: +'+k.sup+' supplies, +'+k.ammo+' ammo','g',v.x,v.y)}vgo(v,G.edge[v.side][0],G.edge[v.side][1])}else vgo(v,H0[0]+rr(-40,40),H0[1])}else{v.dead=1;v.gone=1;G.sq.splice(G.sq.indexOf(q),1)}}return}
 if(q.ord!=='hold'&&!q.auto)return;// người chơi đang điều khiển
 if(v.tk>t-2&&v.load<5&&!v.path)return;
 if(v.job){const z=v.job;if(z.q?!alive(z.q):z.dead){v.job=null;return}const[a,b]=z.q?cen(z.q):[z.x,z.y];if(hyp(a-v.x,b-v.y)<62){if(z.q){const u=refill(z.q,v.load,v.side);v.load-=u;G.st[v.side].d+=u;if(u>1)fl(v,'Resupplied')}else{const u=Math.min(v.load,160-z.stock);z.stock+=u;v.load-=u}v.job=null;v.path=null}else if(!v.path&&!v.pq)vgo(v,a,b+(v.side?-30:30));return}
 if(v.load<18){if(hyp(v.x-H0[0],v.y-H0[1])<110){const u=Math.min(S.ammo,v.d.cap-v.load);S.ammo-=u;v.load+=u}else if(!v.path&&!v.pq)vgo(v,H0[0]+rr(-60,60),H0[1]+rr(-15,20));return}
 let b=null,bs=.26;for(const z of G.sq)if(z.side===v.side&&z!==q&&!z.crew&&alive(z)&&!G.vs.some(o=>o!==v&&!o.dead&&o.job&&o.job.q===z)){const s=need(z);if(s>bs){bs=s;b={q:z}}}
 if(!b)for(const e of G.dep)if(e.side===v.side&&e.k==='dep'&&!e.dead&&e.stock<100){b=e;break}
 if(b)v.job=b;else if(!v.path&&!v.pq&&hyp(v.x-H0[0],v.y-H0[1])>120)vgo(v,H0[0]+rr(-60,60),H0[1]+rr(-15,20))}
function smoke(x,y,r){const R=Math.ceil(r/T);for(let i=-R;i<=R;i++)for(let j=-R;j<=R;j++){const X=(x/T|0)+i,Y=(y/T|0)+j;if(X>=0&&Y>=0&&X<GW&&Y<GH&&hyp(i,j)*T<=r)G.smk[Y*GW+X]=1.6}for(let i=0;i<r/5;i++){const a=rr(0,PI2),d=Math.sqrt(R0())*r;puff(x+Math.cos(a)*d,y+Math.sin(a)*d,'#c9c4ba',rr(22,34),rr(12,17),{vx:G.wind[0]*.3,vy:G.wind[1]*.3,big:1})}}

/* tiểu đội */
function sqTick(q){const t=G.t,S=G.side[q.side],n=alive(q),[x,y]=cen(q);spot(q);
 const H0=G.HQ[q.side],hh=hyp(x-H0[0],y-H0[1])<150;let dp=null;if(!hh)dp=G.dep.find(e=>e.side===q.side&&!e.dead&&hyp(e.x-x,e.y-y)<130&&e.k==='dep');
 const hos=hh||G.dep.some(e=>e.side===q.side&&!e.dead&&e.k==='hos'&&hyp(e.x-x,e.y-y)<130);
 if(!q.crew&&(hh||dp)&&t>(q.rT||0)&&!(q.v&&q.v.d.logi)){q.rT=t+2.5;if(need(q)>.12){const st=hh?S.ammo:dp.stock,u=refill(q,Math.min(st,40),q.side);if(hh)S.ammo-=u;else dp.stock-=u}
  if(!q.v&&q.m.length&&t-q.ct>5){const dead=q.m.filter(m=>m.dead);if(q.m.length-dead.length<q.n0&&S.man>0&&S.sup>=8&&t>(q.fT||0)){q.fT=t+4;S.man--;S.sup-=8;const i=q.m.findIndex(m=>m.dead),w=q.s.men[i]||q.s.men[0],m=mkMan(q,w,(hh?H0[0]:dp.x)+rr(-12,12),(hh?H0[1]:dp.y)+rr(-6,12));q.m[i]=m;const p=q.m.find(o=>!o.dead&&o!==m)||m;m.sx=p.sx+rr(-20,20);m.sy=p.sy+rr(-12,12);const c=cover(m,m.sx,m.sy,3,threat(q.side,m.sx,m.sy));if(c){m.sx=c[0];m.sy=c[1]}slot(m)}}
  if(q.v&&hh&&q.v.hp<q.v.d.hp&&S.sup>3&&t-q.ct>5){q.v.hp=Math.min(q.v.d.hp,q.v.hp+q.v.d.hp*.06);S.sup-=3;if(q.v.hp>q.v.d.hp*.8)q.v.fled=0}}
 if(hos&&t-q.ct>4)for(const m of q.m)if(!m.dead){if(m.down){m.down=0;m.hp=40}m.hp=Math.min(100,m.hp+4)}
 if(q.s.med)for(const m of G.men)if(m.side===q.side&&!m.dead&&!m.down&&m.hp<100&&t-m.tk>4&&hyp(m.x-x,m.y-y)<70)m.hp=Math.min(100,m.hp+2.5);
 if(q.s.eng){for(const v of G.vs)if(v.side===q.side&&!v.dead&&(v.hp<v.d.hp*.9||v.trk)&&hyp(v.x-x,v.y-y)<70&&t-q.ct>3&&S.sup>1){v.hp=Math.min(v.d.hp,v.hp+v.d.hp*.025);v.trk=Math.max(0,v.trk-2);S.sup-=.5}for(const m of q.m)if(!m.dead&&!m.down)for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){const c=ci(m.x+i*T,m.y+j*T);if(G.mines.get(c)===1-q.side&&R0()<.35){G.mines.delete(c);G.mk.delete(c);say(m,'Mine cleared!',.8)}if(G.ty[c]===WIRE&&R0()<.3&&(q.ord!=='bld'))setC(c,GR)}}
 if(q.v)return;
 // tinh thần
 let sp=0;for(const m of q.m)if(!m.dead&&!m.down)sp+=m.sp;sp=n?sp/n:1;q.sup=sp;q.mor=cl(q.mor+(sp<.25?1.6:sp>.75?-1.3:.25)+(hh?3:0),0,100);
 if(!q.crew&&!q.brk&&!q.m.some(m=>m.ctl||m.net)&&q.mor<12+(1-n/q.n0)*18&&t-q.born>15){q.brk=1;order(q,'ret',H0[0]+rr(-90,90),H0[1]+rr(-10,30));say(q.m.find(m=>!m.dead)||q.m[0],'Retreat!',1);if(q.side===0&&!G.demo)note(q.s.n+' broke and is falling back','b',x,y)}
 if(q.brk&&hh&&q.mor>65)q.brk=0;
 // nhảy cóc: nửa bắn ghìm, nửa vận động
 if(q.ord==='adv'){const ct=t-q.ct<3.5;if(ct){q.bT-=.5;if(q.bT<=0){q.bT=rr(2.2,3.8);q.bg^=1;q.m.forEach((m,i)=>{if(m.dead||m.down||m.ctl||m.net||m.dg>t||m.aid)return;if((i&1)===q.bg){if(hyp(m.sx-m.x,m.sy-m.y)>14)slot(m)}else{const c=cover(m,m.x,m.y,2,m.thr,.5);if(c&&c[2]>prot(m.x,m.y,m.thr)+.15)go(m,c[0],c[1],1);else m.path=null}});if(n>3)say(q.m.find(m=>!m.dead&&!m.down)||q.m[0],pick(['Covering, move up!','Second team, go!','Suppressing!']),.25)}q.wc=1}else if(q.wc){q.wc=0;for(const m of q.m)if(!m.dead&&!m.down&&hyp(m.sx-m.x,m.sy-m.y)>14)slot(m)}}
 if(q.ord!=='bld'&&q.ord!=='hold'){if(q.m.every(m=>m.dead||m.down||m.ctl||m.net||hyp(m.sx-m.x,m.sy-m.y)<16||(!m.path&&!m.pq&&t-q.ct>6))){q.ord='hold';q.arr=t}}
 if(q.foc&&!alive(q.foc))q.foc=null;if(q.foc&&q.ord==='hold'&&t-q.ct>4&&G.known[q.side].has(q.foc.id)&&!q.s.men.some(w=>WP[w].k==='m')){const k=G.known[q.side].get(q.foc.id),a=Math.atan2(y-k.y,x-k.x);order(q,'adv',k.x+Math.cos(a)*90,k.y+Math.sin(a)*90,q.foc)}
 if(q.crew&&hh){for(const m of q.m)m.dead=m.dead||2;q.gone=1}
 if(q.job)build(q)}
/* công binh xây */
function job(side,k,cells,x,y){const b=BLD[k],S=G.side[side],cost=b.line?cells.length*b.c:b.c;if(S.sup<cost)return'Not enough supplies: need '+cost;let e=null,bd=1e9;const X=x??cx(cells[0]),Y=y??cy(cells[0]);for(const q of G.sq)if(q.side===side&&q.s.eng&&alive(q)&&!q.brk){const[a,c]=cen(q),d=hyp(a-X,c-Y)+(q.job?600:0)-(q===G.sel1?900:0);if(d<bd){bd=d;e=q}}if(!e)return'You need engineers';S.sup-=cost;const J={k,cells:cells||[],i:0,p:0,x:X,y:Y,side};G.jobs.push(J);(e.jq=e.jq||[]).push(J);if(!e.job)nextJob(e);return null}
function nextJob(q){q.job=(q.jq||[]).shift()||null;if(q.job)order(q,'bld',q.job.x,q.job.y);else order(q,'hold',...cen(q))}
function build(q){const J=q.job,b=BLD[J.k];if(q.ord!=='bld')return;const tx=b.line?cx(J.cells[J.i]):J.x,ty=b.line?cy(J.cells[J.i]):J.y;const near=q.m.filter(m=>!m.dead&&!m.down&&hyp(m.x-tx,m.y-ty)<62).length;if(!near){if(q.m.every(m=>!m.path&&!m.pq))order(q,'bld',tx,ty);return}
 J.p+=.5*near/4;if(R0()<.5)puff(tx,ty,G.dirt,4,.6);if(J.p<b.t)return;J.p=0;
 if(b.line){const c=J.cells[J.i],o=G.ty[c];if(J.k==='mine'){if(mI[c])G.mines.set(c,q.side)}else if([GR,CRA,STUMP,HEDGE,WIRE,BAG,TREE].includes(o))setC(c,{trench:TRE,bag:BAG,wire:WIRE,hog:HOG}[J.k]);J.i++;if(J.i<J.cells.length){const c=J.cells[J.i];if(!near||hyp(cx(c)-q.ox,cy(c)-q.oy)>45){order(q,'bld',cx(c),cy(c))}return}}
 else if(J.k==='bunk'){const X=J.x/T|0,Y=J.y/T|0,B={x:X-2,y:Y-2,w:5,h:4,roof:true,bun:1,col:'#777468',n0:0,c:[]};G.blds.push(B);for(let i=0;i<5;i++)for(let j=0;j<4;j++){const c=(Y-2+j)*GW+X-2+i,e=!i||!j||i===4||j===3;const back=q.side?0:3;let t=!e?FLR:(j===back&&i===2)?FLR:((i+j)%2&&!((i===0||i===4)&&(j===0||j===3)))?EMB:BUN;setC(c,t);if(e&&t!==FLR){B.n0++;B.c.push(c)}}for(const m of G.men)if(!m.dead&&!mI[ci(m.x,m.y)]){const f=nearFree(ci(m.x,m.y),mI);if(f>=0){m.x=cx(f);m.y=cy(f)}}}
 else{G.dep.push({k:J.k,x:J.x,y:J.y,side:q.side,hp:140,stock:J.k==='dep'?60:0})}
 G.jobs.splice(G.jobs.indexOf(J),1);if(q.side===0&&!G.demo)note(b.n+' completed','g',J.x,J.y);nextJob(q)}

/* yểm trợ */
function support(side,k,x,y){const S=G.side[side],s=SUP[k];if(S.ammo<s.cost||(S.cds[k]||0)>G.t||S.man<(s.man||0))return false;S.ammo-=s.cost;S.man-=s.man||0;S.cds[k]=G.t+s.cd;const sh=(t,X,Y,w)=>G.ev.push({t:G.t+t,f:()=>G.pr.push({k:'m',sx:X+rr(-60,60),sy:side?-200:H+200,x:0,y:0,tx:X,ty:Y,t:0,du:1.3,h:420,side,w,by:{side,sp:0}})});
 if(k==='h6')snd('salvo',x,side?-100:H+100);
 const A={r:52,dmg:140,pen:15,k:'m'};if(side===1&&!G.demo&&k!=='smoke'&&k!=='fpv')note('Incoming artillery! Take cover!','b',x,y);
 if(k==='barr')for(let i=0;i<14;i++){const a=rr(0,PI2),d=Math.sqrt(R0())*s.r;sh(3+i*.55+rr(0,.4),x+Math.cos(a)*d,y+Math.sin(a)*d,A)}
 if(k==='h6')for(let i=0;i<20;i++){const a=rr(0,PI2),d=Math.sqrt(R0())*s.r;sh(3+i*.17,x+Math.cos(a)*d,y+Math.sin(a)*d,{...A,r:44,dmg:110})}
 if(k==='creep'){const dy=side?1:-1;for(let r=0;r<7;r++)for(let i=0;i<5;i++)sh(3+r*3.2+rr(0,.9),x+(i-2)*66+rr(-22,22),y+dy*r*48+rr(-14,14),A)}
 if(k==='smoke')for(let i=0;i<4;i++)G.ev.push({t:G.t+1.5+i*.3,f:()=>smoke(x+(i-1.5)*62,y+rr(-12,12),52)});
 if(k==='recon')G.rec.push({side,x,y,r:s.r,t0:G.t,t:G.t+20});
 if(k==='air'){const dy=side?1:-1;G.pl.push({x:x-90*0,y:y-dy*900,vy:dy*330,t:0,side,tx:x,ty:y});for(let i=0;i<6;i++)G.ev.push({t:G.t+2.5+i*.17,f:()=>boom(x+rr(-22,22),y+dy*(i-2.5)*46,66,190,side,{pm:1.9})})}
 if(k==='b52'){const n=22;if(side===0&&!G.demo)note('B-52s inbound, keep your distance!','g',x,y);for(let i=0;i<n;i++)G.ev.push({t:G.t+7+i*.13,f:()=>{const t=i/(n-1)-.5;boom(x+t*560+rr(-26,26),y+t*170+rr(-60,60),62,185,-1,{pm:1.5,q:i%2})}})}
 if(k==='drop')G.pl.push({heli:1,drop:1,x:G.HQ[side][0],y:G.HQ[side][1],h:88,a:front(side),t:0,side,tx:x,ty:y,cd:1});
 if(k==='msl'){if(side===0&&!G.demo)note('Missile launched','g',x,y);G.pl.push({msl:1,x,y,t:0,side});G.ev.push({t:G.t+6,f:()=>{boom(x,y,125,520,side,{pm:2});for(let i=0;i<9;i++)G.ev.push({t:G.t+rr(.15,1.1),f:()=>boom(x+rr(-110,110),y+rr(-110,110),30,50,-1)});if(typeof cam!=='undefined')cam.sh=16}})}
 if(k==='heli'){G.pl.push({heli:1,x:G.HQ[side][0],y:G.HQ[side][1],h:120,a:front(side),t:0,side,tx:x,ty:y,cd:1})}
 if(k==='fpv'){let b=null,bd=s.r*2.2;for(const v of G.vs)if(v.side!==side&&vis(v,side)){const d=hyp(v.x-x,v.y-y);if(d<bd){bd=d;b=v}}if(!b)for(const m of G.men)if(m.side!==side&&vis(m,side)){const d=hyp(m.x-x,m.y-y);if(d<bd){bd=d;b=m}}if(side===1&&!G.demo)note('Enemy drone! Take cover!','b',x,y);G.dr.push({x:G.HQ[side][0],y:G.HQ[side][1],side,b,tx:x,ty:y})}
 return true}
function drones(dt){for(let i=G.dr.length-1;i>=0;i--){const d=G.dr[i],X=d.b&&!d.b.dead?d.b.x:d.tx,Y=d.b&&!d.b.dead?d.b.y:d.ty,D=hyp(X-d.x,Y-d.y);d.a=Math.atan2(Y-d.y,X-d.x);d.x+=Math.cos(d.a)*300*dt;d.y+=Math.sin(d.a)*300*dt;if(d.dn){G.dr.splice(i,1);boom(d.x,d.y,16,25,-1,{nc:1});fl({x:d.x,y:d.y,side:0},'Drone down!');continue}if(D<8){G.dr.splice(i,1);if(d.b&&d.b.veh&&!d.b.dead)hitV(d.b,d.b.a,{k:'s',pen:300,dmg:190,rng:99,at:1,top:1},0,{side:d.side});boom(X,Y,30,110,d.side,{nc:1})}}
 for(let i=G.pl.length-1;i>=0;i--){const p=G.pl[i];if(p.msl){if((p.t+=dt)>6.05)G.pl.splice(i,1);continue}if(p.heli){p.drop?hdrop(p,dt):heli(p,dt);if((p.hp??100)<=0){G.pl.splice(i,1);boom(p.x,p.y,56,120,-1);note(p.side?'Enemy helicopter shot down!':'Our helicopter was shot down',p.side?'g':'b',p.x,p.y);continue}if(p.t>(p.drop?40:26))G.pl.splice(i,1);continue}p.y+=p.vy*dt;p.t+=dt;if(p.t>7)G.pl.splice(i,1)}
 for(let i=G.rec.length-1;i>=0;i--){const r=G.rec[i];if(G.t>r.t){G.rec.splice(i,1);continue}if(G.t>r.t0+2){for(const e of[...G.men,...G.vs])if(e.side!==r.side&&!e.dead&&hyp(e.x-r.x,e.y-r.y)<r.r){const c=ci(e.x,e.y),in_=G.ty[c]===FLR&&G.blds.some(b=>b.roof&&e.x>b.x*T&&e.x<(b.x+b.w)*T&&e.y>b.y*T&&e.y<(b.y+b.h)*T);if(!in_){e.seen[r.side]=G.t;G.known[r.side].set(e.q.id,{x:e.x,y:e.y,t:G.t,q:e.q})}}}}}

/* đổ quân: bay tới, treo tại chỗ, thả dây rồi quay về */
function hdrop(p,dt){p.t+=dt;const S=p.side,back=p.ho&&p.t>p.ho+7,gx=back?G.HQ[S][0]:p.tx,gy=back?G.HQ[S][1]:p.ty,d=hyp(gx-p.x,gy-p.y),v=Math.min(190,d*1.5+8);if(d>3){p.x+=(gx-p.x)/d*v*dt;p.y+=(gy-p.y)/d*v*dt;p.a+=cl(adf(p.a,Math.atan2(gy-p.y,gx-p.x)),-1.4*dt,1.4*dt)*(d>40?1:0)}p.v=v;if(back&&d<30)p.t=99;if(!p.ho&&d<7){p.ho=p.t;const q=spawn(S,'ast',p.tx,p.ty);if(q){q.m.forEach((m,i)=>{m.x=p.tx+(i%2?11:-11)+rr(-2,2);m.y=p.ty+rr(-5,5);m.path=null;m.rp=G.t+.7+i*.75});if(!G.demo&&S===0&&typeof onNew==='function')onNew(q)}}
 if(p.ho&&!back&&R0()<dt*22)puff(p.x+rr(-60,60),p.y+rr(-60,60),G.dirt,9,1.6,{a:.35,h:2,vh:4,gr:2.4})}
/* trực thăng: lượn quanh vùng chọn, bắn pháo 30 mm và rocket */
function heli(p,dt){p.t+=dt;const S=p.side,out=p.t>19,gx=out?G.HQ[S][0]:p.tx+Math.cos(p.t*.42)*170,gy=out?G.HQ[S][1]:p.ty+Math.sin(p.t*.42)*170,d=hyp(gx-p.x,gy-p.y),v=Math.min(150,d*1.4+20);if(d>4){p.x+=(gx-p.x)/d*v*dt;p.y+=(gy-p.y)/d*v*dt}const near=hyp(p.tx-p.x,p.ty-p.y)<330&&!out;const A=near?Math.atan2(p.ty-p.y,p.tx-p.x):Math.atan2(gy-p.y,gx-p.x);p.a+=cl(adf(p.a,A),-1.6*dt,1.6*dt);p.h=90;if(!near||(p.cd-=dt)>0)return;let b=null,bs=1e9;for(const e of G.vs)if(e.side!==S&&!e.dead){const q=hyp(e.x-p.x,e.y-p.y)-120;if(q<300&&q<bs){bs=q;b=e}}for(const e of G.men)if(e.side!==S&&!e.dead&&!e.down){const q=hyp(e.x-p.x,e.y-p.y);if(q<360&&q<bs){bs=q;b=e}}if(!b){p.cd=.4;return}b.seen[S]=G.t;const by={side:S,sp:0},w=b.veh?{k:'s',rng:500,dmg:120,r:30,pen:220,v:520,at:1,b:1,snd:'l'}:{k:'s',rng:500,dmg:55,r:20,pen:30,v:900,b:1,snd:'m'};p.cd=b.veh?1.5:.17;const a=Math.atan2(b.y-p.y,b.x-p.x)+gau()*.05;G.pr.push({k:'s',x:p.x,y:p.y,x0:p.x,y0:p.y,vx:Math.cos(a)*w.v,vy:Math.sin(a)*w.v,l:hyp(b.x-p.x,b.y-p.y)+rr(-9,9),side:S,w,by,ro:b.veh,air:1});snd(w.at?'hyd':'m230',p.x,p.y,p)}
/* mua quân */
function buy(side,k){const S=G.side[side],s=S.sp[k];if(!s)return'';const c=s.cost;if(S.man<c[0])return'Not enough men';if(S.sup<c[1])return'Not enough supplies';if(S.fuel<c[2])return'Not enough fuel';if(G.sq.filter(q=>q.side===side&&!q.crew&&!(q.v&&q.v.conv)).length+S.inc>=S.cap)return'Limit reached: '+S.cap+' units';S.man-=c[0];S.sup-=c[1];S.fuel-=c[2];S.inc++;G.ev.push({t:G.t+3,f:()=>{S.inc--;const e=G.edge[side],h=G.HQ[side],q=spawn(side,k,e[0]+rr(-60,60),e[1],h[0]+rr(-150,150),h[1]+(side?rr(20,70):rr(-70,-20)));if(q&&!s.logi)order(q,'run',q.ox,q.oy);if(q&&s.logi){q.auto=1}if(side===0&&!G.demo&&typeof onNew==='function')onNew(q)}});return null}
function convoy(side){const S=G.side[side],own=G.pts.filter(p=>p.own===side).length,m=S.eco,e=G.edge[side],h=G.HQ[side],lg=FC[S.f].lg;const q={id:UID++,side,s:S.sp[lg],k:lg,m:[],ord:'hold',mor:100,ct:-9,bg:0,bT:0,tk:0,n0:1,born:G.t,num:0};q.v={id:UID++,veh:1,side,q,d:VH[lg],x:e[0]+rr(-30,30),y:e[1],a:front(side),ta:front(side),hp:VH[lg].hp*1.4,am:0,mr:0,rl:0,mrl:0,path:null,seen:[-9,-9],lf:-9,trk:0,sp:0,tT:1,wk:0,sm:0,load:0,conv:{sup:Math.round((70+own*18)*m),ammo:Math.round((50+own*10)*m),fuel:Math.round((14+own*4)*m),man:Math.round((side&&G.ms?1.5+own*.5:4+own)*m)}};G.vs.push(q.v);G.sq.push(q);vgo(q.v,h[0]+rr(-40,40),h[1])}

/* chỉ huy AI: nhớ nơi từng mất quân, gom đủ lực mới đánh, đi vòng vùng nguy hiểm */
function cmd(s){const S=G.side[s],E=1-s,t=G.t;const L=G.sq.filter(q=>q.side===s&&alive(q)&&!q.crew&&!q.brk&&!(q.v&&q.v.d.logi)&&!(q.pl>t-30)),busy=q=>t-q.ct<5;
 if(t>S.buyT&&(S.buyT=t+rr(5,9)/S.eco)){const v=G.vs.filter(v=>v.side===E&&!v.dead&&!v.d.logi&&!v.d.f).length,at=L.filter(q=>q.k==='at'||(q.v&&q.v.d.gun)).length;const O=[];const ad=(k,w)=>S.sp[k]&&S.sup>=S.sp[k].cost[1]&&S.fuel>=S.sp[k].cost[2]&&S.man>=S.sp[k].cost[0]&&O.push([k,w]);
  const cnt=k=>L.filter(q=>q.k===k).length;if(G.sq.filter(q=>q.side===s&&alive(q)&&q.v&&q.v.d.logi&&!q.v.conv).length<(t>60?2:1))ad(FC[S.f].lg,6);ad('rif',4);ad('ast',2.4);ad('mg',cnt('mg')<3?1.6:.2);ad('mor',cnt('mor')<2?1:.05);ad('snp',cnt('snp')<1?.6:0);ad('med',cnt('med')<1?.8:0);ad('at',v>at?3+v:.3);for(const k of FC[S.f].v)ad(k,2.2);if(FC[S.f].g)ad(FC[S.f].g,.5);
  let z=0;for(const o of O)z+=o[1];z*=R0();for(const o of O)if((z-=o[1])<=0){if(S.sup>S.sp[o[0]].cost[1]+20)buy(s,o[0]);break}}
 const pts=G.pts,own=pts.filter(p=>p.own===s),foe=pts.filter(p=>p.own!==s),mode=S.mode;
 const dt_=(q,p)=>{const[x,y]=cen(q);return hyp(x-p.x,y-p.y)};
 const adv=(q,x,y)=>{if(!q.v&&!busy(q)){// đi vòng: chọn điểm trung gian ít nguy hiểm
   }q.dgr=1;order(q,'adv',x,y)};
 for(const q of L)if(need(q)>.75&&!busy(q)&&q.ord==='hold'){const[x,y]=cen(q);if(hyp(x-G.HQ[s][0],y-G.HQ[s][1])>160&&!G.vs.some(v=>v.job&&v.job.q===q&&!v.dead))order(q,'run',G.HQ[s][0]+rr(-80,80),G.HQ[s][1])}
 // phòng thủ
 const guard=new Map(pts.map(p=>[p,0]));for(const q of L)if(q.post&&q.post.own===s)guard.set(q.post,guard.get(q.post)+1);
 const back=s?-1:1;
 if(mode!=='att'){for(const q of L){if(q.post&&q.post.own!==s)q.post=null;if(!q.post&&own.length&&(mode==='def'||guard.get(own[0])<1||own.some(p=>guard.get(p)<2))&&!q.wave){const p=own.reduce((a,b)=>guard.get(b)+dt_(q,b)/900<guard.get(a)+dt_(q,a)/900?b:a);q.post=p;guard.set(p,guard.get(p)+1)}
   if(q.post&&q.ord==='hold'&&!busy(q)&&dt_(q,q.post)>q.post.r+(q.k==='mor'||q.v&&q.v.d.f?190:70)&&need(q)<.7&&!(q.v&&q.v.hp<q.v.d.hp*.6)){const far=q.k==='mor'?110:0;adv(q,q.post.x+rr(-80,80),q.post.y+rr(-50,50)+back*far)}}
  // điểm bị ép: gọi quân cạnh tới
  for(const p of own)if(p.press>t-3){let n=0;for(const q of L)if(q.post!==p&&!busy(q)&&q.ord==='hold'&&dt_(q,p)<650&&n<2){n++;q.post=p;adv(q,p.x+rr(-60,60),p.y+back*50+rr(-30,30))}}}
 // tấn công
 const free=L.filter(q=>!q.post&&!(q.v&&q.v.hp<q.v.d.hp*.5)&&need(q)<.6&&alive(q)>=q.n0*.45);S.wT=S.wT??t+rr(12,25);
 if(mode==='def'&&own.length<pts.length){const w=L.filter(q=>!busy(q)&&(q.k==='rif'||q.k==='ast'||q.v&&!q.v.d.f)&&alive(q)>q.n0*.6);if(w.length>=3&&t>S.wT){S.wT=t+rr(40,70);const p=foe[0];w.sort((a,b)=>dt_(a,p)-dt_(b,p)).slice(0,4).forEach(q=>{q.post=null;q.wave=p;adv(q,p.x+rr(-70,70),p.y+rr(-40,40))})}}
 else if(mode!=='def'&&foe.length&&(free.length>=S.wz||(t>S.wT&&free.length>1))){S.wT=t+rr(22,40);const D=G.dng[s];const p=foe.reduce((a,b)=>{const f=p=>dt_(free[0],p)*.01+D[ci(p.x,p.y)]*1.1+(p.own<0?-3:0)+(p===S.lp?-1.5:0)+R0()*2;return f(b)<f(a)?b:a});S.lp=p;const fl_=R0()<.5?-1:1,side=R0()<.55?fl_*rr(60,150):0;
  for(const q of free){if(busy(q)&&q.ord==='adv')continue;const sup=q.k==='mor'?230:q.k==='mg'||q.k==='snp'||(q.v&&q.v.d.f)?150:q.k==='med'?90:0;adv(q,p.x+rr(-70,70)+(sup?0:side*.4),p.y+back*sup+rr(-45,45));q.wave=p}
  if(D[ci(p.x,p.y)]>3&&S.sm){support(s,'smoke',p.x,p.y+back*150)}}
 if(mode==='att'&&!foe.length&&t>S.wT){S.wT=t+15;let b=null,bd=1e9;for(const k of G.known[s].values()){const d=Math.abs(k.y-1500);if(d<bd){bd=d;b=k}}for(const q of free.concat(L.filter(q=>q.post&&q.v)))if(!busy(q)&&q.ord==='hold')order(q,'adv',(b?b.x:G.HQ[E][0])+rr(-160,160),(b?b.y:G.HQ[E][1])+back*rr(100,200))}
 for(const q of L)if(q.wave&&q.ord==='hold'&&!busy(q)&&(q.wave.own===s||dt_(q,q.wave)<q.wave.r)){if(q.wave.own===s){q.post=mode==='mix'&&guard.get(q.wave)<1?q.wave:null;q.wave=null}}
 // pháo kích cụm địch đã thấy
 if(t>S.gT){S.gT=t+4;const K=[...G.known[s].values()].filter(k=>t-k.t<8);let b=null,bn=0;for(const k of K){let n=0;for(const o of K)if(hyp(o.x-k.x,o.y-k.y)<100)n+=o.q.v?1.4:alive(o.q)/6;if(L.some(q=>{const[x,y]=cen(q);return hyp(x-k.x,y-k.y)<150}))n-=9;if(n>bn){bn=n;b=k}}if(b&&bn>1.6){const o=S.supk.filter(k=>k!=='smoke'&&k!=='recon'&&k!=='creep'&&k!=='drop'&&k!=='msl'&&k!=='b52');const k=pick(o);if(S.ammo>SUP[k].cost+30&&R0()<S.ag){support(s,k,b.x+rr(-30,30),b.y+rr(-30,30));S.gT=t+rr(30,55)/S.eco}}}}

/* vòng lặp */
function newGame(o){// o:{ms|skirmish, era, map, diff, demo}
 const ms=o.ms,era=ERAS.find(e=>e.id===(ms?ms.era:o.era)),M=genMap(ms?ms.map:o.map,o.seed||(ms?7:Math.random()*1e6|0)),df=o.diff??1;if(ms&&ms.flip)flipM(M);
 G={t:0,era:era.id,ms,o,ty:M.ty,gn:M.gn,hp:new Float32Array(N),smk:new Float32Array(N),occ:new Int32Array(N),dng:[new Float32Array(N),new Float32Array(N)],vis:new Uint8Array(N),exp:new Uint8Array(N),blds:M.blds,hills:M.hills,M,mines:M.mines,mk:new Set(),pts:M.pts,HQ:M.HQ,edge:[[M.HQ[0][0],kEdge(M,0)],[M.HQ[1][0],20]],men:[],vs:[],sq:[],pr:[],fx:[],fl:[],q:[],pq:[],ev:[],jobs:[],dep:[],wr:[],bod:[],loot:[],dirty:[],log:[],rec:[],pl:[],dr:[],known:[new Map(),new Map()],st:[0,1].map(()=>({k:0,l:0,vk:0,vl:0,s:0,h:0,d:0})),vm:[1,1],wind:[rr(-10,10),rr(-6,6)],demo:!!o.demo,over:null,diff:df,tk:[120,120],dirt:{grass:'#5b4a33',mud:'#4d3f2f',ash:'#6b655c',snow:'#5e554b',steppe:'#6e5836',sand:'#a08a5f',jungle:'#6a4426',red:'#8a4c2e',sg:'#6f5f4d',desert:'#b0925f'}[M.biome]||'#5b4a33',biome:M.biome};
 for(const e of M.blds)for(const c of e.c)if(![WALL,WIN,BUN,EMB].includes(G.ty[c]))e.n0=Math.max(1,e.n0);
 for(let c=0;c<N;c++)G.hp[c]=C[G.ty[c]].hp;for(let c=0;c<N;c++)upd(c);
 const F=[ms?ms.a:(o.swap?era.b:era.a),ms?ms.b:(o.swap?era.a:era.b)],ec=[1.2,ms?[.35,.6,.95][df]*(ms.ec||1):[.6,.9,1.2][df]];
 G.side=[0,1].map(i=>({f:F[i],sp:specs(F[i]),man:i?50:36,sup:i?160:220,ammo:i?200:240,fuel:i?60:60,num:0,inc:0,cap:i?[11,14,17][df]:16,cds:{},eco:ec[i],buyT:15,gT:rr(20,40),ag:[.3,.6,.9][df],wz:[4,5,5][df],supk:F[i]==='op4'?['barr','fpv','smoke','recon']:FC[F[i]].sup||era.sup,mode:'mix',sm:1,nc:i?20:12}));
 if(ms){G.side[1].mode=ms.mode==='att'?'def':ms.mode==='def'?'att':'mix';G.side[1].cap=ms.mode==='att'?[9,11,15][df]:[9,12,15][df];if(ms.mode==='att'){G.side[1].man=[6,14,32][df]*(ms.ec||1)|0;G.side[1].sup=[40,80,160][df]}G.side[0].sup+=[120,60,0][df];G.side[0].man+=[14,8,0][df];if(ms.night)G.vm=[.78,.72];if(ms.dust)G.vm=[1.35,.62];if(ms.mode==='kill')G.side[1].mode='att';if(ms.id==='e73')G.side[1].mode='def'}
 if(o.demo){G.side[0].wz=4;if(ms)G.side[0].mode=ms.mode==='kill'?'def':ms.mode;G.side[1].eco=1.15}
 const H0=G.HQ,put=(s,L,y0)=>L.forEach((k,i)=>{const h=H0[s],x=cl(h[0]+(i%5-2)*105+rr(-15,15),40,W-40),y=h[1]+(s?1:-1)*(20+(i/5|0)*62);const q=spawn(s,k,x,y);if(q&&q.s.logi)q.auto=1;return q});
 if(era.id==='vn'&&!o.demo)for(const S of G.side)S.cds={heli:55,air:40,b52:110,drop:70,h6:45,barr:15};
 for(const p of M.burn||[])G.wr.push({car:1,x:p[0]*T,y:p[1]*T,t:0,burn:rr(200,600),v:{d:{ar:[9]},side:0}});
 if(ms&&ms.no)for(const S of G.side)for(const k of ms.no)delete S.sp[k];if(ms&&ms.drop)for(let t=28;t<1100;t+=78)G.ev.push({t,f:()=>airdrop(ms.flip?1:0)});
 if(ms){if(ms.hold){const P=G.pts;ms.me.forEach((k,i)=>{const sp=G.side[0].sp[k];if(!sp)return;const p=P[i%P.length],l=sp.logi,x=l?H0[0][0]+rr(-90,90):p.x+rr(-85,85),y=l?H0[0][1]:p.y+rr(-30,70),f=nearFree(ci(x,y),sp.veh?mV:mI),q=spawn(0,k,cx(f),cy(f));if(l)q.auto=1})}else put(0,ms.me);if(ms.mode==='att'||ms.id==='e73'){/* quân địch giữ sẵn cứ điểm */const P=G.pts;ms.en.forEach((k,i)=>{const p=P[i%P.length],sp=G.side[1].sp[k];if(!sp)return;const l=sp.logi,far=k==='mor'||k==='lh105'||k==='h101',x=l?H0[1][0]:p.x+rr(-75,75),y=l?H0[1][1]:p.y+(far?-110:rr(-20,55));let f=nearFree(ci(x,y),sp.veh?mV:mI);const q=spawn(1,k,cx(f),cy(f));if(l)q.auto=1;else q.post=p})}
  else put(1,ms.en);
  for(const[t,L]of ms.wv||[])G.ev.push({t,f:()=>{const n=df===0?Math.ceil(L.length*.5):df===2?L.length+1:Math.max(2,Math.floor(L.length*.8));for(let i=0;i<n;i++){const k=L[i%L.length],x=rr(150,W-150),q=spawn(1,k,x,24,x,60);if(q)q.wv=1}G.side[1].wT=G.t+4;note('New attack wave from '+FC[G.side[1].f].n,'b',800,60)}});
  for(const[t,L]of ms.rf||[])G.ev.push({t,f:()=>{L.forEach((k,i)=>{const x=300+i*330+rr(-60,60),q=spawn(0,k,x,kEdge(G.M,0),x,G.HQ[0][1]);if(q&&q.s.logi)q.auto=1;if(q)order(q,'run',x,G.HQ[0][1]+rr(-20,20))});note('The next landing wave is ashore','g',800,G.HQ[0][1])}});
  if(ms.mine)G.ev.push({t:ms.mine,f:()=>{const p=G.pts[0];note('The mine of nearly a ton has blown! Charge!','g',p.x,p.y);for(let i=0;i<9;i++)boom(p.x-30+rr(-60,60),p.y+70+rr(-45,45),88,230,0,{pm:2,q:i>3});if(typeof cam!=='undefined')cam.sh=16;for(let i=0;i<40;i++)puff(p.x+rr(-90,90),p.y+70+rr(-70,70),pick(['#4a4036','#6b5b48']),rr(30,60),rr(5,9));for(const m of G.men)if(m.side===1)m.sp=1}});
 }else{const b={ww1:['rif','rif','ast','mg','eng','med'],ww2:['rif','rif','ast','mg','eng','med'],dbp:['rif','rif','ast','mg','eng','med'],vn:['rif','rif','ast','mg','eng','med','at'],mod:['rif','rif','at','mg','eng','med']}[era.id];for(const s of[0,1]){const f=FC[F[s]];put(s,[...b,f.v[0]||'ast',f.lg])}}
 return G}
function kEdge(M,s){let y=GH-1;const x=M.HQ[0][0]/T|0;while(y>0&&!C[M.ty[y*GW+x]].mi)y--;return y*T+8}

let visT=0;
function calcVis(){const V=G.vis;V.fill(0);const mark=(x,y,r)=>{for(let a=0;a<56;a++){const ca=Math.cos(a/56*PI2),sa=Math.sin(a/56*PI2);let o=0;for(let d=0;d<r;d+=15){const X=x+ca*d,Y=y+sa*d;if(X<0||Y<0||X>=W||Y>=H)break;const c=(Y/T|0)*GW+(X/T|0);V[c]=1;if(d>16)o+=(C[G.ty[c]].los+G.smk[c]*.8)*.75;if(o>=1)break}}};
 for(const q of G.sq){if(q.side!==0||!alive(q))continue;const b=(q.v?430:350)*G.vm[0]*(q.k==='snp'?1.35:1);if(q.v)mark(q.v.x,q.v.y,b*.95);else{const L=q.m.filter(m=>!m.dead&&!m.down);mark(L[0].x,L[0].y,b*.95*(1+elev(L[0].x,L[0].y)*.25));if(L.length>3)mark(L[L.length-1].x,L[L.length-1].y,b*.9)}}
 for(const h of[G.HQ[0],...G.dep.filter(e=>!e.side&&!e.dead).map(e=>[e.x,e.y])])mark(h[0],h[1],170);for(const r of G.rec)if(r.side===0&&G.t>r.t0+2){const R=r.r/T|0;for(let i=-R;i<=R;i++)for(let j=-R;j<=R;j++)if(hyp(i,j)<=R){const X=(r.x/T|0)+i,Y=(r.y/T|0)+j;if(X>=0&&Y>=0&&X<GW&&Y<GH)V[Y*GW+X]=1}}
 for(let c=0;c<N;c++)if(V[c])G.exp[c]=1}
let slowT=0;
function fxTick(dt){for(let i=G.fx.length-1;i>=0;i--){const p=G.fx[i];p.t+=dt;if(p.t>p.l){G.fx[i]=G.fx[G.fx.length-1];G.fx.pop();continue}if(p.vx!=null){p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.k==='p'){p.vx*=1-dt*.5;p.vy*=1-dt*.5}if(p.z!=null){p.z+=p.vz*dt;p.vz-=260*dt;if(p.z<0){p.z=0;p.vx=p.vy=0;p.vz=0}}}}}
function step(dt){if(!G)return;const t=G.t+=dt;
 for(let i=0;i<7&&G.pq.length;i++){const m=G.pq.shift();m.pq=0;if(m.dead||m.down)continue;const dg=m.q.dgr&&m.q.ord==='adv'?G.dng[m.side]:null;m.path=findPath(m.x,m.y,m.gx,m.gy,m.veh,dg)}
 for(let i=G.ev.length-1;i>=0;i--)if(G.ev[i].t<=t){const e=G.ev[i];G.ev.splice(i,1);e.f()}
 fireQ();for(const m of G.men)manTick(m,dt);for(const v of G.vs)vTick(v,dt);projs(dt);drones(dt);
 for(const q of[...G.sq])if((q.tk-=dt)<=0){q.tk=.5;if(alive(q))sqTick(q);else if(!q.v&&q.m.some(m=>m.down)){}}
 fxTick(dt);
 if((slowT-=dt)<=0){slowT=1;slow()}
 for(const w of G.wr)if(t-w.t<w.burn&&R0()<dt*3.5)puff(w.x,w.y,pick(['#26231f','#35302a']),13,3.2,{vx:G.wind[0]*1.4,vy:-14});
 if((visT-=dt)<=0){visT=.3;calcVis()}
 for(const s of[0,1])if(((s===1&&(!G.vs2||G.auto1))||G.demo||(s===0&&G.auto0))&&(G.side[s].cT=(G.side[s].cT||0)-dt)<=0){G.side[s].cT=1.5;cmd(s)}}
function slow(){const t=G.t;for(let c=0;c<N;c++){if(G.smk[c]>0)G.smk[c]=Math.max(0,G.smk[c]-.105);}for(const D of G.dng)for(let c=0;c<N;c++)if(D[c]>0)D[c]*=.9925;
 for(let i=G.sq.length-1;i>=0;i--){const q=G.sq[i];if(q.gone||(q.v?q.v.dead:q.m.every(m=>m.dead))){if(q.side===0&&!q.crew&&!q.gone&&!(q.v&&q.v.gone)&&!G.demo)note('Lost '+(q.v&&q.v.conv?'supply convoy!':q.v?q.v.d.n:q.s.n[0].toLowerCase()+q.s.n.slice(1)),'b',...(q.v?[q.v.x,q.v.y]:cen(q)));if(q.job&&G.jobs.includes(q.job))G.jobs.splice(G.jobs.indexOf(q.job),1);G.sq.splice(i,1);if(typeof onGone==='function')onGone(q)}}
 G.men=G.men.filter(m=>!m.dead);G.vs=G.vs.filter(v=>!v.dead);if(G.bod.length>150)G.bod.splice(0,30);G.loot=G.loot.filter(l=>t-l.t<120);G.fl=G.fl.filter(f=>t-f.t<1.6);
 for(const s of[0,1]){for(const[id,k]of G.known[s])if(t-k.t>25||!alive(k.q))G.known[s].delete(id);const S=G.side[s];if((S.nc-=1)<=0){S.nc=50;convoy(s)}S.sup+=.55*S.eco;S.ammo+=.35*S.eco;S.man=Math.min(99,S.man);S.fuel=Math.min(300,S.fuel)}
 for(const p of G.pts){let a=0,b=0;for(const m of G.men)if(!m.down&&!m.q.crew&&!m.q.brk&&hyp(m.x-p.x,m.y-p.y)<p.r)m.side?b++:a++;for(const v of G.vs)if(!v.d.logi&&!v.d.f&&hyp(v.x-p.x,v.y-p.y)<p.r)v.side?b+=2:a+=2;p.a=a;p.b=b;const w=a>b*2.5&&a>1?0:b>a*2.5&&b>1?1:-1;if(w>=0&&w!==p.own){p.press=t;if(p.cap!==w){p.cap=w;p.p=0}p.p+=.05+Math.min(.06,(w?b:a)*.006);if(p.p>=1){const old=p.own;p.own=w;p.p=0;if(!G.demo)note((w?'Lost ':'Captured ')+p.n,w?'b':'g',p.x,p.y);if(w===0&&G.side[0]){G.side[0].sup+=40;G.side[0].man+=4}}}else p.p=Math.max(0,p.p-.08)}
 if(!G.over)judge()}
function judge(){const ms=G.ms,t=G.t;const mine=G.sq.some(q=>q.side===0&&!q.crew&&!(q.v&&q.v.d.logi)),end=(w,r)=>{G.over={w,r};if(typeof onEnd==='function')onEnd()};
 if(!ms){const a=G.pts.filter(p=>p.own===0).length,b=G.pts.filter(p=>p.own===1).length;if(a!==b){const k=a>b?1:0;G.tk[k]-=Math.abs(a-b)*.22}if(G.tk[0]<=0)end(0,'The enemy controlled the battlefield for too long');else if(G.tk[1]<=0)end(1,'We control the battlefield and pushed the enemy back');else if(!mine&&G.side[0].inc===0&&(G.side[0].sup<60||G.side[0].man<5))end(0,'No troops left and not enough supplies to call more');return}
 if(ms.mode==='att'){if(G.pts.every(p=>p.own===0))end(1,'All points captured');else if(t>ms.min*60)end(0,'Out of time to attack')}
 if(ms.mode==='def'){if(t>15&&G.pts.every(p=>p.own===1))end(0,'All points lost');else if(t>ms.min*60)end(1,'The position still stands')}
 if(ms.mode==='kill'){if(G.st[0].vk>=ms.kill)end(1,'The enemy armor has been broken');else if(t>ms.min*60)end(0,'Out of time before the objective was met')}
 if(!G.over&&!mine&&G.side[0].inc===0&&t>10&&(G.side[0].sup<60||G.side[0].man<5)&&!G.ev.some(e=>e.t<t+40))end(0,'The whole force is out of action')}
