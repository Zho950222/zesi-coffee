/* 澤思咖啡｜產品導覽：依產地、烘焙度、風味、品項類型即時篩選 */
// 風味分類：看風味描述裡有沒有這些字
const FLAVOR_GROUPS = {
  '果香': /莓|橙|蘋果|李|杏(?!仁)|桃|櫻桃|葡萄|檸檬|番石榴|橘|蜜瓜|萊姆|無花果/,
  '花香茶感': /茉莉|洋甘菊|茶/,
  '蜜糖甜感': /蜂蜜|蜜糖|蜂巢|糖|楓/,
  '堅果可可': /可可|巧克力|胡桃|核桃|杏仁|榛果/
};
// 建議沖煮方式（依烘焙度）
const BREW = { '淺焙': '手沖、冰滴', '中焙': '手沖、法式濾壓', '深焙': '義式濃縮、法式濾壓' };

const form = document.querySelector('#guide-filters');
const field = (id) => document.querySelector(id).value;
const flavorText = (p) => FLAVORS[p.id] || p.notes;

// 產地只列單品豆的國家（配方豆請用「品項類型」篩選）
[...new Set(PRODUCTS.filter((p) => p.type === 'single').map((p) => p.origin))]
  .forEach((origin) => document.querySelector('#g-origin').add(new Option(origin, origin)));

function renderGuide() {
  const list = PRODUCTS.filter((p) =>
    (!field('#g-origin') || p.origin === field('#g-origin'))
    && (!field('#g-roast') || p.roast === field('#g-roast'))
    && (!field('#g-type') || p.type === field('#g-type'))
    && (!field('#g-flavor') || FLAVOR_GROUPS[field('#g-flavor')].test(flavorText(p))));

  document.querySelector('#guide-count').textContent = list.length
    ? `${list.length} 款咖啡豆` : '沒有符合的咖啡豆，請按「清除篩選」再試一次。';
  document.querySelector('#guide-list').innerHTML = list.map((p) => `
    <article class="guide-card">
      <div class="guide-pic"><img src="images/bags/${p.id}.webp" alt="${p.name} 包裝" width="600" height="903" loading="lazy"></div>
      <h3>${p.name}</h3>
      <dl>
        <div><dt>產地</dt><dd>${p.origin === '配方' ? '配方豆' : p.origin}</dd></div>
        <div><dt>烘焙度</dt><dd>${p.roast}</dd></div>
        <div><dt>風味</dt><dd>${flavorText(p)}</dd></div>
        <div><dt>沖煮</dt><dd>${BREW[p.roast]}</dd></div>
      </dl>
    </article>`).join('');
}

form.addEventListener('change', renderGuide);
form.addEventListener('reset', () => setTimeout(renderGuide, 0));
form.addEventListener('submit', (event) => event.preventDefault());
renderGuide();
