'use strict';
/* 화면 위 안내 요소(메뉴·전시 안내·게이지·도움말)를 상태에 맞춘다. 값이 바뀔 때만 화면을 고친다 */
const HUD = {
  cache:new Map(),
  /* key 의 값이 달라졌을 때만 apply 실행 */
  set(key, value, apply){ if (this.cache.get(key) !== value){ this.cache.set(key, value); apply(value); } },
  card(i){
    const box = $('#card');
    if (i < 1){ box.classList.remove('show'); return; }
    const key = ['signage','kiosk','software','portfolio'][i-1], hall = CONTENT.halls[key];
    box.textContent = '';
    const add = (parent, tag, cls, text) => { const el = document.createElement(tag); if (cls) el.className = cls; if (text) el.textContent = text; parent.appendChild(el); return el; };
    add(box,'div','en',['DIGITAL SIGNAGE','KIOSK','SOFTWARE','PORTFOLIO'][i-1]);
    add(box,'h2','',hall.title);
    if (hall.text) add(box,'p','',hall.text);
    if (hall.tags.length){ const ul = add(box,'ul'); hall.tags.forEach(t => add(ul,'li','',t)); }
    if (key === 'portfolio'){
      const c = CONTENT.contact, lines = [c.phone && `문의 및 상담 ${c.phone}`, c.email, c.address].filter(Boolean);
      if (lines.length){ const d = add(box,'div','contact'); lines.forEach((t,n) => { if (n) add(d,'br'); d.appendChild(document.createTextNode(t)); }); }
    }
    add(box,'div','how','드래그해서 둘러보기 · 스크롤을 채우면 이동');
    box.classList.add('show');
  },
  gauge(){
    const { at, trip, charge:c } = Tour, p = Math.round(Math.abs(c)*1000)/10, up = c < 0 || (at === LAST && !trip);
    this.set('fill', (c < 0 ? -p : p), () => {
      const fill = $('#gfill');
      fill.style.height = p+'%'; fill.style.top = c < 0 ? 'auto' : '0'; fill.style.bottom = c < 0 ? '0' : 'auto';
      $('#gknob').style.top = (c < 0 ? 100-p : p)+'%'; $('#gline').setAttribute('aria-valuenow', Math.round(p));
    });
    this.set('moving', !!trip, v => $('#gauge').classList.toggle('moving', v));
    this.set('up', up, v => $('#gauge').classList.toggle('up', v));
    this.set('label', trip ? `${NAMES[trip.to]}(으)로 이동 중` : up ? `↑ 이전 · ${NAMES[at-1]}` : `↓ 다음 · ${NAMES[at+1]}`, v => $('#glabel').textContent = v);
    this.set('prev', at === 0 || !!trip, v => $('#gprev').disabled = v);
    this.set('next', at === LAST || !!trip, v => $('#gnext').disabled = v);
  },
  update(zf){
    const trip = Tour.trip, dest = NAV.active.destination, intro = STATE.intro;
    if (intro > 4.9) this.set('in', true, () => { $('#menu').classList.add('in'); $('#gauge').classList.add('in'); });
    this.set('meetBtn', !(intro > 4.9 && !trip && Tour.at === 0), v => $('#meet').hidden = v);
    this.set('card', !trip && Tour.at > 0 ? Tour.at : -1, i => this.card(i));
    this.set('compact', zf > .35, v => $('#menu').classList.toggle('compact', v));
    this.set('on', dest, v => $('#menu').querySelectorAll('button').forEach(b => { const on = +b.dataset.go === v && v > 0; b.classList.toggle('on', on); if (on) b.setAttribute('aria-current','true'); else b.removeAttribute('aria-current'); }));
    this.set('hint', intro > 6.2 && Tour.at === 0 && !trip && !Meet.on, v => $('#hint').classList.toggle('show', v));
    this.set('quiet', zf <= .35, v => $('#gauge').classList.toggle('quiet', v));       // 로비에서는 메뉴와 겹치지 않게 이름표를 숨긴다
    this.gauge();
  }
};
