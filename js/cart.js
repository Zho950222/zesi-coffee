/* 澤思咖啡｜購物車與訂單的共用計算：線上商店、結帳、訂單查詢都用這一份 */
const SHIPPING_FEE = 100;                                     // 宅配運費（未達免運費門檻時）
// 優惠活動（內容與截止日在 js/promo.js，到期會自動停止）
const FREE_SHIPPING = activeOffer('shipping')?.amount ?? 0;   // 滿額免運費
const DISCOUNT = activeOffer('discount') ?? { packs: 0 };     // 滿 3 包，全部咖啡豆 8 折
const GIFT = activeOffer('gift') ?? { packs: 0 };             // 每滿 9 包另外送 1 包，不影響金額
const money = (value) => `NT$ ${value.toLocaleString('en-US')}`;

// 研磨度選項（要改文字，改這裡就好；第一個是預設）
const GRINDS = {
  whole: '全豆',
  coarse: '粗研磨（法式濾壓）',
  medium: '中研磨（手沖、濾滴）',
  fine: '細研磨（義式濃縮）'
};

// 讀取與儲存（只存在自己的瀏覽器，不含個資）
function readSaved(name, empty) {
  try { return JSON.parse(localStorage.getItem(name)) || empty; } catch (error) { return empty; }
}
function save(name, value) {
  try { localStorage.setItem(name, JSON.stringify(value)); } catch (error) { /* 無法儲存時略過 */ }
}

// 同一款豆子的不同研磨度分開記錄：全豆是「a1」，其他是「a1|medium」
const cartKey = (id, grind) => (grind === 'whole' ? id : `${id}|${grind}`);

// 計算購物車：商品、小計、折扣、贈品
function cartSummary(cart) {
  const items = PRODUCTS.flatMap((p) => Object.keys(GRINDS)
    .map((grind) => ({ ...p, grind, key: cartKey(p.id, grind), qty: cart[cartKey(p.id, grind)] || 0 })))
    .filter((p) => p.qty > 0);
  const count = items.reduce((sum, p) => sum + p.qty, 0);
  const subtotal = items.reduce((sum, p) => sum + p.price * p.qty, 0);
  const hasDiscount = DISCOUNT.packs > 0 && count >= DISCOUNT.packs;
  return {
    items, count, subtotal, hasDiscount,
    total: hasDiscount ? Math.round(subtotal * DISCOUNT.rate) : subtotal,
    gifts: GIFT.packs > 0 ? Math.floor(count / GIFT.packs) : 0
  };
}

// 訂單明細的畫面：結帳與訂單查詢共用
function orderDetail(order) {
  return `
    <ul>${order.items.map(({ id, grind, qty }) => {
    const p = PRODUCTS.find((item) => item.id === id);
    return `<li><img src="images/bags/${id}.webp" alt="" width="600" height="903"><span>${p.name}<small>半磅 (227G) × ${qty}</small><small>${GRINDS[grind]}</small></span><span>${money(p.price * qty)}</span></li>`;
  }).join('')}</ul>
    ${order.gifts ? `<p class="order-line order-gift"><span>贈品：咖啡豆　半磅 (227G) × ${order.gifts}</span><span>免費</span></p>` : ''}
    <p class="order-line"><span>小計</span><span>${money(order.subtotal)}</span></p>
    ${order.discount ? `<p class="order-line"><span>${order.discountTitle}</span><span>− ${money(order.discount)}</span></p>` : ''}
    ${order.pickup ? '' : `<p class="order-line"><span>運費</span><span>${order.shipping ? money(order.shipping) : '免運費'}</span></p>`}
    <p class="order-line order-sum"><span>合計</span><span>${money(order.subtotal - order.discount + order.shipping)}</span></p>`;
}
