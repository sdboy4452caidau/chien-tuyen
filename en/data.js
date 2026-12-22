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
 lee:w(RI,'Lee-Enfield .303',{d:1.45}),lebel:w(RI,'Lebel M1886 8mm',{mag:8,d:1.9}),g98:w(RI,'Gewehr 98 7.92 mm',{mag:5}),
 lewis:w(LM,'Lewis .303',{}),chau:w(LM,'Chauchat 8mm',{mag:20,a:.1}),mg0815:w(LM,'MG 08/15',{mag:100,a:.09}),
 vick:w(HM,'Vickers .303',{}),hotch:w(HM,'Hotchkiss M1914',{mag:120}),mg08:w(HM,'MG 08 7.92 mm',{}),
 mp18:w(SM,'Bergmann MP 18',{mag:32}),webl:w(PI,'Webley and Mills bombs',{}),ruby:w(PI,'Ruby and F1 grenades',{}),
 stok:w(MO,'Stokes 81 mm mortar',{d:2.8}),minw:w(MO,'Minenwerfer 76mm',{d:3.8,dmg:115,r:48}),
 tgew:w(AT,'Tankgewehr 13.2 mm',{k:'b',rng:330,pen:22,dmg:140,a:.03,d:5,v:1600,r:0,snd:'r'}),
 p6:w(GU,'6-pounder 57 mm gun',{pen:35,rng:330,dmg:90,r:32,a:.04}),p37s:w(GU,'Puteaux 37 mm gun',{pen:22,rng:290,dmg:55,r:22,d:3.2,a:.035}),
 p75m:w(GU,'75 mm Mle 1897 gun',{pen:55,d:3}),fk77:w(GU,'77 mm FK 96 gun',{pen:50}),
 gar:w(RI,'M1 Garand .30',{d:.8,mag:8,rl:2}),mos:w(RI,'Mosin-Nagant 7.62 mm',{mag:5}),k98:w(RI,'Karabiner 98k',{mag:5}),
 bar:w(LM,'BAR M1918',{mag:20,rl:2.6,b:4}),dp27:w(LM,'DP-27',{}),mg42l:w(LM,'MG 42 (bipod)',{b:9,mag:50,a:.09}),
 m1919:w(HM,'Browning M1919',{}),maxim:w(HM,'Maxim M1910',{}),mg42:w(HM,'MG 42 (tripod)',{b:13,d:.7}),
 thom:w(SM,'Thompson .45',{dmg:50}),ppsh:w(SM,'PPSh-41',{b:7,mag:71}),mp40:w(SM,'MP 40',{}),
 m1903:w(SN,'Springfield M1903A4',{}),mosp:w(SN,'Mosin with PU scope',{}),k98z:w(SN,'Kar98k with ZF scope',{}),
 m2mo:w(MO,'M2 60 mm mortar',{d:2.6,r:38,dmg:80}),bm82:w(MO,'BM-37 82 mm mortar',{}),gw34:w(MO,'GrW 34 81 mm mortar',{}),
 bazo:w(AT,'Bazooka M1A1',{pen:80}),ptrd:w(AT,'PTRD 14.5 mm',{k:'b',rng:320,pen:35,dmg:150,a:.03,d:4,v:1700,r:0,snd:'r'}),pzf:w(AT,'Panzerfaust 60',{pen:200,rng:170}),
 m3g:w(GU,'75 mm M3 gun',{pen:85}),f34:w(GU,'76 mm F-34 gun',{pen:104,d:3.6}),kwk40:w(GU,'75 mm KwK 40 gun',{pen:115,rng:470,a:.03}),kwk36:w(GU,'88 mm KwK 36 gun',{pen:138,rng:520,d:5.6,dmg:140}),
 zis3:w(GU,'76 mm ZiS-3 gun',{pen:106,rng:500,d:3.4}),m57:w(GU,'57 mm M1 gun',{pen:112,rng:490,d:3.6,r:26,dmg:85}),pak40:w(GU,'75 mm Pak 40 gun',{pen:135,rng:520,d:4}),
 k50:w(SM,'K-50M / captured MAT-49',{b:6,mag:35}),mas36:w(RI,'MAS-36 7.5 mm',{mag:5}),mat49:w(SM,'MAT-49 9mm',{}),
 fm24:w(LM,'FM 24/29',{mag:25,rl:3}),skz:w(AT,'SKZ / Bazooka 60mm',{pen:85,rng:250}),mtr82:w(MO,'82 mm mortar',{}),mtr81:w(MO,'81 mm Mle 27/31 mortar',{}),
 sp75:w(GU,'75 mm mountain gun',{pen:70,rng:500}),how105:w(GU,'105 mm howitzer',{pen:60,rng:560,d:6.5,r:58,dmg:150}),m24g:w(GU,'75 mm M6 gun',{pen:82}),
 m16:w(AR,'M16A4 / M4 5.56 mm',{a:.068}),ak:w(AR,'AKM 7.62 mm',{dmg:66,a:.074}),m249:w(LM,'M249 SAW',{b:8,mag:200}),pkm:w(LM,'PKM 7.62 mm',{b:8,mag:100}),
 m240:w(HM,'M240 7.62 mm',{b:10,set:1.1}),dshk:w(HM,'DShK 12.7 mm',{dmg:130,pen:20}),m24s:w(SN,'M24 7.62 mm',{d:2.4}),svd:w(SN,'SVD Dragunov',{d:1.7,a:.024}),
 jav:w(AT,'FGM-148 Javelin',{pen:750,rng:480,v:420,a:.008,d:9,rl:8,set:1.6,top:1,dmg:110}),rpg:w(AT,'RPG-7V',{pen:330,rng:250}),
 m224:w(MO,'M224 60 mm mortar',{d:2.2,a:24}),mo82:w(MO,'2B14 82 mm mortar',{}),
 m256:w(GU,'120 mm M256 smoothbore',{pen:620,rng:560,a:.009,d:4.4,dmg:150,r:46}),d81:w(GU,'125 mm 2A46 gun',{pen:380,rng:480,a:.022,d:5.4,dmg:150,r:46}),
 m242:w(GU,'25 mm M242 Bushmaster',{pen:65,rng:420,d:.5,rl:.5,dmg:42,r:16,a:.03,v:1500}),grom:w(GU,'73 mm 2A28 gun',{pen:280,rng:320,d:6,dmg:90,r:32,a:.045}),
};
for(const k in WP)WP[k].id=k;

/* Phe: màu quân phục + trang bị. hat: kiểu mũ */
const FC={
 uk:{n:'Britain',c:'#8a7a52',h:'#7b7047',hat:'brodie',r:'lee',l:'lewis',s:'webl',m:'vick',sn:0,at:'p',mo:'stok',v:['mk4','ft17'],g:'p18',lg:'wagon'},
 fr1:{n:'France',c:'#7f95ad',h:'#6b82a0',hat:'adrian',r:'lebel',l:'chau',s:'ruby',m:'hotch',at:'p',mo:'stok',v:['ft17'],g:'p75',lg:'truck'},
 de1:{n:'German Empire',c:'#6f7568',h:'#5b6156',hat:'stahl',r:'g98',l:'mg0815',s:'mp18',m:'mg08',at:'tgew',mo:'minw',v:['a7v'],g:'p77',lg:'wagon'},
 us2:{n:'United States',c:'#77754f',h:'#5f6240',hat:'m1',r:'gar',l:'bar',s:'thom',m:'m1919',sn:'m1903',at:'bazo',mo:'m2mo',v:['sher','m8'],g:'at57',lg:'truck'},
 su:{n:'Soviet Union',c:'#8d8253',h:'#6d6b3e',hat:'m1',r:'mos',l:'dp27',s:'ppsh',m:'maxim',sn:'mosp',at:'ptrd',mo:'bm82',v:['t34','ba64'],g:'zis',lg:'truck'},
 de2:{n:'Nazi Germany',c:'#69706a',h:'#535a55',hat:'stahl',r:'k98',l:'mg42l',s:'mp40',m:'mg42',sn:'k98z',at:'pzf',mo:'gw34',v:['pz4','tiger','sdk'],g:'pak',lg:'truck'},
 vm:{n:'Viet Minh',c:'#7b8450',h:'#a08f56',hat:'pith',r:'mos',l:'dp27',s:'k50',m:'maxim',sn:'mosp',at:'skz',mo:'mtr82',v:[],g:'son',lg:'bike'},
 fr2:{n:'French Union',c:'#837a55',h:'#646544',hat:'m1',r:'mas36',l:'fm24',s:'mat49',m:'m1919',sn:0,at:'bazo',mo:'mtr81',v:['chaf'],g:'lh105',lg:'truck'},
 us4:{n:'United States',c:'#b8a57c',h:'#9e8d68',hat:'pasgt',r:'m16',l:'m249',s:'m16',m:'m240',sn:'m24s',at:'jav',mo:'m224',v:['abr','brad','hum'],g:0,lg:'mtruck'},
 op4:{n:'Opposing forces',c:'#74704f',h:'#4d4a38',hat:'wrap',r:'ak',l:'pkm',s:'ak',m:'dshk',sn:'svd',at:'rpg',mo:'mo82',v:['t72','bmp'],g:0,lg:'mtruck'},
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
 p18:{n:'18-pounder field gun',gun:'p75m',f:1},p75:{n:'75 mm Mle 1897 gun',gun:'p75m',f:1},p77:{n:'77 mm FK 96 gun',gun:'fk77',f:1},
 at57:{n:'57 mm anti-tank gun',gun:'m57',f:1},zis:{n:'ZiS-3 76 mm gun',gun:'zis3',f:1},pak:{n:'Pak 40 anti-tank gun',gun:'pak40',f:1},
 son:{n:'75 mm mountain gun',gun:'sp75',f:1},lh105:{n:'105 mm howitzer',gun:'how105',f:1},
 wagon:{n:'Horse-drawn supply wagon',hp:45,ar:[0,0,0],spd:30,tr:2,L:34,B:13,st:'wagon',c:'#7a5c3a',logi:1,cap:70,cost:[2,35,0]},
 truck:{n:'Supply truck',hp:70,ar:[1,1,1],spd:46,tr:1.5,L:33,B:15,st:'truck',c:'#6a6846',logi:1,cap:110,cost:[1,45,0]},
 bike:{n:'Cargo bicycle convoy',hp:60,ar:[0,0,0],spd:27,tr:2.5,L:30,B:12,st:'bike',c:'#8a7b4c',logi:1,cap:75,cost:[2,25,0]},
 mtruck:{n:'Logistics truck',hp:90,ar:[4,3,3],spd:54,tr:1.4,L:36,B:17,st:'truck',c:'#a5966c',logi:1,cap:130,cost:[1,55,0]},
};
for(const k in VH){const v=VH[k];v.id=k;if(v.f)Object.assign(v,{hp:110,ar:[7,0,0],spd:13,tr:1.1,L:32,B:20,st:'gun',c:'#6b6a50',cost:[4,120,0]})}

/* Đội hình bộ binh theo phe */
const NM={rif:'Rifle squad',ast:'Assault team',mg:'Machine-gun team',mor:'Mortar team',snp:'Sniper team',eng:'Engineers',med:'Medics',at:'Anti-tank team'};
const COST={rif:[8,60,0],ast:[6,65,0],mg:[3,60,0],mor:[3,85,0],snp:[2,65,0],eng:[5,55,0],med:[3,40,0],at:[3,65,0]};
const DESC={rif:'Versatile, takes and holds points',ast:'Close assault, lots of grenades',mg:'Pins the enemy, must stop to fire',mor:'Lobs shells over cover',snp:'Long range, hard to spot',eng:'Digs trenches, builds, repairs, clears mines',med:'Treats the wounded on the field',at:'Destroys armored vehicles'};
function specs(f){const F=FC[f],R=F.r,o={};
 const add=(k,men,x)=>o[k]={k,n:NM[k],men,cost:COST[k],desc:DESC[k],...x};
 add('rif',[F.s===R?R:F.s,F.l,R,R,R,R,R,R]);add('ast',Array(6).fill(F.s==='webl'||F.s==='ruby'?R:F.s),{gr:4,ast:1});
 add('mg',[F.m,R,R]);add('mor',[F.mo,R,R]);if(F.sn)add('snp',[F.sn,R],{snp:1});
 add('eng',[F.s,R,R,R,R],{eng:1,gr:1});add('med',['pist','pist','pist'],{med:1,gr:0});
 if(F.at!=='p')add('at',[F.at,F.at,R],{});
 for(const v of [...F.v,F.g,F.lg])if(v)o[v]={k:v,n:VH[v].n,veh:v,cost:VH[v].cost,logi:VH[v].logi,desc:vdesc(VH[v])};
 return o}
WP.pist=w(PI,'Pistol',{});WP.pist.id='pist';
function vdesc(v){return v.logi?'Carries ammo to the front on its own':v.f?WP[v.gun].n+', penetration '+WP[v.gun].pen+' mm':(v.gun?WP[v.gun].n:WP[v.mg].n)+' · armor '+v.ar.join('/')+' mm'}

/* Yểm trợ ngoài bản đồ */
const SUP={
 barr:{n:'Artillery barrage',d:'14 shells on the chosen area, landing after 4 seconds',cost:60,cd:45,r:110},
 smoke:{n:'Smoke screen',d:'Blinds the enemy so you can cross open ground',cost:15,cd:20,r:80},
 recon:{n:'Air reconnaissance',d:'Reveals a wide area for 18 seconds',cost:15,cd:30,r:260},
 creep:{n:'Creeping barrage',d:'A curtain of shells walks toward the enemy with infantry close behind',cost:90,cd:75,r:150},
 air:{n:'Air strike',d:'An aircraft drops a line of bombs along the direction of advance',cost:90,cd:70,r:90},
 h6:{n:'H6 rocket artillery',d:'A salvo of 20 rockets, wide spread, heavy shock',cost:85,cd:70,r:150},
 heli:{n:'Attack helicopter',d:'Circles the area for 19 seconds, firing its 30 mm gun and rockets',cost:80,cd:70,r:190},
 drop:{n:'Helicopter insertion',d:'An assault team ropes down right at the chosen point. Costs 6 men',cost:60,cd:60,r:40,man:6},
 msl:{n:'Ballistic missile',d:'A single missile that levels a whole block. Arrives after 6 seconds',cost:170,cd:120,r:125},
 fpv:{n:'FPV attack drone',d:'Dives into a target near the chosen point, penetration 300 mm',cost:40,cd:25,r:60},
};
/* Công trình */
const BLD={
 trench:{n:'Trench',c:4,line:1,t:1.7,d:'80% cover. Draw a line on the map'},
 bag:{n:'Sandbags',c:3,line:1,t:1.1,d:'Stop bullets from the front'},
 wire:{n:'Barbed wire',c:2,line:1,t:.7,d:'Infantry cross very slowly, tanks crush it'},
 mine:{n:'Minefield',c:5,line:1,t:1,d:'Unseen by the enemy until they step on it'},
 hog:{n:'Tank traps',c:4,line:1,t:1.1,d:'Vehicles cannot pass'},
 dep:{n:'Forward ammo depot',c:80,t:9,d:'Troops in range are resupplied and reinforced'},
 hos:{n:'Aid station',c:60,t:8,d:'Heals nearby troops automatically'},
 bunk:{n:'Bunker',c:110,t:14,d:'Concrete walls with firing slits'},
};

const ERAS=[
 {id:'ww1',y:'1914–1918',n:'World War I',s:'Trenches, machine guns, the first tanks',a:'uk',b:'de1',sup:['barr','creep','smoke','recon']},
 {id:'ww2',y:'1939–1945',n:'World War II',s:'Infantry, armor and aircraft working together',a:'us2',b:'de2',sup:['barr','air','smoke','recon']},
 {id:'dbp',y:'1954',n:'Dien Bien Phu',s:'Steady attack, steady advance: cargo bicycles and encroaching trenches',a:'vm',b:'fr2',sup:['barr','h6','smoke']},
 {id:'mod',y:'1991–nay',n:'Modern',s:'Thermal sights, missiles, drones',a:'us4',b:'op4',sup:['barr','fpv','heli','drop','msl','air','smoke','recon']},
];
/* Trận có thật. mode: att = chiếm hết điểm; def = giữ tới hết giờ; kill = diệt n xe */
const MS=[
 {id:'verdun',era:'ww1',n:'Verdun',dt:'Feb 21 – Dec 18, 1916',pl:'France',a:'fr1',b:'de1',mode:'def',min:8,map:'verdun',ec:.45,
  h:'The Germans open the longest battle of attrition of World War I. The French survive on a single road from Bar-le-Duc, the “Sacred Way”, where trucks run nose to tail day and night with men and shells.',
  o:'Hold at least one point for 8 minutes. Do not let the supply convoys be cut off.',me:['rif','rif','rif','mg','mg','eng','med','p75','truck','truck'],en:['ast','ast','rif','rif'],wv:[[50,['ast','rif','rif']],[130,['ast','ast','rif','mor']],[220,['rif','rif','ast','a7v']],[310,['ast','ast','rif','rif']],[390,['ast','ast','rif','a7v']]]},
 {id:'somme',era:'ww1',n:'The Somme',dt:'July 1, 1916',pl:'France',a:'uk',b:'de1',mode:'att',min:16,map:'somme',ec:.6,
  h:'After a week of shelling, the British leave their trenches and meet uncut barbed wire and German machine guns. More than 57,000 casualties on the first day alone, the bloodiest day in British Army history.',
  o:'Take all 3 German trench lines in 16 minutes. Try to change history: use a creeping barrage and smoke before you charge.',me:['rif','rif','rif','rif','ast','mg','mor','eng','med','wagon'],en:['rif','rif','ast','mg','mg','mg','mg','mg','ast','mor','rif','rif','p77','wagon']},
 {id:'cambrai',era:'ww1',n:'Cambrai',dt:'Nov 20, 1917',pl:'France',a:'uk',b:'de1',mode:'att',min:15,map:'cambrai',
  h:'The first massed use of tanks: more than 400 Mark IVs advance together and crush the wire of the Hindenburg Line. In Britain, church bells were rung to celebrate.',
  o:'Use the Mark IVs to open the way and take 3 points in 15 minutes.',me:['mk4','mk4','mk4','rif','rif','rif','eng','mor','wagon'],en:['rif','rif','rif','mg','mg','at','p77','p77','wagon']},
 {id:'stalin',era:'ww2',n:'Stalingrad: Pavlov’s House',dt:'Sep – Nov 1942',pl:'Soviet Union',a:'su',b:'de2',mode:'def',min:8,map:'stalin',ec:.4,
  h:'A small group of Red Army soldiers holds a four-storey building overlooking a square for nearly two months. They lay mines, knock firing slits in the walls and dig a trench back toward the Volga for supplies.',
  o:'Hold Pavlov’s House or the Factory for 8 minutes.',me:['rif','rif','rif','ast','mg','mg','at','zis','snp','eng','med','truck'],en:['rif','ast'],wv:[[45,['rif','ast','pz4']],[125,['ast','rif','mor','rif']],[210,['pz4','pz4','ast','rif']],[300,['ast','ast','rif','mg']],[380,['pz4','sdk','ast','rif','rif']]]},
 {id:'kursk',era:'ww2',n:'Kursk: Prokhorovka',dt:'July 12, 1943',pl:'Soviet Union',a:'su',b:'de2',mode:'kill',kill:8,min:15,ec:.5,map:'kursk',
  h:'One of the largest tank battles in history. The T-34s must close the distance fast, because the Tiger’s frontal armor shrugs off 76 mm guns from afar.',
  o:'Destroy 8 German armored vehicles. Hit them from the flank: Tiger side armor is 80 mm, Panzer IV only 30 mm.',me:['t34','t34','t34','t34','t34','zis','zis','at','rif','rif','eng','truck'],en:['pz4','pz4','rif'],wv:[[70,['pz4','sdk','rif']],[170,['tiger','pz4','ast']],[260,['pz4','pz4','sdk','rif']],[370,['pz4','pz4','rif']],[500,['pz4','pz4','pz4']]]},
 {id:'omaha',era:'ww2',n:'Omaha Beach',dt:'June 6, 1944',pl:'Normandy, France',a:'us2',b:'de2',mode:'att',min:18,map:'omaha',ec:.6,
  h:'The fiercest landing of D-Day. The first waves are pinned below the shingle bank; the tide turns only when small groups climb the bluffs and take the bunkers from the side.',
  o:'Cross the beach and take 3 points on the bluffs in 18 minutes. Reinforcements land in waves.',me:['rif','rif','rif','eng','med'],en:['rif','rif','mg','mg','mg','rif','mor','snp','mg','pak','truck'],rf:[[35,['rif','ast','mg']],[90,['sher','rif','at','truck']],[160,['sher','rif','mor']],[260,['rif','ast','sher']]]},
 {id:'himlam',era:'dbp',n:'Him Lam Hill',dt:'March 13, 1954',pl:'Dien Bien Phu',a:'vm',b:'fr2',mode:'att',min:16,map:'himlam',ec:.75,
  h:'The opening battle of the campaign. 105 mm guns hidden in mountain dugouts suddenly pound the valley, then troops move up through trenches to the three strongpoints the French call Béatrice and take them that same night.',
  o:'Take 3 hilltops in 16 minutes. Dig trenches forward to cut your losses.',me:['rif','rif','rif','ast','ast','eng','eng','mg','mor','med','son','bike','bike'],en:['rif','rif','rif','mg','mg','mg','mor','lh105','truck'],night:1},
 {id:'a1',era:'dbp',n:'Hill A1',dt:'May 6 – 7, 1954',pl:'Dien Bien Phu',a:'vm',b:'fr2',mode:'att',min:15,map:'a1',ec:.6,
  h:'The key strongpoint in the east, called Éliane 2 by the French, fought over for more than a month. Engineers tunnel under it and place nearly a ton of explosives. The charge goes off on the evening of May 6; the next day the garrison falls.',
  o:'Wait for the charge to go off after 60 seconds, then storm the hilltop and the underground bunker.',me:['rif','rif','rif','ast','ast','ast','eng','mg','mor','at','med','bike','bike'],en:['rif','rif','rif','ast','mg','mg','mor','chaf','truck'],night:1,mine:60},
 {id:'e73',era:'mod',n:'73 Easting',dt:'Feb 26, 1991',pl:'Iraq',a:'us4',b:'op4',mode:'kill',kill:14,min:14,ec:1.3,map:'e73',
  h:'In a sandstorm, the US 2nd Armored Cavalry Regiment runs into the tanks of the Republican Guard. Thermal sights let the M1A1s see and fire before the enemy can spot them.',
  o:'Destroy 14 armored vehicles in 14 minutes. The sandstorm leaves the enemy nearly blind: keep your distance.',me:['abr','abr','brad','brad','rif','at','eng','mtruck'],en:['t72','t72','t72','bmp','bmp','rif','rif','rif','t72','bmp','mtruck'],wv:[[80,['t72','bmp','t72','rif']],[160,['t72','t72','bmp','at']],[270,['t72','bmp','t72','bmp']]],dust:1},
 {id:'fallu',era:'mod',n:'Fallujah',dt:'Nov – Dec 2004',pl:'Iraq',a:'us4',b:'op4',mode:'att',min:18,ec:2.6,map:'fallu',
  h:'The fiercest urban battle for US forces since Huế in 1968: house by house, corner by corner, against an enemy that had prepared traps and sniper nests in advance.',
  o:'Control 4 districts in 18 minutes. Do not send vehicles into narrow streets without infantry.',me:['rif','rif','rif','ast','abr','brad','eng','med','snp','mtruck'],en:['rif','rif','ast','ast','at','mg','snp','at','mg','rif','mg','rif','ast','rif','mor','at','rif','snp','ast','mg','rif','mtruck']},
];
