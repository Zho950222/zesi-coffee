/* 澤思咖啡｜結帳（展示版：不收款、不送出，姓名、電話、地址都不儲存） */
const $ = (selector) => document.querySelector(selector);
const form = $('#checkout-form');
const chosen = (name) => form.querySelector(`[name="${name}"]:checked`).value;
const DELIVERY = { home: '宅配到府', store: '門市自取' };
const PAYMENT = { card: '信用卡', mobile: '行動支付', later: '取貨時付款' };
const summary = cartSummary(readSaved('zesi-cart', {}));

$('#k-store').insertAdjacentHTML('beforeend', STORES.map((s) => `<option value="${s.name}">${s.name}（${s.address}）</option>`).join(''));

// ---------- 訂單內容：換取貨方式時，運費會重新計算 ----------
function currentOrder() {
  const isStore = chosen('delivery') === 'store';
  const isFree = isStore || (FREE_SHIPPING > 0 && summary.total >= FREE_SHIPPING);
  return {
    items: summary.items.map(({ id, grind, qty }) => ({ id, grind, qty })),
    subtotal: summary.subtotal,
    discount: summary.subtotal - summary.total,
    discountTitle: DISCOUNT.title ?? '',
    gifts: summary.gifts,
    shipping: isFree ? 0 : SHIPPING_FEE,
    pickup: isStore   // 門市自取：明細不顯示運費那一行
  };
}
function showOrder() {
  const isStore = chosen('delivery') === 'store';
  $('#field-address').hidden = isStore;
  $('#field-store').hidden = !isStore;
  $('#checkout-detail').innerHTML = orderDetail(currentOrder());
}
form.addEventListener('change', (event) => { if (event.target.name === 'delivery') showOrder(); });

// ---------- 檢查欄位（藏起來的欄位不檢查） ----------
const fields = [...form.querySelectorAll('.form-field input, .form-field select')];
function checkInput(input) {
  const value = input.value.trim();
  let message = '';
  if (input.closest('[hidden]')) message = '';
  else if (!value) message = input.dataset.empty;
  else if (input.type === 'tel' && !/^0\d{8,9}$/.test(value.replace(/[\s()-]/g, ''))) message = '電話格式不正確，例如 0912-345-678';
  $(`#${input.id}-error`).textContent = message;
  input.setAttribute('aria-invalid', String(message !== ''));
  return message === '';
}
fields.forEach((input) => input.addEventListener('input', () => {
  if (input.getAttribute('aria-invalid') === 'true') checkInput(input);
}));

// ---------- 送出 ----------
// 訂單編號：ZS＋日期＋當天第幾筆，例如 ZS2026122701
function newOrderId(orders) {
  const start = `ZS${todayInTaiwan().replaceAll('-', '')}`;
  const numbers = orders.filter((o) => o.id.startsWith(start)).map((o) => Number(o.id.slice(start.length)));
  return start + String(Math.max(0, ...numbers) + 1).padStart(2, '0');
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const wrong = fields.filter((input) => !checkInput(input));
  if (wrong.length) { wrong[0].focus(); return; }
  const orders = readSaved('zesi-orders', []);
  const delivery = chosen('delivery');
  // 只記錄買了什麼，不含姓名、電話、地址
  const order = {
    ...currentOrder(),
    id: newOrderId(orders),
    date: todayInTaiwan().replaceAll('-', '.'),
    status: '訂單成立',
    delivery: DELIVERY[delivery] + (delivery === 'store' ? `（${$('#k-store').value}）` : ''),
    payment: PAYMENT[chosen('payment')]
  };
  save('zesi-orders', [order, ...orders].slice(0, 10));
  save('zesi-cart', {});
  form.reset();
  $('#cart-count').hidden = true;
  $('#done-id').textContent = order.id;
  $('#done-link').href = `order.html?id=${order.id}`;
  $('#checkout-page').hidden = true;
  $('#checkout-done').hidden = false;
  window.scrollTo({ top: 0, behavior: 'instant' });
  $('#done-title').focus({ preventScroll: true });
});

// 按上一頁回來時重新讀取購物車
window.addEventListener('pageshow', (event) => { if (event.persisted) location.reload(); });

if (summary.count) {
  $('#checkout-page').hidden = false;
  showOrder();
  $('#checkout-submit').disabled = false;
} else $('#checkout-empty').hidden = false;
