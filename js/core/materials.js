'use strict';
/* 재질: 색과 광택을 바꾸려면 makeMaterials 를 고친다 */
/* ───────── 재질 ───────── */
const std = o => new THREE.MeshStandardMaterial(o);
const phy = o => new THREE.MeshPhysicalMaterial(o);
const basic = o => new THREE.MeshBasicMaterial(o);
const glowMat = (hex, k=1) => { const m = basic({ color: new THREE.Color(hex).multiplyScalar(k) }); m.toneMapped = false; return m; };
function additive(hex, opacity, map){ const m = basic({ color:hex, map:map||glowTex, transparent:true, opacity, depthWrite:false, blending:THREE.AdditiveBlending }); m.toneMapped = false; return m; }
const M = {};
function makeMaterials(){
  M.floor = std({ map:tex(floorCanvas('#c2b8ab','108,92,76','rgba(100,86,70,.5)')), roughness:.2, metalness:.04, envMapIntensity:.7 });
  M.floorDark = std({ map:tex(floorCanvas('#37333d','170,160,185','rgba(0,0,0,.5)')), roughness:.18, metalness:.12, envMapIntensity:.55 });
  M.marble = phy({ map:tex(marbleCanvas(2048,256,'#f4f1ec','112,104,104',{n:16,width:7}),.104,.9), roughness:.14, clearcoat:.6, clearcoatRoughness:.08 });
  M.ivory = phy({ map:tex(marbleCanvas(1536,512,'#efe8dc','156,132,104',{n:5,width:12})), roughness:.24, clearcoat:.35 });
  M.wall = std({ map:tex(marbleCanvas(1024,512,'#e6ddcf','160,138,110',{n:4,width:10}),4,1), roughness:.5, envMapIntensity:.4 });
  M.charStone = phy({ map:tex(marbleCanvas(1024,1024,'#242129','190,180,196',{n:6,width:6}),1,1), roughness:.22, clearcoat:.5, envMapIntensity:.5 });
  const oak = woodCanvas(512,1024,'#ab8a6a','#66503c','#d2bb9c');
  M.oak = std({ map:tex(oak), roughness:.52, envMapIntensity:.6 });
  M.oakDeep = std({ map:tex(woodCanvas(512,1024,'#6e4d34','#3a2417','#94704c'),3,1), roughness:.62, envMapIntensity:.35 });
  M.walnut = phy({ map:tex(woodCanvas(512,1024,'#80573a','#3d2414','#ab8059')), roughness:.34, clearcoat:.4 });
  M.brass = std({ color:'#c8a468', metalness:1, roughness:.25 });
  M.bronze = std({ color:'#4a3626', metalness:.88, roughness:.26 });
  M.violetMetal = phy({ color:'#6446e8', metalness:.65, roughness:.22, clearcoat:1 });
  M.black = std({ color:'#121116', metalness:.5, roughness:.22 });
  M.plaster = std({ color:'#e9e2d7', roughness:.95, envMapIntensity:.3 });
  M.ceilDark = std({ color:'#16141c', roughness:.95, envMapIntensity:.15 });
  M.warm = glowMat('#ffd39a', 1.25);
  M.cool = glowMat('#b6a6ff', 1.1);
  M.white = glowMat('#fff6e8', 1.4);
}
