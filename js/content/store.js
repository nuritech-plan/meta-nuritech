'use strict';
/* 등록 내용 불러오기와 사진 입히기 */
let CONTENT = null;
const pendingImages = [];
async function loadContent(){
  let raw = null;
  try {
    const stop = new AbortController(), timer = setTimeout(() => stop.abort(), 6000);
    const res = await fetch(CONFIG.contentUrl, { cache:'no-cache', signal:stop.signal });
    if (res.ok) raw = await res.json();
    clearTimeout(timer);
  } catch (err){ console.info('등록 내용을 읽지 못해 기본 내용을 보여 줍니다.', err.message); }
  CONTENT = normalizeContent(raw);
}
/* 등록한 사진이 있으면 예시 화면(cnv) 위에 덮어 그린다. 화면 비율에 맞춰 가운데를 잘라 채운다 */
function useImage(path, cnv, texture){
  if (!path) return;
  pendingImages.push(new Promise(done => {
    const img = new Image();
    img.onload = () => {
      const x = cnv.getContext('2d'), k = Math.max(cnv.width/img.width, cnv.height/img.height);
      x.clearRect(0,0,cnv.width,cnv.height); x.drawImage(img,(cnv.width-img.width*k)/2,(cnv.height-img.height*k)/2,img.width*k,img.height*k);
      texture.needsUpdate = true; done();
    };
    img.onerror = done; img.src = path;
  }));
}
