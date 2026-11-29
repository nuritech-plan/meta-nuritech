'use strict';
/* 로비: 입구 유리문, 바닥·벽·천장 */
function buildEntrance(g){
  const B = new Batch();
  B.box(5.8,4.35,.2, M.charStone, -4.6,2.175,9.52); B.box(5.8,4.35,.2, M.charStone, 4.6,2.175,9.52);
  B.box(3.4,1.33,.2, M.charStone, 0,3.685,9.52);
  for (const s of [-1,1]){
    B.box(.07,3.02,.26, M.brass, s*1.735,1.51,9.52);
    for (let i=0;i<9;i++) B.add(new THREE.CylinderGeometry(.045,.045,3.5,12,1,true,-PI/2,PI), M.oak, s*(2.05+i*.11), 1.75, 9.625);
    B.box(.018,3.4,.03, M.warm, s*1.9,1.7,9.63); B.box(.018,3.4,.03, M.warm, s*3.1,1.7,9.63);
  }
  B.box(3.54,.07,.26, M.brass, 0,3.05,9.52);
  B.box(3.1,.015,.02, M.warm, 0,3.12,9.64);
  B.box(3.4,.006,.55, M.brass, 0,.003,9.5);
  B.flush(g);
  /* 유리문 밖 풍경 (안에서 뒤돌아 볼 때) */
  const out = canvas(1536,288,(x,W,H)=>{
    x.fillStyle = lin(x,0,0,0,H,['#9cc4e6','#dcebf3','#f6ead8']); x.fillRect(0,0,W,H);
    for (let i=0;i<46;i++){ const w = rnd(26,70), h = rnd(50,150), px = i*W/46; x.fillStyle = `rgba(${110+rnd(0,40)|0},${135+rnd(0,40)|0},${165+rnd(0,35)|0},.55)`; x.fillRect(px,H*.76-h,w,h); }
    for (let i=0;i<150;i++) blob(x, rnd(0,W), H*.78+rnd(-14,10), rnd(18,40), `${60+rnd(0,40)|0},${105+rnd(0,45)|0},${60+rnd(0,25)|0}`, .95);
    x.fillStyle = lin(x,0,H*.8,0,H,['#c9bca6','#a89b86']); x.fillRect(0,H*.8,W,H*.2);
  });
  const om = basic({ map:tex(out) }); om.toneMapped = false;
  plane(g, 24,4.5, om, 0,2.2,16.9, 0,PI,0);
  const w = wordmark(g, .25, M.brass, .03, { emblem:M.violetMetal }); w.position.set(-w.userData.width/2, 3.5, 9.635);
  label(g, 2.4,.18, (x,W,H)=>text(x,'주식회사 누리텍',W/2,H/2,H*.56,'#d9c7a2',{sp:H*.35}), 0,3.31,9.63);
  for (const s of [-1,1]) decal(g, 1.8,3.8, additive('#ffc488',.22,washTex), s*2.5,2.1,9.69, 0);
  const glass = phy({ color:'#dfeaf0', transparent:true, opacity:.13, roughness:.04, metalness:0, envMapIntensity:1.6, depthWrite:false, side:THREE.DoubleSide });
  doors = [-1,1].map(s=>{
    const d = new THREE.Group(); d.position.set(s*.85, 0, 9.36); g.add(d);
    plane(d, 1.66,2.96, glass, 0,1.5,0);
    const F = new Batch();
    F.box(1.7,.05,.045, M.brass, 0,2.985,0); F.box(1.7,.09,.045, M.brass, 0,.047,0);
    F.box(.03,3.0,.045, M.brass, -.835,1.5,0); F.box(.03,3.0,.045, M.brass, .835,1.5,0);
    F.add(new THREE.CylinderGeometry(.016,.016,1.1,16), M.brass, -s*.7,1.35,.07);
    F.flush(d);
    label(d, 1.3,.14, (x,W,H)=>text(x, s<0?'WELCOME TO':'NURITECH', W/2,H/2,H*.6,'rgba(255,255,255,.75)',{f:F_EN,w:400,sp:H*.4}), 0,1.55,.006);
    return { g:d, s };
  });
}

function buildShell(g){
  const flat = (x0,x1,z0,z1,y,mat,up,tile=2.4) => {
    const w = x1-x0, d = z1-z0, geo = new THREE.PlaneGeometry(w,d);
    const uv = geo.attributes.uv.array; for (let i=0;i<uv.length;i+=2){ uv[i] = uv[i]*w/tile + x0/tile; uv[i+1] = uv[i+1]*d/tile; }
    const m = mesh(g, geo, mat, (x0+x1)/2, y, (z0+z1)/2); m.rotation.x = up ? -PI/2 : PI/2; if (up) m.receiveShadow = true; return m;
  };
  for (const m of [M.floor, M.floorDark]){ m.map.wrapS = m.map.wrapT = THREE.RepeatWrapping; }
  flat(-7.5,7,-4.4,17,0,M.floor,true);
  flat(3.9,7,-8,-4.4,0,M.floor,true);
  flat(-17.6,3.9,-38,-4.4,0,M.floorDark,true);
  flat(3.9,7,-38,-8,0,M.floorDark,true);
  flat(-7.5,7,-4.4,17,3.9,M.plaster,false);
  flat(-17.6,7,-38,-4.4,4.35,M.ceilDark,false);
  const B = new Batch();
  B.box(.2,4.35,21.4, M.wall, -7.5,2.175,6.3);
  B.box(.2,4.35,13.9, M.wall, 7.07,2.175,2.55);
  B.box(3.1,.47,.06, M.black, 5.45,4.125,-4.4);
  B.flush(g, { receive:true });
}
