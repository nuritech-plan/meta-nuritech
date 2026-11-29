'use strict';
/* 소프트웨어 전시관 (대형 화면 3, 스마트폰 3, 노트북 1) */
function buildSoftware(){
  const spec = { x:-11.8, z:-20.6, yaw:PI/2, a:4.8, b:4.6, en:'SOFTWARE', title:'웹 사이트 · 모바일 앱' };
  const g = hallShell(spec), floaters = [];
  /* 화면 하나에 등록 내용을 입힌다. i 는 관리 페이지의 소프트웨어 자리 번호 (0부터) */
  const fill = (s, c, i) => { const item = CONTENT.software[i]; useImage(item.image, c, s.material.map);
    viewable(s, 3, c, item.title, item.desc || CONTENT.halls.software.text + (item.image ? '' : ' (화면은 예시입니다)')); };
  const big = (type,w,h,x,y,z,ry,slot) => {
    const m = new THREE.Group(); m.position.set(x,y,z); m.rotation.y = ry; g.add(m);
    decal(m, w*1.4,h*1.6, additive('#7b62ff',.2), 0,0,-.07, 0);
    mesh(m, roundedSlab(w+.06,h+.06,.04,.03,.006), M.black);
    const c = webScreen(type), s = screenPlane(m, c, w,h, 0,0,.023);
    fill(s, c, slot);
    return m;
  };
  floaters.push({ o:big(0,3.2,1.8,0,2.28,-4.1,0,0), y:2.28, p:0 });
  for (const s of [-1,1]){ const p = ellipsePt(spec.a,spec.b,s*52*DEG,.42); floaters.push({ o:big(s<0?1:2,2.05,1.153,p.x,2.22,p.z,p.ry, s<0?1:2), y:2.22, p:s*2 }); }
  const pedestal = (x,z,h,r) => { mesh(g, new THREE.CylinderGeometry(r,r*1.06,h,64), M.charStone, x,h/2,z); mesh(g, new THREE.TorusGeometry(r*1.005,.007,8,80), M.warm, x,h-.02,z).rotation.x = PI/2; decal(g,r*3.4,r*3.4, additive('#8a72ff',.18), x,.008,z); };
  /* 스마트폰 3대 */
  pedestal(-2.25,-1.7,.62,.55);
  [[-.37,0,.28],[0,.1,0],[.37,0,-.28]].forEach(([dx,dy,ry],i)=>{
    const ph = new THREE.Group(); ph.position.set(-2.25+dx,1.07+dy,-1.7+(i===1?.1:0)); ph.rotation.y = ry+.35; g.add(ph);
    mesh(ph, roundedSlab(.31,.63,.026,.042,.006), M.black);
    const c = appScreen(i), s = screenPlane(ph, c, .285,.586, 0,0,.0145); fill(s, c, 3+i);
    floaters.push({ o:ph, y:1.07+dy, p:i*1.7 });
  });
  /* 노트북 */
  pedestal(2.25,-1.7,.74,.6);
  const lap = new THREE.Group(); lap.position.set(2.25,.755,-1.7); lap.rotation.y = -.45; g.add(lap);
  const alu = std({ color:'#b8bac6', metalness:.95, roughness:.3 });
  mesh(lap, roundedSlab(.86,.56,.028,.03,.006), alu, 0,0,0).rotation.x = -PI/2;
  for (let r=0;r<4;r++) for (let c=0;c<12;c++) mesh(lap, new THREE.BoxGeometry(.05,.005,.045), M.black, -.33+c*.06,.019,-.18+r*.056);
  const lid = new THREE.Group(); lid.position.set(0,.015,-.28); lid.rotation.x = -.22; lap.add(lid);
  mesh(lid, roundedSlab(.86,.54,.018,.025,.004), alu, 0,.27,0);
  const lc = webScreen(2), ls = screenPlane(lid, lc, .81,.456, 0,.275,.011); fill(ls, lc, 6);
  /* 중앙의 데이터 고리 */
  pedestal(0,-1.35,.3,.72);
  const orb = new THREE.Group(); orb.position.set(0,.82,-1.35); g.add(orb);
  const core = mesh(orb, new THREE.SphereGeometry(.13,32,24), phy({ color:'#7a5cff', roughness:.08, metalness:.4, clearcoat:1, emissive:new THREE.Color('#3b20b0'), emissiveIntensity:.8 }));
  const rings = [.24,.31,.39].map((r,i)=>mesh(orb, new THREE.TorusGeometry(r,.0055,8,90), i===1?M.warm:M.cool));
  let t = 0;
  tickers.push({ zone:3, fn:dt=>{ t += dt; floaters.forEach(f=>f.o.position.y = f.y + Math.sin(t*.8+f.p)*.025);
    rings.forEach((r,i)=>{ r.rotation.x = t*(.3+i*.12)+i; r.rotation.y = t*(.22-i*.07)+i*2; }); core.scale.setScalar(1+Math.sin(t*1.6)*.03); } });
  return g;
}
