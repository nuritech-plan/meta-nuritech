'use strict';
/* 동선: 위치 값 s (0 로비 ~ 4 포트폴리오, 이동 중에는 소수) → 카메라 */
const lobbyZ = () => innerWidth < innerHeight ? 4.2 : 3.2;
const PATHS = [
  [[0,3.2,0],[2.4,2.15,-28],[4.75,.5,-20],[5.45,-3.0,0],[5.4,-6.8,6],[4.55,-9.3,55],[3.0,-10,90]],
  [[3.0,-10,90],[2.75,-11.7,35],[2.85,-13.6,0],[2.75,-15.5,-5],[2.1,-16.7,0],[1.8,-17.6,0]],
  [[1.8,-17.6,0],[.5,-18.75,52],[-1.8,-19.4,90],[-4.2,-19.8,90],[-7.4,-20.6,90]],
  [[-7.4,-20.6,90],[-7.85,-22.2,36],[-8,-24,0],[-8,-25.7,0],[-8,-27.2,0]]
].map(pts=>{ const len=[0]; for (let i=1;i<pts.length;i++) len.push(len[i-1]+Math.hypot(pts[i][0]-pts[i-1][0], pts[i][1]-pts[i-1][1])); return { pts, len }; });
function samplePath(path, k){
  const { pts, len } = path, s = k*len[len.length-1]; let i = 0; while (i < pts.length-2 && s > len[i+1]) i++;
  const t = clamp((s-len[i])/(len[i+1]-len[i]),0,1), p0 = pts[Math.max(i-1,0)], p1 = pts[i], p2 = pts[i+1], p3 = pts[Math.min(i+2,pts.length-1)];
  return [catmull(p0[0],p1[0],p2[0],p3[0],t), catmull(p0[1],p1[1],p2[1],p3[1],t), catmull(p0[2],p1[2],p2[2],p3[2],t)*DEG];
}
function pose(s){
  if (s <= 1e-6) return { x:0, z:lobbyZ(), yaw:0, zf:0 };
  const i = Math.min(Math.ceil(s)-1, 3), k = clamp(s-i,0,1), p = samplePath(PATHS[i], k);
  const dz = i === 0 ? (lobbyZ()-PATHS[0].pts[0][1])*(1-smooth(k*4)) : 0;
  return { x:p[0], z:p[1]+dz, yaw:p[2], zf:i+smooth(k) };
}
