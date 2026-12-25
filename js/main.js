/* 澤思咖啡｜全站共用互動 */

// 標記瀏覽器可執行 JavaScript，CSS 才會收合手機選單
document.documentElement.classList.add('js');

const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.querySelector('.site-nav');

// 開關漢堡選單
function setMenu(open) {
  siteNav.classList.toggle('is-open', open);
  navToggle.setAttribute('aria-expanded', String(open));
  navToggle.setAttribute('aria-label', open ? '關閉選單' : '開啟選單');
}

if (navToggle && siteNav) {
  navToggle.addEventListener('click', () => {
    setMenu(navToggle.getAttribute('aria-expanded') !== 'true');
  });

  // 按 Esc 關閉選單，焦點回到按鈕
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && siteNav.classList.contains('is-open')) {
      setMenu(false);
      navToggle.focus();
    }
  });

  // 放大到桌機寬度時重設選單
  window.matchMedia('(min-width: 1280px)').addEventListener('change', () => setMenu(false));
}

// 自動標示目前頁面，所以各頁的導覽列 HTML 可以完全相同
const currentPage = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-list a').forEach((link) => {
  if (link.getAttribute('href') === currentPage) {
    link.setAttribute('aria-current', 'page');
  }
});

// 下拉大選單：按 Esc 可關閉，滑鼠或焦點離開後恢復
document.querySelectorAll('.has-mega').forEach((item) => {
  const reset = () => item.classList.remove('is-dismissed');
  item.addEventListener('mouseenter', reset);
  item.addEventListener('focusout', (event) => {
    if (!item.contains(event.relatedTarget)) reset();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') item.classList.add('is-dismissed');
  });
});

// 跑馬燈：暫停與播放
const marqueeToggle = document.querySelector('.marquee-toggle');
if (marqueeToggle) {
  marqueeToggle.addEventListener('click', () => {
    const paused = marqueeToggle.closest('.top-bar').classList.toggle('is-paused');
    marqueeToggle.setAttribute('aria-pressed', String(paused));
  });
}

// 右上角購物車的數量（讀取展示用購物車）
const cartBadge = document.querySelector('#cart-count');
if (cartBadge) {
  let count = 0;
  try {
    count = Object.values(JSON.parse(localStorage.getItem('zesi-cart')) || {}).reduce((sum, n) => sum + n, 0);
  } catch (error) { count = 0; }
  cartBadge.textContent = count;
  cartBadge.hidden = count === 0;
}
