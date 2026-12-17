const STORAGE_KEY = 'todos';
let todos = []; // { id, text, done }
let nextId = 1;

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (Array.isArray(saved)) todos = saved;
  } catch (e) {
    // 저장 데이터가 깨졌으면 빈 목록으로 시작
  }
  nextId = todos.reduce((m, t) => Math.max(m, t.id), 0) + 1;
}

function render() {
  // 모든 변경(추가/삭제/토글)이 render()를 거치므로 여기서 저장
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  } catch (e) {
    // 저장소 용량 초과/차단 시에도 화면 동작은 유지
  }
  document.getElementById('todo-count').textContent =
    `전체 ${todos.length}개, 완료 ${todos.filter(t => t.done).length}개`;

  const list = document.getElementById('todo-list');
  list.innerHTML = '';
  todos.forEach(t => {
    const li = document.createElement('li');
    li.className = t.done ? 'done' : '';

    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.checked = t.done;
    cb.addEventListener('change', () => { t.done = cb.checked; render(); });

    const span = document.createElement('span');
    span.textContent = t.text; // textContent: 입력값을 HTML로 해석하지 않음

    const del = document.createElement('button');
    del.type = 'button';
    del.className = 'del-btn';
    del.textContent = '삭제';
    del.addEventListener('click', () => { todos = todos.filter(x => x.id !== t.id); render(); });

    li.append(cb, span, del);
    list.appendChild(li);
  });
}

function initApp() {
  const form = document.querySelector('.input-row');
  const input = document.getElementById('todo-input');

  load();
  render();

  // 폼 submit 하나로 추가 버튼 클릭과 Enter 키를 모두 처리
  form.addEventListener('submit', e => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) {
      alert('할 일을 입력하세요');
      return;
    }
    todos.push({ id: nextId++, text, done: false });
    input.value = '';
    input.focus();
    render();
  });
}

document.addEventListener('DOMContentLoaded', initApp);
