/* 澤思咖啡｜門市據點：地區切換、圖片輪播、示意地圖視窗 */
const storeTabs = document.querySelector('#store-tabs');
const storeAreas = document.querySelector('#store-areas');
const mapDialog = document.querySelector('#map-dialog');
const cities = [...new Set(STORES.map((s) => s.city))];

// 地區按鈕與門市列表都由 js/data.js 的資料自動產生
storeTabs.innerHTML = ['', ...cities].map((city) =>
  `<button type="button" data-city="${city}" aria-pressed="${city === ''}">${city.replace(/[市縣]$/, '') || '全部'}</button>`).join('');

storeAreas.innerHTML = cities.map((city) => `
  <section class="store-area" data-area="${city}" aria-label="${city}門市">
    <h3 class="store-area-title">${city.replace(/[市縣]$/, '')}</h3>
    ${STORES.filter((s) => s.city === city).map((s) => `
    <article class="store-panel">
      <div class="store-slider" data-index="0" role="group" aria-label="${s.name}圖片">
        <button class="slide-btn" type="button" data-slide="-1" aria-label="${s.name}上一張圖片"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg></button>
        <div class="slides">${s.images.map(([src, alt], i) => `<img src="${src}" alt="${alt}" width="1000" height="750" ${i ? 'hidden' : ''}>`).join('')}</div>
        <button class="slide-btn" type="button" data-slide="1" aria-label="${s.name}下一張圖片"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg></button>
      </div>
      <div class="store-info">
        <h4>${s.name}</h4>
        <p>${s.address}</p>
        <p>營業時間：${s.hours}<br>${s.closed}</p>
        <p>${s.text}</p>
        <p class="store-phone">${s.phone}</p>
        <p><button class="store-map-btn" type="button" data-map="${s.id}" aria-haspopup="dialog" aria-label="${s.name}地圖">地圖</button></p>
        <a class="btn btn-primary" href="shop.html">線上選購</a>
      </div>
    </article>`).join('')}
  </section>`).join('');

// 切換地區
storeTabs.addEventListener('click', (event) => {
  const tab = event.target.closest('[data-city]');
  if (!tab) return;
  storeTabs.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === tab)));
  storeAreas.querySelectorAll('[data-area]').forEach((area) => {
    area.hidden = tab.dataset.city !== '' && area.dataset.area !== tab.dataset.city;
  });
});

storeAreas.addEventListener('click', (event) => {
  // 左右切換圖片（到最後一張會回到第一張）
  const arrow = event.target.closest('[data-slide]');
  if (arrow) {
    const slider = arrow.closest('.store-slider');
    const pictures = slider.querySelectorAll('img');
    const next = (Number(slider.dataset.index) + Number(arrow.dataset.slide) + pictures.length) % pictures.length;
    slider.dataset.index = next;
    pictures.forEach((img, i) => { img.hidden = i !== next; });
  }
  // 開啟地圖，標出這間門市
  const mapButton = event.target.closest('[data-map]');
  if (mapButton) {
    const store = STORES.find((s) => s.id === mapButton.dataset.map);
    document.querySelector('#map-title').textContent = store.name;
    document.querySelector('#map-address').textContent = store.address;
    document.querySelector('#store-pins').innerHTML = STORES.map((s) => `
      <span class="map-pin${s === store ? ' is-active' : ''}${s.pinLeft ? ' pin-left' : ''}" style="left:${s.pin[0]}%;top:${s.pin[1]}%">
        <svg viewBox="0 0 32 42" aria-hidden="true"><path d="M16 1a15 15 0 0 0-15 15c0 10 15 25 15 25s15-15 15-25A15 15 0 0 0 16 1Z"/><circle cx="16" cy="16" r="5.5"/></svg>
        <span>${s.name}</span>
      </span>`).join('');
    mapDialog.showModal();
  }
});

// 關閉地圖：按 ✕、視窗外面或 Esc
mapDialog.addEventListener('click', (event) => {
  if (event.target === mapDialog || event.target.closest('#map-close')) mapDialog.close();
});
