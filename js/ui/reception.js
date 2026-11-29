'use strict';
/* 접수원: 인사(말풍선·음성)와 소식창.
   접수원 메뉴(설문, 신청서 등)를 늘릴 때는 index.html 의 #news 안에 칸을 더하고 여기에서 채운다 */
const Reception = {
  bubbleT:0, size:null, panel:false,
  greet(){
    android.bow(); $('#bubble').textContent = CONTENT.greeting; this.size = null; this.bubbleT = 5.2; Voice.say(CONTENT.greeting);
  },
  items(){ return CONTENT.news.filter(n => !n.hidden).sort((a,b) => b.date.localeCompare(a.date)); },
  /* 글은 모두 textContent 로 넣어, 등록한 글이 화면 코드로 실행되지 않게 한다 */
  render(){
    const list = $('#newslist'), make = (tag, cls, text) => { const el = document.createElement(tag); if (cls) el.className = cls; if (text) el.textContent = text; return el; };
    list.textContent = '';
    for (const n of this.items()){
      const a = make('article');
      if (n.date) a.appendChild(make('time','',n.date.replaceAll('-','.')));
      if (n.title) a.appendChild(make('h3','',n.title));
      if (n.image){ const img = make('img'); img.src = n.image; img.alt = ''; img.loading = 'lazy'; a.appendChild(img); }
      if (n.body) a.appendChild(make('p','',n.body));
      if (n.link){ const l = make('a','go',n.linkLabel || '자세히 보기'); l.href = n.link; l.target = '_blank'; l.rel = 'noopener noreferrer'; a.appendChild(l); }
      list.appendChild(a);
    }
  },
  /* 등록한 소식이 있을 때만 접수원 화면에 소식창을 연다 */
  show(on){
    this.panel = on && this.items().length > 0;
    $('#news').hidden = !this.panel; document.body.classList.toggle('news-open', this.panel);
    if (this.panel){ $('#newshello').textContent = CONTENT.greeting; $('#newslist').scrollTop = 0; }
  },
  /* 말풍선 위치. 가로 화면은 접수원 왼쪽, 세로 화면은 데스크 아래에 띄워 로고를 가리지 않는다 */
  bubble(dt){
    const el = $('#bubble');
    if (this.bubbleT <= 0 || this.panel || STATE.zone > .18){ el.classList.remove('show'); return; }
    this.bubbleT -= dt;
    const tall = innerWidth < innerHeight, p = V3();
    if (tall) p.set(-.5,-.15,-1.2); else { android.head.getWorldPosition(p); p.x -= .24; p.y -= .06; }
    p.project(camera);
    if (!this.size) this.size = [el.offsetWidth, el.offsetHeight];
    const [w,h] = this.size;
    const bx = clamp((p.x+1)/2*innerWidth + (tall ? 0 : -w/2), w/2+16, innerWidth-w/2-16), by = clamp((1-p.y)/2*innerHeight + h/2 + (tall?20:0), h+66, innerHeight-20);
    el.style.left = bx+'px'; el.style.top = by+'px'; el.classList.add('show');
  },
  bind(){ this.render(); $('#newsx').addEventListener('click', () => Meet.set(false)); bus.on('meet', on => this.show(on)); }
};
