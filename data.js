'use strict';
/* ===== DỮ LIỆU: vũ khí, phe, đơn vị, trận đánh =====
   1 ô bản đồ = 20 đơn vị. Tầm bắn đã nén lại để vừa màn hình; sức xuyên và giáp là mm, số xấp xỉ theo tài liệu phổ thông. */
const T=20,GW=80,GH=120,W=1600,H=2400,N=GW*GH;
const RI={k:'b',rng:310,dmg:80,d:1.8,b:1,mag:10,rl:3,a:.062,pen:8,v:1500,snd:'r'};
const SM={k:'b',rng:165,dmg:42,d:.85,b:5,mag:30,rl:2.6,a:.105,pen:4,v:1200,snd:'s'};
const AR={k:'b',rng:300,dmg:58,d:.75,b:3,mag:30,rl:2.4,a:.07,pen:9,v:1600,snd:'s'};
const LM={k:'b',rng:320,dmg:70,d:.95,b:6,mag:47,rl:4,a:.082,pen:9,v:1500,snd:'m'};
const HM={k:'b',rng:390,dmg:76,d:.75,b:9,mag:250,rl:6,a:.072,pen:11,v:1550,snd:'m',set:1.6};
const SN={k:'b',rng:480,dmg:140,d:3.2,b:1,mag:5,rl:3,a:.014,pen:11,v:1800,snd:'r',set:.8};
const PI={k:'b',rng:110,dmg:36,d:.9,b:1,mag:8,rl:2,a:.12,pen:2,v:1100,snd:'r'};
const MO={k:'m',rng:620,min:130,dmg:95,r:42,d:3.4,b:1,mag:16,rl:4,a:34,pen:12,snd:'t',set:2.4};
const AT={k:'s',rng:230,dmg:75,r:22,d:5.5,b:1,mag:1,rl:4,a:.05,pen:90,v:620,snd:'l',set:.7,at:1};
const GU={k:'s',rng:470,dmg:115,r:40,d:4.6,b:1,mag:1,rl:4.6,a:.024,pen:80,v:1100,snd:'c'};
const w=(b,n,o)=>({...b,n,...o});
const WP={
 lee:w(RI,'Lee-Enfield .303',{d:1.45}),lebel:w(RI,'Lebel M1886 8mm',{mag:8,d:1.9}),g98:w(RI,'Gewehr 98 7,92mm',{mag:5}),
 lewis:w(LM,'Lewis .303',{}),chau:w(LM,'Chauchat 8mm',{mag:20,a:.1}),mg0815:w(LM,'MG 08/15',{mag:100,a:.09}),
 vick:w(HM,'Vickers .303',{}),hotch:w(HM,'Hotchkiss M1914',{mag:120}),mg08:w(HM,'MG 08 7,92mm',{}),
 mp18:w(SM,'Bergmann MP 18',{mag:32}),webl:w(PI,'Webley và lựu đạn Mills',{}),ruby:w(PI,'Ruby và lựu đạn F1',{}),
 stok:w(MO,'Cối Stokes 81mm',{d:2.8}),minw:w(MO,'Minenwerfer 76mm',{d:3.8,dmg:115,r:48}),
 tgew:w(AT,'Tankgewehr 13,2mm',{k:'b',rng:330,pen:22,dmg:140,a:.03,d:5,v:1600,r:0,snd:'r'}),
 p6:w(GU,'Pháo 6-pounder 57mm',{pen:35,rng:330,dmg:90,r:32,a:.04}),p37s:w(GU,'Pháo Puteaux 37mm',{pen:22,rng:290,dmg:55,r:22,d:3.2,a:.035}),
 p75m:w(GU,'Pháo 75mm Mle 1897',{pen:55,d:3}),fk77:w(GU,'Pháo 77mm FK 96',{pen:50}),
 gar:w(RI,'M1 Garand .30',{d:.8,mag:8,rl:2}),mos:w(RI,'Mosin-Nagant 7,62mm',{mag:5}),k98:w(RI,'Karabiner 98k',{mag:5}),
 bar:w(LM,'BAR M1918',{mag:20,rl:2.6,b:4}),dp27:w(LM,'DP-27',{}),mg42l:w(LM,'MG 42 (chạc hai chân)',{b:9,mag:50,a:.09}),
 m1919:w(HM,'Browning M1919',{}),maxim:w(HM,'Maxim M1910',{}),mg42:w(HM,'MG 42 (giá ba chân)',{b:13,d:.7}),
 thom:w(SM,'Thompson .45',{dmg:50}),ppsh:w(SM,'PPSh-41',{b:7,mag:71}),mp40:w(SM,'MP 40',{}),
 m1903:w(SN,'Springfield M1903A4',{}),mosp:w(SN,'Mosin ngắm PU',{}),k98z:w(SN,'Kar98k ngắm ZF',{}),
 m2mo:w(MO,'Cối M2 60mm',{d:2.6,r:38,dmg:80}),bm82:w(MO,'Cối BM-37 82mm',{}),gw34:w(MO,'Cối GrW 34 81mm',{}),
 bazo:w(AT,'Bazooka M1A1',{pen:80}),ptrd:w(AT,'PTRD 14,5mm',{k:'b',rng:320,pen:35,dmg:150,a:.03,d:4,v:1700,r:0,snd:'r'}),pzf:w(AT,'Panzerfaust 60',{pen:200,rng:170}),
 m3g:w(GU,'Pháo 75mm M3',{pen:85}),f34:w(GU,'Pháo 76mm F-34',{pen:104,d:3.6}),kwk40:w(GU,'Pháo 75mm KwK 40',{pen:115,rng:470,a:.03}),kwk36:w(GU,'Pháo 88mm KwK 36',{pen:138,rng:520,d:5.6,dmg:140}),
 zis3:w(GU,'Pháo 76mm ZiS-3',{pen:106,rng:500,d:3.4}),m57:w(GU,'Pháo 57mm M1',{pen:112,rng:490,d:3.6,r:26,dmg:85}),pak40:w(GU,'Pháo 75mm Pak 40',{pen:135,rng:520,d:4}),
 k50:w(SM,'K-50M / MAT-49 thu được',{b:6,mag:35}),mas36:w(RI,'MAS-36 7,5mm',{mag:5}),mat49:w(SM,'MAT-49 9mm',{}),
 fm24:w(LM,'FM 24/29',{mag:25,rl:3}),skz:w(AT,'SKZ / Bazooka 60mm',{pen:85,rng:250}),mtr82:w(MO,'Cối 82mm',{}),mtr81:w(MO,'Cối 81mm Mle 27/31',{}),
 sp75:w(GU,'Sơn pháo 75mm',{pen:70,rng:500}),how105:w(GU,'Lựu pháo 105mm',{pen:60,rng:560,d:6.5,r:58,dmg:150}),m24g:w(GU,'Pháo 75mm M6',{pen:82}),
 m16:w(AR,'M16A4 / M4 5,56mm',{a:.068}),ak:w(AR,'AKM 7,62mm',{dmg:66,a:.074}),m249:w(LM,'M249 SAW',{b:8,mag:200}),pkm:w(LM,'PKM 7,62mm',{b:8,mag:100}),
 m240:w(HM,'M240 7,62mm',{b:10,set:1.1}),dshk:w(HM,'DShK 12,7mm',{dmg:130,pen:20}),m24s:w(SN,'M24 7,62mm',{d:2.4}),svd:w(SN,'SVD Dragunov',{d:1.7,a:.024}),
 jav:w(AT,'FGM-148 Javelin',{pen:750,rng:480,v:420,a:.008,d:9,rl:8,set:1.6,top:1,dmg:110}),rpg:w(AT,'RPG-7V',{pen:330,rng:250}),
 m224:w(MO,'Cối M224 60mm',{d:2.2,a:24}),mo82:w(MO,'Cối 82mm 2B14',{}),
 m256:w(GU,'Pháo nòng trơn 120mm M256',{pen:620,rng:560,a:.009,d:4.4,dmg:150,r:46}),d81:w(GU,'Pháo 125mm 2A46',{pen:380,rng:480,a:.022,d:5.4,dmg:150,r:46}),
 m242:w(GU,'Pháo 25mm M242 Bushmaster',{pen:65,rng:420,d:.5,rl:.5,dmg:42,r:16,a:.03,v:1500}),grom:w(GU,'Pháo 73mm 2A28',{pen:280,rng:320,d:6,dmg:90,r:32,a:.045}),
};
for(const k in WP)WP[k].id=k;

/* Phe: màu quân phục + trang bị. hat: kiểu mũ */
const FC={
 uk:{n:'Anh',c:'#8a7a52',h:'#7b7047',hat:'brodie',r:'lee',l:'lewis',s:'webl',m:'vick',sn:0,at:'p',mo:'stok',v:['mk4','ft17'],g:'p18',lg:'wagon'},
 fr1:{n:'Pháp',c:'#7f95ad',h:'#6b82a0',hat:'adrian',r:'lebel',l:'chau',s:'ruby',m:'hotch',at:'p',mo:'stok',v:['ft17'],g:'p75',lg:'truck'},
 de1:{n:'Đế quốc Đức',c:'#6f7568',h:'#5b6156',hat:'stahl',r:'g98',l:'mg0815',s:'mp18',m:'mg08',at:'tgew',mo:'minw',v:['a7v'],g:'p77',lg:'wagon'},
 us2:{n:'Mỹ',c:'#77754f',h:'#5f6240',hat:'m1',r:'gar',l:'bar',s:'thom',m:'m1919',sn:'m1903',at:'bazo',mo:'m2mo',v:['sher','m8'],g:'at57',lg:'truck'},
 su:{n:'Liên Xô',c:'#8d8253',h:'#6d6b3e',hat:'m1',r:'mos',l:'dp27',s:'ppsh',m:'maxim',sn:'mosp',at:'ptrd',mo:'bm82',v:['t34','ba64'],g:'zis',lg:'truck'},
 de2:{n:'Đức Quốc xã',c:'#69706a',h:'#535a55',hat:'stahl',r:'k98',l:'mg42l',s:'mp40',m:'mg42',sn:'k98z',at:'pzf',mo:'gw34',v:['pz4','tiger','sdk'],g:'pak',lg:'truck'},
 vm:{n:'Việt Minh',c:'#7b8450',h:'#a08f56',hat:'pith',r:'mos',l:'dp27',s:'k50',m:'maxim',sn:'mosp',at:'skz',mo:'mtr82',v:[],g:'son',lg:'bike'},
 fr2:{n:'Liên hiệp Pháp',c:'#837a55',h:'#646544',hat:'m1',r:'mas36',l:'fm24',s:'mat49',m:'m1919',sn:0,at:'bazo',mo:'mtr81',v:['chaf'],g:'lh105',lg:'truck'},
 us4:{n:'Mỹ',c:'#b8a57c',h:'#9e8d68',hat:'pasgt',r:'m16',l:'m249',s:'m16',m:'m240',sn:'m24s',at:'jav',mo:'m224',v:['abr','brad','hum'],g:0,lg:'mtruck'},
 op4:{n:'Lực lượng đối phương',c:'#74704f',h:'#4d4a38',hat:'wrap',r:'ak',l:'pkm',s:'ak',m:'dshk',sn:'svd',at:'rpg',mo:'mo82',v:['t72','bmp'],g:0,lg:'mtruck'},
};
/* Xe & pháo. ar: giáp trước/hông/sau (mm) */
const VH={
 mk4:{n:'Mark IV',hp:260,ar:[14,12,8],spd:13,tr:.35,gun:'p6',mg:'lewis',L:50,B:27,st:'rhomb',c:'#75694a',cost:[8,170,25]},
 ft17:{n:'Renault FT',hp:130,ar:[22,16,16],spd:15,tr:.7,gun:'p37s',L:28,B:15,st:'small',c:'#7d7f55',cost:[2,110,12]},
 a7v:{n:'A7V',hp:280,ar:[30,15,20],spd:15,tr:.35,gun:'p6',mg:'mg08',L:46,B:27,st:'box',c:'#767a6a',cost:[12,190,30]},
 sher:{n:'M4 Sherman',hp:230,ar:[88,40,38],spd:34,tr:.9,gun:'m3g',mg:'m1919',L:38,B:22,st:'tank',c:'#5d6240',cost:[5,180,25]},
 m8:{n:'M8 Greyhound',hp:110,ar:[19,10,8],spd:48,tr:1.2,gun:'p37s',mg:'m1919',L:32,B:18,st:'car',c:'#646a45',cost:[4,95,12]},
 t34:{n:'T-34/76',hp:230,ar:[96,58,48],spd:38,tr:1,gun:'f34',mg:'dp27',L:39,B:23,st:'tank',c:'#59643c',cost:[4,165,25]},
 ba64:{n:'BA-64',hp:70,ar:[14,8,7],spd:52,tr:1.3,mg:'dp27',L:25,B:15,st:'car',c:'#65704a',cost:[2,55,8]},
 pz4:{n:'Panzer IV H',hp:220,ar:[82,32,22],spd:32,tr:.9,gun:'kwk40',mg:'mg42l',L:38,B:23,st:'tank',c:'#8d8660',cost:[5,180,25]},
 tiger:{n:'Tiger I',hp:380,ar:[105,82,80],spd:26,tr:.6,gun:'kwk36',mg:'mg42l',L:46,B:28,st:'tank',c:'#87805c',cost:[5,330,45]},
 sdk:{n:'Sd.Kfz. 251',hp:110,ar:[15,8,8],spd:42,tr:1.1,mg:'mg42l',L:36,B:18,st:'half',c:'#8c8661',cost:[2,75,10]},
 chaf:{n:'M24 Chaffee',hp:190,ar:[40,25,19],spd:40,tr:1.1,gun:'m24g',mg:'m1919',L:34,B:21,st:'tank',c:'#5d6343',cost:[5,150,20]},
 abr:{n:'M1A1 Abrams',hp:460,ar:[600,150,60],spd:52,tr:1.1,gun:'m256',mg:'m240',L:48,B:27,st:'mbt',c:'#bca878',cost:[4,320,45]},
 brad:{n:'M2 Bradley',hp:220,ar:[55,35,25],spd:50,tr:1.1,gun:'m242',mg:'m240',L:38,B:23,st:'ifv',c:'#b7a476',cost:[3,190,25]},
 hum:{n:'Humvee',hp:80,ar:[9,7,6],spd:66,tr:1.6,mg:'m240',L:27,B:16,st:'car',c:'#b9a679',cost:[3,65,8]},
 t72:{n:'T-72',hp:340,ar:[410,80,45],spd:46,tr:1,gun:'d81',mg:'pkm',L:42,B:25,st:'mbt',c:'#8a8055',cost:[3,240,35]},
 bmp:{n:'BMP-1',hp:160,ar:[33,18,16],spd:50,tr:1.1,gun:'grom',mg:'pkm',L:36,B:20,st:'ifv',c:'#857c55',cost:[3,140,20]},
 p18:{n:'Pháo dã chiến 18-pounder',gun:'p75m',f:1},p75:{n:'Pháo 75mm Mle 1897',gun:'p75m',f:1},p77:{n:'Pháo 77mm FK 96',gun:'fk77',f:1},
 at57:{n:'Pháo chống tăng 57mm',gun:'m57',f:1},zis:{n:'Pháo ZiS-3 76mm',gun:'zis3',f:1},pak:{n:'Pháo chống tăng Pak 40',gun:'pak40',f:1},
 son:{n:'Sơn pháo 75mm',gun:'sp75',f:1},lh105:{n:'Lựu pháo 105mm',gun:'how105',f:1},
 wagon:{n:'Xe ngựa tiếp tế',hp:45,ar:[0,0,0],spd:30,tr:2,L:34,B:13,st:'wagon',c:'#7a5c3a',logi:1,cap:70,cost:[2,35,0]},
 truck:{n:'Xe tải tiếp tế',hp:70,ar:[1,1,1],spd:46,tr:1.5,L:33,B:15,st:'truck',c:'#6a6846',logi:1,cap:110,cost:[1,45,0]},
 bike:{n:'Đoàn xe đạp thồ',hp:60,ar:[0,0,0],spd:27,tr:2.5,L:30,B:12,st:'bike',c:'#8a7b4c',logi:1,cap:75,cost:[2,25,0]},
 mtruck:{n:'Xe tải hậu cần',hp:90,ar:[4,3,3],spd:54,tr:1.4,L:36,B:17,st:'truck',c:'#a5966c',logi:1,cap:130,cost:[1,55,0]},
};
for(const k in VH){const v=VH[k];v.id=k;if(v.f)Object.assign(v,{hp:110,ar:[7,0,0],spd:13,tr:1.1,L:32,B:20,st:'gun',c:'#6b6a50',cost:[4,120,0]})}

/* Đội hình bộ binh theo phe */
const NM={rif:'Tiểu đội bộ binh',ast:'Tổ xung kích',mg:'Tổ súng máy',mor:'Tổ cối',snp:'Tổ bắn tỉa',eng:'Công binh',med:'Quân y',at:'Tổ chống tăng'};
const COST={rif:[8,60,0],ast:[6,65,0],mg:[3,60,0],mor:[3,85,0],snp:[2,65,0],eng:[5,55,0],med:[3,40,0],at:[3,65,0]};
const DESC={rif:'Đa năng, chiếm và giữ cứ điểm',ast:'Áp sát, nhiều lựu đạn',mg:'Ghìm đầu địch, cần dừng để bắn',mor:'Bắn cầu vồng qua vật cản',snp:'Tầm xa, khó bị phát hiện',eng:'Đào hào, xây công sự, sửa xe, gỡ mìn',med:'Cứu thương binh tại trận',at:'Diệt xe bọc thép'};
function specs(f){const F=FC[f],R=F.r,o={};
 const add=(k,men,x)=>o[k]={k,n:NM[k],men,cost:COST[k],desc:DESC[k],...x};
 add('rif',[F.s===R?R:F.s,F.l,R,R,R,R,R,R]);add('ast',Array(6).fill(F.s==='webl'||F.s==='ruby'?R:F.s),{gr:4,ast:1});
 add('mg',[F.m,R,R]);add('mor',[F.mo,R,R]);if(F.sn)add('snp',[F.sn,R],{snp:1});
 add('eng',[F.s,R,R,R,R],{eng:1,gr:1});add('med',['pist','pist','pist'],{med:1,gr:0});
 if(F.at!=='p')add('at',[F.at,F.at,R],{});
 for(const v of [...F.v,F.g,F.lg])if(v)o[v]={k:v,n:VH[v].n,veh:v,cost:VH[v].cost,logi:VH[v].logi,desc:vdesc(VH[v])};
 return o}
WP.pist=w(PI,'Súng ngắn',{});WP.pist.id='pist';
function vdesc(v){return v.logi?'Tự chở đạn ra tiền tuyến':v.f?WP[v.gun].n+', xuyên '+WP[v.gun].pen+' mm':(v.gun?WP[v.gun].n:WP[v.mg].n)+' · giáp '+v.ar.join('/')+' mm'}

/* Yểm trợ ngoài bản đồ */
const SUP={
 barr:{n:'Pháo kích',d:'14 quả vào vùng chọn, tới nơi sau 4 giây',cost:60,cd:45,r:110},
 smoke:{n:'Màn khói',d:'Che mắt địch để băng qua bãi trống',cost:15,cd:20,r:80},
 recon:{n:'Trinh sát trên không',d:'Soi một vùng rộng trong 18 giây',cost:15,cd:30,r:260},
 creep:{n:'Hoả lực di động',d:'Màn đạn pháo bò dần về phía địch, bộ binh theo sát phía sau',cost:90,cd:75,r:150},
 air:{n:'Không kích',d:'Máy bay cắt một vệt bom dọc hướng tiến',cost:90,cd:70,r:90},
 h6:{n:'Pháo phản lực',d:'Loạt 20 quả phản lực, tản rộng, gây choáng mạnh',cost:85,cd:70,r:150},
 heli:{n:'Trực thăng vũ trang',d:'Lượn quanh vùng chọn 19 giây, bắn súng liên thanh và rocket',cost:80,cd:70,r:190},
 drop:{n:'Đổ quân trực thăng',d:'Một tổ xung kích tuột dây xuống ngay điểm chọn. Tốn 6 quân',cost:60,cd:60,r:40,man:6},
 msl:{n:'Tên lửa đạn đạo',d:'Một quả duy nhất, san phẳng cả khu phố. Bay tới sau 6 giây',cost:170,cd:120,r:125},
 fpv:{n:'Drone cảm tử FPV',d:'Lao vào mục tiêu gần điểm chọn, xuyên 300 mm',cost:40,cd:25,r:60},
};
/* Công trình */
const BLD={
 trench:{n:'Chiến hào',c:4,line:1,t:1.7,d:'Che chắn 80%. Vẽ một đường trên bản đồ'},
 bag:{n:'Bao cát',c:3,line:1,t:1.1,d:'Chắn đạn từ phía trước'},
 wire:{n:'Dây thép gai',c:2,line:1,t:.7,d:'Bộ binh qua rất chậm, xe tăng cán đứt'},
 mine:{n:'Bãi mìn',c:5,line:1,t:1,d:'Địch không thấy cho tới khi giẫm phải'},
 hog:{n:'Chướng ngại chống tăng',c:4,line:1,t:1.1,d:'Xe không qua được'},
 dep:{n:'Kho đạn tiền phương',c:80,t:9,d:'Quân trong bán kính tự nhận đạn và quân bổ sung'},
 hos:{n:'Trạm quân y',c:60,t:8,d:'Tự chữa thương cho quân ở gần'},
 bunk:{n:'Lô cốt',c:110,t:14,d:'Tường bê tông có lỗ châu mai'},
};

const ERAS=[
 {id:'ww1',y:'1914–1918',n:'Thế chiến I',s:'Chiến hào, súng máy, xe tăng đầu tiên',a:'uk',b:'de1',sup:['barr','creep','smoke','recon']},
 {id:'ww2',y:'1939–1945',n:'Thế chiến II',s:'Hiệp đồng bộ binh, thiết giáp, không quân',a:'us2',b:'de2',sup:['barr','air','smoke','recon']},
 {id:'dbp',y:'1954',n:'Điện Biên Phủ',s:'Đánh chắc tiến chắc, xe đạp thồ, hào vây lấn',a:'vm',b:'fr2',sup:['barr','h6','smoke']},
 {id:'mod',y:'1991–nay',n:'Hiện đại',s:'Kính ảnh nhiệt, tên lửa, drone',a:'us4',b:'op4',sup:['barr','fpv','heli','drop','msl','air','smoke','recon']},
];
/* Trận có thật. mode: att = chiếm hết điểm; def = giữ tới hết giờ; kill = diệt n xe */
const MS=[
 {id:'verdun',era:'ww1',n:'Verdun',dt:'21/2 – 18/12/1916',pl:'Pháp',a:'fr1',b:'de1',mode:'def',min:8,map:'verdun',ec:.45,
  h:'Quân Đức mở trận tiêu hao dài nhất Thế chiến I. Quân Pháp sống nhờ một con đường duy nhất từ Bar-le-Duc, “Con đường thiêng”, nơi xe tải nối đuôi nhau ngày đêm chở quân và đạn.',
  o:'Giữ ít nhất một cứ điểm trong 8 phút. Đừng để đoàn xe tiếp tế bị cắt.',me:['rif','rif','rif','mg','mg','eng','med','p75','truck','truck'],en:['ast','ast','rif','rif'],wv:[[50,['ast','rif','rif']],[130,['ast','ast','rif','mor']],[220,['rif','rif','ast','a7v']],[310,['ast','ast','rif','rif']],[390,['ast','ast','rif','a7v']]]},
 {id:'somme',era:'ww1',n:'Sông Somme',dt:'1/7/1916',pl:'Pháp',a:'uk',b:'de1',mode:'att',min:16,map:'somme',ec:.6,
  h:'Sau một tuần pháo kích, quân Anh rời chiến hào và gặp dây thép gai còn nguyên cùng súng máy Đức. Hơn 57.000 người thương vong chỉ trong ngày đầu, ngày đẫm máu nhất của lục quân Anh.',
  o:'Chiếm cả 3 tuyến hào Đức trong 16 phút. Thử làm khác lịch sử: dùng hoả lực di động và khói trước khi xung phong.',me:['rif','rif','rif','rif','ast','mg','mor','eng','med','wagon'],en:['rif','rif','ast','mg','mg','mg','mg','mg','ast','mor','rif','rif','p77','wagon']},
 {id:'cambrai',era:'ww1',n:'Cambrai',dt:'20/11/1917',pl:'Pháp',a:'uk',b:'de1',mode:'att',min:15,map:'cambrai',
  h:'Lần đầu xe tăng được dùng tập trung: hơn 400 chiếc Mark IV cùng tiến, cán nát dây thép gai của phòng tuyến Hindenburg. Bên Anh, chuông nhà thờ đã được rung mừng chiến thắng.',
  o:'Dùng Mark IV mở đường, chiếm 3 cứ điểm trong 15 phút.',me:['mk4','mk4','mk4','rif','rif','rif','eng','mor','wagon'],en:['rif','rif','rif','mg','mg','at','p77','p77','wagon']},
 {id:'stalin',era:'ww2',n:'Stalingrad: Nhà Pavlov',dt:'9 – 11/1942',pl:'Liên Xô',a:'su',b:'de2',mode:'def',min:8,map:'stalin',ec:.4,
  h:'Một nhóm nhỏ Hồng quân giữ toà nhà bốn tầng nhìn ra quảng trường gần hai tháng. Họ gài mìn, đục tường làm lỗ châu mai và đào hào nối về phía sông Volga để nhận tiếp tế.',
  o:'Giữ Nhà Pavlov hoặc Nhà máy trong 8 phút.',me:['rif','rif','rif','ast','mg','mg','at','zis','snp','eng','med','truck'],en:['rif','ast'],wv:[[45,['rif','ast','pz4']],[125,['ast','rif','mor','rif']],[210,['pz4','pz4','ast','rif']],[300,['ast','ast','rif','mg']],[380,['pz4','sdk','ast','rif','rif']]]},
 {id:'kursk',era:'ww2',n:'Kursk: Prokhorovka',dt:'12/7/1943',pl:'Liên Xô',a:'su',b:'de2',mode:'kill',kill:8,min:15,ec:.5,map:'kursk',
  h:'Một trong những trận đấu tăng lớn nhất lịch sử. T-34 phải lao thật nhanh vào cự ly gần, vì giáp trước của Tiger gần như miễn nhiễm với pháo 76 mm từ xa.',
  o:'Diệt 8 xe thiết giáp Đức. Đánh vào sườn: giáp hông Tiger 80 mm, Panzer IV chỉ 30 mm.',me:['t34','t34','t34','t34','t34','zis','zis','at','rif','rif','eng','truck'],en:['pz4','pz4','rif'],wv:[[70,['pz4','sdk','rif']],[170,['tiger','pz4','ast']],[260,['pz4','pz4','sdk','rif']],[370,['pz4','pz4','rif']],[500,['pz4','pz4','pz4']]]},
 {id:'omaha',era:'ww2',n:'Bãi biển Omaha',dt:'6/6/1944',pl:'Normandie, Pháp',a:'us2',b:'de2',mode:'att',min:18,map:'omaha',ec:.6,
  h:'Bãi đổ bộ khốc liệt nhất trong ngày D. Các đợt đầu bị ghìm dưới chân đê sỏi; thế trận chỉ xoay chuyển khi từng nhóm nhỏ tự leo lên vách, đánh lô cốt từ bên sườn.',
  o:'Vượt bãi biển, chiếm 3 cứ điểm trên vách trong 18 phút. Tiếp viện đổ bộ theo từng đợt.',me:['rif','rif','rif','eng','med'],en:['rif','rif','mg','mg','mg','rif','mor','snp','mg','pak','truck'],rf:[[35,['rif','ast','mg']],[90,['sher','rif','at','truck']],[160,['sher','rif','mor']],[260,['rif','ast','sher']]]},
 {id:'himlam',era:'dbp',n:'Đồi Him Lam',dt:'13/3/1954',pl:'Điện Biên Phủ',a:'vm',b:'fr2',mode:'att',min:16,map:'himlam',ec:.75,
  h:'Trận mở màn chiến dịch. Pháo 105 mm giấu trong hầm trên núi bất ngờ dội xuống lòng chảo, rồi bộ đội theo hào áp sát cụm ba cứ điểm mà quân Pháp gọi là Béatrice và chiếm được ngay trong đêm.',
  o:'Chiếm 3 mỏm đồi trong 16 phút. Đào hào áp sát để giảm thương vong.',me:['rif','rif','rif','ast','ast','eng','eng','mg','mor','med','son','bike','bike'],en:['rif','rif','rif','mg','mg','mg','mor','lh105','truck'],night:1},
 {id:'a1',era:'dbp',n:'Đồi A1',dt:'6 – 7/5/1954',pl:'Điện Biên Phủ',a:'vm',b:'fr2',mode:'att',min:15,map:'a1',ec:.6,
  h:'Cứ điểm then chốt phía đông, quân Pháp gọi là Éliane 2, giằng co hơn một tháng. Công binh đào đường ngầm đặt gần một tấn thuốc nổ. Khối bộc phá nổ tối 6/5; hôm sau tập đoàn cứ điểm thất thủ.',
  o:'Chờ khối bộc phá nổ sau 60 giây, rồi xung phong chiếm đỉnh đồi và hầm ngầm.',me:['rif','rif','rif','ast','ast','ast','eng','mg','mor','at','med','bike','bike'],en:['rif','rif','rif','ast','mg','mg','mor','chaf','truck'],night:1,mine:60},
 {id:'e73',era:'mod',n:'73 Easting',dt:'26/2/1991',pl:'Iraq',a:'us4',b:'op4',mode:'kill',kill:14,min:14,ec:1.3,map:'e73',
  h:'Giữa bão cát, trung đoàn kỵ binh thiết giáp số 2 của Mỹ chạm trán xe tăng Vệ binh Cộng hoà. Kính ảnh nhiệt giúp M1A1 nhìn thấy và bắn trước khi đối phương kịp phát hiện.',
  o:'Diệt 14 xe thiết giáp trong 14 phút. Bão cát làm địch gần như mù: hãy giữ khoảng cách.',me:['abr','abr','brad','brad','rif','at','eng','mtruck'],en:['t72','t72','t72','bmp','bmp','rif','rif','rif','t72','bmp','mtruck'],wv:[[80,['t72','bmp','t72','rif']],[160,['t72','t72','bmp','at']],[270,['t72','bmp','t72','bmp']]],dust:1},
 {id:'fallu',era:'mod',n:'Fallujah',dt:'11 – 12/2004',pl:'Iraq',a:'us4',b:'op4',mode:'att',min:18,ec:2.6,map:'fallu',
  h:'Trận đánh đô thị khốc liệt nhất của quân Mỹ kể từ Huế 1968: giành từng căn nhà, từng ngã tư, trước đối phương đã gài bẫy và lập ổ bắn tỉa từ trước.',
  o:'Kiểm soát 4 khu phố trong 18 phút. Xe không nên vào phố hẹp khi chưa có bộ binh đi cùng.',me:['rif','rif','rif','ast','abr','brad','eng','med','snp','mtruck'],en:['rif','rif','ast','ast','at','mg','snp','at','mg','rif','mg','rif','ast','rif','mor','at','rif','snp','ast','mg','rif','mtruck']},
];
