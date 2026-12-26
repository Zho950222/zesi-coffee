/* 澤思咖啡｜會員專區：登入、註冊與會員中心（展示版，不送出、不儲存任何個資） */
const pick = (selector) => document.querySelector(selector);
const price = (value) => `NT$ ${value.toLocaleString('en-US')}`;
const JOIN_POINTS = 50;      // 註冊送的點數
const POINT_PER = 100;       // 每消費多少元得 1 點
const memberForms = { login: pick('#login-form'), register: pick('#register-form') };

// ---------- 切換登入／註冊 ----------
pick('.member-tabs').addEventListener('click', (event) => {
  const tab = event.target.closest('[data-form]');
  if (!tab) return;
  pick('.member-tabs').querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === tab)));
  Object.entries(memberForms).forEach(([name, form]) => { form.hidden = name !== tab.dataset.form; });
});

// ---------- 檢查欄位 ----------
function checkInput(input) {
  const value = input.value.trim();
  let message = '';
  if (!value) message = input.dataset.empty;
  else if (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) message = '信箱格式不正確，例如 name@example.com';
  else if (input.type === 'tel' && !/^0\d{8,9}$/.test(value.replace(/[\s()-]/g, ''))) message = '電話格式不正確，例如 0912-345-678';
  else if (input.minLength > 0 && input.value.length < input.minLength) message = `密碼至少要 ${input.minLength} 個字`;
  else if (input.dataset.same && input.value !== pick(`#${input.dataset.same}`).value) message = '兩次輸入的密碼不一樣';
  pick(`#${input.id}-error`).textContent = message;
  input.setAttribute('aria-invalid', String(message !== ''));
  return message === '';
}

Object.entries(memberForms).forEach(([name, form]) => {
  const inputs = [...form.querySelectorAll('input')];
  inputs.forEach((input) => input.addEventListener('input', () => {
    inputs.filter((other) => other.getAttribute('aria-invalid') === 'true').forEach(checkInput);
  }));
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const wrong = inputs.filter((input) => !checkInput(input));
    if (wrong.length) { wrong[0].focus(); return; }
    const newName = name === 'register' ? pick('#r-name').value.trim() : '';
    form.reset();   // 立刻清空，不保留信箱與密碼
    if (newName) openCenter({ name: newName, orders: [], joined: today() });
    else { remember(true); openCenter(MEMBER); }
  });
  form.querySelector('[type="submit"]').disabled = false;
});

const today = () => {
  const d = new Date();
  return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, '0')).join('.');
};

// 只記住「正在看示範會員」，換頁回來不用重新登入；關掉分頁就會清除
function remember(on) {
  try {
    if (on) sessionStorage.setItem('zesi-member', 'demo');
    else sessionStorage.removeItem('zesi-member');
  } catch (error) { /* 無法儲存時略過 */ }
}

// ---------- 會員中心 ----------
function orderTotal(order) {
  const sum = Object.entries(order.items).reduce((total, [id, qty]) => total + PRODUCTS.find((p) => p.id === id).price * qty, 0);
  return { sum, total: Math.round(sum * order.rate) };
}

function openCenter(member, moveFocus = true) {
  const orders = member.orders.map((order) => ({ ...order, ...orderTotal(order) }));
  const points = [
    ...orders.map((o) => ({ date: o.date, text: `訂單 ${o.id}`, value: Math.floor(o.total / POINT_PER) })),
    { date: member.joined, text: '加入會員禮', value: JOIN_POINTS }
  ];
  pick('#center-title').textContent = `${member.name}，你好`;
  pick('#stat-points').textContent = `${points.reduce((sum, p) => sum + p.value, 0)} 點`;
  pick('#stat-orders').textContent = `${orders.length} 筆`;

  pick('#panel-orders').innerHTML = orders.length ? orders.map((o, i) => `
    <details class="order"${i === 0 ? ' open' : ''}>
      <summary>
        <span class="order-id">${o.id}<small>${o.date}</small></span>
        <span class="tag${o.status === '已完成' ? ' tag-done' : ''}">${o.status}</span>
        <span class="order-total">${price(o.total)}</span>
      </summary>
      <div class="order-body">
        <ul>${Object.entries(o.items).map(([id, qty]) => {
    const p = PRODUCTS.find((item) => item.id === id);
    return `<li><img src="images/bags/${id}.webp" alt="" width="600" height="903" loading="lazy"><span>${p.name}<small>半磅 (227G) × ${qty}</small></span><span>${price(p.price * qty)}</span></li>`;
  }).join('')}</ul>
        ${o.rate < 1 ? `<p class="order-line"><span>買 3 包打 8 折</span><span>− ${price(o.sum - o.total)}</span></p>` : ''}
        <p class="order-line"><span>運費</span><span>免運費</span></p>
        <p class="order-line order-sum"><span>合計</span><span>${price(o.total)}</span></p>
        <button class="btn btn-primary" type="button" data-again="${o.id}" aria-label="再買一次：訂單 ${o.id}">再買一次</button>
      </div>
    </details>`).join('') : `
    <div class="member-empty"><p>還沒有訂單，挑一包喜歡的咖啡豆吧。</p><a class="btn btn-primary" href="shop.html">前往線上商店</a></div>`;

  pick('#panel-points').innerHTML = `
    <p>每消費 ${POINT_PER} 元得 1 點，1 點可折抵 1 元。</p>
    <ul class="point-list">${points.map((p) => `<li><span>${p.text}<small>${p.date}</small></span><strong>＋${p.value} 點</strong></li>`).join('')}</ul>`;

  showPanel('orders');
  pick('#member-guest').hidden = true;
  pick('#member-center').hidden = false;
  if (moveFocus) {
    pick('#center-title').focus({ preventScroll: true });
    pick('#member-center').scrollIntoView();
  }
}

function showPanel(name) {
  pick('#center-tabs').querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.panel === name)));
  ['orders', 'points'].forEach((panel) => { pick(`#panel-${panel}`).hidden = panel !== name; });
}
pick('#center-tabs').addEventListener('click', (event) => {
  const tab = event.target.closest('[data-panel]');
  if (tab) showPanel(tab.dataset.panel);
});

// 再買一次：把這筆訂單的咖啡豆放進購物車，再打開購物車
pick('#panel-orders').addEventListener('click', (event) => {
  const again = event.target.closest('[data-again]');
  if (!again) return;
  let cart = {};
  try { cart = JSON.parse(localStorage.getItem('zesi-cart')) || {}; } catch (error) { cart = {}; }
  Object.entries(MEMBER.orders.find((o) => o.id === again.dataset.again).items)
    .forEach(([id, qty]) => { cart[id] = (cart[id] || 0) + qty; });
  try { localStorage.setItem('zesi-cart', JSON.stringify(cart)); } catch (error) { /* 無法儲存時略過 */ }
  location.href = 'shop.html#cart';
});

pick('#member-demo').addEventListener('click', () => { remember(true); openCenter(MEMBER); });
pick('#member-logout').addEventListener('click', () => {
  remember(false);
  pick('#member-center').hidden = true;
  pick('#member-guest').hidden = false;
  pick('#member-guest').scrollIntoView();
  pick('[data-form="login"]').focus({ preventScroll: true });
});

// 換頁回來時，直接顯示示範會員
try { if (sessionStorage.getItem('zesi-member') === 'demo') openCenter(MEMBER, false); } catch (error) { /* 略過 */ }
