'use strict';
/* 로비: 라운지, 화분, 전시관 안내판 */
function leafClump(B, geo, mat, cx,cy,cz, rx,ry, n){
  for (let i=0;i<n;i++){
    const a = rnd(TAU), c = rnd(-1,1), r = Math.pow(rnd(),.4), s = Math.sqrt(1-c*c);
    B.add(geo, mat, cx+Math.cos(a)*s*r*rx, cy+c*r*ry, cz+Math.sin(a)*s*r*rx, rnd(-1,1), rnd(TAU), rnd(-1,1));
  }
}
function oliveTree(g, x, z, k=1){
  const B = new Batch();
  mesh(g, loft([[0,.001],[.005,.2*k],[.2*k,.31*k],[.46*k,.33*k],[.6*k,.28*k],[.62*k,.25*k],[.56*k,.001]].map(r=>[r[0],r[1]]), 40), M.charStone, x,0,z).castShadow = true;
  const bark = std({ color:'#6b553f', roughness:.95 });
  const L1 = std({ color:'#6f8458', roughness:.7, side:THREE.DoubleSide }), L2 = std({ color:'#8b9d72', roughness:.7, side:THREE.DoubleSide });
  const leaf = new THREE.CircleGeometry(.05*k,7); leaf.scale(1.5,.52,1);
  const tips = [[-.28,1.75,.05],[.26,1.95,-.08],[.02,2.3,.02],[.3,1.55,.15],[-.15,2.05,-.18]];
  tips.forEach(([dx,dy,dz],i)=>{
    const c = new THREE.CatmullRomCurve3([V3(x,.5*k,z), V3(x+dx*.15+rnd(-.05,.05),(.5+(dy-.5)*.45)*k,z+dz*.2), V3(x+dx*k,dy*k,z+dz*k)]);
    B.add(new THREE.TubeGeometry(c, 20, (.032-.003*i)*k, 7, false), bark);
    leafClump(B, leaf, i%2?L1:L2, x+dx*k, dy*k, z+dz*k, .36*k, .27*k, 190);
  });
  B.flush(g, { cast:true });
  contactShadow(g, x,z, 1.3*k,1.3*k, .55);
}

function buildLounge(g){
  const B = new Batch();
  /* 좌측 벽면: 오크 패널과 도어 */
  B.box(3.34,4.35,.2, M.oak, -5.82,2.175,-4.3);
  for (const x of [-6.9,-5.82,-4.74]) B.box(.012,3.9,.02, M.bronze, x,1.95,-4.19);
  for (const x of [-5.9,-5.74]) B.box(.022,.9,.04, M.brass, x,1.15,-4.15);
  B.box(3.34,.012,.02, M.bronze, -5.82,2.95,-4.19);
  /* 소파 */
  const boucle = std({ map:tex(fabricCanvas('#d9cfc0'),3,2), roughness:.98, envMapIntensity:.25 });
  const soft = (w,h,d,r,x,y,z,ry=0,rx=0) => B.add(roundedSlab(w,h,d,r,.06), boucle, x,y,z, rx,ry,0);
  soft(2.4,.26,.9,.1, -6.55,.31,-.9, PI/2);
  for (const dz of [-.58,.58]){ soft(1.14,.17,.78,.07, -6.5,.5,-.9+dz, PI/2); soft(1.12,.5,.24,.1, -6.9,.78,-.9+dz, PI/2, 0); }
  for (const dz of [-1.31,1.31]) soft(.92,.46,.22,.1, -6.55,.5,-.9+dz, 0);
  for (const dz of [-1.1,1.1]) B.box(.7,.18,.05, M.bronze, -6.55,.09,-.9+dz);
  B.add(roundedSlab(.4,.4,.12,.09,.04), std({ color:'#6a52d8', roughness:.9 }), -6.66,.8,-1.75, 0,PI/2,.2);
  B.add(new THREE.CylinderGeometry(.38,.38,.035,48), M.marble, -5.2,.46,-.35);
  B.add(new THREE.CylinderGeometry(.035,.035,.44,16), M.brass, -5.2,.22,-.35);
  B.add(new THREE.CylinderGeometry(.24,.24,.02,40), M.brass, -5.2,.012,-.35);
  B.add(new THREE.CylinderGeometry(.05,.065,.14,24), M.black, -5.12,.55,-.42);
  /* 좌우 측벽의 리빌과 조명 */
  for (let z=-3.2; z<9; z+=1.55){ B.box(.03,3.9,.025, M.brass, -7.37,1.95,z); B.box(.03,3.9,.025, M.brass, 6.955,1.95,z); }
  B.flush(g, { cast:true, receive:true });
  contactShadow(g,-6.5,-.9,1.7,3.2,.5); contactShadow(g,-5.2,-.35,1.1,1.1,.45);
  for (const z of [-2.4,.7,3.8]){ decal(g,1.5,3.4, additive('#ffcf95',.26,washTex), -7.35,2.2,z, 0, PI/2); decal(g,1.5,3.4, additive('#ffcf95',.26,washTex), 6.935,2.2,z, 0, -PI/2); }
  oliveTree(g, -4.85, -3.35, 1.05);
  oliveTree(g, 6.35, 2.4, .92);
  /* 전시관 안내 */
  const sign = new THREE.Group(); sign.position.set(5.45, 3.22, -4.15); g.add(sign);
  mesh(sign, roundedSlab(2.1,.44,.05,.03), M.black);
  label(sign, 2.0,.4, (x,W,H)=>{ text(x,'EXHIBITION HALL',W*.45,H*.36,H*.27,'#e9d3a6',{f:F_EN,w:500,sp:H*.08}); text(x,'제품 전시관',W*.45,H*.73,H*.22,'#c9c2d6'); text(x,'↑',W*.92,H*.5,H*.5,'#e9d3a6',{f:F_EN,w:300}); }, 0,0,.03);
}
