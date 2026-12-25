/* 澤思咖啡｜線上商店：篩選、排序、購物車（展示版） */
const FREE_SHIPPING = 2000;
const $ = (selector) => document.querySelector(selector);
const money = (value) => `NT$ ${value.toLocaleString('en-US')}`;
const typeName = { blend: '配方豆', single: '單品豆' };
const category = new URLSearchParams(location.search).get('category') || 'all';

// 產地選項
[...new Set(PRODUCTS.filter((p) => p.type === 'single').map((p) => p.origin))]
  .forEach((origin) => $('#filter-origin').add(new Option(origin, origin)));

// 數量選擇（預設 1，可減到 0 表示不買，最多 20）
const MAX_QTY = 20;
const qtyPicker = (name) => `
  <span class="qty-pick">
    <button type="button" data-step="-1" aria-label="減少 ${name} 數量">−</button>
    <output aria-live="polite">1</output>
    <button type="button" data-step="1" aria-label="增加 ${name} 數量">＋</button>
  </span>`;

// 標示「人氣」圖示的商品編號
const POPULAR = ['a1', 'a2', 's5'];
// 標示「新品」圖示的商品編號
const NEW_ITEMS = ['s1', 's2', 's3', 's4'];

// 顯示商品
function renderProducts() {
  const type = $('#filter-type').value;
  const roast = $('#filter-roast').value;
  const origin = $('#filter-origin').value;
  const sort = $('#sort').value;
  const keyword = $('#search').value.trim();
  const comingSoon = !['all', 'beans'].includes(category);
  const list = comingSoon ? [] : PRODUCTS.filter((p) =>
    (!type || p.type === type) && (!roast || p.roast === roast) && (!origin || p.origin === origin)
    && `${p.name}${p.origin}${p.notes}${FLAVORS[p.id] || ''}`.includes(keyword));
  if (sort) list.sort((a, b) => (sort === 'low' ? a.price - b.price : b.price - a.price));

  $('#product-count').textContent = comingSoon ? '這個分類即將推出' : `${list.length} 個產品`;
  $('#product-list').innerHTML = list.map((p) => `
    <article class="card">
      <div class="bag-stage stage-${BAG_COLORS[p.id]}" tabindex="0" aria-label="${p.name} 商品明細">
        <img class="bag-photo" src="images/bags/${p.id}.webp" alt="" width="600" height="903" loading="lazy">
        ${POPULAR.includes(p.id) ? '<img class="badge-popular" src="images/badge-popular.svg" alt="人氣商品" width="200" height="200">' : ''}
        ${NEW_ITEMS.includes(p.id) ? '<img class="badge-new" src="images/badge-new.svg" alt="新品" width="200" height="200">' : ''}
        <div class="bag-info">
          <strong>${p.name}</strong>
          <span>${typeName[p.type]}${p.type === 'single' ? `・${p.origin}` : ''}</span>
          <span>風味：${FLAVORS[p.id] || p.notes}</span><span>口感：${FLAVORS[p.id] ? p.notes : MOUTHFEEL[p.id]}</span>
          <span>烘焙度：${['淺焙', '中焙', '深焙'].map((level) => (level === p.roast ? `<b>● ${level}</b>` : `○ ${level}`)).join('　')}</span>
          <span>${money(p.price)}　半磅 (227G)</span>
          ${qtyPicker(p.name)}
          <button class="btn btn-outline" type="button" data-add="${p.id}">加入購物車</button>
        </div>
      </div>
      <div class="card-body">
        <span class="tag">${p.roast}</span>
        <h3 class="card-title">${p.name}</h3>
        <p>${FLAVORS[p.id] || p.notes}｜${FLAVORS[p.id] ? p.notes : MOUTHFEEL[p.id]}｜${p.roast.replace('焙', '烘焙')}</p>
        <p class="card-price">${money(p.price)}　半磅 (227G)</p>
        ${qtyPicker(p.name)}
        <button class="btn btn-primary" type="button" data-add="${p.id}">加入購物車</button>
      </div>
    </article>`).join('');
}

// 購物車（只存在自己的瀏覽器，不含個資）
let cart = {};
try { cart = JSON.parse(localStorage.getItem('zesi-cart')) || {}; } catch (error) { cart = {}; }

function renderCart() {
  const items = PRODUCTS.filter((p) => cart[p.id] > 0);
  const count = items.reduce((sum, p) => sum + cart[p.id], 0);
  const total = items.reduce((sum, p) => sum + p.price * cart[p.id], 0);
  $('#cart-count').textContent = count;
  $('#cart-count').hidden = count === 0;
  $('#cart-items').innerHTML = items.length ? items.map((p) => `
    <li class="cart-item">
      <span>${p.name}　半磅 (227G)<br><span class="card-price">${money(p.price * cart[p.id])}</span></span>
      <span class="cart-qty">
        <button type="button" data-change="-1" data-id="${p.id}" aria-label="減少 ${p.name}">−</button>
        <span>${cart[p.id]}</span>
        <button type="button" data-change="1" data-id="${p.id}" aria-label="增加 ${p.name}">＋</button>
      </span>
    </li>`).join('') : '<li>購物車是空的</li>';
  $('#cart-total').textContent = money(total);
  $('#cart-shipping').textContent = total >= FREE_SHIPPING
    ? '已達免運費門檻' : `再買 ${money(FREE_SHIPPING - total)} 就免運費`;
  try { localStorage.setItem('zesi-cart', JSON.stringify(cart)); } catch (error) { /* 無法儲存時略過 */ }
}

function changeQty(id, amount) {
  cart[id] = Math.max(0, (cart[id] || 0) + amount);
  renderCart();
}

document.addEventListener('click', (event) => {
  const add = event.target.closest('[data-add]');
  const change = event.target.closest('[data-change]');
  const step = event.target.closest('[data-step]');
  if (step) {
    const output = step.parentElement.querySelector('output');
    output.textContent = Math.min(MAX_QTY, Math.max(0, Number(output.textContent) + Number(step.dataset.step)));
  }
  if (add) {
    const output = add.parentElement.querySelector('.qty-pick output');
    const amount = output ? Number(output.textContent) : 1;
    if (amount > 0) changeQty(add.dataset.add, amount);
    if (output) output.textContent = 1;
    add.textContent = amount > 0 ? '已加入 ✓' : '請先選數量';
    setTimeout(() => { add.textContent = '加入購物車'; }, 1200);
  }
  if (change) changeQty(change.dataset.id, Number(change.dataset.change));
});

// 右上角圖示：在商店頁直接開購物車、跳到搜尋框
$('.header-cart').addEventListener('click', (event) => {
  event.preventDefault();
  $('#cart').showModal();
});
function handleHash() {
  if (location.hash === '#cart' && !$('#cart').open) $('#cart').showModal();
  if (location.hash === '#search') $('#search').focus();
}
window.addEventListener('hashchange', handleHash);
document.querySelector('.header-icons a').addEventListener('click', () => setTimeout(() => $('#search').focus(), 0));
$('#search').addEventListener('input', renderProducts);
$('#cart-close').addEventListener('click', () => $('#cart').close());
document.querySelectorAll('.shop-toolbar select').forEach((el) => el.addEventListener('change', renderProducts));

renderProducts();
renderCart();
handleHash();
