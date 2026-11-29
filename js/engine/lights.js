'use strict';
/* 조명: 구역마다 점광원 4개의 위치·색·세기 */
const LIGHTS = [ // 각 구간의 점광원 4개: [x,y,z,색,세기,거리]
  { exp:.9, hemi:.95, spot:26, l:[[.2,3.0,.4,'#ffe9cf',10,9],[-1.9,2.1,-3.35,'#9c86ff',3.2,3.6],[2.7,3.0,-2.7,'#ffd3a4',7,7],[-2.5,2.05,-.6,'#fff0e2',3.4,5]] },
  { exp:1.0, hemi:.75, spot:0, l:[[.4,3.7,-10,'#d9d0ff',16,10],[-3.2,3.5,-7,'#a58fff',9,8],[-3.2,3.5,-13,'#a58fff',9,8],[5.4,3.5,-6.5,'#ffd6a8',11,9]] },
  { exp:1.02, hemi:.85, spot:0, l:[[1.6,3.8,-21,'#f1ecff',22,10],[-1.6,3.4,-23.6,'#b49cff',11,7],[4.8,3.4,-23.6,'#ffd2a2',11,7],[2.4,3.6,-17,'#e6dcff',8,8]] },
  { exp:1.0, hemi:.8, spot:0, l:[[-11,3.7,-20.6,'#e6dfff',18,10],[-13.6,2.8,-18,'#a993ff',8,7],[-13.6,2.8,-23.2,'#ffd0a4',8,7],[-7.5,3.4,-20.6,'#dcd2ff',7,8]] },
  { exp:1.02, hemi:.9, spot:0, l:[[-8,3.8,-30.5,'#fff0da',20,10],[-11.2,3.4,-33,'#ffdcb0',10,7],[-4.8,3.4,-33,'#ffdcb0',10,7],[-8,3.5,-27,'#c9baff',7,8]] }
];
const tmpC = [];
function setupLights(){
  hemi = new THREE.HemisphereLight('#fff3e2', '#6a5444', 1.05); scene.add(hemi);
  const dir = new THREE.DirectionalLight('#fff2df', .35); dir.position.set(-3,6,5); scene.add(dir);
  shadowSpot = new THREE.SpotLight('#ffedd2', 26, 12, .72, .85, 1.6);
  shadowSpot.position.set(1.6,3.65,1.1); shadowSpot.target.position.set(-.6,.8,-2.5); shadowSpot.castShadow = true;
  shadowSpot.shadow.mapSize.set(MOBILE?1024:2048, MOBILE?1024:2048); shadowSpot.shadow.bias = -.0002; shadowSpot.shadow.normalBias = .012; shadowSpot.shadow.radius = 4;
  scene.add(shadowSpot, shadowSpot.target);
  for (let i=0;i<4;i++){ const p = new THREE.PointLight('#ffffff', 1, 8, 1.8); scene.add(p); lamps.push(p); tmpC.push(new THREE.Color()); }
}
function applyLights(zf){
  const i = Math.min(Math.floor(zf), 3), k = smooth(clamp(zf - i,0,1)), A = LIGHTS[i], B = LIGHTS[i+1];
  renderer.toneMappingExposure = lerp(A.exp,B.exp,k); hemi.intensity = lerp(A.hemi,B.hemi,k); shadowSpot.intensity = lerp(A.spot,B.spot,clamp(zf*1.4,0,1));
  lamps.forEach((p,n)=>{ const a = A.l[n], b = B.l[n];
    p.position.set(lerp(a[0],b[0],k), lerp(a[1],b[1],k), lerp(a[2],b[2],k));
    p.color.set(a[3]).lerp(tmpC[n].set(b[3]),k); p.intensity = lerp(a[4],b[4],k); p.distance = lerp(a[5],b[5],k); });
}
