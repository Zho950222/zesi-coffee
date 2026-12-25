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
          <span class="home-bag"><img src="images/bags/${p.id}.webp" alt="${p.name} 咖啡袋" width="600" height="903" loading="lazy">${['a1', 'a2'].includes(id) ? '<img class="badge-popular" src="images/badge-popular.svg" alt="人氣商品" width="200" height="200">' : ''}</span>
          <h3>${p.name}</h3>
          <p>${flavor}</p>
          <p class="card-price">NT$ ${p.price}　半磅 (227G)</p>
        </a>
      </li>`;
  }).join('');

  const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('.carousel-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      list.scrollBy({ left: Number(btn.dataset.dir) * list.clientWidth, behavior: smooth ? 'smooth' : 'auto' });
    });
  });
})();
