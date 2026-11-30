'use strict';
/* 로비: 아트월(로고·모토)과 천장 조명 */
function buildArtWall(g){
  const B = new Batch();
  B.box(8.0, 4.35, .32, M.oakDeep, -.1, 2.175, -4.24);
  const slat = new THREE.CylinderGeometry(.034,.034,3.86,12,1,true,-PI/2,PI);
  const uvA = slat.attributes.uv.array; for (let i=0;i<uvA.length;i+=2) uvA[i] *= .2;
  for (let x=-4.05; x<=3.87; x+=.108) B.add(slat, M.oak, x, 1.93, -4.078);
  B.box(8.0,.09,.12, M.black, -.1,.045,-4.03);
  B.box(8.0,.018,.025, M.warm, -.1,.1,-3.99);
  B.box(8.0,.025,.05, M.warm, -.1,3.735,-3.97);
  B.box(.05,4.35,.42, M.brass, -4.125,2.175,-4.2); B.box(.05,4.35,.42, M.brass, 3.925,2.175,-4.2);
  B.flush(g, { receive:true });
  for (const x of [-3.35,-1.9,1.9,3.25]) decal(g, 1.5,3.3, additive('#ffb768', .2, washTex), x,2.1,-3.965, 0);
  /* 벽 디스플레이(슬라이드 베너)를 거는 경우에는 흰 간판에 로고와 회사 이름만 남기고 아랫부분을 줄인다 */
  const short = liveBanners('slideBanners').length > 0;
  const tall = short ? .88 : 1.46, mid = short ? 3.38 - tall/2 : 2.65;       // 간판의 높이와 중심 (윗선은 그대로)
  decal(g, 6.6, short ? 2.0 : 2.7, additive('#ffbd72', .62), 0,mid+.01,-3.97, 0);
  const slab = mesh(g, roundedSlab(5.0,tall,.09,.035), M.ivory, 0,mid,-3.885); slab.castShadow = true; slab.receiveShadow = true;
  const w = wordmark(g, .39, M.bronze, .04, { emblem:M.violetMetal }); w.position.set(-w.userData.width/2, short ? mid-.195 : 2.66, -3.83);
  if (!short) label(g, 4.5,.5, (x,W,H)=>{
    text(x,'디지털 융합으로 더 나은 내일을 만듭니다',W/2,H*.34,H*.34,'#41311f',{f:F_SERIF,w:500,sp:H*.025});
    text(x,'SMALL BUT STRONG  ·  DIGITAL CONVERGENCE',W/2,H*.79,H*.18,'#8a6a3e',{f:F_EN,w:500,sp:H*.07});
  }, 0,2.31,-3.835, 0, 2048);
}

function buildCanopy(g){
  const B = new Batch();
  for (let x=-3.55; x<=3.56; x+=.175) B.box(.072,.1,5.8, M.oak, x, 3.765, -1.18);
  B.box(7.35,.02,5.85, M.oakDeep, 0,3.84,-1.18);
  B.box(7.35,.13,.05, M.brass, 0,3.775,1.745);
  const disc = new THREE.CircleGeometry(.045,24), ring = new THREE.TorusGeometry(.056,.012,8,28);
  for (const x of [-2.625,-.875,.875,2.625]) for (const z of [-3.0,-.7,1.0]){
    B.add(disc, M.white, x, 3.709, z, PI/2); B.add(ring, M.black, x, 3.711, z, PI/2);
    decal(g,.5,.5, additive('#ffe0b0',.36), x,3.7,z, PI/2);
  }
  /* 펜던트: 겹쳐 떠 있는 세 개의 빛 고리 */
  [[-.55,3.27,.72,.07,-.05],[.28,3.38,.52,-.1,.04],[.88,3.22,.34,.12,.08]].forEach(([x,y,r,tx,tz])=>{
    const ringM = mesh(g, new THREE.TorusGeometry(r,.011,12,120), M.warm, x,y,-1.7); ringM.rotation.set(PI/2+tx, tz, 0);
    const outer = mesh(g, new THREE.TorusGeometry(r,.016,12,120), M.brass, x,y+.014,-1.7); outer.rotation.copy(ringM.rotation);
    for (const s of [-1,1]) B.box(.003,3.76-y,.003, M.black, x+s*r*.92, (3.76+y)/2, -1.7);
    decal(g, r*2.7, r*.75, additive('#ffc885',.2), x,y,-1.69, 0);
  });
  B.flush(g);
}
