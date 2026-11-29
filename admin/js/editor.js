'use strict';
/* 내용 편집 화면. 새 항목 종류를 만들면 TABS 에 탭을, 아래에 그리는 함수를 더한다 */
const Editor = { gh:null, vaultShared:false, draft:null, sha:null, dirty:false, tab:'news', panel:null, status:null, saveButton:null };
const TABS = [['guide','인사말 및 전시관 설명'],['news','접수원 소식'],['signage','디지털 사이니지'],['kiosk','키오스크'],['software','소프트웨어'],['portfolio','포트폴리오'],['basic','기본 정보'],['security','보안']];
const jsonPath = () => Editor.gh.root + 'data/content.json';
function touched(){ Editor.dirty = true; Editor.saveButton.disabled = false; say(Editor.status, '저장하지 않은 변경이 있습니다.'); }

/* ── 입력 칸 ── */
function field(label, obj, key, o={}){
  const input = o.area ? el('textarea', { maxLength:o.max || 300 }) : el('input', { type:o.type || 'text', maxLength:o.max || 200, placeholder:o.placeholder || '' });
  input.value = obj[key] || '';
  input.addEventListener('input', () => { obj[key] = input.value; touched(); });
  return el('label', {}, label, input);
}
function photo(item, o={}){
  const thumb = el('div', { class:'thumb' });
  const show = () => {
    thumb.textContent = '';
    if (!item.image) return thumb.append(o.empty || '사진 없음');
    const img = el('img', { src:imageUrl(item.image), alt:'등록한 사진' });
    img.addEventListener('error', () => { thumb.textContent = '저장한 사진이 홈페이지에 반영되는 중입니다.'; });
    thumb.append(img);
  };
  const input = el('input', { type:'file', accept:'image/jpeg,image/png,image/webp,image/gif', onchange:async () => {
    if (!input.files[0]) return;
    try { item.image = await prepareImage(input.files[0]); touched(); render(); } catch (err){ say(Editor.status, err.message, 'error'); }
  } });
  show();
  return el('div', {}, thumb, o.size && el('p', { class:'hint' }, o.size),
    el('div', { class:'cardtools' },
      el('label', { class:'file' }, input, el('span', { class:'btn' }, item.image ? '사진 바꾸기' : '사진 고르기')),
      item.image && !o.required && el('button', { type:'button', onclick:() => { item.image = ''; touched(); render(); } }, '사진 빼기')));
}
function orderTools(list, i, what){
  const move = d => { [list[i], list[i+d]] = [list[i+d], list[i]]; touched(); render(); };
  return el('div', { class:'cardtools' },
    el('button', { type:'button', disabled:i === 0, onclick:() => move(-1) }, '위로'),
    el('button', { type:'button', disabled:i === list.length-1, onclick:() => move(1) }, '아래로'),
    el('button', { type:'button', class:'danger', onclick:() => { if (confirm(`이 ${what}을(를) 지울까요? 저장해야 홈페이지에 반영됩니다.`)){ list.splice(i,1); touched(); render(); } } }, '지우기'));
}
function hallTexts(key, name){
  const hall = Editor.draft.halls[key], tags = { text:hall.tags.join(', ') };
  const input = field('분류 표시 (쉼표로 구분, 최대 6개)', tags, 'text', { max:140 });
  input.querySelector('input').addEventListener('input', () => { hall.tags = tags.text.split(',').map(s => s.trim()).filter(Boolean).slice(0,6); });
  return [el('h2', {}, `${name} 전시관`), el('div', { class:'card plain', 'data-hall':key }, el('div', {},
    field('제목', hall, 'title', { max:60 }),
    field('전시관 설명 (화면 아래 상자에 보이고, 도착하면 읽어 줍니다)', hall, 'text', { area:true }),
    field('음성 안내 글 (선택: 따로 읽어 줄 말이 있을 때만. 비우면 위 설명을 읽습니다)', hall, 'guide', { area:true, max:1000 }),
    input))];
}
const askWhere = () => el('p', { class:'hint' }, '이 전시관의 제목과 설명(음성 안내)은 "인사말 및 전시관 설명" 탭에서 바꿉니다.');

/* ── 탭별 화면 ── */
const VIEWS = {
  guide(){
    return [el('h2', {}, '접수원 인사말'),
      el('p', { class:'hint' }, '로비의 말풍선, 소식창 첫 줄, 음성 안내에 쓰입니다. 줄을 바꾼 대로 보입니다. 휴대폰은 말풍선이 좁으니 40자 안팎을 권장합니다. 비우고 저장하면 기본 인사말로 돌아갑니다.'),
      el('div', { class:'card plain' }, el('div', {}, field('인사말', Editor.draft, 'greeting', { area:true, max:120 }))),
      ...[['signage','디지털 사이니지'],['kiosk','키오스크'],['software','소프트웨어'],['portfolio','포트폴리오']].flatMap(([key,name]) => hallTexts(key, name))];
  },
  news(){
    const list = Editor.draft.news;
    return [el('h2', {}, '접수원 소식'),
      el('p', { class:'hint' }, '홈페이지에서 오른쪽 위 "소식" 버튼이나 접수원을 누르면 날짜가 새로운 순서로 보입니다. 제목과 내용이 모두 빈 소식은 저장되지 않습니다. 구글 설문지·신청서 주소는 "연결 주소"에 넣으세요.'),
      el('p', {}, el('button', { type:'button', class:'dark', disabled:list.length >= NEWS_MAX, onclick:() => {
        const now = new Date(), pad = n => String(n).padStart(2,'0');
        list.unshift({ date:`${now.getFullYear()}-${pad(now.getMonth()+1)}-${pad(now.getDate())}`, title:'', body:'', image:'', link:'', linkLabel:'', hidden:false }); touched(); render(); } }, '새 소식 쓰기')),
      el('div', { class:'cards' }, list.map((n,i) => {
        const hide = el('input', { type:'checkbox', checked:n.hidden, onchange:() => { n.hidden = hide.checked; touched(); } });
        return el('div', { class:'card' }, el('div', {}, photo(n, { empty:'사진 없이 등록 가능' }), orderTools(list, i, '소식')),
          el('div', {}, field('날짜', n, 'date', { type:'date' }), field('제목', n, 'title', { max:100 }), field('내용', n, 'body', { area:true, max:3000 }),
            field('연결 주소 (선택)', n, 'link', { max:800, placeholder:'https://forms.gle/…' }), field('연결 버튼 이름 (선택)', n, 'linkLabel', { max:40, placeholder:'신청서 작성하기' }),
            el('label', {}, hide, '홈페이지에서 숨기기')));
      })),
      !list.length && el('p', { class:'hint' }, '아직 등록한 소식이 없습니다. 홈페이지의 소식창에는 "아직 등록된 소식이 없습니다."라고 보입니다.')];
  },
  signage(){
    const list = Editor.draft.signage;
    const input = el('input', { type:'file', multiple:true, accept:'image/jpeg,image/png,image/webp,image/gif', onchange:async () => {
      const files = [...input.files].slice(0, SIGNAGE_MAX - list.length);
      for (const f of files){ try { say(Editor.status, `사진 준비 중: ${f.name}`); list.push({ title:'', desc:'', image:await prepareImage(f) }); touched(); } catch (err){ alert(`${f.name}: ${err.message}`); } }
      render();
    } });
    return [askWhere(), el('h2', {}, `모니터에 흐르는 사진 (${list.length}/${SIGNAGE_MAX})`),
      el('p', { class:'hint' }, '사진을 하나라도 등록하면 예시 화면 대신 등록한 사진만 15대의 모니터에 번갈아 나옵니다. 가로 16:9 (예: 1600×900) 사진을 권장하며, 비율이 다르면 가운데를 기준으로 잘립니다. 보기 좋게 하려면 6장 이상 등록하세요.'),
      el('p', {}, el('label', { class:'file' }, input, el('span', { class:'btn' }, '사진 여러 장 추가'))),
      el('div', { class:'cards' }, list.map((s,i) => el('div', { class:'card' }, el('div', {}, photo(s, { required:true }), orderTools(list, i, '사진')),
        el('div', {}, field('제목 (사진을 크게 볼 때 표시)', s, 'title', { max:80 }), field('설명', s, 'desc', { area:true })))))];
  },
  kiosk(){
    const size = ['세로 540×960 권장','세로 600×960 권장','세로 700×960 권장','세로 580×960 권장','가로 960×600 권장','세로 540×960 권장'];
    return [askWhere(), el('h2', {}, '키오스크 6대'), el('p', { class:'hint' }, '전시관 왼쪽부터의 순서입니다. 사진이 없는 자리에는 예시 화면이 나옵니다.'),
      el('div', { class:'cards' }, Editor.draft.kiosk.map((k,i) => el('div', { class:'card' }, photo(k, { empty:'예시 화면', size:size[i] }),
        el('div', {}, el('h3', {}, `${i+1}번`), field('이름 (발밑 팻말)', k, 'name', { max:80 }), field('설명 (비우면 전시관 설명을 보여 줍니다)', k, 'desc', { area:true })))))];
  },
  software(){
    const slot = [['가운데 대형 화면','가로 1280×720 권장'],['왼쪽 화면','가로 1280×720 권장'],['오른쪽 화면','가로 1280×720 권장'],['스마트폰 1','세로 360×740 권장'],['스마트폰 2','세로 360×740 권장'],['스마트폰 3','세로 360×740 권장'],['노트북','가로 1280×720 권장']];
    return [askWhere(), el('h2', {}, '전시 화면 7곳'),
      el('div', { class:'cards' }, Editor.draft.software.map((s,i) => el('div', { class:'card' }, photo(s, { empty:'예시 화면', size:slot[i][1] }),
        el('div', {}, el('h3', {}, slot[i][0]), field('제목', s, 'title', { max:80 }), field('설명 (비우면 전시관 설명을 보여 줍니다)', s, 'desc', { area:true })))))];
  },
  portfolio(){
    return [askWhere(), el('h2', {}, '액자 9개'), el('p', { class:'hint' }, '윗줄 5개, 아랫줄 4개를 왼쪽부터 채웁니다. 사진이 없으면 분류에 맞는 예시 그림이 나옵니다.'),
      el('div', { class:'cards' }, Editor.draft.portfolio.map((p,i) => {
        const type = el('select', { onchange:() => { p.type = type.value; touched(); } }, [['s','사이니지'],['k','키오스크'],['w','웹'],['a','모바일 앱']].map(([v,t]) => el('option', { value:v }, t)));
        type.value = p.type;
        return el('div', { class:'card' }, photo(p, { empty:'예시 그림', size:'가로 960×600 권장' }),
          el('div', {}, el('h3', {}, `${i+1}번 액자`), el('label', {}, '분류 (예시 그림 모양)', type), field('제목', p, 'title', { max:80 }), field('설명', p, 'desc', { area:true })));
      }))];
  },
  basic(){
    const d = Editor.draft;
    return [el('h2', {}, '문의 정보'), el('div', { class:'card plain' }, el('div', {}, field('전화', d.contact, 'phone', { max:60 }), field('이메일', d.contact, 'email', { max:80 }), field('주소', d.contact, 'address', { max:160 })))];
  },
  security(){ return securityView(); }
};
function render(){
  const y = scrollY;
  Editor.panel.replaceChildren(...VIEWS[Editor.tab]().flat().filter(Boolean));
  scrollTo(0, y);
}
async function save(){
  const bad = Editor.draft.news.findIndex(n => n.link.trim() && !safeLink(n.link));
  if (bad >= 0) return say(Editor.status, `소식 ${bad+1}번째의 연결 주소는 https:// 로 시작해야 합니다.`, 'error');
  Editor.saveButton.disabled = true; say(Editor.status, '저장하는 중입니다…');
  const clean = normalizeContent(Editor.draft), root = Editor.gh.root;
  const used = [...clean.signage, ...clean.kiosk, ...clean.software, ...clean.portfolio, ...clean.news].map(x => x.image);
  const fresh = [...new Set(used)].filter(p => Pending.has(p) && !Pending.get(p).saved);
  const text = JSON.stringify(clean,null,2) + '\n';
  const files = [...fresh.map(p => ({ path:root+p, base64:Pending.get(p).base64 })), { path:jsonPath(), text }];
  Editor.panel.inert = true;                       // 저장하는 동안의 수정은 잃어버릴 수 있으므로 막는다
  try {
    try { await Editor.gh.commit('관리 페이지에서 내용 수정', files, { path:jsonPath(), sha:Editor.sha }); }
    catch (err){
      if (!(err instanceof ConflictError)) throw err;
      if (!confirm(err.message + '\n지금 화면의 내용으로 덮어쓸까요? (취소하면 저장하지 않습니다. 새로고침하면 최신 내용을 볼 수 있습니다.)')){ Editor.saveButton.disabled = false; return say(Editor.status, '저장하지 않았습니다.', 'error'); }
      await Editor.gh.commit('관리 페이지에서 내용 수정', files);
    }
    Editor.sha = await blobSha(text);
    fresh.forEach(p => Pending.get(p).saved = true);
    Editor.draft = clean; Editor.dirty = false; render();
    say(Editor.status, '저장했습니다. 홈페이지에는 보통 1~2분 뒤에 반영됩니다.', 'ok');
  }
  catch (err){ Editor.saveButton.disabled = false; say(Editor.status, err.message, 'error'); }
  finally { Editor.panel.inert = false; }
}
async function openEditor(gh){
  Editor.gh = gh;
  const file = await gh.file(jsonPath());
  let raw = null;
  if (file){ try { raw = JSON.parse(file.text); } catch (err){ throw new Error('data/content.json 의 형식이 깨져 있습니다. GitHub 에서 이전 버전으로 되돌려 주세요.'); } }
  Editor.sha = file ? file.sha : null; Editor.draft = normalizeContent(raw); Editor.dirty = false; Editor.tab = 'guide';
  Editor.status = el('p', { class:'msg', role:'status' });
  Editor.saveButton = el('button', { type:'button', class:'primary', disabled:true, onclick:save }, '저장해서 홈페이지에 반영');
  Editor.panel = el('section', { class:'panel' });
  const tabs = el('nav', { class:'tabs' }, TABS.map(([id,name]) => el('button', { type:'button', 'data-tab':id, 'aria-selected':String(id === Editor.tab), onclick:() => {
    Editor.tab = id; tabs.querySelectorAll('button').forEach(b => b.setAttribute('aria-selected', String(b.dataset.tab === id))); render(); scrollTo(0,0); } }, name)));
  $app.replaceChildren(el('header', { class:'top' }, el('div', { class:'in' }, el('b', {}, 'NURITECH 관리'),
    el('a', { class:'btn', href:'../', target:'_blank', rel:'noopener' }, '홈페이지 보기'), Editor.saveButton,
    el('button', { type:'button', onclick:() => { if (!Editor.dirty || confirm('저장하지 않은 변경이 사라집니다. 잠글까요?')){ Editor.dirty = false; location.reload(); } } }, '잠그기'),
    Editor.status)), tabs, Editor.panel);
  render();
}
addEventListener('beforeunload', e => { if (Editor.dirty){ e.preventDefault(); e.returnValue = ''; } });
