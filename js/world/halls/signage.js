'use strict';
/* 디지털 사이니지 전시관 (모니터 5×3) */
function buildSignage(){
  const spec = { x:-.5, z:-10, yaw:PI/2, a:5.0, b:4.6, en:'DIGITAL SIGNAGE', title:'디지털 사이니지 전시관' };
  const g = hallShell(spec);
  /* 관리 페이지에서 등록한 사진이 있으면 그것만, 없으면 예시 화면 12장 */
  const mine = CONTENT.signage;
  const posters = mine.length
    ? mine.map(item => { const c = canvas(960,540,(x,W,H)=>{ x.fillStyle = '#14111f'; x.fillRect(0,0,W,H); }), t = tex(c); useImage(item.image, c, t); return { c, t, item }; })
    : Array.from({length:12},(_,i)=>{ const c = poster(i); return { c, t:tex(c) }; });
  const N = posters.length; posters.forEach(p => preloadTextures.push(p.t));
  const cols = [-61,-31.5,0,31.5,61], rows = [
    { y:2.89, s:[[1.5,.72],[1.9,.78],[1.65,.7],[1.9,.78],[1.5,.72]] },
    { y:1.96, s:[[1.9,.95],[1.55,.86],[2.25,.98],[1.55,.86],[1.9,.95]] },
    { y:1.02, s:[[1.35,.72],[1.9,.74],[1.7,.76],[1.9,.74],[1.35,.72]] } ];
  const names = ['상점홍보용','정보제공용','상황인지형'];
  const screens = []; let n = 0;
  rows.forEach((row,r)=>cols.forEach((deg,c)=>{
    const [w,h] = row.s[c], p = ellipsePt(spec.a,spec.b,deg*DEG,.22);
    const m = new THREE.Group(); m.position.set(p.x,row.y,p.z); m.rotation.y = p.ry; g.add(m);
    decal(m, w*1.45,h*1.65, additive('#8a74ff',.16), 0,0,-.06, 0);
    mesh(m, roundedSlab(w+.045,h+.045,.045,.012,.004), M.black);
    const first = (n*5+r)%N, mat = slideMaterial(posters[first].t, posters[(first+1)%N].t, w/h);
    const s = plane(m, w,h, mat, 0,0,.0245);
    const scr = { mat, i:first, wait:rnd(1.5,8), k:-1, age:rnd(5) }; screens.push(scr);
    const kind = `${names[n%3]} 디지털 사이니지`;
    viewable(s, 1, null, kind, '');
    s.userData.view = {                                   // 지금 보이는 장면의 제목과 설명
      get: () => posters[scr.i].c,
      get title(){ const m = posters[scr.i].item; return (m && m.title) || kind; },
      get desc(){ const m = posters[scr.i].item; return m ? m.desc : CONTENT.halls.signage.text + ' (화면은 예시입니다)'; } };
    n++;
  }));
  tickers.push({ zone:1, fn:dt=>screens.forEach(s=>{
    const u = s.mat.uniforms; s.age += dt; u.zoom.value = 1 + Math.min(s.age,14)*.0045;
    if (s.k < 0){ s.wait -= dt; if (s.wait < 0){ s.k = 0; u.mapB.value = posters[(s.i+1)%N].t; } }
    else { s.k += dt/2.4; u.mixv.value = smoother(s.k);
      if (s.k >= 1){ s.i = (s.i+1)%N; u.mapA.value = posters[s.i].t; u.mapB.value = posters[(s.i+1)%N].t; u.mixv.value = 0; u.zoom.value = 1; s.age = 0; s.k = -1; s.wait = rnd(4,9); } }
  }) });
  return g;
}
