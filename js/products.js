/* 澤思咖啡｜產品導覽：咖啡豆明細表，篩選方式和線上商店相同 */
// 風味分類：看風味描述裡有沒有這些字
const FLAVOR_GROUPS = {
  '果香': /莓|橙|蘋果|李|杏(?!仁)|桃|櫻桃|葡萄|檸檬|番石榴|橘|蜜瓜|萊姆|無花果/,
  '花香茶感': /茉莉|洋甘菊|茶/,
  '蜜糖甜感': /蜂蜜|蜜糖|蜂巢|糖|楓/,
  '堅果可可': /可可|巧克力|胡桃|核桃|杏仁|榛果/
};
const TYPE_NAME = { blend: '配方豆', single: '單品豆' };
const find = (selector) => document.querySelector(selector);
const flavorText = (p) => FLAVORS[p.id] || p.notes;                               // 風味
const mouthText = (p) => MOUTHFEEL[p.id] || p.notes;                              // 口感
const originText = (p) => (p.type === 'blend' ? '綜合' : p.origin);
const shortName = (p) => p.name.replace(`${p.origin}‧`, '');                       // 名稱不重複寫國家

// 篩選面板的項目（操作方式和線上商店相同）：[顯示文字, 判斷條件]，數量會自動計算
const GUIDE_FILTERS = {
  '烘焙度': ['淺焙', '中焙', '深焙'].map((roast) => [roast, (p) => p.roast === roast]),
  '類型': Object.entries(TYPE_NAME).map(([type, name]) => [name, (p) => p.type === type]),
  '產地': [...new Set(PRODUCTS.filter((p) => p.type === 'single').map((p) => p.origin))]
    .map((origin) => [origin, (p) => p.origin === origin]),
  '風味': Object.entries(FLAVOR_GROUPS).map(([name, words]) => [name, (p) => words.test(flavorText(p))]),
  '推薦': [['人氣', (p) => POPULAR.includes(p.id)], ['新品', (p) => NEW_ITEMS.includes(p.id)]]
};

const guidePanel = find('#filter-panel');
guidePanel.innerHTML = Object.entries(GUIDE_FILTERS).map(([group, options]) => `
  <fieldset>
    <legend>${group}</legend>
    ${options.map(([name], i) => `<label class="filter-option"><input type="checkbox" autocomplete="off" data-group="${group}" data-index="${i}"><span>${name} (<span class="filter-num"></span>)</span></label>`).join('')}
  </fieldset>`).join('');
const guideBoxes = [...guidePanel.querySelectorAll('input')];
const boxTest = (box) => GUIDE_FILTERS[box.dataset.group][box.dataset.index][1];

// 同一組勾多個：符合任何一個就顯示；不同組：每組都要符合（skipGroup 用來計算數量）
function guideMatch(p, skipGroup) {
  const keyword = find('#search').value.trim();
  return [p.name, originText(p), TYPE_NAME[p.type], p.roast, flavorText(p), mouthText(p)].join(' ').includes(keyword)
    && Object.keys(GUIDE_FILTERS).every((group) => {
      const checked = guideBoxes.filter((box) => box.checked && box.dataset.group === group);
      return group === skipGroup || !checked.length || checked.some((box) => boxTest(box)(p));
    });
}

function renderGuide() {
  const sort = find('#sort').value;
  const list = PRODUCTS.filter((p) => guideMatch(p));
  if (sort) list.sort((a, b) => (sort === 'low' ? a.price - b.price : b.price - a.price));
  find('#guide-count').textContent = list.length
    ? `${list.length} 款咖啡豆` : '沒有符合的咖啡豆，請減少勾選的項目，或按「清除篩選」。';
  find('.guide-table').hidden = list.length === 0;
  // 分成配方豆、單品豆兩區，每區先放標題、再放欄位名稱；每一款固定一行
  find('#guide-list').innerHTML = Object.entries(TYPE_NAME).map(([type, title]) => {
    const beans = list.filter((p) => p.type === type);
    return beans.length === 0 ? '' : `
    <tr class="guide-group"><th scope="rowgroup" colspan="7">${title}</th></tr>
    <tr class="guide-head"><th scope="col">推薦</th><th scope="col">咖啡豆</th><th scope="col">產地</th><th scope="col">烘焙度</th><th scope="col">風味</th><th scope="col">口感</th><th scope="col">半磅 (227G)</th></tr>${beans.map((p) => `
    <tr class="guide-row">
      <td class="g-tag">${POPULAR.includes(p.id) ? '<span class="is-popular">人氣</span>' : ''}${NEW_ITEMS.includes(p.id) ? '<span class="is-new">新品</span>' : ''}</td>
      <th scope="row"><a href="shop.html?q=${encodeURIComponent(p.name)}" title="到線上商店看${p.name}">${shortName(p)}</a></th>
      <td class="g-origin" data-more="｜${p.roast}｜${mouthText(p)}">${originText(p)}</td>
      <td class="g-roast">${p.roast}</td>
      <td class="g-flavor">${flavorText(p)}</td>
      <td class="g-mouth">${mouthText(p)}</td>
      <td class="g-price">NT$ ${p.price}</td>
    </tr>`).join('')}`;
  }).join('');

  // 更新每個項目後面的數量、「篩選」按鈕和「清除篩選」
  guideBoxes.forEach((box) => {
    const number = PRODUCTS.filter((p) => guideMatch(p, box.dataset.group) && boxTest(box)(p)).length;
    const option = box.closest('.filter-option');
    option.querySelector('.filter-num').textContent = number;
    option.classList.toggle('is-empty', number === 0);
  });
  const active = guideBoxes.filter((box) => box.checked).length;
  find('#filter-active').textContent = active ? ` (${active})` : '';
  find('#filter-clear').hidden = active === 0 && !find('#search').value;
}

// 展開、收起篩選面板
function setGuidePanel(open) {
  guidePanel.hidden = !open;
  find('#filter-close').hidden = !open;
  find('#filter-toggle').setAttribute('aria-expanded', String(open));
}
find('#filter-toggle').addEventListener('click', () => setGuidePanel(guidePanel.hidden));
find('#filter-close').addEventListener('click', () => { setGuidePanel(false); find('#filter-toggle').focus(); });

// 清除全部勾選與搜尋文字
find('#filter-clear').addEventListener('click', () => {
  guideBoxes.forEach((box) => { box.checked = false; });
  find('#search').value = '';
  renderGuide();
  find('#filter-toggle').focus();
});

guidePanel.addEventListener('change', renderGuide);
find('#search').addEventListener('input', renderGuide);
find('#sort').addEventListener('change', renderGuide);

setGuidePanel(window.matchMedia('(min-width: 1024px)').matches);   // 電腦直接展開，手機先收起來
renderGuide();
