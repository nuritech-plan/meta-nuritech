'use strict';
/* 전시 화면의 예시 그림 (사진을 등록하지 않은 자리에 보인다) */
function poster(i){
  return canvas(960,540,(x,W,H)=>{
    const bg = (a,b,c) => { x.fillStyle = lin(x,0,0,W,H, c?[a,b,c]:[a,b]); x.fillRect(0,0,W,H); };
    const L = { align:'left' };
    const dot = (px,py,r,c) => { x.fillStyle = c; x.beginPath(); x.arc(px,py,r,0,TAU); x.fill(); };
    switch (i){
      case 0: bg('#f6a04d','#c2462e');
        for (let k=0;k<3;k++){ const px = 620+k*105, py = 330-k*70; x.save(); x.translate(px,py); x.rotate(-.5); x.scale(1.7,1); dot(0,0,64,'#f7d08a'); x.strokeStyle = '#b86f2c'; x.lineWidth = 8; for (let j=-1;j<2;j++){ x.beginPath(); x.moveTo(j*30-12,-34); x.lineTo(j*30+12,30); x.stroke(); } x.restore(); }
        text(x,'MORNING BAKERY',70,140,30,'#ffe9cf',{...L,f:F_EN,sp:8}); text(x,'갓 구운 아침',70,230,92,'#fff',{...L,w:600}); text(x,'매일 오전 8시, 첫 빵이 나옵니다',70,330,34,'#ffe9cf',L); break;
      case 1: bg('#0e6b5c','#073b34');
        for (let k=0;k<7;k++){ x.fillStyle = k%2?'#fff4dd':'#e8573f'; x.beginPath(); x.moveTo(k*137,0); x.lineTo((k+1)*137,0); x.lineTo((k+1)*137,80); x.arc(k*137+68.5,80,68.5,0,PI); x.fill(); }
        text(x,'대구 와룡시장',W/2,255,86,'#fff',{w:600}); text(x,'오늘의 장보기 · 제철 과일 특가',W/2,345,40,'#ffe08a');
        ['사과','배','감귤','대파'].forEach((s,k)=>{ rrect(x,170+k*165,410,140,66,33,'rgba(255,255,255,.14)'); text(x,s,240+k*165,444,32,'#fff'); }); break;
      case 2: bg('#153a7a','#081638');
        rrect(x,70,90,250,360,26,'#fff'); text(x,'P',195,270,240,'#1c4fb5',{f:F_EN,w:600});
        text(x,'주차 안내',390,150,54,'#bcd3ff',L); text(x,'128',390,300,190,'#6dffb0',{...L,f:F_EN,w:500}); text(x,'면 주차 가능',735,330,40,'#fff',L);
        text(x,'B1  42    B2  61    옥외  25',390,435,34,'#9db4e8',L); break;
      case 3: bg('#22324a','#4d6788');
        for (let k=0;k<110;k++){ x.strokeStyle = 'rgba(190,220,255,.35)'; x.lineWidth = 2; const px = rnd(W), py = rnd(H); x.beginPath(); x.moveTo(px,py); x.lineTo(px-9,py+34); x.stroke(); }
        text(x,'비 오는 오늘은',80,170,44,'#d4e4ff',L); text(x,'따뜻한 라떼 한 잔',80,260,76,'#fff',{...L,w:600}); text(x,'상황인지형 추천 · 현재 14°C',80,350,32,'#aec6ee',L);
        rrect(x,680,230,180,190,34,'#f2e3d0'); x.strokeStyle = '#f2e3d0'; x.lineWidth = 22; x.beginPath(); x.arc(868,315,45,-PI/2,PI/2); x.stroke(); x.fillStyle = '#8a5a3a'; x.fillRect(698,248,144,30);
        for (let k=0;k<3;k++){ x.strokeStyle = 'rgba(255,255,255,.7)'; x.lineWidth = 7; x.beginPath(); x.moveTo(720+k*50,205); x.bezierCurveTo(690+k*50,165,750+k*50,140,720+k*50,95); x.stroke(); } break;
      case 4: bg('#ffe45c','#ffb52e');
        dot(780,150,260,'rgba(255,255,255,.28)'); text(x,'30%',700,300,220,'#e0275a',{f:F_EN,w:600});
        text(x,'WEEKEND',80,160,66,'#221a3a',{...L,f:F_EN,w:600}); text(x,'SALE',80,250,110,'#221a3a',{...L,f:F_EN,w:600}); text(x,'이번 주말, 전 품목 할인',80,380,38,'#221a3a',L); break;
      case 5: bg('#f4f1ea','#e4ddd0'); text(x,'층별 안내',70,80,48,'#262040',{...L,w:600});
        [['4F','회의실 · 교육장','#6a4bff'],['3F','연구개발실','#2a9d8f'],['2F','전시 · 상담실','#e76f51'],['1F','안내 데스크 · 카페','#e9a820']].forEach(([f,n,c],k)=>{ rrect(x,70,140+k*95,820,76,14,'#fff'); rrect(x,70,140+k*95,130,76,14,c); text(x,f,135,180+k*95,40,'#fff',{f:F_EN,w:600}); text(x,n,235,180+k*95,34,'#262040',L); }); break;
      case 6: bg('#06031a','#2a136b','#120a33');
        for (let k=0;k<10;k++) blob(x,rnd(250,900),rnd(80,460),rnd(80,260),k%3?'122,86,255':'232,140,255',.35);
        for (let k=0;k<160;k++) dot(rnd(W),rnd(H),rnd(.6,2),'rgba(255,255,255,.8)');
        text(x,'NURITECH',W/2,215,110,'#fff',{f:F_EN,w:300,sp:26}); text(x,'DIGITAL CONVERGENCE',W/2,330,36,'#c9b8ff',{f:F_EN,w:500,sp:14}); break;
      case 7: bg('#e9f3ea','#bfe0c8');
        dot(730,270,200,'#fff'); dot(730,270,150,'#7a4b2e'); dot(730,270,128,'#a8c98a'); blob(x,700,240,100,'255,255,255',.6);
        text(x,'SEASON MENU',80,150,30,'#2f6b4a',{...L,f:F_EN,sp:8}); text(x,'말차 크림',80,250,90,'#1d3b2b',{...L,w:600}); text(x,'기간 한정 · 4,800원',80,350,36,'#2f6b4a',L); break;
      case 8: bg('#3a1060','#c2307a','#ff8a5c');
        for (let k=0;k<70;k++){ x.save(); x.translate(rnd(W),rnd(H)); x.rotate(rnd(TAU)); x.fillStyle = ['#ffe45c','#7df3e1','#fff'][k%3]; x.fillRect(-7,-3,14,6); x.restore(); }
        text(x,'가을 문화 축제',W/2,240,92,'#fff',{w:600}); text(x,'공연 · 체험 · 야시장',W/2,345,40,'#ffeede'); break;
      case 9: bg('#10294a','#e88b5a');
        dot(690,250,80,'#ffe2a8');
        [['#3d5775',330,90],['#27425a',390,70],['#132b3a',450,55]].forEach(([c,base,amp],k)=>{ x.fillStyle = c; x.beginPath(); x.moveTo(0,H); for (let px=0;px<=W;px+=60) x.lineTo(px, base - Math.abs(Math.sin(px*.006+k*2))*amp - rnd(14)); x.lineTo(W,H); x.fill(); });
        x.fillStyle = '#ffc46b'; x.beginPath(); x.moveTo(190,490); x.lineTo(280,390); x.lineTo(370,490); x.fill();
        text(x,'자연 속의 하루',70,110,72,'#fff',{...L,w:600}); text(x,'국민여가캠핑장 실시간 예약',70,190,34,'#ffe9d2',L); break;
      case 10: bg('#0d1020','#171c36'); text(x,'실시간 현황',50,60,36,'#fff',L);
        [['방문객','1,284','#7df3e1'],['안내 건수','356','#b79bff'],['가동률','99%','#ffd36b']].forEach(([n,v,c],k)=>{ rrect(x,50+k*295,110,270,150,16,'rgba(255,255,255,.06)'); text(x,n,75+k*295,148,26,'#aab',L); text(x,v,75+k*295,215,64,c,{...L,f:F_EN,w:500}); });
        for (let k=0;k<18;k++){ const hh = 50+Math.abs(Math.sin(k*.7))*150+rnd(30); rrect(x,60+k*48,500-hh,28,hh,6,lin(x,0,500-hh,0,500,['#8d6bff','#33257a'])); } break;
      default: bg('#041c2c','#0a4a66');
        for (let k=0;k<26;k++){ x.strokeStyle = `hsla(${180+k*6},85%,65%,.55)`; x.lineWidth = 3; x.beginPath(); for (let px=0;px<=W;px+=16){ const py = 270+Math.sin(px*.008+k*.17)*130+Math.sin(px*.02-k*.1)*40+(k-13)*5; px ? x.lineTo(px,py) : x.moveTo(px,py); } x.stroke(); }
        text(x,'SMART SIGNAGE',W/2,100,44,'#fff',{f:F_EN,w:500,sp:14});
    }
  });
}
function kioskScreen(type, w=540, h=960){
  return canvas(w,h,(x,W,H)=>{
    const L = { align:'left' };
    const head = (c,t,s) => { x.fillStyle = c; x.fillRect(0,0,W,H*.16); text(x,t,W/2,H*.07,W*.085,'#fff',{w:600}); text(x,s,W/2,H*.12,W*.042,'rgba(255,255,255,.85)'); };
    const cta = (c,t) => { rrect(x,W*.08,H*.86,W*.84,H*.09,H*.045,c); text(x,t,W/2,H*.906,W*.065,'#fff',{w:600}); };
    x.fillStyle = '#f5f3f8'; x.fillRect(0,0,W,H);
    if (type===0){ head('#4b33c4','시설 안내','FACILITY GUIDE');
      rrect(x,W*.07,H*.2,W*.86,H*.4,18,'#e6e1f5'); x.strokeStyle = '#fff'; x.lineWidth = 20; x.beginPath(); x.moveTo(W*.07,H*.4); x.lineTo(W*.93,H*.4); x.moveTo(W*.38,H*.2); x.lineTo(W*.38,H*.6); x.moveTo(W*.7,H*.4); x.lineTo(W*.7,H*.6); x.stroke();
      x.strokeStyle = '#ff5c7a'; x.lineWidth = 7; x.setLineDash([14,10]); x.beginPath(); x.moveTo(W*.18,H*.55); x.lineTo(W*.18,H*.4); x.lineTo(W*.7,H*.4); x.lineTo(W*.7,H*.28); x.stroke(); x.setLineDash([]);
      x.fillStyle = '#ff5c7a'; x.beginPath(); x.arc(W*.7,H*.27,18,0,TAU); x.fill();
      ['안내 데스크','화장실','회의실','주차장'].forEach((s,k)=>{ rrect(x,W*(.07+(k%2)*.45),H*(.63+Math.floor(k/2)*.105),W*.41,H*.088,14,'#fff'); text(x,s,W*(.275+(k%2)*.45),H*(.675+Math.floor(k/2)*.105),W*.055,'#2a2150'); }); cta('#4b33c4','길 안내 시작'); }
    else if (type===1){ head('#c4452f','주문하기','SELF ORDER');
      [['아메리카노','3,500','#6b4128'],['카페라떼','4,000','#c9a077'],['말차라떼','4,800','#8fb36a'],['자몽에이드','4,500','#f2806a'],['치즈케이크','5,200','#f4d27a'],['크루아상','3,800','#d9953f']].forEach(([n,p,c],k)=>{ const px = W*(.06+(k%2)*.46), py = H*(.19+Math.floor(k/2)*.215); rrect(x,px,py,W*.42,H*.2,18,'#fff'); x.fillStyle = c; x.beginPath(); x.arc(px+W*.21,py+H*.072,W*.11,0,TAU); x.fill(); text(x,n,px+W*.21,py+H*.145,W*.052,'#222'); text(x,p+'원',px+W*.21,py+H*.178,W*.042,'#c4452f',{w:600}); }); cta('#c4452f','결제하기'); }
    else if (type===2){ x.fillStyle = '#0b0b0f'; x.fillRect(0,0,W,H);
      text(x,'무엇을 도와드릴까요?',W/2,H*.09,W*.072,'#ffe14d',{w:600});
      ['큰 글씨','음성 안내','낮은 화면','직원 호출'].forEach((s,k)=>{ rrect(x,W*.07,H*(.16+k*.2),W*.86,H*.17,22,'#ffe14d'); text(x,s,W/2,H*(.245+k*.2),W*.12,'#0b0b0f',{w:600}); }); }
    else if (type===3){ x.fillStyle = '#0a1c40'; x.fillRect(0,0,W,H); text(x,'주차 안내',W/2,H*.08,W*.1,'#fff',{w:600});
      [['B1 지하 1층','42','#5dffa8'],['B2 지하 2층','61','#5dffa8'],['옥외 주차장','3','#ffb454']].forEach(([n,v,c],k)=>{ rrect(x,W*.07,H*(.16+k*.24),W*.86,H*.21,20,'rgba(255,255,255,.08)'); text(x,n,W*.13,H*(.205+k*.24),W*.058,'#c3d4ff',L); text(x,v,W*.84,H*(.29+k*.24),W*.22,c,{align:'right',f:F_EN,w:600}); }); text(x,'← 지하 주차장 입구',W/2,H*.93,W*.065,'#fff'); }
    else if (type===4){ x.fillStyle = lin(x,0,0,W,H,['#0f5f6e','#093644']); x.fillRect(0,0,W,H); text(x,'관광 · 시장 정보',W/2,H*.14,H*.085,'#fff',{w:600});
      ['추천 점포','오늘의 행사','오시는 길'].forEach((s,k)=>{ rrect(x,W*(.05+k*.31),H*.29,W*.28,H*.55,20,'#fff'); x.fillStyle = ['#f2a03d','#e85d75','#4b8be0'][k]; x.beginPath(); x.arc(W*(.19+k*.31),H*.5,H*.12,0,TAU); x.fill(); text(x,s,W*(.19+k*.31),H*.73,H*.062,'#173840',{w:600}); }); text(x,'화면을 터치해 주세요',W/2,H*.93,H*.05,'#bfe8ee'); }
    else { x.fillStyle = '#0e0b22'; x.fillRect(0,0,W,H); text(x,'해외전자조달 구축 현황',W/2,H*.1,W*.062,'#fff',{w:600});
      x.lineWidth = W*.07; x.strokeStyle = '#2a2352'; x.beginPath(); x.arc(W/2,H*.37,W*.26,0,TAU); x.stroke(); x.strokeStyle = '#8d6bff'; x.beginPath(); x.arc(W/2,H*.37,W*.26,-PI/2,PI*1.15); x.stroke(); text(x,'MONITOR',W/2,H*.37,W*.075,'#fff',{f:F_EN,sp:5});
      for (let k=0;k<5;k++){ rrect(x,W*.1,H*(.6+k*.065),W*.8,H*.028,8,'#221c46'); rrect(x,W*.1,H*(.6+k*.065),W*.8*(.35+.6*Math.abs(Math.sin(k*2.1+1))),H*.028,8,k%2?'#7df3e1':'#8d6bff'); } text(x,'예시 화면',W/2,H*.95,W*.045,'#8f88b8'); }
  });
}
function webScreen(type){
  return canvas(1280,720,(x,W,H)=>{
    const L = { align:'left' };
    x.fillStyle = type===1?'#12142a':'#fbfaf8'; x.fillRect(0,0,W,H);
    x.fillStyle = type===1?'#1d2040':'#e9e6ef'; x.fillRect(0,0,W,48);
    ['#ff6159','#ffbd2e','#28c93f'].forEach((c,i)=>{ x.fillStyle = c; x.beginPath(); x.arc(28+i*28,24,8,0,TAU); x.fill(); });
    if (type===0){
      text(x,'NURITECH',60,100,28,'#241d48',{...L,f:F_EN,w:600,sp:5}); text(x,'회사소개    주요사업    포트폴리오    고객지원',1220,100,20,'#6a6485',{align:'right'});
      x.fillStyle = lin(x,40,150,1240,500,['#1a0d4d','#6a4bff','#c28bff']); rrect(x,40,140,1200,370,22); x.fill();
      for (let k=0;k<12;k++) blob(x,rnd(650,1180),rnd(180,470),rnd(60,170),'255,255,255',.14);
      text(x,'현장에 꼭 맞는',100,260,62,'#fff',{...L,w:600}); text(x,'디지털 솔루션',100,340,62,'#fff',{...L,w:600}); rrect(x,100,405,230,60,30,'#fff'); text(x,'문의 및 상담',215,436,24,'#2b1a70');
      ['디지털 사이니지','키오스크','소프트웨어'].forEach((s,k)=>{ rrect(x,40+k*405,540,390,150,16,'#fff'); x.fillStyle = ['#6a4bff','#e76f51','#2a9d8f'][k]; x.fillRect(70+k*405,575,44,8); text(x,s,70+k*405,630,30,'#241d48',{...L,w:600}); });
    } else if (type===1){
      x.fillStyle = '#191c38'; x.fillRect(0,48,230,H); ['대시보드','콘텐츠','장비 관리','예약','통계','설정'].forEach((s,i)=>{ if(!i){ rrect(x,16,82,198,52,10,'#6a4bff'); } text(x,s,44,108+i*66,23,i?'#9aa0c8':'#fff',L); });
      [['접속 장비','42','#7df3e1'],['오늘 예약','128','#ffd36b'],['콘텐츠','316','#b79bff']].forEach(([n,v,c],k)=>{ rrect(x,260+k*335,80,315,150,16,'#1d2144'); text(x,n,290+k*335,118,22,'#9aa0c8',L); text(x,v,290+k*335,180,62,c,{...L,f:F_EN,w:500}); });
      rrect(x,260,252,985,440,16,'#1d2144');
      for (const [c,ph] of [['#7df3e1',0],['#8d6bff',2.2]]){ x.strokeStyle = c; x.lineWidth = 5; x.beginPath(); for (let i=0;i<=22;i++){ const px = 295+i*42, py = 500 - Math.sin(i*.45+ph)*90 - i*4 - Math.sin(i*1.7+ph)*22; i ? x.lineTo(px,py) : x.moveTo(px,py); } x.stroke(); }
    } else {
      text(x,'실시간 예약',60,110,40,'#16382b',{...L,w:600}); rrect(x,40,150,760,540,18,'#fff');
      ['일','월','화','수','목','금','토'].forEach((s,i)=>text(x,s,100+i*105,190,22,'#778'));
      for (let r=0;r<5;r++) for (let c=0;c<7;c++){ const n = r*7+c-1; if (n<1||n>30) continue; const sel = n===14||n===15, full = (n*7)%11<3; rrect(x,56+c*105,220+r*90,90,76,12,sel?'#1f8f68':full?'#eee':'#e8f5ee'); text(x,String(n),101+c*105,258+r*90,26,sel?'#fff':full?'#aaa':'#16382b',{f:F_EN}); }
      rrect(x,830,150,410,540,18,'#fff'); x.fillStyle = lin(x,830,150,1240,400,['#8fd0e8','#2d6b52']); rrect(x,855,175,360,230,14); x.fill(); x.fillStyle = '#ffc46b'; x.beginPath(); x.moveTo(930,375); x.lineTo(1030,270); x.lineTo(1130,375); x.fill();
      text(x,'A구역 · 데크 사이트',858,455,28,'#16382b',L); text(x,'2박 · 4인',858,505,24,'#778',L); rrect(x,855,590,360,70,35,'#1f8f68'); text(x,'예약하기',1035,626,28,'#fff');
    }
  });
}
function appScreen(type){
  return canvas(360,740,(x,W,H)=>{
    const c = [['#6a4bff','#2a1670'],['#ff8a5c','#c2307a'],['#2bb3a0','#0c4f58']][type];
    x.fillStyle = '#fbfaff'; x.fillRect(0,0,W,H); x.fillStyle = lin(x,0,0,W,300,c); x.fillRect(0,0,W,290);
    text(x,['6PM','예약','안내'][type],W/2,120,64,'#fff',{w:600}); text(x,['오늘 저녁의 시작','간편한 모바일 예약','손안의 시설 안내'][type],W/2,190,24,'#fff');
    for (let k=0;k<4;k++){ rrect(x,22,320+k*92,316,76,16,'#fff'); x.fillStyle = c[k%2]; x.beginPath(); x.arc(64,358+k*92,22,0,TAU); x.fill(); x.fillStyle = '#d8d4ea'; x.fillRect(102,340+k*92,180,12); x.fillRect(102,368+k*92,110,10); }
    rrect(x,40,690,280,36,18,c[0]); rrect(x,W/2-55,12,110,26,13,'#0b0b10');
  });
}
function portfolioArt(item, i){
  return canvas(960,600,(x,W,H)=>{
    const pal = [['#1d3f8f','#071331'],['#0f7a64','#052b27'],['#3d7d4f','#122c1e'],['#51329e','#140c35'],['#ef7b52','#7d1f54'],['#244a86','#0a1730'],['#d68a2c','#5c2c0d'],['#13788c','#07303a'],['#5b4a8c','#1b1436']][i%9];
    x.fillStyle = lin(x,0,0,W,H,pal); x.fillRect(0,0,W,H);
    for (let k=0;k<6;k++) blob(x,rnd(W),rnd(H),rnd(120,330),'255,255,255',.09);
    x.save(); x.shadowColor = 'rgba(0,0,0,.45)'; x.shadowBlur = 34; x.shadowOffsetY = 18;
    if (item.type==='s'){ rrect(x,170,120,620,370,14,'#0a0a0e'); x.restore(); x.drawImage(poster([2,1,0,0,0,0,0,5,0][i]),186,136,588,338); x.fillStyle = '#16161c'; x.fillRect(465,490,30,70); rrect(x,380,550,200,18,8,'#16161c'); }
    else if (item.type==='k'){ rrect(x,345,60,270,470,18,'#e9e7ee'); x.restore(); x.drawImage(kioskScreen(5),365,82,230,409); rrect(x,300,535,360,22,10,'#c9c6d2'); }
    else if (item.type==='w'){ rrect(x,150,100,660,400,16,'#17171d'); x.restore(); x.drawImage(webScreen(i===2?2:0),166,116,628,353); rrect(x,90,498,780,26,12,'#c8c6ce'); }
    else { for (const [px,t,dy] of [[245,1,40],[390,0,0],[535,2,40]]){ rrect(x,px,70+dy,180,380,28,'#101016'); x.drawImage(appScreen(t),px+8,78+dy,164,364); } x.restore(); }
  });
}
