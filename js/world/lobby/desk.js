'use strict';
/* 로비: 접수 데스크 */
function prism(outline, y0, y1, uScale=1){
  const n = outline.length, pos=[], uv=[], idx=[]; let len = 0; const L=[0];
  for (let i=1;i<=n;i++){ const a = outline[i-1], b = outline[i%n]; len += Math.hypot(b[0]-a[0], b[1]-a[1]); L.push(len); }
  for (let j=0;j<2;j++) for (let i=0;i<=n;i++){ const p = outline[i%n]; pos.push(p[0], j?y1:y0, p[1]); uv.push(L[i]/uScale, (j?y1:y0)/uScale); }
  for (let i=0;i<n;i++){ const a=i, b=i+1, c=n+1+i+1, d=n+1+i; idx.push(a,b,c, a,c,d); }
  const sides = new THREE.BufferGeometry();
  sides.setAttribute('position', new THREE.Float32BufferAttribute(pos,3)); sides.setAttribute('uv', new THREE.Float32BufferAttribute(uv,2)); sides.setIndex(idx); sides.computeVertexNormals();
  const cp=[], cu=[], ci=[]; let cx=0, cz=0; outline.forEach(p=>{cx+=p[0]/n; cz+=p[1]/n;});
  cp.push(cx,y1,cz); cu.push(cx/uScale,-cz/uScale);
  outline.forEach(p=>{ cp.push(p[0],y1,p[1]); cu.push(p[0]/uScale,-p[1]/uScale); });
  for (let i=0;i<n;i++) ci.push(0, 1+i, 1+(i+1)%n);
  const cap = new THREE.BufferGeometry();
  cap.setAttribute('position', new THREE.Float32BufferAttribute(cp,3)); cap.setAttribute('uv', new THREE.Float32BufferAttribute(cu,2)); cap.setIndex(ci); cap.computeVertexNormals();
  return [sides, cap];
}
const DESK = { L:1.85, h:.31, zs:x => -1.62 - .22*Math.pow(x/1.85,2) };
function deskOutline(h){
  const { L, zs } = DESK, o = [];
  for (let i=0;i<=40;i++){ const x = lerp(-L,L,i/40); o.push([x, zs(x)+h]); }
  for (let i=1;i<20;i++){ const a = (90 - i*9)*DEG; o.push([L+Math.cos(a)*h, zs(L)+Math.sin(a)*h]); }
  for (let i=0;i<=40;i++){ const x = lerp(L,-L,i/40); o.push([x, zs(x)-h]); }
  for (let i=1;i<20;i++){ const a = (-90 - i*9)*DEG; o.push([-L+Math.cos(a)*h, zs(-L)+Math.sin(a)*h]); }
  return o;
}
function buildDesk(g){
  const B = new Batch(), h = DESK.h;
  const layer = (off,y0,y1,mat,us=1) => prism(deskOutline(h+off), y0, y1, us).forEach(q => B.add(q, mat));
  layer(-.075, 0, .075, M.black);
  layer(-.062, .075, .092, M.warm);
  layer(-.02, .092, .762, M.marble);
  layer(-.04, .762, .788, M.brass);
  layer(-.03, .788, .802, M.warm);
  layer(.035, .802, .85, M.marble);
  layer(.022, .85, .861, M.marble);
  const rib = new THREE.CylinderGeometry(.027,.027,.668,16,1,false);
  const uvA = rib.attributes.uv.array; for (let i=0;i<uvA.length;i+=2) uvA[i] *= .16;
  const split = -.42;
  for (let x = split-.05; x >= -DESK.L; x -= .0545){
    B.add(rib, M.walnut, x, .427, DESK.zs(x)+h-.022);
  }
  for (let a=96; a<=250; a+=10){ const r = h-.022; B.add(rib, M.walnut, -DESK.L+Math.cos(a*DEG)*r, .427, DESK.zs(-DESK.L)+Math.sin(a*DEG)*r); }
  B.box(.022,.672,.05, M.brass, split, .427, DESK.zs(split)+h-.012);
  for (const y of [.152,.163]) for (let x = split+.05; x < DESK.L-.06; x += .08){
    const x1 = Math.min(x+.082, DESK.L), z0 = DESK.zs(x)+h-.0188, z1 = DESK.zs(x1)+h-.0188;
    B.box(Math.hypot(x1-x, z1-z0), y>.16?.0025:.005, .004, M.brass, (x+x1)/2, y, (z0+z1)/2, -Math.atan2(z1-z0, x1-x));
  }
  B.flush(g, { cast:true, receive:true });

  const lx = .82, slope = -.44*lx/(DESK.L*DESK.L);
  const lg = new THREE.Group(); lg.position.set(lx, .43, DESK.zs(lx)+h-.012); lg.rotation.y = -Math.atan(slope); g.add(lg);
  const w = wordmark(lg, .105, M.bronze, .008, { emblem:M.violetMetal }); w.position.x = -w.userData.width/2;
  label(lg, .9,.07, (x,W,H)=>text(x,'RECEPTION',W/2,H/2,H*.56,'#8d6f43',{f:F_EN,w:500,sp:H*.45}), 0,-.085,.012);

  /* 소품: 백자 화병과 가지, 안내 책자 */
  const vx = 1.5, vz = DESK.zs(vx)-.03;
  mesh(g, loft([[.861,.001],[.862,.055],[.9,.1],[.97,.108],[1.03,.075],[1.07,.034],[1.1,.03],[1.12,.042],[1.121,.001]].map(r=>[r[0],r[1]]), 48), phy({ color:'#e8e1d6', roughness:.28, clearcoat:.8 }), vx,0,vz).castShadow = true;
  const bark = std({ color:'#5a4230', roughness:.9 }), petal = std({ color:'#fff4ee', roughness:.6, emissive:new THREE.Color('#fff0ea'), emissiveIntensity:.12 });
  const P = new Batch(), bud = new THREE.SphereGeometry(.017,10,8);
  [[-.2,.5,.03],[.14,.58,-.05],[.27,.34,.05],[-.05,.43,.08]].forEach(([dx,dy,dz])=>{
    const c = new THREE.CatmullRomCurve3([V3(vx,1.09,vz), V3(vx+dx*.25,1.09+dy*.5,vz+dz*.2), V3(vx+dx*.7,1.09+dy*.75,vz+dz), V3(vx+dx,1.09+dy,vz+dz)]);
    P.add(new THREE.TubeGeometry(c, 24, .0042, 6, false), bark);
    for (let i=0;i<11;i++){ const p = c.getPoint(rnd(.35,1)); P.add(bud, petal, p.x+rnd(-.028,.028), p.y+rnd(-.028,.028), p.z+rnd(-.028,.028)); }
  });
  for (let i=0;i<3;i++) P.box(.22,.008,.16, i===2?M.bronze:M.plaster, .35, .866+i*.009, DESK.zs(.35)+.05, .06*i-.1);
  P.flush(g, { cast:true });
  contactShadow(g, 0, -1.74, 5.4, 1.35, .55);
  decal(g, 5.0,.75, additive('#ffb460',.34), 0,.009,-1.36);
}
