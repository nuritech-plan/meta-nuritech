'use strict';
/* 음성 안내 (브라우저 내장 음성). 처음에는 켜져 있고, 확성기 버튼으로 끄면 다음 방문에도 꺼져 있다.
   브라우저는 화면을 한 번 누르기 전에는 소리를 막으므로, 그 전의 안내는 기다렸다가 첫 누름 때 들려준다.
   전시관 도착 안내를 넣으려면 이 파일 끝에 다음처럼 더한다:
     bus.on('arrive', i => { if (i > 0) Voice.say(안내문구[i]); });
     bus.on('depart', () => Voice.stop()); */
const Voice = {
  KEY:'nuritech.voice', on:true, unlocked:false, waiting:null,
  load(){ try { this.on = localStorage.getItem(this.KEY) !== 'off'; } catch (err){} },
  toggle(){
    this.on = !this.on; if (!this.on) this.stop();
    try { localStorage.setItem(this.KEY, this.on ? 'on' : 'off'); } catch (err){}
    return this.on;
  },
  stop(){ this.waiting = null; if (window.speechSynthesis) speechSynthesis.cancel(); },
  say(text){
    if (!this.on || !window.speechSynthesis) return;
    const pressed = this.unlocked || (navigator.userActivation && navigator.userActivation.hasBeenActive);
    if (pressed) this.speak(text); else this.waiting = { text, at:Date.now() };
  },
  speak(text){
    speechSynthesis.cancel(); const s = new SpeechSynthesisUtterance(text); s.lang = 'ko-KR'; s.rate = .96; s.pitch = 1.15; speechSynthesis.speak(s);
  },
  unlock(){
    if (this.unlocked || !window.speechSynthesis || (navigator.userActivation && !navigator.userActivation.isActive)) return;
    this.unlocked = true;
    const w = this.waiting; this.waiting = null;
    if (!this.on) return;
    if (w && Date.now() - w.at < 20000 && STATE.zone < .2) this.speak(w.text);
    else if (!speechSynthesis.speaking) speechSynthesis.speak(new SpeechSynthesisUtterance(' '));     // 아이폰: 첫 누름에서 한 번 열어 둔다
  }
};
