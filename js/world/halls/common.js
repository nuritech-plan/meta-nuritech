'use strict';
/* 전시관 공통: 둥근 벽, 화면, 팻말 */
function ellipsePt(a,b,t,inset=0){
  const px = a*Math.sin(t), pz = -b*Math.cos(t); let nx = Math.sin(t)/a, nz = -Math.cos(t)/b; const l = Math.hypot(nx,nz); nx/=l; nz/=l;
  return { x:px-nx*inset, z:pz-nz*inset, ry:Math.atan2(-nx,-nz) };
}
function arcRibbon(a,b,t0,t1,y0,y1,inset,uRep=1,seg=120){
  return surf(seg,1,(u,v)=>{ const p = ellipsePt(a,b,lerp(t0,t1,u),inset); return [p.x, lerp(y0,y1,v), p.z, u*uRep, v]; });
}
function flutedCanvas(){
  return canvas(256,512,(x,W,H)=>{
    for (let i=0;i<8;i++){ x.fillStyle = lin(x,i*32,0,i*32+32,0,['#14111d','#37304a','#423a57','#2a2439','#0f0d16']); x.fillRect(i*32,0,32,H); }
    x.fillStyle = lin(x,0,0,0,H,['rgba(150,125,255,.12)','rgba(0,0,0,0)','rgba(0,0,0,.35)']); x.fillRect(0,0,W,H);
  });
}
let hallWallMat, partMat, topWashTex;
function makeHallMaterials(){
  hallWallMat = std({ map:tex(flutedCanvas(),1,1), roughness:.42, metalness:.25, envMapIntensity:.35 }); hallWallMat.map.wrapS = THREE.RepeatWrapping;
  partMat = std({ map:hallWallMat.map, roughness:.55, metalness:.2, envMapIntensity:.25 });
  topWashTex = tex(canvas(32,256,x=>{ x.fillStyle = lin(x,0,0,0,256,['rgba(255,255,255,1)','rgba(255,255,255,.2)','rgba(255,255,255,0)']); x.fillRect(0,0,32,256); }));
}
function hallShell(spec){
  const g = new THREE.Group(); g.position.set(spec.x,0,spec.z); g.rotation.y = spec.yaw; scene.add(g);
  const { a, b } = spec, H = PI/2;
  mesh(g, arcRibbon(a,b,-H,H,0,3.96,0,12), hallWallMat);
  mesh(g, arcRibbon(a,b,-H,H,.05,.075,.02), M.cool);
  mesh(g, arcRibbon(a,b,-H,H,3.9,3.935,.03), M.warm);
  const wm = additive('#9c86ff',.16,topWashTex); wm.side = THREE.FrontSide;
  const wash = mesh(g, arcRibbon(a,b,-H,H,1.7,3.9,.035), wm); wash.renderOrder = 2;
  const cr = mesh(g, new THREE.TorusGeometry(1,.007,8,180), M.warm, 0,4.31,0); cr.scale.set(a*.78,b*.7,1); cr.rotation.x = PI/2;
  const cr2 = mesh(g, new THREE.TorusGeometry(1,.004,8,180), M.cool, 0,4.32,0); cr2.scale.set(a*.55,b*.48,1); cr2.rotation.x = PI/2;
  const fr = mesh(g, new THREE.TorusGeometry(1,.0035,6,200), M.brass, 0,.004,0); fr.scale.set(a*.84,b*.82,1); fr.rotation.x = PI/2;
  const tc = canvas(1600,240,(x,W,Hh)=>{ text(x,spec.en,W/2,Hh*.4,88,'#f1ddb0',{f:F_EN,w:400,sp:22}); text(x,spec.title,W/2,Hh*.82,44,'#d8d0ee',{sp:8}); });
  const tm = basic({ map:tex(tc), transparent:true, depthWrite:false }); tm.toneMapped = false;
  const half = Math.asin(1.7/a);
  mesh(g, arcRibbon(a,b,-half,half,3.37,3.88,.09,1,40), tm).renderOrder = 3;
  return g;
}
function viewable(m, zone, cnv, title, desc){ m.userData.view = { cnv, title, desc }; m.userData.zone = zone; clickables.push(m); return m.userData.view; }

function slideMaterial(ta, tb, asp){
  const crop = asp > 16/9 ? new THREE.Vector2(1, (16/9)/asp) : new THREE.Vector2(asp/(16/9), 1);
  const m = new THREE.ShaderMaterial({
    uniforms:{ mapA:{value:ta}, mapB:{value:tb}, mixv:{value:0}, zoom:{value:1}, crop:{value:crop} },
    vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader:`uniform sampler2D mapA; uniform sampler2D mapB; uniform float mixv; uniform float zoom; uniform vec2 crop; varying vec2 vUv;
      void main(){
        float x = vUv.x + mixv; bool nextImg = x > 1.0;
        vec2 p = vec2(nextImg ? x - 1.0 : x, vUv.y);
        p = (p - 0.5) * crop / (nextImg ? 1.0 : zoom) + 0.5;
        vec4 c = nextImg ? texture2D(mapB, p) : texture2D(mapA, p);
        float sheen = smoothstep(0.35, 1.0, vUv.y + vUv.x * 0.35 - 0.2) * 0.035;
        gl_FragColor = vec4(c.rgb + sheen, 1.0);
        #include <colorspace_fragment>
      }`
  });
  return m;
}
function screenPlane(parent, cnv, w,h, x,y,z, rx=0){ const m = basic({ map:tex(cnv) }); m.toneMapped = false; return plane(parent,w,h,m,x,y,z,rx,0,0); }
function plate(g, str, x,z, ry){
  const c = canvas(640,150,(c2,W,H)=>{ rrect(c2,2,2,W-4,H-4,20,'rgba(18,15,30,.92)'); c2.strokeStyle = '#b99660'; c2.lineWidth = 3; c2.stroke(); text(c2,str,W/2,H/2,52,'#f3e6c8'); });
  const m = basic({ map:tex(c), transparent:true }); m.toneMapped = false;
  const p = plane(g, .64,.15, m, x,.12,z, -.75,0,0); p.rotation.order = 'YXZ'; p.rotation.y = ry;
}
