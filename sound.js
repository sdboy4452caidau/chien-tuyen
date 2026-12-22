'use strict';
/* ===== ÂM THANH =====
   Không dùng file ghi âm: mỗi tiếng được tính ra từ thông số thật (cỡ đạn, thời gian sóng nổ, kiểu khoá nòng, nhịp bắn,
   số xi-lanh, vòng tua...). Phần 1 là toán thuần (chạy được trong node để kiểm tra), phần 2 phát tiếng trong game. */
const mkSYN=()=>{
const S=44100,PI2_=Math.PI*2,rn=Math.random,rg=(a,b)=>a+rn()*(b-a),buf=s=>new Float32Array(Math.ceil(s*S));
/* một lớp nhiễu qua bộ lọc có tần số cắt trượt từ f0 về f1 (hằng số thời gian ft) */
function noise(o,{t=0,a=1,att=.0004,dec=.05,f0=8000,f1=400,ft=.03,q=.6,m='l',len}){const i0=t*S|0,n=Math.min(o.length-i0,(len||dec*7+att)*S|0);let z1=0,z2=0,g=0,k=1/q,a1=0,a2=0,a3=0;const da=Math.exp(-1/(dec*S)),na=Math.max(1,att*S);let e=1;for(let i=0;i<n;i++){if((i&15)===0){g=Math.tan(Math.PI*Math.min(.45,(f1+(f0-f1)*Math.exp(-i/S/ft))/S));a1=1/(1+g*(g+k));a2=g*a1;a3=g*a2}const x=rn()*2-1,v3=x-z2,v1=a1*z1+a2*v3,v2=z2+a2*z1+a3*v3;z1=2*v1-z1;z2=2*v2-z2;const y=m==='l'?v2:m==='b'?v1*k:x-k*v1-v2;if(i<na)o[i0+i]+=y*a*i/na;else{o[i0+i]+=y*a*e;e*=da}}}
/* âm trầm trượt tần số */
function tone(o,{t=0,a=1,f0=160,f1=60,ft=.03,dec=.08,att=.001,ph=0}){const i0=t*S|0,n=Math.min(o.length-i0,dec*7*S|0);let p=ph;for(let i=0;i<n;i++){const s=i/S;p+=PI2_*(f1+(f0-f1)*Math.exp(-s/ft))/S;o[i0+i]+=Math.sin(p)*a*Math.min(1,s/att)*Math.exp(-s/dec)}}
/* kim loại: tổng các dao động lệch hài [tần số, thời gian tắt, biên độ] */
function metal(o,t,a,M,j=.03){const i0=t*S|0;if(i0>=o.length)return;for(const[f,d,g]of M){const w=PI2_*f*(1+rg(-j,j))/S,n=Math.min(o.length-i0,d*6*S|0),c=Math.exp(-1/(d*S));let e=a*g,p=rn()*6;for(let i=0;i<n;i++){o[i0+i]+=Math.sin(p+=w)*e*Math.min(1,i/12);e*=c}}noise(o,{t,a:a*.7,dec:.0025,f0:9000,f1:3000,ft:.003,m:'l'})}
/* sóng áp suất Friedlander của vụ nổ */
function blast(o,t,a,T){const i0=t*S|0,n=Math.min(o.length-i0,T*7*S|0);for(let i=0;i<n;i++){const s=i/S/T;o[i0+i]+=a*(1-s)*Math.exp(-1.15*s)}}
/* phản xạ: bản sao trễ, lọc bớt cao */
function refl(o,L){const d=o.slice();for(const[dt,g,fc]of L){const k=1-Math.exp(-PI2_*fc/S),n=dt*S|0;let z=0;for(let i=0;i+n<o.length;i++){z+=k*(d[i]-z);o[i+n]+=z*g}}}
function sat(o,d){const k=1/Math.tanh(d);for(let i=0;i<o.length;i++)o[i]=Math.tanh(o[i]*d)*k}
function hp(o,f){const k=Math.exp(-PI2_*f/S);let x1=0,y=0;for(let i=0;i<o.length;i++){const x=o[i];y=k*(y+x-x1);x1=x;o[i]=y}}
/* nâng phần trung và cao: micro thật và loa điện thoại đều cần */
function tilt(o,f,g){const k=Math.exp(-PI2_*f/S);let x1=0,y=0;for(let i=0;i<o.length;i++){const x=o[i];y=k*(y+x-x1);x1=x;o[i]=x+g*y}}
function norm(o,p=.95){let m=0;for(let i=0;i<o.length;i++){const v=Math.abs(o[i]);if(v>m)m=v}if(m)for(let i=0;i<o.length;i++)o[i]*=p/m;const n=Math.min(o.length>>2,900);for(let i=0;i<n;i++)o[o.length-1-i]*=i/n;return o}

/* tiếng cơ khí */
const CL={bolt:[[1650,.012,.8],[2900,.009,1],[4300,.006,.7],[6100,.004,.4]],heavy:[[620,.03,1],[1180,.022,.9],[2150,.014,.7],[3600,.008,.4]],tin:[[1250,.018,.8],[2350,.02,.9],[3900,.015,.7],[5600,.009,.5]],ping:[[2093,.23,.6],[3320,.3,1],[5480,.19,.6],[7350,.1,.35]],brass:[[3100,.05,.6],[4700,.07,1],[6900,.045,.6]],breech:[[210,.09,1],[430,.12,.9],[880,.07,.8],[1720,.04,.5],[2900,.02,.3]],shell:[[980,.22,.7],[1730,.28,1],[2840,.2,.6],[4120,.1,.4]],hull:[[185,.16,1],[352,.3,.9],[610,.36,.8],[1010,.27,.7],[1660,.18,.5],[2540,.11,.4]],chain:[[540,.022,1],[1080,.016,.7],[1900,.01,.5],[3100,.006,.3]]};

/* ---- vũ khí ----
   T: độ dài sóng nổ (ms). b: tần số thân tiếng. f: độ sáng. d: độ dài khí phụt. e: đuôi khí. mc: tiếng cơ khí. rpm: nhịp bắn thật.
   l: độ to (khoảng cách nghe rõ). c: nhóm tiếng vọng. re: kiểu nạp đạn */
const B={T:.75,b:150,f:12500,d:.013,e:.055,el:.2,dr:2.4,l:190,c:'rifle',re:'clip'},
 bolt={...B,mc:'bolt',ba:1},auto={...B,T:.7,l:200,mc:'bolt',ml:.17,re:'belt'},smg={T:.42,b:185,f:8800,d:.009,e:.034,el:.18,dr:2.1,l:135,c:'small',mc:'tin',ml:.24,re:'mag'};
const W={
 lee:{...bolt,b:158,f:12000},lebel:{...bolt,b:138,f:10500,e:.065,T:.85},g98:{...bolt,b:142,f:13200,T:.82,e:.062},k98:{...bolt,b:145,f:13500,T:.8,e:.06},mos:{...bolt,b:134,f:14200,T:.88,e:.07,el:.24},mas36:{...bolt,b:155,f:12600},
 gar:{...B,b:148,f:12800,mc:'bolt',ml:.2,re:'clip',ping:1},m1903:{...bolt,b:150,f:13000},mosp:{...bolt,b:132,f:14500,T:.9,e:.075},k98z:{...bolt,b:143,f:13800},m24s:{...bolt,b:146,f:13600,e:.075},svd:{...B,b:136,f:14600,T:.85,e:.07,mc:'tin',ml:.2,re:'mag'},
 lewis:{...auto,b:150,f:9500,rpm:550,mc:'heavy',re:'pan'},chau:{...auto,b:128,f:8500,rpm:250,mc:'heavy',ml:.34,re:'mag'},mg0815:{...auto,b:140,f:11000,rpm:450,mc:'heavy',ml:.22},vick:{...auto,b:146,f:9800,rpm:475,mc:'heavy',ml:.26,e:.06},
 hotch:{...auto,b:126,f:9200,rpm:450,mc:'heavy',ml:.2,e:.07},mg08:{...auto,b:138,f:11500,rpm:430,mc:'heavy',ml:.24,e:.06},bar:{...auto,b:142,f:11800,rpm:500,re:'mag',T:.8},dp27:{...auto,b:136,f:11500,rpm:550,mc:'tin',re:'pan'},
 mg42l:{...auto,b:165,f:13500,d:.0085,e:.03,rpm:1200,T:.7,l:230},mg42:{...auto,b:160,f:13500,d:.009,e:.032,rpm:1200,T:.72,l:240},m1919:{...auto,b:146,f:11500,rpm:500,mc:'heavy',ml:.18},maxim:{...auto,b:134,f:10500,rpm:580,mc:'heavy',ml:.28},
 fm24:{...auto,b:152,f:11800,rpm:500,re:'mag'},m249:{...auto,b:190,f:14500,d:.008,e:.036,T:.5,rpm:800,mc:'tin'},pkm:{...auto,b:140,f:13200,rpm:700,mc:'tin',ml:.2},m240:{...auto,b:148,f:12600,rpm:750,T:.78,ml:.2},
 dshk:{...auto,T:1.7,b:82,f:9500,d:.022,e:.1,el:.3,dr:3,rpm:600,mc:'heavy',ml:.14,l:330,c:'heavy'},
 mp18:{...smg,b:178,f:7800,rpm:450,mc:'heavy',ml:.3},thom:{...smg,b:128,f:6200,T:.55,e:.042,rpm:700,mc:'heavy',ml:.22},ppsh:{...smg,b:225,f:11500,T:.36,d:.007,e:.026,rpm:1000,mc:'tin',ml:.26},mp40:{...smg,b:182,f:8200,rpm:500,mc:'tin',ml:.3},k50:{...smg,b:218,f:11000,rpm:900,T:.37,d:.007},mat49:{...smg,b:176,f:8600,rpm:600,ml:.32},
 m16:{...B,T:.48,b:205,f:15500,d:.008,e:.038,el:.17,rpm:800,mc:'tin',ml:.15,re:'mag',spring:1,l:180},ak:{...B,T:.65,b:148,f:11200,d:.013,e:.05,rpm:600,mc:'tin',ml:.3,re:'mag',l:190},
 m16v:{...B,T:.5,b:198,f:15800,d:.008,e:.04,el:.18,rpm:750,mc:'tin',ml:.16,re:'mag',spring:1,l:180},m60:{...auto,b:138,f:12200,rpm:550,mc:'heavy',ml:.16,T:.8},m2hb:{...auto,T:1.7,b:78,f:9800,d:.022,e:.1,el:.3,dr:3,rpm:500,mc:'heavy',ml:.18,l:330,c:'heavy'},m40s:{...bolt,b:147,f:13400,e:.072},ak47:{...B,T:.68,b:142,f:10800,d:.013,e:.052,rpm:600,mc:'heavy',ml:.22,re:'mag',l:192},rpd:{...auto,b:150,f:11600,rpm:650,mc:'tin',ml:.24},sks:{...B,b:144,f:11200,T:.7,mc:'tin',ml:.22},
 pist:{...smg,T:.4,b:200,f:8600,ml:.2,l:120},webl:{...smg,T:.6,b:140,f:6800,ml:0,l:130},ruby:{...smg,b:235,f:9500,l:110},
 tgew:{...bolt,T:1.6,b:88,f:10500,d:.021,e:.1,el:.3,dr:3,l:300,c:'heavy',mc:'heavy'},ptrd:{...bolt,T:1.9,b:80,f:11500,d:.024,e:.11,el:.32,dr:3.2,l:320,c:'heavy',mc:'heavy'},
 /* pháo: cal = cỡ nòng mm, v = độ căng (sơ tốc) */
 p37s:{g:1,cal:37,v:.45},p6:{g:1,cal:57,v:.5},p75m:{g:1,cal:75,v:.6},fk77:{g:1,cal:77,v:.55},m3g:{g:1,cal:75,v:.7},f34:{g:1,cal:76,v:.75},kwk40:{g:1,cal:75,v:.9},kwk36:{g:1,cal:88,v:.95},zis3:{g:1,cal:76,v:.8},m57:{g:1,cal:57,v:1},pak40:{g:1,cal:75,v:1},sp75:{g:1,cal:75,v:.45},how105:{g:1,cal:105,v:.4},m24g:{g:1,cal:75,v:.7},
 m256:{g:1,cal:120,v:1.15},d81:{g:1,cal:125,v:1.1},m242:{g:1,cal:25,v:1.1,rpm:200},grom:{g:1,cal:73,v:.45},g90:{g:1,cal:90,v:.9},m32:{g:1,cal:76,v:1},d10:{g:1,cal:100,v:.95},d56:{g:1,cal:76,v:.75},d44:{g:1,cal:85,v:.85},
 stok:{m:1,cal:81},minw:{m:1,cal:76},m2mo:{m:1,cal:60},bm82:{m:1,cal:82},gw34:{m:1,cal:81},mtr82:{m:1,cal:82},mtr81:{m:1,cal:81},m224:{m:1,cal:60},mo82:{m:1,cal:82},m29:{m:1,cal:81},
 bazo:{r:'baz'},pzf:{r:'pzf'},skz:{r:'skz'},rpg:{r:'rpg'},jav:{r:'jav'},m72:{r:'baz'},b40:{r:'pzf'},b41:{r:'rpg'}};
for(const k in W){const w=W[k];if(w.g){w.c=w.cal>60?'big':'gun';w.l=260+w.cal*4.2;w.re='gun'}if(w.m){w.c='heavy';w.l=230+w.cal;w.re='tube'}if(w.r){w.c='gun';w.l=w.r==='jav'?260:380;w.re='tube'}}

function shot(id){const w=W[id]||W.k98,o=buf(w.g?.9:w.m?.5:w.r?2.2:w.rpm?.24:.42);
 if(w.g){/* pháo */const k=w.cal/75,s=Math.pow(k,.45),T=.0022*Math.pow(k,.7);
  blast(o,0,1.5,T);noise(o,{a:1.6,dec:.02*s,f0:7000+5000*w.v,f1:900,ft:.012*s});noise(o,{a:1,dec:.075*s,f0:2600*w.v+900,f1:170/s,ft:.05*s});noise(o,{t:.004,a:.8,dec:.17*s,f0:900,f1:190/s,ft:.12});noise(o,{t:.002,a:1.1,dec:.06*s,f0:1500*w.v+300,f1:320/s,ft:.05*s,q:1.1,m:'b'});
  tone(o,{a:.62,f0:190/s,f1:44/s+8,ft:.035*s,dec:.13*s});tone(o,{a:.45,f0:330/s,f1:125/s,ft:.03,dec:.09*s});
  refl(o,[[.006*s,-.32,3500],[.019,.24,1700],[.043,.18,1100],[.079,.13,800]]);hp(o,38);tilt(o,260/s,1.5);sat(o,w.cal>50?2.6:2.2);
  if(w.cal>30){metal(o,.24+rn()*.03,.05,CL.breech)}return norm(o,1)}
 if(w.m){/* cối: ống thép rỗng phụt "thụp" */const f=11200/w.cal;metal(o,0,.12,CL.tin);noise(o,{t:.012,a:1,dec:.02,f0:3800,f1:500,ft:.012});for(const[h,g]of[[1,1],[2.05,.55],[3.1,.4],[4.9,.18]]){tone(o,{t:.012,a:g*.95,f0:f*h*1.5,f1:f*h,ft:.018,dec:.075/Math.sqrt(h)});noise(o,{t:.012,a:g*.9,dec:.06/Math.sqrt(h),f0:f*h,f1:f*h,q:7,m:'b'})}tone(o,{t:.012,a:.8,f0:120,f1:52,ft:.03,dec:.09});refl(o,[[.009,-.25,2200],[.031,.2,1000]]);hp(o,45);tilt(o,300,1.4);sat(o,1.8);return norm(o,1)}
 if(w.r){/* rốc-két và súng không giật */const wh=(t,a,d,f,f1)=>{noise(o,{t,a,att:.03,dec:d,f0:f,f1,ft:d*.8,q:.8,m:'b'});noise(o,{t,a:a*.55,att:.02,dec:d*.8,f0:5200,f1:700,ft:d*.6});noise(o,{t,a:a*.5,att:.03,dec:d*.7,f0:260,f1:120,ft:.3})};
  if(w.r==='jav'){noise(o,{a:.55,dec:.035,f0:2600,f1:250,ft:.03});tone(o,{a:.6,f0:140,f1:70,ft:.02,dec:.06});blast(o,.42,.5,.002);wh(.42,1,.55,1500,420)}
  else{const big=w.r==='skz'||w.r==='pzf';blast(o,0,1.4,big?.0034:.002);noise(o,{a:1.4,dec:big?.05:.028,f0:9500,f1:600,ft:.025});noise(o,{a:.7,dec:big?.16:.08,f0:1100,f1:130,ft:.08});tone(o,{a:1,f0:170,f1:48,ft:.04,dec:big?.15:.09});if(w.r==='baz')wh(.02,.75,.3,2100,600);if(w.r==='rpg')wh(.1,.85,.42,1700,480);if(w.r==='skz')wh(.01,.5,.22,900,260);refl(o,[[.008,-.3,3000],[.027,.22,1300],[.06,.15,900]]);hp(o,40);tilt(o,280,1.5);sat(o,2.2)}return norm(o,1)}
 /* súng cá nhân */const v=()=>rg(.94,1.06),T=w.T/1000*v(),hv=w.T>1.2?1.7:1;
 blast(o,0,1.7,T);noise(o,{a:1.9*v(),att:.0002,dec:w.d*v(),f0:w.f*v(),f1:1500,ft:w.d*1.4});noise(o,{t:.0008,a:1.7,dec:w.d*1.9,f0:w.b*11,f1:w.b*3.6,ft:w.d*2,q:.8,m:'b'});noise(o,{t:.003,a:.9,dec:w.d*3.2,f0:w.b*5,f1:w.b*2.4,ft:w.d*3,q:.9,m:'b'});noise(o,{t:.004,a:w.el*3.4,dec:w.e*v(),f0:3200,f1:260,ft:w.e*.9});
 tone(o,{a:.5,f0:w.b*2.5*v(),f1:w.b*.62,ft:.011*hv,dec:.026*hv*(w.rpm>900?.75:1)});tone(o,{a:.3,f0:w.b*4.4,f1:w.b*1.7,ft:.008,dec:.016*hv});
 refl(o,[[rg(.0042,.0058),-.38,5200],[rg(.013,.017),.22,2600],[rg(.027,.033),.16,1700],[rg(.05,.06),.1,1200]]);hp(o,55);tilt(o,420,.9);sat(o,w.dr);norm(o,1);
 if(w.ml){const iv=w.rpm?60/w.rpm:.1,M=CL[w.mc];metal(o,Math.min(iv*.36,.045),w.ml*.8,M);metal(o,Math.min(iv*.8,.1),w.ml,M);if(w.spring)for(let i=0;i<3;i++)metal(o,.018+i*.013,.03,[[860,.03,1],[1390,.025,.6]])}
 return norm(o,1)}

/* tiếng vọng: sườn đồi và rừng thì cuộn dài, phố xá thì dội gắt */
const TL={small:[.8,.5,.16,'mp40'],rifle:[1.5,.75,.26,'k98'],heavy:[1.9,.6,.34,'ptrd'],gun:[2.3,.55,.42,'m57'],big:[3,.42,.6,'kwk36'],boom:[3.4,.36,.72,'kwk36']};
function tail(c,env){const[L,br,d,rep]=TL[c],city=env==='city',len=city?L*.72:L,src=shot(rep).subarray(0,S*.3|0),out=[];
 for(let ch=0;ch<2;ch++){const o=buf(len),n=city?9:7;/* dội từng nhịp */for(let i=0;i<n;i++){const t=city?.035+i*.036*rg(.75,1.3)+i*i*.004:.09+i*.11*rg(.7,1.35),g=(city?.6:.3)*Math.exp(-t/(d*(city?.7:1.5))),fc=city?3600*Math.exp(-t*3.2)+500:1500*br*Math.exp(-t*1.5)+300,k=1-Math.exp(-PI2_*fc/S);let z=0,y=0;const i0=t*S|0;for(let j=0;j<src.length&&i0+j<o.length;j++){z+=k*(src[j]-z);y+=k*(z-y);o[i0+j]+=y*g*1.6}}
  noise(o,{t:.02,a:city?.5:.34,att:city?.02:.06,dec:d*(city?.55:.85),f0:city?2600*br+500:1500*br+250,f1:city?420:170,ft:d*.9});noise(o,{t:.05,a:.42,att:.09,dec:d*1.1,f0:700*br+200,f1:190,ft:d});hp(o,c==='small'||c==='rifle'?110:60);hp(o,c==='small'||c==='rifle'?110:60);tilt(o,350,1.3);
  /* cuộn sóng */if(!city){let p=rn()*6;const f=rg(3,5);for(let i=0;i<o.length;i++)o[i]*=.72+.28*Math.sin(p+=PI2_*f/S*(1+.4*Math.sin(i/S*2.3)))}out.push(norm(o,.9))}return out}

/* nổ: cỡ 0 lựu đạn, 1 đạn cối, 2 đạn pháo, 3 bom và lựu pháo, 4 tên lửa */
function boom(z){const s=[.62,.85,1.1,1.55,2.3][z],o=buf([1.3,1.7,2.2,3.1,4.6][z]);blast(o,0,1.5,.0024*s);noise(o,{a:1.7,dec:.022*s,f0:12000/Math.sqrt(s),f1:1100,ft:.015*s});noise(o,{a:1.15,dec:.1*s,f0:3400/s,f1:150,ft:.07*s});noise(o,{t:.004,a:1.3,dec:.09*s,f0:2200/s+300,f1:300/s+60,ft:.07*s,q:1,m:'b'});noise(o,{t:.01,a:1,att:.012*s,dec:.3*s,f0:1200/s,f1:150,ft:.25*s});
 tone(o,{a:.75,f0:150/s,f1:30/Math.sqrt(s)+6,ft:.05*s,dec:.2*s});tone(o,{a:.5,f0:260/s,f1:100/s+20,ft:.05*s,dec:.11*s});refl(o,[[.007,-.3,3200],[.024*s,.3,1500],[.061*s,.24,900],[.118*s,.2,600]]);hp(o,34);tilt(o,240,1.6);sat(o,2.8);norm(o,1);
 /* đất đá và mảnh rơi xuống */const n=[26,46,80,130,220][z],L=o.length/S;for(let i=0;i<n;i++){const t=.12*s+Math.pow(rn(),1.5)*(L-.35);if(z===0&&rn()<.3)metal(o,t*.6,.02*rn(),CL.brass);else noise(o,{t,a:rg(.05,.24)*Math.exp(-t/(.8*s)),dec:rg(.004,.022),f0:rg(700,4200),f1:350,ft:.02,m:rn()<.5?'b':'l',q:1.4})}
 noise(o,{t:.16*s,a:.09,att:.18*s,dec:.42*s,f0:2600,f1:700,ft:.7});return norm(o,1)}

/* tiếng lẻ */
const ONE={
 clang(){const o=buf(1.3);blast(o,0,1,.0009);noise(o,{a:1,dec:.012,f0:11000,f1:1800,ft:.01});metal(o,0,.42,CL.hull,.06);tone(o,{a:.6,f0:240,f1:95,ft:.02,dec:.06});sat(o,1.7);return norm(o)},
 pen(){const o=buf(.8);blast(o,0,1.2,.0012);noise(o,{a:1.2,dec:.02,f0:9000,f1:700,ft:.012});metal(o,.002,.22,CL.breech,.08);tone(o,{a:1,f0:210,f1:58,ft:.03,dec:.09});noise(o,{t:.02,a:.4,dec:.12,f0:1500,f1:200,ft:.08});hp(o,50);tilt(o,300,2);sat(o,2);return norm(o)},
 ric(){const o=buf(.75);noise(o,{a:.9,dec:.004,f0:9000,f1:3000,ft:.004});const f=rg(2600,4300),fe=f*rg(.28,.5),r=rg(18,34);let p=0,q=0;for(let i=300;i<o.length;i++){const s=i/S,k=Math.exp(-s/.17);p+=PI2_*(fe+(f-fe)*Math.exp(-s/.2))/S;q+=PI2_*r/S;o[i]+=(Math.sin(p+.8*Math.sin(p*.5))*.5+Math.sin(p*2.01)*.12)*k*(.65+.35*Math.sin(q))*.55}noise(o,{t:.005,a:.18,dec:.12,f0:f,f1:fe,ft:.2,q:5,m:'b'});return norm(o)},
 crack(){/* đạn siêu thanh bay sát đầu */const o=buf(.35);blast(o,0,1.4,.00018);blast(o,.0004,-1.1,.00016);noise(o,{a:.8,dec:.0035,f0:16000,f1:4000,ft:.003,m:'h'});noise(o,{t:.004,a:.16,att:.004,dec:.05,f0:5200,f1:1300,ft:.05,q:2.5,m:'b'});return norm(o)},
 wood(){const o=buf(1.1);for(let i=0;i<9;i++){const t=i?Math.pow(rn(),1.4)*.55:0;metal(o,t,i?.25*rn():.6,[[rg(420,700),.012,1],[rg(900,1500),.008,.8],[rg(2000,3200),.004,.5]]);noise(o,{t,a:.5*rn()+.1,dec:.012,f0:5200,f1:800,ft:.01})}noise(o,{t:.25,a:.35,att:.1,dec:.16,f0:3400,f1:900,ft:.2});tone(o,{t:.5,a:.25,f0:140,f1:70,ft:.04,dec:.06});return norm(o)},
 rub(){const o=buf(1);noise(o,{a:1.5,dec:.09,f0:2600,f1:450,ft:.06});tone(o,{a:.25,f0:150,f1:60,ft:.03,dec:.07});for(let i=0;i<34;i++)noise(o,{t:Math.pow(rn(),1.6)*.75,a:rg(.1,.5),dec:rg(.004,.02),f0:rg(500,2800),f1:300,ft:.02,m:'b',q:1.5});return norm(o)},
 fall(){/* nhà sập */const o=buf(3.6);noise(o,{a:.8,att:.18,dec:.75,f0:900,f1:110,ft:.7});tone(o,{t:.25,a:.45,f0:95,f1:44,ft:.2,dec:.4});for(let i=0;i<150;i++){const t=.05+Math.pow(rn(),1.3)*3;noise(o,{t,a:rg(.1,.85)*Math.exp(-t/1.1),dec:rg(.006,.05),f0:rg(300,2600),f1:180,ft:.03,m:'b',q:1.3})}for(let i=0;i<5;i++)tone(o,{t:rg(.2,1.4),a:rg(.4,.9),f0:rg(110,180),f1:55,ft:.03,dec:.08});hp(o,45);tilt(o,300,1.8);sat(o,1.6);return norm(o)},
 inc(){/* đạn pháo rơi: tiếng rít trầm dần, dồn lại */const L=1.15,o=buf(L);let p=0,z=0,y=0;for(let i=0;i<o.length;i++){const s=i/o.length,f=1750-1050*s*s,e=Math.pow(s,1.7)*(s>.97?(1-s)/.03:1);p+=PI2_*f/S;const n=rn()*2-1;const g=2*Math.sin(Math.PI*f/S);z+=g*(n-z*.16-y);y+=g*z;o[i]=(z*.5+Math.sin(p+.3*Math.sin(p*.013))*.16)*e}return norm(o)},
 flut(){/* đạn cối: phành phạch nhẹ */const o=buf(.6);noise(o,{a:1,att:.45,dec:.05,f0:900,f1:1500,ft:.3,q:1.6,m:'b'});for(let i=0;i<o.length;i++)o[i]*=.6+.4*Math.sin(i/S*PI2_*31);return norm(o)},
 mslin(){const o=buf(1.35);noise(o,{a:1,att:1.1,dec:.09,f0:300,f1:1500,ft:.9});noise(o,{a:.7,att:1.2,dec:.05,f0:1400,f1:4200,ft:.8,q:1.2,m:'b'});sat(o,1.6);return norm(o)},
 salvo(){/* dàn phản lực */const o=buf(3.4);for(let i=0;i<12;i++){const t=i*.21;noise(o,{t,a:.8,att:.025,dec:.26,f0:rg(1400,2100),f1:380,ft:.22,q:.8,m:'b'});noise(o,{t,a:.5,dec:.1,f0:3000,f1:200,ft:.08});tone(o,{t,a:.5,f0:130,f1:58,ft:.05,dec:.12})}sat(o,1.9);return norm(o)},
 fuel(){const o=buf(1.8);noise(o,{a:1,att:.09,dec:.4,f0:1100,f1:140,ft:.35});tone(o,{t:.02,a:.4,f0:95,f1:48,ft:.1,dec:.2});noise(o,{t:.03,a:.8,att:.1,dec:.35,f0:900,f1:350,ft:.4,q:.9,m:'b'});hp(o,45);tilt(o,300,1.2);sat(o,1.7);return norm(o)},
 foot(){const o=buf(.22);tone(o,{a:.25,f0:140,f1:80,ft:.015,dec:.02});noise(o,{a:.9,dec:.022,f0:2400,f1:350,ft:.02});for(let i=0;i<7;i++)noise(o,{t:.008+rn()*.09,a:rg(.08,.32),dec:.004,f0:rg(1500,5000),f1:900,ft:.01,m:'b',q:1.2});return norm(o)},
 brass(){const o=buf(.6);let t=0,a=.8;for(let i=0;i<4;i++){metal(o,t,a,CL.brass,.05);t+=rg(.05,.13);a*=.5}return norm(o)},
 ping(){const o=buf(1.3);metal(o,0,1,CL.ping,.004);metal(o,.02,.3,CL.brass);return norm(o)},
 shell(){const o=buf(1.5);let t=0,a=.8;for(let i=0;i<4;i++){metal(o,t,a,CL.shell,.03);t+=rg(.12,.24);a*=.5}return norm(o)},
 bolt(){/* kéo khoá nòng: mở, giật lùi, đẩy tới, khoá */const o=buf(.8);metal(o,.02,.5,CL.bolt);noise(o,{t:.06,a:.16,att:.03,dec:.03,f0:3600,f1:2400,ft:.1,q:1.5,m:'b'});metal(o,.15,.85,CL.bolt);metal(o,.16,.2,CL.heavy);noise(o,{t:.3,a:.2,att:.05,dec:.03,f0:3000,f1:4200,ft:.1,q:1.5,m:'b'});metal(o,.42,1,CL.bolt);metal(o,.5,.7,CL.heavy);return norm(o)}};
const RL={clip:[[.1,.7,'bolt'],[.25,.9,'bolt'],[.8,.35,'brass'],[.95,.8,'tin'],[1.05,.6,'tin'],[1.6,.9,'bolt'],[1.72,1,'bolt']],mag:[[.08,.6,'tin'],[.22,.4,'tin'],[1.05,.55,'tin'],[1.18,1,'heavy'],[1.55,.8,'bolt'],[1.68,1,'bolt']],pan:[[.1,.7,'tin'],[.35,.5,'heavy'],[1.2,.8,'tin'],[1.32,1,'heavy'],[1.75,.9,'bolt'],[1.9,1,'bolt']],belt:[[.08,.8,'heavy'],[.3,.6,'tin'],[.95,.3,'brass'],[1.1,.35,'brass'],[1.25,.3,'brass'],[1.5,1,'heavy'],[1.8,.9,'bolt'],[1.95,1,'heavy']],tube:[[.3,.6,'heavy'],[1.1,.8,'tin'],[1.6,1,'heavy']],gun:[[.12,.9,'breech'],[1.05,.55,'shell'],[1.3,.8,'breech'],[1.55,1,'breech']]};
function reload(k){const o=buf(2.4);for(const[t,a,m]of RL[k]||RL.mag){metal(o,t+rg(-.02,.02),a*.8,CL[m]);noise(o,{t:t+.01,a:.08*a,dec:.03,f0:3500,f1:1200,ft:.03})}noise(o,{t:.4,a:.05,att:.2,dec:.2,f0:1800,f1:900,ft:.3,m:'b',q:1});return norm(o)}

/* ---- xe: tiếng máy dựng từ từng lần nổ xi-lanh ----
   n: số xi-lanh. rpm: vòng tua định mức. id: tỉ lệ vòng tua khi nổ không tải. p: cộng hưởng ống xả. dz: độ gõ diesel. un: nổ lệch nhịp (V8). wh: tiếng rít hộp số/tăng áp [Hz, độ to] */
const EN={
 mk4:{n:6,rpm:1000,id:.55,p:[78,190],rough:.5,w:.35,tr:'iron',l:330},ft17:{n:4,rpm:1500,id:.5,p:[96,240],rough:.45,w:.3,tr:'iron',l:270},a7v:{n:8,rpm:900,id:.55,p:[72,170],rough:.5,w:.35,tr:'iron',l:330},
 sher:{n:9,rpm:2100,id:.36,p:[92,230],rough:.3,w:.3,tr:'rub',l:330},m8:{n:6,rpm:2600,id:.32,p:[120,290],rough:.2,w:.25,l:230},t34:{n:12,rpm:1750,id:.36,p:[74,205],rough:.35,dz:.75,w:.3,tr:'steel',l:390,wh:[930,.05]},ba64:{n:4,rpm:2700,id:.32,p:[130,330],rough:.25,w:.2,l:210},
 pz4:{n:12,rpm:2500,id:.3,p:[104,265],rough:.18,w:.35,tr:'steel',l:320,wh:[1240,.05]},tiger:{n:12,rpm:2200,id:.3,p:[64,168],rough:.24,w:.45,tr:'heavy',l:400,wh:[720,.07]},sdk:{n:6,rpm:2700,id:.32,p:[118,280],rough:.2,w:.25,tr:'steel',l:240},
 chaf:{n:16,rpm:2400,id:.3,p:[98,220],rough:.22,un:.25,w:.25,tr:'rub',l:290},abr:{tb:1,l:340,id:.72,tr:'rub'},brad:{n:8,rpm:2200,id:.34,p:[82,225],rough:.25,dz:.6,un:.18,w:.3,tr:'rub',l:310,wh:[2250,.07]},hum:{n:8,rpm:2700,id:.3,p:[110,270],rough:.2,dz:.55,un:.2,w:.25,l:220},
 t72:{n:12,rpm:1900,id:.38,p:[70,195],rough:.32,dz:.8,w:.3,tr:'steel',l:380,wh:[1850,.08]},bmp:{n:6,rpm:2400,id:.34,p:[92,240],rough:.28,dz:.7,w:.25,tr:'steel',l:290,wh:[1500,.06]},
 m48:{n:12,rpm:2300,id:.34,p:[80,212],rough:.28,dz:.65,w:.3,tr:'rub',l:360,wh:[1100,.05]},m41:{n:6,rpm:2700,id:.32,p:[108,262],rough:.26,w:.3,tr:'rub',l:290},m113:{n:12,rpm:2400,id:.34,p:[122,300],rough:.2,dz:.55,w:.25,tr:'rub',l:270,wh:[1950,.09]},t54:{n:12,rpm:1950,id:.37,p:[72,198],rough:.33,dz:.8,w:.3,tr:'steel',l:380,wh:[1500,.06]},pt76:{n:6,rpm:1850,id:.38,p:[84,220],rough:.32,dz:.72,w:.28,tr:'steel',l:300,wh:[1150,.05]},
 truck:{n:6,rpm:2300,id:.3,p:[112,270],rough:.25,w:.25,l:210,wh:[640,.05]},mtruck:{n:6,rpm:2000,id:.34,p:[86,215],rough:.22,dz:.7,w:.3,l:250,wh:[2600,.08]},wagon:{horse:1,l:200},bike:{bike:1,l:120}};
/* lọc vòng tròn để vòng lặp không bị "tạch" */
function loopN(o,a,f,q,m,mod){const n=o.length;let z1=0,z2=0;const g=Math.tan(Math.PI*f/S),k=1/q,a1=1/(1+g*(g+k)),a2=g*a1,a3=g*a2,src=new Float32Array(n);for(let i=0;i<n;i++)src[i]=rn()*2-1;for(let r=0;r<2;r++)for(let i=0;i<n;i++){const x=src[i],v3=x-z2,v1=a1*z1+a2*v3,v2=z2+a2*z1+a3*v3;z1=2*v1-z1;z2=2*v2-z2;if(r)o[i]+=(m==='l'?v2:m==='b'?v1*k:x-k*v1-v2)*a*(mod?mod(i/n):1)}}
function add(o,i0,x){const n=o.length;for(let i=0;i<x.length;i++)o[(i0+i)%n]+=x[i]}
function rms(o,r){let s=0;for(const v of o)s+=v*v;const k=r/Math.sqrt(s/o.length||1);let m=0;for(let i=0;i<o.length;i++){o[i]=Math.tanh(o[i]*k);m=Math.max(m,Math.abs(o[i]))}return o}
function engine(id){const e=EN[id];
 if(e.tb){/* tua-bin khí AGT1500: rít cao, gió ù, gần như không có tiếng nổ */const o=buf(2.5);loopN(o,.5,900,.6,'l');loopN(o,.45,2400,1.2,'b');loopN(o,.7,130,.8,'l');for(const[f,a]of[[1240,.05],[2480,.035],[3720,.075],[5580,.04],[186,.1],[372,.06]]){const c=Math.round(f*2.5)/2.5;for(let i=0;i<o.length;i++)o[i]+=Math.sin(PI2_*c*i/S+.6*Math.sin(PI2_*2*i/o.length*3))*a}return rms(o,.26)}
 if(e.horse){/* vó ngựa, bánh gỗ cọt kẹt */const o=buf(2.4);for(let h=0;h<2;h++)for(let b=0;b<4;b++)for(const d of[0,.09,.3,.39]){const x=buf(.16);tone(x,{a:.8,f0:rg(620,780),f1:rg(330,420),ft:.01,dec:.013});noise(x,{a:1.2,dec:.01,f0:3000,f1:500,ft:.01});metal(x,.001,.06,CL.bolt);add(o,((b*.6+d+h*.14)*S)|0,x)}loopN(o,.09,420,.8,'l',t=>.6+.4*Math.sin(t*PI2_*4));for(let i=0;i<5;i++){const x=buf(.35),f=rg(380,620);let p=0;for(let j=0;j<x.length;j++){const s=j/x.length;p+=PI2_*(f+90*Math.sin(s*5))/S;x[j]=Math.sign(Math.sin(p))*.03*Math.sin(Math.PI*s)}add(o,rn()*o.length|0,x)}return rms(o,.12)}
 if(e.bike){const o=buf(2);for(let i=0;i<24;i++){const x=buf(.05);metal(x,0,.4,CL.chain.map(m=>[m[0]*3,m[1]*.4,m[2]]));add(o,(i/24*o.length)|0,x)}loopN(o,.25,700,.8,'l');loopN(o,.1,2600,1,'b');return rms(o,.06)}
 const cyc=Math.max(10,Math.round(1.9*e.rpm/120)),T=120/e.rpm,o=buf(cyc*T),amp=[],off=[];for(let c=0;c<e.n;c++){amp.push(1+rg(-e.rough,e.rough));off.push(rg(-.03,.03)+(e.un?(c%2?e.un:0):0))}
 const pd=Math.min(.03,T/e.n*3.2);for(let k=0;k<cyc;k++)for(let c=0;c<e.n;c++){const x=buf(pd*3),a=amp[c]*rg(.86,1.14),t=(k+(c+off[c])/e.n)*T;tone(x,{a:a*.6,f0:e.p[0]*2.1,f1:e.p[0],ft:.005,dec:pd*.55});tone(x,{a:a*.5,f0:e.p[1]*1.5,f1:e.p[1],ft:.004,dec:pd*.3});noise(x,{a:a*1.5,dec:pd*.34,f0:3200,f1:420,ft:pd*.4});noise(x,{a:a*1.3,dec:pd*.3,f0:e.p[1]*4,f1:e.p[1]*1.8,ft:pd*.3,q:1.6,m:'b'});if(e.dz)noise(x,{t:.0008,a:a*e.dz*1.9,dec:.0022,f0:rg(1500,2600),f1:1300,ft:.004,q:3,m:'b'});add(o,Math.floor(((t%(cyc*T))+cyc*T)%(cyc*T)*S),x)}
 loopN(o,e.w*.9,320,.7,'l');loopN(o,e.w*.35,1500,.8,'b');if(e.wh){const L=o.length/S,f=Math.round(e.wh[0]*L)/L;for(let i=0;i<o.length;i++)o[i]+=(Math.sin(PI2_*f*i/S)+.4*Math.sin(PI2_*f*2*i/S))*e.wh[1]*3*(1+.2*Math.sin(PI2_*3*i/o.length))}
 {const m=o.reduce((a,b)=>a+b,0)/o.length;for(let i=0;i<o.length;i++)o[i]-=m}{const k=Math.exp(-PI2_*300/S);let x1=o[o.length-1],y=0;for(let q=0;q<2;q++){let X1=x1;for(let i=0;i<o.length;i++){const x=o[i];y=k*(y+x-X1);X1=x;if(q)o[i]=x+y*1.3}}}
 return rms(o,.24)}
/* xích: mắt xích nện vào bánh dẫn hướng */
function track(k){const c={iron:[7,.9,.7,0],rub:[17,.35,1.35,.12],steel:[15,.75,1,.5],heavy:[11,.85,.72,.4]}[k],o=buf(2.2),n=Math.round(c[0]*2.2);for(let i=0;i<n;i++){const x=buf(.2);metal(x,0,c[1]*rg(.45,1),CL.chain.map(m=>[m[0]*c[2]*rg(.92,1.08),m[1]*(k==='iron'?2.2:1),m[2]]));tone(x,{a:.35,f0:150*c[2],f1:80,ft:.01,dec:.02});if(k==='iron')metal(x,.03,.3*rn(),CL.heavy);add(o,((i+rg(-.12,.12)+1)/n*o.length)%o.length|0,x)}
 loopN(o,.22,520,.7,'l',t=>.8+.2*Math.sin(t*PI2_*5));if(c[3])for(let i=0;i<4;i++){/* rít kim loại */const x=buf(rg(.18,.5)),f=rg(1150,2100);let p=0;for(let j=0;j<x.length;j++){const s=j/x.length;p+=PI2_*(f*(1+.05*Math.sin(s*9)))/S;x[j]=(Math.sin(p)+.5*Math.sin(p*2.02)+.3*Math.sin(p*3.01))*.09*c[3]*Math.sin(Math.PI*s)}add(o,rn()*o.length|0,x)}return rms(o,.2)}
const LP_={
 wheel(){const o=buf(2);loopN(o,.7,480,.7,'l');loopN(o,.25,1500,.8,'b');for(let i=0;i<30;i++){const x=buf(.03);noise(x,{a:.3*rn(),dec:.004,f0:2600,f1:900,ft:.01});add(o,rn()*o.length|0,x)}return rms(o,.13)},
 heli(){/* cánh quạt chém gió */const o=buf(2),n=Math.round(19.2*2);for(let i=0;i<n;i++){const x=buf(.09),a=i%4===0?1.1:.95;tone(x,{a:.9*a,f0:190,f1:62,ft:.012,dec:.018});noise(x,{a:2.4*a,att:.003,dec:.013,f0:2300,f1:300,ft:.01});add(o,i/n*o.length|0,x)}loopN(o,.3,1100,.7,'b',t=>.6+.4*Math.cos(t*PI2_*n));for(const[f,a]of[[1180,.05],[2360,.03],[3140,.03]])for(let i=0;i<o.length;i++)o[i]+=Math.sin(PI2_*f*i/S)*a;return rms(o,.3)},
 huey(){/* UH-1: hai cánh, tiếng phành phạch */const o=buf(1.85),n=20;for(let i=0;i<n;i++){const x=buf(.13),a=rg(.92,1.08);tone(x,{a:1.1*a,f0:170,f1:46,ft:.018,dec:.03});noise(x,{a:2.8*a,att:.004,dec:.02,f0:1500,f1:240,ft:.016});noise(x,{t:.012,a:1.2*a,dec:.012,f0:900,f1:400,ft:.01,m:'b',q:1.3});add(o,i/n*o.length|0,x)}loopN(o,.25,900,.7,'b');for(const[f,a]of[[1620,.035],[3240,.02]])for(let i=0;i<o.length;i++)o[i]+=Math.sin(PI2_*f*i/S)*a;return rms(o,.3)},
 drone(){const o=buf(2);for(const f of[402,409.5,418,431])for(let h=1;h<14;h++){const w=PI2_*f*h/S,p=rn()*6;for(let i=0;i<o.length;i++)o[i]+=Math.sin(w*i+p+.5*h*Math.sin(PI2_*3*i/o.length+f))*.24/Math.pow(h,.75)}loopN(o,.6,3600,1,'b');return rms(o,.24)},
 prop(){/* động cơ hình sao 18 xi-lanh, bổ nhào */const o=buf(2),n=2*380;for(let i=0;i<n;i++){const x=buf(.02),a=rg(.8,1.2);tone(x,{a,f0:260,f1:120,ft:.003,dec:.005});noise(x,{a:1.1*a,dec:.003,f0:2500,f1:500,ft:.003});add(o,i/n*o.length|0,x)}for(let h=1;h<9;h++)for(let i=0;i<o.length;i++)o[i]+=Math.sin(PI2_*88*h*i/S)*.3/Math.pow(h,.5);loopN(o,.7,900,.7,'l');return rms(o,.3)},
 jet(){const o=buf(2.5);loopN(o,1,420,.6,'l');loopN(o,.7,1400,.7,'b');loopN(o,.4,4200,1,'b');const c=PI2_/S;for(const[f,a]of[[2400,.03],[3920,.02]])for(let i=0;i<o.length;i++)o[i]+=Math.sin(c*f*i)*a;return rms(o,.33)},
 fire(){const o=buf(3);loopN(o,.3,260,.7,'l',t=>.7+.3*Math.sin(t*PI2_*7)*Math.sin(t*PI2_*3));for(let i=0;i<90;i++){const x=buf(.03);noise(x,{a:rg(.1,.9)*rn(),dec:rg(.0008,.004),f0:rg(1500,6500),f1:1200,ft:.01,m:'b',q:1.4});add(o,rn()*o.length|0,x)}return rms(o,.13)},
 wind(){const o=buf(6);loopN(o,1,260,.7,'l',t=>.6+.4*Math.sin(t*PI2_*2)*Math.sin(t*PI2_));loopN(o,.22,760,2,'b',t=>.4+.6*Math.pow(Math.sin(t*PI2_*1.5)**2,1.5));return rms(o,.1)}};
return{S,W,EN,shot,tail,boom,ONE,reload,engine,track,LOOP:LP_}};
const SYN=mkSYN();
if(typeof module!=='undefined')module.exports=SYN;

/* ===== PHÁT TIẾNG TRONG GAME ===== */
var AC=null,mute=false;
const BK={},SQ=[];let vN=0,sEnv='open',sG=null,sBusy=false;const SA=new Map(),LV=new Map(),TG={};
SYN.W.m230={g:1,cal:30,v:.8,rpm:625,c:'gun',l:380,re:'gun'};SYN.W.hyd={r:'rpg',c:'gun',l:360,re:'tube'};
function audio(){if(AC){if(AC.state!=='running')AC.resume();return}try{AC=new(window.AudioContext||webkitAudioContext)({latencyHint:'interactive'});const c=AC.createDynamicsCompressor(),w=AC.createWaveShaper(),o=AC.createGain();c.threshold.value=-15;c.ratio.value=5;c.knee.value=10;c.attack.value=.0015;c.release.value=.17;const v=new Float32Array(1025);for(let i=0;i<1025;i++){const x=(i-512)/512*1.6;v[i]=Math.tanh(x)*.98}w.curve=v;
 AC.sfx=AC.createGain();AC.sfx.gain.value=.62;AC.lp=AC.createGain();AC.lp.gain.value=0;AC.lp.connect(AC.sfx);AC.sfx.connect(c);c.connect(w);w.connect(o);o.connect(AC.destination);AC.out=o;sndVol();AC.resume()}catch(e){AC=null}}
const sndVol=()=>{if(AC)AC.out.gain.value=mute?0:save.vol??1};
document.addEventListener('visibilitychange',()=>{if(!AC)return;if(document.hidden)AC.suspend();else AC.resume()});
/* bộ đệm: khoá "w:ak", "t:rifle", "b:2", "o:ric", "r:mag", "e:t34", "k:steel", "l:heli" */
const VAR={w:3,b:3,t:2,o:2};
function sGen(SYN,k,env){const[a,b]=k.split(':'),x=a==='w'?SYN.shot(b):a==='t'?SYN.tail(b,env):a==='b'?SYN.boom(+b):a==='o'?SYN.ONE[b]():a==='r'?SYN.reload(b):a==='e'?SYN.engine(b):a==='k'?SYN.track(b):SYN.LOOP[b]();return Array.isArray(x)?x:[x]}
/* luồng nền: dựng tiếng mà không làm khựng hình; nơi nào chặn worker thì dựng dần ở luồng chính */
let SWK=null;const sPend={};function sWorker(){if(SWK!==null)return;try{SWK=new Worker(URL.createObjectURL(new Blob(['const SYN=('+mkSYN+')();'+sGen+';onmessage=e=>{const[k,v]=e.data;try{const x=sGen(SYN,k,v);postMessage([k,v,x],x.map(a=>a.buffer))}catch(q){postMessage([k,v,0])}}'],{type:'text/javascript'})));SWK.onmessage=e=>{const[k,v,x]=e.data;sPend[k]=Math.max(0,(sPend[k]||1)-1);if(x&&AC&&(k[0]!=='t'||v===sEnv))sPut(k,x)};SWK.onerror=e=>{e.preventDefault&&e.preventDefault();SWK=0;for(const k in sPend){for(let i=0;i<sPend[k];i++)SQ.push(k);delete sPend[k]}sWork()}}catch(e){SWK=0}}
const sMake=k=>sPut(k,sGen(SYN,k,sEnv));
function sPut(k,x){const B=AC.createBuffer(x.length,x[0].length,SYN.S);x.forEach((d,i)=>B.getChannelData(i).set(d));(BK[k]=BK[k]||[]).push(B);return B}
const sGet=k=>{const L=BK[k];return L&&L.length?L[Math.random()*L.length|0]:sMake(k)};
/* dựng dần trong lúc chơi để không khựng hình */
function sWork(){sWorker();if(SWK){for(const k of SQ)if((BK[k]||[]).length+(sPend[k]||0)<(VAR[k[0]]||1)){sPend[k]=(sPend[k]||0)+1;SWK.postMessage([k,sEnv])}SQ.length=0;return}if(sBusy)return;sBusy=true;const f=()=>{if(!AC||!SQ.length){sBusy=false;return}const k=SQ.shift();if((BK[k]||[]).length<(VAR[k[0]]||1))try{sMake(k)}catch(e){}setTimeout(f,24)};setTimeout(f,60)}
function sPrep(){const E=(G.blds&&G.blds.length>=9)?'city':'open';if(E!==sEnv){sEnv=E;for(const k in BK)if(k[0]==='t')delete BK[k];for(const k in sPend)if(k[0]==='t')delete sPend[k]}SA.clear();SQ.length=0;const w=new Set,e=new Set,k1=[];
 for(const s of G.side)for(const u of Object.values(s.sp||{})){if(u.men)u.men.forEach(m=>w.add(typeof m==='string'?m:m.id));if(u.veh){const v=VH[u.veh];[v.gun,v.mg].forEach(q=>q&&w.add(q));if(!v.f)e.add(u.veh)}}
 const W=[...w].filter(q=>SYN.W[q]);for(let n=0;n<3;n++){for(const q of W)k1.push('w:'+q);for(let z=0;z<4;z++)k1.push('b:'+z);if(n<2)for(const c of['rifle','small','heavy','gun','big','boom'])k1.push('t:'+c)}
 for(const q of e){k1.push('e:'+q);const t=SYN.EN[q]&&SYN.EN[q].tr;if(t)k1.push('k:'+t)}for(const o of['ric','clang','pen','crack','inc','flut','rub','wood','fall','bolt','foot','fuel','brass'])k1.push('o:'+o);k1.push('l:wind','l:fire','l:wheel');SQ.push(...k1);sWork()}
/* vị trí nghe: trên cao khi chỉ huy, tại mắt lính khi nhập vai */
function sPos(x,y,l){if(x==null)return{g:1,p:0,f:19000,d:0,t:0};let dx,dy,h,p;if(FP.on){dx=x-eye[0];dy=y-eye[2];h=6;const a=Math.atan2(dy,dx)-FP.yaw,r=hyp(dx,dy);p=Math.sin(a)*Math.min(1,r/40)*.85}else{dx=x-cam.x;dy=y-cam.y;h=150/cam.z;p=cl((dx*Math.cos(cam.r)+dy*Math.sin(cam.r))*cam.z/520,-.9,.9)}const d=Math.sqrt(dx*dx+dy*dy+h*h);
 return{g:(G.demo?.22:1)/(1+Math.pow(d/l,1.75)),p,f:18500*Math.exp(-d/420)+650,d,t:Math.min(.5,Math.max(0,d-h)/2400)}}
function sPlay(k,q,g,t=0,rate=1){g*=q.g;if(g<.012||vN>(VW<900?32:46)&&g<.2)return;const s=AC.createBufferSource(),a=AC.createGain();s.buffer=sGet(k);s.playbackRate.value=rate;a.gain.value=g;let o=s;if(q.f<15000){const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=q.f;f.Q.value=.4;o.connect(f);o=f}o.connect(a);o=a;if(q.p&&AC.createStereoPanner){const p=AC.createStereoPanner();p.pan.value=q.p;o.connect(p);o=p}o.connect(AC.sfx);vN++;s.onended=()=>{vN--;o.disconnect()};s.start(Math.max(AC.currentTime,t)+q.t)}
const jit=v=>1+(Math.random()*2-1)*v;
const LVL={small:.55,rifle:.68,heavy:.9,gun:1,big:1.1};
/* một phát bắn: thân tiếng, tiếng vọng, tiếng cơ khí */
function sShot(id,x,y,t,u){const w=SYN.W[id],q=sPos(x,y,w.l),own=x==null||FP.on&&u&&(u===FP.m||u===FP.v);if(q.g<.012)return;const L=LVL[w.c]*(own&&!w.g?.95:1);sPlay('w:'+id,q,L,t,jit(.025));
 const n=AC.currentTime,gp=w.rpm?.2:.07,tk=own?'own':w.c;if(!(TG[tk]>n)){TG[tk]=n+gp;const r=sPos(x,y,w.l*1.9);sPlay('t:'+(w.c==='small'&&w.l<140?'small':w.c),r,(w.rpm?.34:.5)*L,t+.012,jit(.05))}
 if(q.g>.4||own){const m=own?.42:.16;if(w.ba)sPlay('o:bolt',q,m,t+(own?.42:.6),jit(.06));if(w.ping&&u&&u.mag===0)sPlay('o:ping',q,own?.4:.2,t+.06);if(own&&!w.g&&!w.m&&!w.r&&Math.random()<.5)sPlay('o:brass',q,.07,t+.38,jit(.1));if(own&&w.g&&!w.rpm)sPlay('r:gun',q,.4,t+.7)}}
function sPump(s,n){while(s.nx<=Math.min(s.gt,n+.07)){if(s.nx<n-.12)s.nx=n;sShot(s.id,s.x,s.y,s.nx,s.u);s.nx+=60/SYN.W[s.id].rpm*jit(.012)}}
function sAuto(id,x,y,u){const n=AC.currentTime,k=u&&typeof u==='object'?(u.id||0)+(u.veh?'v':'m')+id:id+(x/50|0)+'_'+(y/50|0);let s=SA.get(k);if(!s||n>s.gt+.3)SA.set(k,s={id,nx:n+.004,gt:0});s.x=x;s.y=y;s.u=u;s.gt=n+Math.max(.1,57/SYN.W[id].rpm);sPump(s,n)}
/* k: mã vũ khí, "boom:bán kính", "re:mã vũ khí" hoặc tên tiếng lẻ */
const S1={ric:[150,.4],clang:[330,.75],pen:[330,.8],wood:[230,.6],rub:[240,.7],fall:[480,1],fuel:[380,.7],salvo:[900,.9]};
function playS(k,x,y,u){if(!AC||mute||!run||AC.state!=='running')return;const n=AC.currentTime,w=SYN.W[k];
 if(w){if(w.rpm)return sAuto(k,x,y,u);if(TG[k]>n)return;TG[k]=n+.03;return sShot(k,x,y,n,u)}
 const[a,b]=k.split(':');if(TG[a]>n)return;
 if(a==='boom'){TG[a]=n+.035;const r=+b,z=r<27?0:r<39?1:r<55?2:r<95?3:4,l=[250,330,430,640,1300][z],q=sPos(x,y,l);sPlay('b:'+z,q,r<18?.45:[.75,.9,1.05,1.25,1.5][z],n,jit(.07));if(z)sPlay('t:boom',sPos(x,y,l*1.8),.3+z*.1,n+.05,jit(.08)*(z>2?.82:1));return}
 if(a==='re'){const v=SYN.W[b];if(!v)return;const own=FP.on&&u&&u===FP.m,q=sPos(x,y,90);if(!own&&(q.g<.45||Math.random()<.5))return;TG[a]=own?0:n+.4;return sPlay('r:'+v.re,q,own?.5:.2,n,own?cl(2.05/(WP[b].rl||2),.6,1.5):jit(.06))}
 const s=S1[a];if(s){TG[a]=n+.06;sPlay('o:'+a,sPos(x,y,s[0]),s[1],n,jit(.08))}}
/* vòng lặp: máy xe, xích, cánh quạt, gió, lửa */
function sLoop(id,k,q,g,rate,f){const n=AC.currentTime;g*=q.g;let o=LV.get(id);if(!o){if(g<.008)return;if(!BK[k]){if(!sPend[k]&&!SQ.includes(k)){SQ.unshift(k);sWork()}return}const s=AC.createBufferSource(),a=AC.createGain(),l=AC.createBiquadFilter(),p=AC.createStereoPanner?AC.createStereoPanner():AC.createGain();s.buffer=sGet(k);s.loop=true;s.playbackRate.value=rate;a.gain.value=0;l.type='lowpass';l.Q.value=.4;l.frequency.value=f||q.f;if(p.pan)p.pan.value=q.p;s.connect(l);l.connect(a);a.connect(p);p.connect(AC.lp);s.start(n,Math.random()*s.buffer.duration);LV.set(id,o={s,a,l,p})}o.on=1;o.a.gain.setTargetAtTime(g,n,.12);o.s.playbackRate.setTargetAtTime(rate,n,.16);o.l.frequency.setTargetAtTime(Math.min(18000,f||q.f),n,.15);if(o.p.pan)o.p.pan.setTargetAtTime(q.p,n,.1)}
let sT=0,sTh=0,sFt=0,sFx=0,sFy=0;
function sndTick(dt){if(!AC||AC.state!=='running'||!G)return;const n=AC.currentTime;if(G!==sG){sG=G;sPrep();for(const v of G.vs)v._s=null}
 const live=run&&!mute&&(!paused||G.demo||NET.on)&&$('brief').hidden&&$('info').hidden;if(live)for(const[k,s]of SA){sPump(s,n);if(n>s.gt+1.5)SA.delete(k)}
 if((sT-=dt)>0)return;const D=.08-sT;sT=.08;AC.lp.gain.setTargetAtTime(live?1:0,n,live?.2:.07);if(!live)return;for(const o of LV.values())o.on=0;
 /* xe: chọn những chiếc nghe rõ nhất */const L=[];for(const v of G.vs){if(v.dead||v.d.f)continue;const e=SYN.EN[v.d.id];if(!e)continue;const s=v._s||(v._s={x:v.x,y:v.y,sp:0}),sp=hyp(v.x-s.x,v.y-s.y)/D/Math.max(1,G.demo?1:speed);s.x=v.x;s.y=v.y;s.sp+=(Math.min(sp,v.d.spd*1.5)-s.sp)*.35;const q=sPos(v.x,v.y,e.l*.62);if(q.g>.02)L.push([q.g*(FP.v===v?9:1),v,e,s.sp/v.d.spd,q])}
 L.sort((a,b)=>b[0]-a[0]);for(const[,v,e,r0,q]of L.slice(0,6)){const own=FP.on&&FP.v===v,r=cl(r0,0,1.15),i='v'+v.id;if(e.horse||e.bike){if(r>.08)sLoop(i,'e:'+v.d.id,q,.5,.55+r*.5);continue}
  sLoop(i,'e:'+v.d.id,q,(own?.42:.3)*(.55+.45*Math.min(1,r*1.6)),(e.id+(1-e.id)*r)*(1+.012*Math.sin(n*1.7+v.id)),own?4200:0);if(r>.06)sLoop(i+'k',e.tr?'k:'+e.tr:'l:wheel',q,(own?.34:e.tr?.25:.12)*Math.min(1,.25+r),.35+r*.8,own?3200:0)}
 const dop=(p,q)=>{const vr=p._d?(q.d-p._d)/D:0;p._d=q.d;return cl(1-vr/1500,.72,1.35)};
 G.pl.forEach((p,i)=>{if(p.msl){if(p.t>4.7&&!p.wz){p.wz=1;sPlay('o:mslin',sPos(p.x,p.y,1100),1,n)}return}if(p.heli){const q=sPos(p.x,p.y,430);sLoop('h'+i,G.era==='vn'?'l:huey':'l:heli',q,.6,(p.drop?.92:1)*dop(p,q))}else{const q=sPos(p.x,p.y,520),m=!p.cg&&(G.era==='mod'||G.era==='vn');sLoop('p'+i,m?'l:jet':'l:prop',q,m?1:.75,dop(p,q))}});
 G.dr.forEach((d,i)=>{const q=sPos(d.x,d.y,190);sLoop('d'+i,'l:drone',q,.42,dop(d,q))});
 {let b=null,bg=.03;for(const w of G.wr)if(G.t-w.t<w.burn&&w.burn>5){const q=sPos(w.x,w.y,130);if(q.g>bg){bg=q.g;b=q}}if(b)sLoop('f','l:fire',b,.4,1)}
 sLoop('w','l:wind',{g:G.demo?.3:1,p:0,f:9000},FP.on?.2:.12,1);
 /* đạn đang rơi và đạn bay sát đầu */for(const p of G.pr){if(p.wz)continue;if(p.k==='m'){if(p.du-p.t<(p.h>300?1.05:.55)){p.wz=1;const h=p.h>300;sPlay(h?'o:inc':'o:flut',sPos(p.tx,p.ty,h?300:150),h?.5:.3,n,jit(.1))}}else if(FP.on&&p.k==='b'&&FP.m&&p.by!==FP.m){const dx=eye[0]-p.x,dy=eye[2]-p.y,V=hyp(p.vx,p.vy),a=(dx*p.vx+dy*p.vy)/V,c=Math.abs(dx*p.vy-dy*p.vx)/V;if(c<30&&a>-60&&a<V*.1&&p.side!==0){p.wz=1;if(!(TG.cr>n)){TG.cr=n+.05;sPlay('o:crack',sPos(p.x+p.vx/V*a,p.y+p.vy/V*a,60),.55*(1-c/45),n,jit(.15))}}}}
 /* trận địa xa ầm ì */if(!G.demo&&(sTh-=D)<0){sTh=1.5+Math.random()*6;const m=1+(Math.random()*3|0);for(let i=0;i<m;i++)sPlay('t:'+(Math.random()<.6?'boom':'big'),{g:1,p:Math.random()*1.6-.8,f:420+Math.random()*350,t:0},.07+Math.random()*.09,n+i*(.18+Math.random()*.5),.6+Math.random()*.25)}
 /* bước chân */if(FP.on&&FP.m){const m=FP.m,d=hyp(m.x-sFx,m.y-sFy);sFx=m.x;sFy=m.y;if(d<20&&(sFt+=d)>13){sFt=0;sPlay('o:foot',{g:1,p:jit(.1)-1,f:19000,t:0},m.pose?.1:.2,n,jit(.14))}}
 for(const[k,o]of LV)if(!o.on){o.a.gain.setTargetAtTime(0,n,.12);o.s.stop(n+.7);LV.delete(k)}}
/* nghe thử trong Kho vũ khí */
let sPv=[];function sndTest(id){audio();if(!AC)return;const go=()=>{for(const s of sPv)try{s.stop()}catch(e){}sPv=[];const n=AC.currentTime+.03,w=SYN.W[id],v=VH[id];
 if(w){const m=w.rpm?Math.max(3,Math.min(18,Math.round(w.rpm/60*1.1))):1;for(let i=0;i<m;i++){TG.own=0;sShot(id,null,0,n+(w.rpm?i*60/w.rpm:0),null)}return}
 if(!v)return;if(v.f)return sndTest(v.gun);const e=SYN.EN[id],T=5.2,L=(k,g,r0,r1)=>{const s=AC.createBufferSource(),a=AC.createGain();s.buffer=sGet(k);s.loop=true;s.connect(a);a.connect(AC.sfx);const G_=a.gain,R=s.playbackRate;G_.setValueAtTime(0,n);G_.linearRampToValueAtTime(g*.55,n+.25);G_.setValueAtTime(g*.55,n+1.2);G_.linearRampToValueAtTime(g,n+2.6);G_.setValueAtTime(g,n+T-.7);G_.linearRampToValueAtTime(0,n+T);R.setValueAtTime(r0,n);R.setValueAtTime(r0,n+1.2);R.linearRampToValueAtTime(r1,n+3);s.start(n);s.stop(n+T);sPv.push(s)};
 if(e.horse||e.bike)L('e:'+id,.7,.9,1);else{L('e:'+id,.55,e.id,1);L(e.tr?'k:'+e.tr:'l:wheel',e.tr?.34:.18,.02,1.1)}};AC.state==='running'?go():AC.resume().then(go)}
