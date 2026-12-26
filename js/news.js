/* 澤思咖啡｜最新消息：分類切換、消息卡片、全文視窗 */
const newsTabs = document.querySelector('#news-tabs');
const newsList = document.querySelector('#news-list');
const newsDialog = document.querySelector('#news-dialog');
const newsTypes = ['活動公告', '新品上市', '媒體報導'];

// 優惠活動專區：只列出還沒到期的；全部結束時整區不顯示
const offers = OFFERS.filter((offer) => activeOffer(offer.id));
document.querySelector('#offers').hidden = offers.length === 0;
document.querySelector('#offer-list').innerHTML = offers.map((offer) => `
  <article class="news-card offer-card">
    <div class="offer-head"><h3>${offer.title}</h3><span class="news-until">${offerUntil(offer)}</span></div>
    <p>${offer.text}</p>
    <a class="btn btn-outline" href="shop.html" aria-label="立即選購：${offer.title}">立即選購</a>
  </article>`).join('');

// 圖片：有照片就放照片，沒有照片就把咖啡袋排在一起
const newsPicture = (n) => n.image
  ? `<img class="news-photo" src="${n.image[0]}" alt="${n.image[1]}"${n.image[2] ? ` style="object-position:${n.image[2]}"` : ''} loading="lazy">`
  : `<span class="news-bags stage-${BAG_COLORS[n.bags[0]]}">${n.bags.map((id) =>
    `<img src="images/bags/${id}.webp" alt="${PRODUCTS.find((p) => p.id === id).name} 咖啡袋" width="600" height="903" loading="lazy">`).join('')}</span>`;
// 套用優惠狀態：進行中加上期限；結束後換成 after 的內容，或標示「活動已結束」
const newsItems = NEWS.map((n) => {
  if (!n.offer) return n;
  const offer = activeOffer(n.offer);
  if (offer) return { ...n, until: offerUntil(offer), text: n.offerText ? [n.offerText, ...n.text] : n.text };
  return n.after ? { ...n, image: null, ...n.after } : { ...n, ended: true };
});
const canBuy = (n) => !n.ended && n.link[0].startsWith('shop.html');
const newsMeta = (n) => `<p class="news-meta"><span class="tag${n.ended ? ' tag-done' : ''}">${n.ended ? '活動已結束' : n.type}</span><time datetime="${n.date.replaceAll('.', '-')}">${n.date}</time></p>`;

newsTabs.innerHTML = ['', ...newsTypes].map((type) =>
  `<button type="button" data-type="${type}" aria-pressed="${type === ''}">${type || '全部'}</button>`).join('');

newsList.innerHTML = newsItems.map((n) => `
  <article class="news-item" data-type="${n.type}">
    <div class="news-pic">${newsPicture(n)}
      ${canBuy(n) ? `<a class="btn news-buy" href="${n.link[0]}" aria-label="立即選購：${n.title}">立即選購</a>` : ''}
    </div>
    ${newsMeta(n)}
    <h3>${n.title}</h3>
    ${n.until ? `<p class="news-until">${n.until}</p>` : ''}
    <p>${n.summary}</p>
    <a class="news-more" href="#${n.id}" aria-haspopup="dialog" aria-label="閱讀更多：${n.title}">閱讀更多</a>
  </article>`).join('');

// 切換分類
newsTabs.addEventListener('click', (event) => {
  const tab = event.target.closest('[data-type]');
  if (!tab) return;
  newsTabs.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === tab)));
  newsList.querySelectorAll('.news-item').forEach((item) => {
    item.hidden = tab.dataset.type !== '' && item.dataset.type !== tab.dataset.type;
  });
});

// 記住是不是用滑鼠點開的：滑鼠點開的，關閉後不顯示外框（用鍵盤操作時保留）
let openedByMouse = false;
newsList.addEventListener('click', (event) => { openedByMouse = event.detail > 0; });

// 依網址 # 後面的代號開啟全文，所以首頁可以直接連到某一則消息
function showNews() {
  const news = newsItems.find((n) => `#${n.id}` === location.hash);
  if (!news) { if (newsDialog.open) newsDialog.close(); return; }
  document.querySelector('#news-content').innerHTML = `
    <div class="news-pic">${newsPicture(news)}</div>
    <div class="news-text">
      ${newsMeta(news)}
      <h2 id="news-dialog-title">${news.title}</h2>
      ${news.until ? `<p class="news-until">${news.until}</p>` : ''}
      ${news.ended ? '<p><strong>這個活動已經結束，謝謝大家的支持。</strong></p>' : ''}
      ${news.text.map((t) => `<p>${t}</p>`).join('')}
      <a class="btn btn-primary" href="${news.link[0]}">${news.link[1]}</a>
    </div>`;
  if (!newsDialog.open) newsDialog.showModal();
  newsDialog.scrollTop = 0;
}
window.addEventListener('hashchange', showNews);
showNews();

// 關閉全文：按 ✕、視窗外面或 Esc，並把網址還原
newsDialog.addEventListener('click', (event) => {
  if (event.target === newsDialog || event.target.closest('#news-close')) newsDialog.close();
});
newsDialog.addEventListener('close', () => {
  if (openedByMouse) document.activeElement.blur();
  if (location.hash) history.replaceState(null, '', location.pathname + location.search);
});
