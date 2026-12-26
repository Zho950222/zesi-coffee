/* 澤思咖啡｜線上商店：篩選、排序、購物車（展示版） */
const FREE_SHIPPING = 2000;
const $ = (selector) => document.querySelector(selector);
const money = (value) => `NT$ ${value.toLocaleString('en-US')}`;
const typeName = { blend: '配方豆', single: '單品豆' };
const category = new URLSearchParams(location.search).get('category') || 'all';

// 產地選項
[...new Set(PRODUCTS.filter((p) => p.type === 'single').map((p) => p.origin))]
  .forEach((origin) => $('#filter-origin').add(new Option(origin, origin)));

// 右側選單的數量上限
const MAX_QTY = 20;

// 研磨度選項（要改文字，改這裡就好；第一個是預設）
const GRINDS = {
  whole: '全豆',
  coarse: '粗研磨（法式濾壓）',
  medium: '中研磨（手沖、濾滴）',
  fine: '細研磨（義式濃縮）'
};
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
          <button class="btn btn-outline" type="button" aria-haspopup="dialog" data-add="${p.id}">加入購物車</button>
        </div>
      </div>
      <div class="card-body">
        <span class="tag">${p.roast}</span>
        <h3 class="card-title">${p.name}</h3>
        <p>${FLAVORS[p.id] || p.notes}｜${FLAVORS[p.id] ? p.notes : MOUTHFEEL[p.id]}｜${p.roast.replace('焙', '烘焙')}</p>
        <p class="card-price">${money(p.price)}　半磅 (227G)</p>
        <button class="btn btn-primary" type="button" aria-haspopup="dialog" data-add="${p.id}">加入購物車</button>
      </div>
    </article>`).join('');
}

// 購物車（只存在自己的瀏覽器，不含個資）
let cart = {};
try { cart = JSON.parse(localStorage.getItem('zesi-cart')) || {}; } catch (error) { cart = {}; }

// 同一款豆子的不同研磨度分開記錄：全豆是「a1」，其他是「a1|medium」
const cartKey = (id, grind) => (grind === 'whole' ? id : `${id}|${grind}`);

function renderCart() {
  const items = PRODUCTS.flatMap((p) => Object.keys(GRINDS)
    .map((grind) => ({ ...p, key: cartKey(p.id, grind), grindName: GRINDS[grind] })))
    .filter((p) => cart[p.key] > 0);
  const count = items.reduce((sum, p) => sum + cart[p.key], 0);
  const total = items.reduce((sum, p) => sum + p.price * cart[p.key], 0);
  $('#cart-count').textContent = count;
  $('#cart-count').hidden = count === 0;
  $('#cart-items').innerHTML = items.length ? items.map((p) => `
    <li class="cart-item">
      <span>${p.name}　半磅 (227G)<br><span class="cart-grind">${p.grindName}</span><br><span class="card-price">${money(p.price * cart[p.key])}</span></span>
      <span class="cart-qty">
        <button type="button" data-change="-1" data-key="${p.key}" aria-label="減少 ${p.name} ${p.grindName}">−</button>
        <span>${cart[p.key]}</span>
        <button type="button" data-change="1" data-key="${p.key}" aria-label="增加 ${p.name} ${p.grindName}">＋</button>
      </span>
    </li>`).join('') : '<li>購物車是空的</li>';
  $('#cart-total').textContent = money(total);
  $('#cart-shipping').textContent = total >= FREE_SHIPPING
    ? '已達免運費門檻' : `再買 ${money(FREE_SHIPPING - total)} 就免運費`;
  try { localStorage.setItem('zesi-cart', JSON.stringify(cart)); } catch (error) { /* 無法儲存時略過 */ }
}

function changeQty(key, amount) {
  cart[key] = Math.max(0, (cart[key] || 0) + amount);
  renderCart();
}

// 右側選單：選研磨度與數量，再加入購物車
const picker = $('#picker');
let picked = null;
let openedByMouse = false;

$('#picker-grinds').innerHTML = Object.entries(GRINDS).map(([value, text]) =>
  `<label class="grind-option"><input type="radio" name="grind" value="${value}"><span>${text}</span></label>`).join('');

// 研磨度下拉選單：展開、收合
const grindList = $('#picker-grinds');
const grindToggle = $('#grind-toggle');
const chosenGrind = () => grindList.querySelector(':checked');
const showGrind = () => { $('#grind-current').textContent = GRINDS[chosenGrind().value]; };
function setGrindList(open) {
  grindList.hidden = !open;
  grindToggle.setAttribute('aria-expanded', String(open));
}
function closeGrindList() { setGrindList(false); grindToggle.focus(); }

grindToggle.addEventListener('click', () => {
  setGrindList(grindList.hidden);
  if (!grindList.hidden) chosenGrind().focus();
});
grindList.addEventListener('change', showGrind);
// 用滑鼠或手指選好就收合（用方向鍵選時 detail 是 0，先不收合）
grindList.addEventListener('click', (event) => {
  if (event.target.matches('input') && event.detail > 0) closeGrindList();
});
// 鍵盤：方向鍵選擇，Enter、空白鍵或 Esc 收合
$('#grind-select').addEventListener('keydown', (event) => {
  if (grindList.hidden || !['Enter', ' ', 'Escape'].includes(event.key)) return;
  event.preventDefault();
  closeGrindList();
});
// 點到或移到選單以外的地方就收合
picker.addEventListener('pointerdown', (event) => {
  if (!event.target.closest('#grind-select')) setGrindList(false);
});
$('#grind-select').addEventListener('focusout', (event) => {
  if (event.relatedTarget && !event.relatedTarget.closest('#grind-select')) setGrindList(false);
});

// 「有什麼不同？」說明視窗：按 ✕、視窗外面或 Esc 關閉
const grindGuide = $('#grind-guide');
$('#grind-help-btn').addEventListener('click', () => grindGuide.showModal());
grindGuide.addEventListener('click', (event) => {
  if (event.target === grindGuide || event.target.closest('#grind-guide-close')) grindGuide.close();
});

function setPickerQty(value) {
  const qty = Math.min(MAX_QTY, Math.max(1, value));
  $('#picker-qty').textContent = qty;
  $('#picker-total').textContent = money(picked.price * qty);
}

function openPicker(id) {
  picked = PRODUCTS.find((p) => p.id === id);
  $('#picker-img').src = `images/bags/${id}.webp`;
  $('#picker-title').textContent = picked.name;
  $('#picker-note').textContent = `${typeName[picked.type]}｜${picked.roast.replace('焙', '烘焙')}`;
  $('#picker-price').textContent = `${money(picked.price)}　半磅 (227G)`;
  picker.querySelector('[value="whole"]').checked = true;
  showGrind();
  setGrindList(false);
  setPickerQty(1);
  $('#picker-form').hidden = false;
  $('#picker-done').hidden = true;
  picker.showModal();
  picker.scrollTop = 0;
}

document.addEventListener('click', (event) => {
  const add = event.target.closest('[data-add]');
  const change = event.target.closest('[data-change]');
  const step = event.target.closest('[data-step]');
  if (add) { openedByMouse = event.detail > 0; openPicker(add.dataset.add); }
  if (step) setPickerQty(Number($('#picker-qty').textContent) + Number(step.dataset.step));
  if (change) changeQty(change.dataset.key, Number(change.dataset.change));
});

// 確認加入：改為顯示「已加入購物車」
$('#picker-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const grind = chosenGrind().value;
  const qty = Number($('#picker-qty').textContent);
  changeQty(cartKey(picked.id, grind), qty);
  $('#picker-summary').textContent = `${GRINDS[grind]}，${qty} 包`;
  $('#picker-form').hidden = true;
  $('#picker-done').hidden = false;
  $('#picker-done-title').focus();
});

// 關閉：叉叉、繼續選購，或點選單外面的深色區域（按 Esc 也可以）
picker.addEventListener('click', (event) => {
  if (event.target === picker || event.target.closest('[data-close]')) picker.close();
});
// 用滑鼠或手指開啟時，關閉後不讓商品明細一直停留
picker.addEventListener('close', () => { if (openedByMouse) document.activeElement.blur(); });
$('#picker-cart').addEventListener('click', () => { picker.close(); $('#cart').showModal(); });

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
