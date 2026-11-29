'use strict';
/* 포트폴리오 전시관 (액자 9개) */
function buildPortfolio(){
  const spec = { x:-8, z:-31.8, yaw:0, a:5.0, b:4.6, en:'PORTFOLIO', title:'누리텍이 함께한 프로젝트' };
  const g = hallShell(spec);
  const pos = [...[-62,-31,0,31,62].map(d=>[d,2.62]), ...[-46.5,-15.5,15.5,46.5].map(d=>[d,1.34])];
  const mat = std({ color:'#f3efe8', roughness:.75, emissive:new THREE.Color('#f3efe8'), emissiveIntensity:.22 });
  CONTENT.portfolio.forEach((item,i)=>{
    const [deg,y] = pos[i], p = ellipsePt(spec.a,spec.b,deg*DEG,.24);
    const f = new THREE.Group(); f.position.set(p.x,y,p.z); f.rotation.y = p.ry; g.add(f);
    decal(f, 2.1,1.75, additive('#ffe2b4',.2), 0,.08,-.08, 0);
    mesh(f, roundedSlab(1.52,1.13,.034,.014,.004), M.brass, 0,0,-.008);
    mesh(f, roundedSlab(1.48,1.09,.036,.008,.003), mat);
    const c = portfolioArt(item,i), s = screenPlane(f, c, 1.38,.8625, 0,.08,.022);
    useImage(item.image, c, s.material.map);
    label(f, 1.38,.17,(x,W,H)=>{ text(x,item.title,W/2,H*.34,H*.33,'#1f1a30',{w:600,max:W*.98}); text(x,item.desc,W/2,H*.77,H*.25,'#7b6a52',{max:W*.98}); }, 0,-.45,.022);
    viewable(s, 4, c, item.title, item.desc + (item.image ? '' : ' (이미지는 예시 그래픽입니다)'));
  });
  [['40+','시장 · 상점 사이니지 공급',-1.05,-1.5],['1,000+','키오스크 · 소프트웨어 구축',.65,-1.0],['15+','협업 기관 · 대학 · 기업',2.35,-1.5]].forEach(([n,s,x,z])=>{
    mesh(g, roundedSlab(1.3,.5,.34,.04,.012), M.charStone, x,.25,z);
    mesh(g, new THREE.BoxGeometry(1.26,.012,.34), M.brass, x,.505,z);
    label(g, 1.18,.42,(c2,W,H)=>{ text(c2,n,W/2,H*.39,H*.52,'#f1ddb0',{f:F_EN,w:400}); text(c2,s,W/2,H*.8,H*.17,'#ded8ee'); }, x,.25,z+.18);
    decal(g,2,1.1, additive('#ffcf8a',.16), x,.008,z);
  });
  return g;
}
