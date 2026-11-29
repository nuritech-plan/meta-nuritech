'use strict';
/* 접수원: 인사(말풍선·음성)와 소식창.
   접수원 메뉴(설문, 신청서 등)를 늘릴 때는 index.html 의 #news 안에 칸을 더하고 여기에서 채운다 */
const Reception = {
  bubbleT:0, size:null, panel:false,
  greet(){
    android.bow(); $('#bubble').textContent = CONTENT.greeting; this.size = null; this.bubbleT = clamp(3.2 + CONTENT.greeting.length*.09, 5.2, 12); Voice.say(CONTENT.greeting);
  },
  items(){ return CONTENT.news.filter(n => !n.hidden).sort((a,b) => b.date.localeCompare(a.date)); },
  /* 글은 모두 textContent 로 넣어, 등록한 글이 화면 코드로 실행되지 않게 한다 */
  render(){
    const list = $('#newslist'), make = (tag, cls, text) => { const el = document.createElement(tag); if (cls) el.className = cls; if (text) el.textContent = text; return el; };
    list.textContent = '';
    const items = this.items();
    if (!items.length) list.appendChild(make('p','empty','아직 등록된 소식이 없습니다.'));
    for (const n of items){
      const a = make('article');
      if (n.date) a.appendChild(make('time','',n.date.replaceAll('-','.')));
      if (n.title) a.appendChild(make('h3','',n.title));
      if (n.image){ const img = make('img'); img.src = n.image; img.alt = ''; img.loading = 'lazy'; a.appendChild(img); }
      if (n.body) a.appendChild(make('p','',n.body));
      if (n.link){ const l = make('a','go',n.linkLabel || '자세히 보기'); l.href = n.link; l.target = '_blank'; l.rel = 'noopener noreferrer'; a.appendChild(l); }
      list.appendChild(a);
    }
  },
  /* '소식' 버튼이나 접수원을 누르면 소식창을 연다 */
  show(on){
    this.panel = on;
    $('#news').hidden = !this.panel; document.body.classList.toggle('news-open', this.panel);
    if (this.panel){ $('#newshello').textContent = CONTENT.greeting; $('#newslist').scrollTop = 0; }
  },
  /* 말풍선 위치. 가로 화면은 접수원 머리 왼쪽, 세로 화면은 몸통 왼쪽에 계속 붙어 다닌다 */
  bubble(dt){
    const el = $('#bubble');
    if (this.bubbleT <= 0 || this.panel || STATE.zone > .18){ el.classList.remove('show'); return; }
    this.bubbleT -= dt;
    const tall = innerWidth < innerHeight, p = V3();
    el.classList.toggle('side', tall);
    if (tall){
      android.root.getWorldPosition(p); const yaw = camera.rotation.y;
      p.set(p.x - Math.cos(yaw)*.25, p.y + 1.3, p.z + Math.sin(yaw)*.25);            // 화면에서 본 몸통의 왼쪽 끝
    } else { android.head.getWorldPosition(p); p.x -= .24; p.y -= .06; }
    p.project(camera);
    const x = (p.x+1)/2*innerWidth, y = (1-p.y)/2*innerHeight;
    if (tall){
      if (p.z > 1 || x < 0 || x > innerWidth*1.2){ el.classList.remove('show'); return; }      // 둘러보다가 접수원이 화면 밖이면 숨김
      const room = Math.round(clamp(x - 14, 92, 210)/4)*4;                                   // 왼쪽에 남은 폭에 맞춘다
      if (this.room !== room){ this.room = room; this.size = null; }
      el.style.maxWidth = room+'px';
    } else el.style.maxWidth = '';
    if (!this.size) this.size = [el.offsetWidth, el.offsetHeight];
    const [w,h] = this.size;
    el.style.left = (tall ? clamp(x - 7, w + 6, innerWidth - 6) : clamp(x - w/2, w/2+16, innerWidth-w/2-16))+'px';
    el.style.top = (tall ? clamp(y, h/2 + 60, innerHeight - h/2 - 16) : clamp(y + h/2, h+66, innerHeight-20))+'px';
    el.classList.add('show');
  },
  bind(){ this.render(); $('#newsx').addEventListener('click', () => Meet.set(false)); bus.on('meet', on => this.show(on)); }
};
