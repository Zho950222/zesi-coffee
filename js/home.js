/* 澤思咖啡｜首頁精選商品輪播（商品資料來自 js/data.js） */
(function () {
  const list = document.getElementById('featured');
  if (!list) return;

  // 想換精選商品，改這裡的編號即可
  const picks = ['a1', 'a2', 's4', 's6', 's3', 'a6'];

  list.innerHTML = picks.map((id) => {
    const p = PRODUCTS.find((item) => item.id === id);
    const flavor = FLAVORS[p.id] || p.notes;
    return `
      <li class="home-card">
        <a href="shop.html">
          <span class="home-bag stage-${BAG_COLORS[p.id]}"><img src="images/bags/${p.id}.webp" alt="${p.name} 咖啡袋" width="600" height="903" loading="lazy">${['a1', 'a2'].includes(id) ? '<img class="badge-popular" src="images/badge-popular.svg" alt="人氣商品" width="200" height="200">' : ''}
            <span class="bag-info" aria-hidden="true">
              <strong>${p.name}</strong>
              <span>${p.type === 'blend' ? '配方豆' : `單品豆・${p.origin}`}</span>
              <span>風味：${flavor}</span>
              <span>口感：${FLAVORS[p.id] ? p.notes : MOUTHFEEL[p.id]}</span>
              <span>烘焙度：${['淺焙', '中焙', '深焙'].map((level) => (level === p.roast ? `<b>● ${level}</b>` : `○ ${level}`)).join('　')}</span>
              <span class="btn btn-outline">前往選購</span>
            </span></span>
          <h3>${p.name}</h3>
          <p>${flavor}</p>
          <p class="card-price">NT$ ${p.price}　半磅 (227G)</p>
        </a>
      </li>`;
  }).join('');

  const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('.carousel-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      // 到最後一組再按右鍵，會回到第一組；反過來也一樣
      const dir = Number(btn.dataset.dir);
      const end = list.scrollWidth - list.clientWidth;
      const atEdge = dir > 0 ? list.scrollLeft >= end - 4 : list.scrollLeft <= 4;
      const left = atEdge ? (dir > 0 ? 0 : end) : list.scrollLeft + dir * list.clientWidth;
      list.scrollTo({ left, behavior: smooth ? 'smooth' : 'auto' });
    });
  });
})();
