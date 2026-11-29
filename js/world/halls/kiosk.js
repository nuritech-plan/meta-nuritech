'use strict';
/* 키오스크 전시관 (스탠드형 6대). 순서는 관리 페이지의 키오스크 1~6번과 같다 */
function buildKiosk(){
  const spec = { x:1.6, z:-22.3, yaw:0, a:5.0, b:4.6, en:'KIOSK', title:'키오스크 전시관' };
  const g = hallShell(spec);
  const white = phy({ color:'#eeecf2', roughness:.28, clearcoat:1, clearcoatRoughness:.12 });
  const graphite = phy({ color:'#34323e', metalness:.7, roughness:.34, clearcoat:.4 });
  const silver = std({ color:'#b9bac4', metalness:.95, roughness:.28 });
  const names = CONTENT.kiosk.map(k => k.name);
  const slab = (p,w,h,d,mat,x,y,z,r=.035) => { const m = mesh(p, roundedSlab(w,h,d,r,.01), mat, x,y,z); return m; };
  const display = (p,i,w,h,x,y,z,rx=0) => {
    const c = kioskScreen(i, w>h?960:540, w>h?Math.round(960*h/w):Math.round(540*h/w));
    const holder = new THREE.Group(); holder.position.set(x,y,z); holder.rotation.x = rx; p.add(holder);
    slab(holder, w+.035,h+.035,.02, M.black, 0,0,0, .015);
    const s = screenPlane(holder, c, w,h, 0,0,.0135), item = CONTENT.kiosk[i];
    useImage(item.image, c, s.material.map);
    viewable(s, 2, c, `${item.name} 키오스크`, item.desc || CONTENT.halls.kiosk.text + (item.image ? '' : ' (화면은 예시입니다)'));
  };
  const builders = [
    k => { slab(k,.62,.04,.46,graphite,0,.025,0,.015); slab(k,.2,.82,.07,silver,0,.44,-.03); slab(k,.66,1.1,.085,graphite,0,1.34,0); display(k,0,.56,.99,0,1.34,.052); mesh(k,new THREE.BoxGeometry(.5,.012,.012),M.cool,0,.77,.04); },
    k => { slab(k,.74,1.82,.14,white,0,.95,-.02,.07); slab(k,.66,.05,.42,graphite,0,.025,0,.015); display(k,1,.56,.9,0,1.28,.062); slab(k,.2,.24,.07,graphite,.17,.63,.08,.025); screenPlane(k,canvas(128,160,x=>{ x.fillStyle='#123'; x.fillRect(0,0,128,160); text(x,'CARD',64,80,30,'#7df3e1',{f:F_EN}); }),.12,.1,.17,.65,.117);
      mesh(k,new THREE.BoxGeometry(.2,.018,.02),M.black,-.15,.66,.06); mesh(k,new THREE.BoxGeometry(.12,.08,.004),M.white,-.15,.62,.068); for (const s of [-1,1]) mesh(k,new THREE.BoxGeometry(.012,1.6,.012),M.warm,s*.35,.97,.056); },
    k => { slab(k,.7,.04,.5,graphite,0,.025,0,.015); slab(k,.36,.72,.12,white,0,.4,-.05); display(k,2,.54,.74,0,1.18,-.01,-.2); slab(k,.66,.05,.26,graphite,0,.755,.09,.018);
      for (let r=0;r<3;r++) for (let c=0;c<4;c++) mesh(k,new THREE.CylinderGeometry(.017,.017,.016,20), r===1&&c===3 ? std({color:'#ffd23c'}) : silver, -.19+c*.052,.787,.05+r*.047);
      for (let i=0;i<26;i++) mesh(k,new THREE.SphereGeometry(.0045,8,6),M.white,.07+(i%13)*.016,.782,.1+Math.floor(i/13)*.02);
      for (let i=0;i<5;i++) mesh(k,new THREE.BoxGeometry(.2,.006,.006),M.black,0,.58-i*.024,.012); },
    k => { slab(k,.86,.1,.42,graphite,0,.05,0,.02); slab(k,.82,1.88,.22,graphite,0,1.04,-.03,.04); slab(k,.96,.07,.48,silver,0,2.02,.05,.025); display(k,3,.66,1.1,0,1.3,.095); for (let i=0;i<8;i++) mesh(k,new THREE.BoxGeometry(.58,.012,.01),M.black,0,.24+i*.032,.087); mesh(k,new THREE.BoxGeometry(.7,.014,.014),M.warm,0,1.975,.2); },
    k => { slab(k,.7,.04,.5,silver,0,.025,0,.015); limb(k,V3(0,.03,-.05),V3(0,.9,.02),[.17,.085,.1],white); display(k,4,1.0,.62,0,1.08,.12,-.72); mesh(k,new THREE.TorusGeometry(.2,.006,8,48),M.cool,0,.055,-.04).rotation.x = PI/2; },
    k => { slab(k,.74,.05,.42,graphite,0,.028,0,.015); slab(k,.72,1.9,.09,white,0,1.0,-.02,.05); display(k,5,.58,1.03,0,1.27,.04); slab(k,.58,.3,.015,graphite,0,.5,.032,.02); label(k,.54,.24,(x,W,H)=>{ text(x,'NURITECH',W/2,H*.4,H*.28,'#e9d3a6',{f:F_EN,sp:H*.1}); text(x,'현황 모니터링 시스템',W/2,H*.76,H*.17,'#c9c2d6'); },0,.5,.043); mesh(k,new THREE.BoxGeometry(.6,.014,.014),M.cool,0,1.9,.032); } ];
  const angles = [-66,-40,-13,13,40,66];
  angles.forEach((deg,i)=>{
    const p = ellipsePt(3.95,3.25,deg*DEG), face = Math.atan2(-p.x, 2.4-p.z);
    const k = new THREE.Group(); k.position.set(p.x,.035,p.z); k.rotation.y = face; g.add(k);
    mesh(g, new THREE.CylinderGeometry(.6,.62,.035,64), M.charStone, p.x,.0175,p.z);
    mesh(g, new THREE.TorusGeometry(.605,.006,8,90), M.cool, p.x,.037,p.z).rotation.x = PI/2;
    decal(g,1.8,1.8, additive('#8a72ff',.2), p.x,.008,p.z);
    decal(g,1.7,3.2, additive('#cabdff',.12,washTex), p.x*1.18,2.1,p.z*1.18-.05, 0, face);
    builders[i](k);
    plate(g, names[i], p.x+Math.sin(face)*.82, p.z+Math.cos(face)*.82, face);
  });
  return g;
}
