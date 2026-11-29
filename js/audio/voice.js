'use strict';
/* 음성 안내 (브라우저 내장 음성). '음성 안내 켜기'를 눌렀을 때만 소리가 난다.
   전시관 도착 안내를 넣으려면 이 파일 끝에 다음처럼 더한다:
     bus.on('arrive', i => { if (i > 0) Voice.say(안내문구[i]); });
     bus.on('depart', () => Voice.stop()); */
const Voice = {
  on:false,
  toggle(){ this.on = !this.on; if (!this.on) this.stop(); return this.on; },
  stop(){ if (window.speechSynthesis) speechSynthesis.cancel(); },
  say(text){
    if (!this.on || !window.speechSynthesis) return;
    this.stop(); const s = new SpeechSynthesisUtterance(text); s.lang = 'ko-KR'; s.rate = .96; s.pitch = 1.15; speechSynthesis.speak(s);
  }
};
