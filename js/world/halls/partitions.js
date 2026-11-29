'use strict';
/* 전시관 사이 벽, 통로, 안내 글자, 벽 액자 */
function buildPartitions(g){
  const B = new Batch();
  const wallX = (x0,x1,z,y0=0,y1=4.35) => { const w = x1-x0, geo = new THREE.BoxGeometry(w,y1-y0,.2); const uv = geo.attributes.uv.array; for (let i=0;i<uv.length;i+=2) uv[i] *= w/1.2; B.add(geo, partMat, (x0+x1)/2,(y0+y1)/2,z); };
  const wallZ = (z0,z1,x,y0=0,y1=4.35) => { const w = z1-z0, geo = new THREE.BoxGeometry(w,y1-y0,.2); const uv = geo.attributes.uv.array; for (let i=0;i<uv.length;i+=2) uv[i] *= w/1.2; B.add(geo, partMat, x,(y0+y1)/2,(z0+z1)/2, 0,PI/2); };
  wallX(-15.2,1.0,-15.6); wallX(5.4,7,-15.6); wallX(1.0,5.4,-15.6,3.25);
  wallZ(-16.4,-15.6,-4.2); wallZ(-27.6,-22,-4.2); wallZ(-22,-16.4,-4.2,3.25);       // 마지막 것은 소프트웨어 입구 위쪽
  const pz = -26;                                                     // 소프트웨어와 포트폴리오 사이 칸막이 위치
  wallX(-17.6,-10.4,pz); wallX(-5.4,-4.2,pz); wallX(-10.4,-5.4,pz,3.25);
  wallX(-4.2,-2.7,-27.6); wallZ(-38,-27.6,-2.7);
  wallX(-17.6,-2.7,-37.9); wallZ(-38,-4.4,-17.6); wallZ(-28,-4.4,7.07);
  /* 통로의 황동 테두리 */
  for (const x of [1.0,5.4]){ B.box(.06,3.25,.28, M.brass, x,1.625,-15.6); B.box(.014,3.2,.015, M.warm, x+(x<3?.05:-.05),1.62,-15.45); }
  B.box(4.46,.06,.28, M.brass, 3.2,3.25,-15.6);
  for (const z of [-16.4,-22]){ B.box(.28,3.25,.06, M.brass, -4.2,1.625,z); }
  B.box(.28,.06,5.66, M.brass, -4.2,3.25,-19.2);
  for (const x of [-10.4,-5.4]){ B.box(.06,3.25,.28, M.brass, x,1.625,pz); }
  B.box(5.06,.06,.28, M.brass, -7.9,3.25,pz);
  /* 복도: 바닥 유도선과 빛 패널 */
  for (const z of [-6.4,-9.0,-11.6,-14.2]){ B.box(.025,2.6,.05, M.cool, 6.95,1.7,z); decal(g,1.1,3.2, additive('#8d76ff',.2), 6.94,1.7,z, 0,-PI/2); }
  /* 둘러볼 때 보이는 벽면 액자 */
  const art = (i,x,z,ry) => { const f = new THREE.Group(); f.position.set(x,1.72,z); f.rotation.y = ry; g.add(f);
    const c = poster(i), t = tex(c), mine = CONTENT.signage;
    if (mine.length) useImage(mine[i % mine.length].image, c, t);      // 등록한 사이니지 사진이 있으면 액자에도 쓴다
    const m = basic({ map:t }); m.toneMapped = false;
    mesh(f, new THREE.BoxGeometry(1.66,.98,.05), M.brass, 0,0,.012); plane(f, 1.6,.92, m, 0,0,.045);
    decal(f, 2.6,1.9, additive('#8d76ff',.14), 0,0,.02, 0,0); };
  [-7.7,-10.3,-12.9].forEach((z,i)=>art(i, 6.96,z,-PI/2));
  [-19.4,-22.4,-25.4].forEach((z,i)=>art(i+3, 6.96,z,-PI/2));
  [-6.3,-8.7].forEach((x,i)=>art(i+6, x,-15.72,PI));
  B.box(.03,.02,10.6, M.warm, 6.93,.08,-9.8);
  B.flush(g);
  const sign = (en,kr,x,y,z,ry) => label(g, 3.4,.6,(c2,W,H)=>{ text(c2,en,W/2,H*.36,H*.36,'#f1ddb0',{f:F_EN,w:400,sp:H*.14}); text(c2,kr,W/2,H*.76,H*.22,'#d8d0ee',{sp:H*.04}); }, x,y,z, ry);
  sign('KIOSK','키오스크 전시관',3.2,3.75,-15.49,0);
  sign('SOFTWARE','소프트웨어 전시관',-4.09,3.75,-19.2,PI/2);
  sign('PORTFOLIO','포트폴리오 전시관',-7.9,3.75,pz+.11,0);
}
