/* 澤思咖啡｜訂單查詢（展示版：查詢示範訂單，以及在這個瀏覽器完成的結帳示範） */
const $ = (selector) => document.querySelector(selector);
const STEPS = ['訂單成立', '準備中', '配送中', '已完成'];
const input = $('#o-id');

// 會員專區的示範訂單，換成一樣的格式
const demoOrders = MEMBER.orders.map((o) => {
  const items = Object.entries(o.items).map(([id, qty]) => ({ id, qty, grind: 'whole' }));
  const subtotal = items.reduce((sum, { id, qty }) => sum + PRODUCTS.find((p) => p.id === id).price * qty, 0);
  return {
    ...o, items, subtotal, discount: subtotal - Math.round(subtotal * o.rate), discountTitle: '買 3 包打 8 折',
    gifts: 0, shipping: 0, delivery: '宅配到府', payment: '信用卡'
  };
});

function showError(message) {
  $('#o-id-error').textContent = message;
  input.setAttribute('aria-invalid', String(message !== ''));
}

function findOrder() {
  const id = input.value.trim().toUpperCase();
  const order = [...readSaved('zesi-orders', []), ...demoOrders].find((o) => o.id === id);
  $('#order-result').hidden = !order;
  showError(order ? '' : (id ? '找不到這筆訂單，請檢查編號是否正確' : input.dataset.empty));
  if (!order) { input.focus(); return; }

  const now = STEPS.indexOf(order.status);
  $('#result-title').textContent = `訂單 ${order.id}`;
  $('#result-steps').innerHTML = STEPS.map((step, i) =>
    `<li class="${i <= now ? 'is-done' : ''}"${i === now ? ' aria-current="step"' : ''}>${step === '配送中' && order.delivery.startsWith('門市') ? '可取貨' : step}</li>`).join('');
  $('#result-date').textContent = order.date;
  $('#result-delivery').textContent = order.delivery;
  $('#result-payment').textContent = order.payment;
  $('#result-detail').innerHTML = orderDetail(order);
  $('#result-title').focus({ preventScroll: true });
}

$('#order-form').addEventListener('submit', (event) => { event.preventDefault(); findOrder(); });
input.addEventListener('input', () => { if (input.getAttribute('aria-invalid') === 'true') showError(''); });
$('#order-sample').addEventListener('click', (event) => { input.value = event.target.textContent; findOrder(); });
$('#order-form [type="submit"]').disabled = false;

// 從結帳完成頁進來時，直接顯示那筆訂單
const linkId = new URLSearchParams(location.search).get('id');
if (linkId) { input.value = linkId; findOrder(); }
