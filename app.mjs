import { catalog, labels, buildReply, prompts, questionType } from './catalog.mjs';

const storageKey = 'persona-lab-v1';
const id = () => globalThis.crypto?.randomUUID?.() ?? Date.now().toString(36) + Math.random().toString(36).slice(2);
const sample = [
  { id: 'sample-1', name: '민지', age: 'age-6', job: 'job-8', attitude: ['attitude-0', 'attitude-4'], context: 'context-0' },
  { id: 'sample-2', name: '도윤', age: 'age-5', job: 'job-12', attitude: ['attitude-2', 'attitude-4'], context: 'context-4' },
  { id: 'sample-3', name: '서연', age: 'age-8', job: 'job-20', attitude: ['attitude-5', 'attitude-6'], context: 'context-5' },
];

const $ = selector => document.querySelector(selector);
const esc = value => String(value ?? '').replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character]);
const dialog = $('#dialog');
const firstProfile = sample[0];
const example = {
  id: 'example', profile: firstProfile.id, name: firstProfile.name, question: prompts.both, type: 'both', target: '',
  parts: buildReply({ items: catalog, profile: firstProfile, type: 'both' }), alternateParts: null,
};
const initial = { profiles: sample, active: firstProfile.id, items: catalog, messages: [example], saved: [], target: '' };
let state = structuredClone(initial);
try {
  const stored = JSON.parse(localStorage.getItem(storageKey));
  if (stored?.profiles?.length && stored.items && stored.messages && stored.saved) state = stored;
} catch {
  // A fresh session can still be used if storage is unavailable.
}

let insightView = 'latest';
let noticeTimer;
const preserve = () => {
  try { localStorage.setItem(storageKey, JSON.stringify(state)); }
  catch { notify('이 브라우저에 변경사항을 저장할 수 없습니다.'); }
};

function notify(message) {
  clearTimeout(noticeTimer);
  $('#notice').textContent = message;
  noticeTimer = setTimeout(() => { $('#notice').textContent = ''; }, 3200);
}

const activeProfile = () => state.profiles.find(profile => profile.id === state.active) ?? state.profiles[0];
const getItem = itemId => state.items.find(item => item.id === itemId);
const itemName = itemId => getItem(itemId)?.name;
const details = profile => [itemName(profile.age), itemName(profile.job), ...profile.attitude.map(itemName)].filter(Boolean).join(' · ');
const avatar = (name, hero = false) => `<span class="avatar ${hero ? 'hero' : ''}" aria-hidden="true">${esc(Array.from(name)[0])}</span>`;
const currentMessages = () => state.messages.filter(message => message.profile === activeProfile().id);
const currentParts = message => message.useAlternate && message.alternateParts ? message.alternateParts : message.parts;
const scopeName = scope => scope === 'content' ? '콘텐츠 반론' : '제품 반론';
const questionLabels = { both: '기본 질문', content: '콘텐츠를 넘긴 이유', product: '구매를 미룬 이유', evidence: '있으면 좋은 정보', action: '다음 행동 조건' };

function renderProfiles() {
  $('#profile-list').innerHTML = state.profiles.map(profile => `
    <div class="profile-card ${profile.id === activeProfile().id ? 'active' : ''}">
      <button class="profile-select" data-act="select" data-id="${esc(profile.id)}" aria-pressed="${profile.id === activeProfile().id}">
        ${avatar(profile.name)}<span><strong>${esc(profile.name)}</strong><small>${esc(details(profile))}</small></span>
      </button>
      <button class="edit" data-act="edit" data-id="${esc(profile.id)}" aria-label="${esc(profile.name)} 설정" title="설정">···</button>
    </div>`).join('');
}

function renderChat() {
  const profile = activeProfile();
  $('#chat-head').innerHTML = `${avatar(profile.name, true)}<div><h2>${esc(profile.name)}</h2><p>${esc(details(profile))}</p></div>`;
  const list = currentMessages();
  const messages = $('#messages');
  messages.innerHTML = list.map(message => {
    const parts = currentParts(message);
    const terms = [...new Set([...parts.flatMap(part => part.terms), ...(message.profileTerms ?? [])])];
    return `
      <div class="message user"><div class="bubble">${esc(message.question)}</div></div>
      <div class="message assistant">${avatar(message.name)}<div class="reply-body">
        <div class="bubble">${parts.map(part => `<p>${esc(part.text)}</p>`).join('')}</div>
        <div class="message-tools">
          <details><summary>사용한 키워드 보기</summary><p>${esc(terms.join(' · '))}</p></details>
          ${message.alternateParts ? `<button class="text-button" data-act="alternate" data-id="${esc(message.id)}">다른 표현 보기</button>` : ''}
          <button class="text-button" data-act="copy" data-id="${esc(message.id)}">복사</button>
          <button class="text-button" data-act="save" data-id="${esc(message.id)}">${state.saved.some(entry => entry.message === message.id) ? '저장됨 · 메모' : '반론 저장'}</button>
        </div></div>
      </div>`;
  }).join('') || '<p class="empty">추천 질문을 선택하거나 메시지를 보내 대화를 시작하세요.</p>';
  messages.scrollTop = messages.scrollHeight;
}

function insightCards(parts) {
  return parts.map(part => `<article class="insight-card">
    <p class="caption">${scopeName(part.scope)}</p><strong>${esc(part.objection || '미설정')}</strong>
    ${part.evidence ? `<p>필요한 근거 · ${esc(part.evidence)}</p>` : ''}
    ${part.action ? `<p>다음 행동 · ${esc(part.action)}</p>` : ''}
  </article>`).join('');
}

function renderInsights() {
  const latest = currentMessages().at(-1);
  const saved = state.saved.filter(entry => entry.profile === activeProfile().id);
  $('#saved-tab').textContent = `저장됨 ${saved.length}`;
  document.querySelectorAll('[data-act="view"]').forEach(button =>
    button.setAttribute('aria-pressed', String(button.dataset.value === insightView)));
  $('#insight-content').innerHTML = insightView === 'latest'
    ? latest ? insightCards(currentParts(latest)) : '<p class="empty">답변에 사용한 반론과 근거가 여기에 표시됩니다.</p>'
    : saved.map(entry => `<div>${insightCards(entry.parts)}
      ${entry.note ? `<p class="empty">콘텐츠 메모 · ${esc(entry.note)}</p>` : ''}
      ${entry.proof ? `<p class="empty">확보할 근거 · ${esc(entry.proof)}</p>` : ''}
      <button class="text-button" data-act="save" data-id="${esc(entry.message)}">메모 수정</button></div>`).join('')
      || '<p class="empty">답변 아래에서 반론을 저장할 수 있습니다.</p>';
  $('#export').disabled = !state.saved.length;
}

function render() {
  renderProfiles();
  renderChat();
  renderInsights();
}

function showDialog(title, body, actions = '') {
  dialog.setAttribute('aria-labelledby', 'dialog-title');
  dialog.innerHTML = `<header class="dialog-head"><h2 id="dialog-title">${esc(title)}</h2>
    <button class="icon-button" data-act="close" aria-label="닫기">×</button></header>
    <div class="dialog-body">${body}</div>${actions ? `<div class="dialog-actions">${actions}</div>` : ''}`;
  if (!dialog.open) dialog.showModal();
}

const field = (name, content, style = 'field') => `<label class="${style}">${name}${content}</label>`;
const choices = (group, selected) => state.items.filter(item => item.group === group && (item.active || item.id === selected))
  .sort((a, b) => group === 'job' ? Number(b.id === 'job-23') - Number(a.id === 'job-23') : 0)
  .map(item => `<option value="${esc(item.id)}" ${item.id === selected ? 'selected' : ''}>${esc(item.name)}${item.active ? '' : ' (비활성)'}</option>`).join('');

function profileDialog(profile) {
  const original = profile || { attitude: [] };
  const selected = new Set(original.attitude);
  const fields = ['age', 'job', 'context', 'habit', 'content', 'product', 'evidence', 'action'];
  const selects = fields.map(group => field(labels[group], `<select name="${group}" ${group === 'age' ? 'required' : ''}>
    <option value="">${group === 'age' ? '선택하세요' : group === 'job' ? '해당 없음' : '자동 선택 또는 생략'}</option>
    ${choices(group, original[group])}</select>`)).join('');
  showDialog(profile ? '페르소나 수정' : '새 페르소나', `<form id="profile-form">
    ${field('이름', `<input name="name" maxlength="32" required value="${esc(original.name)}" placeholder="예 · 지우">`)}
    <label class="field">성향 검색 · 최대 3개<input id="attitude-search" placeholder="성향 키워드 검색"></label>
    <div id="attitude-list" class="keyword-list" aria-label="성향 키워드"></div>
    <div class="form-grid">${selects}</div>
  </form>`, `
    ${profile ? '<button class="button secondary" type="submit" form="profile-form" data-copy="true">복제 후 저장</button>' : ''}
    <button class="button primary" type="submit" form="profile-form">페르소나 저장</button>`);
  function renderAttitudes() {
    const query = $('#attitude-search').value.trim().toLowerCase();
    $('#attitude-list').innerHTML = state.items.filter(item => item.group === 'attitude' && (item.active || selected.has(item.id))
      && (item.name.toLowerCase().includes(query) || selected.has(item.id))).map(item => `
      <button class="chip" type="button" data-keyword="${esc(item.id)}" aria-pressed="${selected.has(item.id)}">${selected.has(item.id) ? '✓ ' : ''}${esc(item.name)}</button>`).join('');
  }
  $('#attitude-search').oninput = renderAttitudes;
  $('#attitude-list').onclick = event => {
    const button = event.target.closest('[data-keyword]');
    if (!button) return;
    const { keyword } = button.dataset;
    if (selected.has(keyword)) selected.delete(keyword);
    else if (selected.size < 3) selected.add(keyword);
    else return notify('성향은 최대 3개까지 선택할 수 있습니다.');
    renderAttitudes();
    [...$('#attitude-list').querySelectorAll('button')].find(item => item.dataset.keyword === keyword)?.focus();
  };
  renderAttitudes();
  $('#profile-form').onsubmit = event => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.target));
    if (!data.name.trim()) return notify('페르소나 이름을 입력하세요.');
    const copy = event.submitter?.dataset.copy;
    const updated = { ...data, name: data.name.trim() + (copy ? ' 복제' : ''), id: !profile || copy ? id() : profile.id, attitude: [...selected] };
    state.profiles = profile && !copy ? state.profiles.map(item => item.id === profile.id ? updated : item) : [...state.profiles, updated];
    state.active = updated.id;
    preserve();
    dialog.close();
    render();
    notify('페르소나를 저장했습니다.');
  };
}

function libraryDialog() {
  showDialog('키워드 사전', `<div class="form-grid">${field('키워드 검색', '<input id="keyword-search" type="search" placeholder="이름 또는 문장 표현">')}
    ${field('분류', `<select id="keyword-group"><option value="">전체 분류</option>${Object.entries(labels).map(([key, label]) => `<option value="${key}">${label}</option>`).join('')}</select>`)}</div>
    <div id="keyword-results"></div>`, '<button class="button primary" data-act="add-keyword">키워드 추가</button>');
  function display() {
    const query = $('#keyword-search').value.trim().toLowerCase();
    const group = $('#keyword-group').value;
    const items = state.items.filter(item => (!group || item.group === group)
      && [item.name, item.phrase].some(text => text.toLowerCase().includes(query)));
    $('#keyword-results').innerHTML = `<p class="empty">${items.length}개 키워드</p>` + items.map(item => `
      <div class="keyword-row"><span><strong>${esc(item.name)}</strong><small>${esc(labels[item.group])}${item.active ? '' : ' · 비활성'}</small></span>
      <button class="button secondary" data-act="keyword" data-id="${esc(item.id)}">편집</button></div>`).join('');
  }
  $('#keyword-search').oninput = display;
  $('#keyword-group').onchange = display;
  display();
}

function keywordDialog(item) {
  showDialog(item ? '키워드 편집' : '키워드 추가', `<form id="keyword-form">
    ${field('분류', `<select name="group" ${item ? 'disabled' : ''}>${Object.entries(labels).map(([key, label]) => `<option value="${key}" ${item?.group === key ? 'selected' : ''}>${label}</option>`).join('')}</select>`)}
    ${field('표시 이름', `<input name="name" maxlength="80" required value="${esc(item?.name)}">`)}
    ${field('문장용 표현', `<input name="phrase" maxlength="140" value="${esc(item?.phrase)}" placeholder="비우면 표시 이름을 사용합니다">`)}
    ${field('조사 판별용 한글 읽기 (선택)', `<input name="reading" maxlength="80" value="${esc(item?.reading)}" placeholder="예 · UX → 유엑스">`)}
    <label class="compare-picks"><input type="checkbox" name="active" ${item?.active === false ? '' : 'checked'}> 선택 목록에 표시</label>
    </form>`, '<button class="button secondary" data-act="library">목록</button><button class="button primary" form="keyword-form">키워드 저장</button>');
  $('#keyword-form').onsubmit = event => {
    event.preventDefault();
    const form = new FormData(event.target);
    const name = form.get('name').trim();
    if (!name) return notify('키워드 이름을 입력하세요.');
    const group = item?.group || form.get('group');
    if (state.items.some(other => other.group === group && other.id !== item?.id && other.name === name)) {
      return notify('같은 분류에 이미 등록된 키워드입니다.');
    }
    const entry = { id: item?.id ?? id(), group, name, phrase: form.get('phrase').trim() || name,
      reading: form.get('reading').trim(), active: form.has('active') };
    state.items = item ? state.items.map(other => other.id === item.id ? entry : other) : [...state.items, entry];
    preserve();
    render();
    libraryDialog();
    notify('키워드를 저장했습니다.');
  };
}

function compareDialog() {
  showDialog('페르소나별 반론 비교', `<form id="compare-form">
    ${field('비교할 질문', `<select name="type">${Object.entries(questionLabels).map(([key, name]) => `<option value="${key}">${name}</option>`).join('')}</select>`)}
    <div class="compare-picks">${state.profiles.map(profile => `<label><input type="checkbox" name="profiles" value="${esc(profile.id)}" checked>${esc(profile.name)}</label>`).join('')}</div>
    <button class="button primary">선택한 페르소나 비교</button>
  </form><div id="comparison"></div>`);
  function compare() {
    const form = new FormData($('#compare-form'));
    const profiles = state.profiles.filter(profile => form.getAll('profiles').includes(profile.id));
    if (profiles.length < 2) {
      $('#comparison').innerHTML = '<p class="empty">비교할 페르소나를 2명 이상 선택하세요.</p>';
      return;
    }
    const type = form.get('type');
    const rows = profiles.map(profile => createMessage(profile, prompts[type], type));
    const frequencies = new Map();
    for (const row of rows) {
      for (const reason of new Set(row.parts.map(part => part.objection).filter(Boolean))) {
        frequencies.set(reason, (frequencies.get(reason) ?? 0) + 1);
      }
    }
    const common = [...frequencies].filter(([, count]) => count > 1).sort((a, b) => b[1] - a[1]);
    $('#comparison').innerHTML = `
      <section class="common-chart" aria-labelledby="common-title">
        <h3 id="common-title">공통 반론</h3>
        ${common.length ? `<ul>${common.map(([reason, count]) => `<li>
          <div class="chart-label"><strong>${esc(reason)}</strong><span>${count}/${rows.length}명</span></div>
          <meter min="0" max="${rows.length}" value="${count}" aria-label="${esc(reason)} · ${rows.length}명 중 ${count}명"></meter>
        </li>`).join('')}</ul>` : '<p class="empty">두 명 이상이 언급한 반론이 없습니다.</p>'}
      </section>
      <div class="comparison-cards">${rows.map(({ id, name, parts }) => `
        <article class="comparison-card">
          <header><h3>${esc(name)}</h3><button class="button secondary" type="button"
            data-save-comparison="${esc(id)}" aria-label="${esc(name)} 반론 저장">반론 저장</button></header>
          <div class="comparison-parts">${parts.map(part => `<section><h4>${scopeName(part.scope)}</h4>
            <dl><dt>반론 내용</dt><dd>${esc(part.objection || '—')}</dd>
              <dt>필요한 근거</dt><dd>${esc(part.evidence || '—')}</dd>
              <dt>다음 행동</dt><dd>${esc(part.action || '—')}</dd></dl>
          </section>`).join('')}</div>
        </article>`).join('')}</div>`;
    $('#comparison').onclick = event => {
      const key = event.target.closest('[data-save-comparison]')?.dataset.saveComparison;
      const entry = rows.find(row => row.id === key);
      if (entry) saveDialog(entry, true);
    };
  }
  $('#compare-form').onsubmit = event => { event.preventDefault(); compare(); };
  compare();
}

function saveDialog(message, fromComparison = false) {
  const saved = state.saved.find(entry => entry.message === message.id);
  showDialog('반론 저장', `<form id="save-form">
    ${field('콘텐츠에서 답할 내용', `<textarea name="note" rows="3" maxlength="500" placeholder="예 · 첫 장에서 가격에 포함된 항목을 보여준다">${esc(saved?.note)}</textarea>`)}
    ${field('확보할 근거', `<textarea name="proof" rows="2" maxlength="500" placeholder="예 · 옵션별 가격과 추가 비용 표">${esc(saved?.proof)}</textarea>`)}
  </form>`, '<button class="button primary" form="save-form">반론 저장</button>');
  $('#save-form').onsubmit = event => {
    event.preventDefault();
    const form = new FormData(event.target);
    const entry = { message: message.id, profile: message.profile, name: message.name, question: message.question,
      target: message.target, parts: currentParts(message), note: form.get('note').trim(), proof: form.get('proof').trim() };
    if (fromComparison) {
      state.messages.push(message);
      state.active = message.profile;
    }
    state.saved = saved ? state.saved.map(other => other.message === message.id ? entry : other) : [...state.saved, entry];
    insightView = 'saved';
    preserve();
    dialog.close();
    render();
    notify('반론을 저장했습니다.');
  };
}

function exportCsv() {
  const rows = [['페르소나', '질문', '검토 대상', '구분', '반론', '필요한 근거', '다음 행동', '콘텐츠 메모', '확보할 근거'],
    ...state.saved.flatMap(entry => entry.parts.map(part => [entry.name, entry.question, entry.target, scopeName(part.scope),
      part.objection, part.evidence, part.action, entry.note, entry.proof]))];
  const csv = rows.map(row => row.map(value => {
    const string = String(value ?? '');
    const safe = /^[\s\u0000-\u001f]*[=+\-@]|^[\t\r\n]/u.test(string) ? "'" + string : string;
    return '"' + safe.replaceAll('"', '""') + '"';
  }).join(',')).join('\r\n');
  const url = URL.createObjectURL(new Blob(['\uFEFF', csv], { type: 'text/csv;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'persona-objections.csv';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function createMessage(profile, question, type) {
  const params = { items: state.items, profile, target: state.target, type };
  const profileTerms = [profile.age, profile.job, profile.habit, ...profile.attitude].map(itemName).filter(Boolean);
  return { id: id(), profile: profile.id, name: profile.name, question, type, target: state.target, profileTerms,
    parts: buildReply(params), alternateParts: buildReply({ ...params, alternative: true }) };
}

function send(question, type) {
  state.messages.push(createMessage(activeProfile(), question, type));
  insightView = 'latest';
  $('#question').value = '';
  preserve();
  renderChat();
  renderInsights();
}

function chooseQuestion(question) {
  showDialog('질문 유형을 선택하세요', '<p class="empty">입력한 질문과 연결할 답변 유형을 선택해 주세요.</p>',
    Object.entries(questionLabels).map(([type, label]) => `<button class="button secondary" data-act="mapped" data-value="${type}">${label}</button>`).join(''));
  dialog.querySelector('.dialog-actions').onclick = event => {
    const type = event.target.closest('[data-act="mapped"]')?.dataset.value;
    if (type) {
      dialog.close();
      send(question, type);
    }
  };
}

$('#target').value = state.target;
$('#target').oninput = event => { state.target = event.target.value.trim(); preserve(); };
$('#suggestions').innerHTML = Object.entries(questionLabels).map(([key, label]) =>
  `<button class="chip" data-act="ask" data-value="${key}">${label}</button>`).join('');
$('#question-form').onsubmit = event => {
  event.preventDefault();
  const question = $('#question').value.trim();
  if (!question) return;
  const type = questionType(question);
  if (type) send(question, type);
  else chooseQuestion(question);
};

document.addEventListener('click', async event => {
  const button = event.target.closest('[data-act]');
  if (!button) return;
  const { act, value, id: key } = button.dataset;
  const message = () => state.messages.find(entry => entry.id === key);
  if (act === 'select') { state.active = key; insightView = 'latest'; preserve(); render(); }
  if (act === 'new') profileDialog();
  if (act === 'edit') profileDialog(state.profiles.find(profile => profile.id === key));
  if (act === 'library') libraryDialog();
  if (act === 'keyword') keywordDialog(getItem(key));
  if (act === 'add-keyword') keywordDialog();
  if (act === 'compare') compareDialog();
  if (act === 'close') dialog.close();
  if (act === 'ask') send(prompts[value], value);
  if (act === 'save') saveDialog(message());
  if (act === 'alternate') {
    const scroll = $('#messages').scrollTop;
    message().useAlternate = !message().useAlternate;
    preserve();
    renderChat();
    $('#messages').scrollTop = scroll;
    [...$('#messages').querySelectorAll('[data-act="alternate"]')].find(item => item.dataset.id === key)?.focus();
  }
  if (act === 'copy') {
    try { await navigator.clipboard.writeText(currentParts(message()).map(part => part.text).join('\n\n')); notify('답변을 복사했습니다.'); }
    catch { notify('클립보드 접근이 차단되었습니다.'); }
  }
  if (act === 'view') { insightView = value; renderInsights(); }
  if (act === 'export') exportCsv();
  if (act === 'mobile') {
    $('.workspace').dataset.mobile = value;
    document.querySelectorAll('[data-act="mobile"]').forEach(tab => tab.setAttribute('aria-pressed', String(tab === button)));
  }
});

render();
