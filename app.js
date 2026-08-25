const MENU = [
  {
    id: 'sicak-icecekler',
    title: 'Sıcak İçecekler',
    photo: 'assets/category-hot-drinks.jpg',
    items: [
      { name: 'Çay', price: 30 },
      { name: 'Fincan Çay', price: 40 },
      { name: 'Oralet', price: 30 },
      { name: 'Nane-Limon', price: 80 },
      { name: 'Kış Çayı', price: 80 },
      { name: 'Ballı Süt', price: 100 },
      { name: 'Sıcak Çikolata', price: 120 },
      { name: 'Sütlü Sahlep', price: 100 },
      { name: 'Türk Kahvesi', price: 90 },
      { name: 'Duble Türk Kahvesi', price: 140 },
      { name: 'Damla Sakızlı Türk Kahvesi', price: 140 },
      { name: 'Espresso', price: 120 },
      { name: 'Duble Espresso', price: 180 },
      { name: 'Latte', price: 120 },
      { name: 'Filtre Kahve', price: 120 },
      { name: 'Cappuccino', price: 120 }
    ]
  },
  {
    id: 'soguk-kahve',
    title: 'Soğuk Kahve',
    photo: 'assets/category-iced-coffee.jpg',
    items: [
      { name: 'Ice Americano', price: 140, note: 'Tek shot espresso, su, buz' },
      { name: 'Ice Latte', price: 140, note: 'Tek shot espresso, süt, buz' }
    ]
  },
  {
    id: 'frozen-milkshake',
    title: 'Frozen & Milkshake',
    photo: 'assets/category-milkshakes.jpg',
    items: [
      { name: 'Frozen', price: 150, note: 'Çilek, mango, böğürtlen' },
      { name: 'Milkshake', price: 150, note: 'Çikolata, muz, vanilya, çilek, mix' }
    ]
  },
  {
    id: 'tatlilar',
    title: 'Tatlılar',
    photo: 'assets/category-desserts.jpg',
    items: [
      { name: 'Magnolia', price: 180, note: 'Çilek, oreo, muz, çikolata' },
      { name: 'Brownie Kek', price: 150, note: 'Sıcak çikolata sosuyla' },
      { name: 'Sütlaç', price: 150, note: 'Taze sütten, toprak güveçte' },
      { name: 'Meyve Salatası', price: 125, note: 'Mevsim meyveleri, çikolata parçaları ve bal' }
    ]
  },
  {
    id: 'soguk-icecekler',
    title: 'Soğuk İçecekler',
    photo: 'assets/category-cold-drinks.jpg',
    items: [
      { name: 'Su', price: 30, note: '600 ml' },
      { name: 'Coco-Cola', price: 90, note: 'Cam şişe 330 ml' },
      { name: 'Fanta-Sprite', price: 90, note: 'Cam şişe 330 ml' },
      { name: 'Fuse Tea', price: 90, note: 'Şeftali-Mango / Karpuz-Limon' },
      { name: 'Cappy', price: 90, note: 'Vişne-Şeftali karışık 330 ml' },
      { name: 'Soda', price: 60, note: 'Karpuz-Çilek / Limon / Elma / Sade' },
      { name: 'Limonata', price: 80, note: 'Doğal limonata 330 ml' },
      { name: 'Churchill', price: 100, note: 'Taze sıkılmış limon, tuz ve sade soda' },
      { name: 'Redbull', price: 150, note: '260 ml' },
      { name: 'Mango Smoothie', price: 150, note: 'Mango, yoğurt, bal, buz' },
      { name: 'Çilekli Smoothie', price: 150, note: 'Çilek, yoğurt, bal, buz' },
      { name: 'Ayran', price: 60 }
    ]
  },
  {
    id: 'tost-patso',
    title: 'Tost & Patso',
    photo: 'assets/category-toast-patso.jpg',
    items: [
      { name: 'Kaşarlı Tost', price: 180, note: 'Patates ile servis edilir' },
      { name: 'Sucuk Kaşarlı Tost', price: 200, note: 'Patates ile servis edilir' },
      { name: 'Mix Tost', price: 220, note: 'Sucuk, kaşar, biber, domates - patates ile servis edilir' },
      { name: 'Sade Patso', price: 150, note: 'İsteğinize göre baharat' },
      { name: 'Sosisli Patso', price: 180, note: 'İsteğinize göre baharat' },
      { name: 'Kombo Patso', price: 200, note: 'Nugget, sosis, soğan halkası - isteğinize göre baharat' }
    ]
  },
  {
    id: 'gozlemeler',
    title: 'Gözlemeler',
    photo: 'assets/category-gozleme.jpg',
    items: [
      { name: 'Kaşarlı Gözleme', price: 230, note: 'Patates ile servis edilir' },
      { name: 'Sucuk-Kaşar Gözleme', price: 230, note: 'Patates ile servis edilir' },
      { name: 'Beyaz Peynirli Gözleme', price: 230, note: 'Yoğurt, mevsim meyveleri' }
    ]
  },
  {
    id: 'atistirmaliklar',
    title: 'Atıştırmalıklar',
    photo: 'assets/category-snacks.jpg',
    items: [
      { name: 'Patates Kızartması', price: 150 },
      { name: 'Atıştırmalık Tabağı', price: 350, note: 'Soğan halkası, sosis, nugget, patates' },
      { name: 'Tavuk Tenders', price: 320, note: '5 parça paneli tavuk - patates ile servis edilir' },
      { name: 'Sigara Böreği', price: 180, note: '6 adet' }
    ]
  },
  {
    id: 'ana-yemekler-hamburger',
    title: 'Ana Yemekler & Hamburger',
    photo: 'assets/category-main-dishes.jpg',
    items: [
      { name: 'Et Burger', price: 340, note: 'Yoğurt, dana köfte, cheddar peyniri, yeşillik, domates, burger dip sos, patates kızartması' },
      { name: 'Tavuk Burger', price: 270, note: 'Yoğurt, tavuk burger, sos, soğan halkası, domates, yeşillik, patates kızartması' },
      { name: 'Izgara Tavuk', price: 300, note: '150 gr tavuk göğsü, kremalı makarna, isteğe göre salata veya patates' },
      { name: 'Köri Soslu Tavuk', price: 340, note: '150 gr tavuk göğsü, kremalı makarna, isteğe göre salata veya patates' },
      { name: 'Soya Soslu Tavuk', price: 340, note: '150 gr tavuk göğsü, kremalı makarna, isteğe göre salata veya patates' },
      { name: 'Barbekü Soslu Tavuk', price: 300, note: '150 gr tavuk göğsü, kremalı makarna, isteğe göre salata veya patates' },
      { name: 'Mantı', price: 330, note: 'El yapımı mantı, yoğurt, isteğe göre acı-tatlı sos' },
      { name: 'Tavuk Sote', price: 280, note: '150 gr el yapımı domates sosu, yanında patates kızartması' },
      { name: 'Izgara Köfte', price: 340, note: '150 gr el yapımı köfte, patates, makarna' }
    ]
  }
];

const gridEl = document.getElementById('photo-category-grid');
const tabsEl = document.getElementById('category-tabs-inner');
const menuRootEl = document.getElementById('menu-root');
const searchInputEl = document.getElementById('search-input');
const clearBtnEl = document.getElementById('clear-btn');
const summaryEl = document.getElementById('menu-summary');
const toTopEl = document.getElementById('to-top');
let activeCategoryId = 'all';
let query = '';

const totalProducts = MENU.reduce((sum, category) => sum + category.items.length, 0);
const formatPrice = (price) => `${Number(price).toLocaleString('tr-TR')} ₺`;
const normalize = (value) => value.toLocaleLowerCase('tr-TR');

function categoryButton(category, kind) {
  const button = document.createElement('button');
  button.type = 'button';
  button.dataset.category = category.id;
  if (kind === 'tab') {
    button.className = `category-tab${activeCategoryId === category.id ? ' active' : ''}`;
    button.textContent = category.title;
    button.setAttribute('aria-pressed', String(activeCategoryId === category.id));
  } else {
    button.className = 'photo-cat-btn';
    button.setAttribute('aria-label', `${category.title}, ${category.items.length} ürün`);
    button.innerHTML = `<img src="${category.photo}" alt="" loading="lazy"><span class="photo-cat-content"><span><span class="photo-cat-title">${category.title}</span><span class="photo-cat-count">${category.items.length} ürün</span></span><span class="photo-cat-arrow" aria-hidden="true">→</span></span>`;
  }
  return button;
}

function renderNavigation() {
  tabsEl.innerHTML = '';
  const all = document.createElement('button');
  all.type = 'button';
  all.dataset.category = 'all';
  all.className = `category-tab${activeCategoryId === 'all' ? ' active' : ''}`;
  all.textContent = 'Tüm Menü';
  all.setAttribute('aria-pressed', String(activeCategoryId === 'all'));
  tabsEl.appendChild(all);
  MENU.forEach((category) => tabsEl.appendChild(categoryButton(category, 'tab')));
}

function renderCategoryCards() {
  gridEl.innerHTML = '';
  MENU.forEach((category) => gridEl.appendChild(categoryButton(category, 'card')));
}

function matchingCategories() {
  const needle = normalize(query);
  const categories = activeCategoryId === 'all' ? MENU : MENU.filter((category) => category.id === activeCategoryId);
  return categories.map((category) => ({
    ...category,
    items: category.items.filter((item) => !needle || normalize(`${item.name} ${item.note || ''}`).includes(needle))
  })).filter((category) => category.items.length);
}

function renderMenu() {
  const categories = matchingCategories();
  const visibleProducts = categories.reduce((sum, category) => sum + category.items.length, 0);
  gridEl.classList.toggle('is-hidden', activeCategoryId !== 'all' || Boolean(query));
  clearBtnEl.classList.toggle('visible', Boolean(query));
  summaryEl.textContent = query ? `${visibleProducts} eşleşen ürün` : `${MENU.length} kategori • ${totalProducts} ürün`;

  if (activeCategoryId === 'all' && !query) {
    menuRootEl.innerHTML = '';
    return;
  }
  if (!categories.length) {
    menuRootEl.innerHTML = `<div class="empty-state"><strong>Aradığınızı bulamadık.</strong>Başka bir ürün adı veya içerik deneyebilirsiniz.</div>`;
    return;
  }
  menuRootEl.innerHTML = categories.map((category) => `
    <article class="menu-category" id="${category.id}">
      <header class="menu-head">
        <img src="${category.photo}" alt="" loading="lazy">
        <h3>${category.title}</h3><span class="item-count">${category.items.length} ürün</span>
      </header>
      <div class="item-list">${category.items.map((item) => `
        <div class="item-row"><div><div class="item-name">${item.name}</div>${item.note ? `<div class="item-note">${item.note}</div>` : ''}</div><div class="item-price">${formatPrice(item.price)}</div></div>
      `).join('')}</div>
    </article>
  `).join('');
}

function selectCategory(categoryId, shouldScroll = true) {
  activeCategoryId = MENU.some((category) => category.id === categoryId) ? categoryId : 'all';
  renderNavigation();
  renderMenu();
  const url = new URL(window.location.href);
  activeCategoryId === 'all' ? url.searchParams.delete('cat') : url.searchParams.set('cat', activeCategoryId);
  window.history.replaceState({}, '', url);
  if (shouldScroll && activeCategoryId !== 'all') document.getElementById('menu-root').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function handleCategoryClick(event) {
  const button = event.target.closest('[data-category]');
  if (!button) return;
  query = '';
  searchInputEl.value = '';
  selectCategory(button.dataset.category);
}

gridEl.addEventListener('click', handleCategoryClick);
tabsEl.addEventListener('click', handleCategoryClick);
searchInputEl.addEventListener('input', () => {
  query = searchInputEl.value.trim();
  if (query) activeCategoryId = 'all';
  renderNavigation();
  renderMenu();
});
clearBtnEl.addEventListener('click', () => { query = ''; searchInputEl.value = ''; selectCategory('all', false); searchInputEl.focus(); });
window.addEventListener('scroll', () => toTopEl.classList.toggle('visible', window.scrollY > 650), { passive: true });
toTopEl.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

renderCategoryCards();
const initialCategory = new URLSearchParams(window.location.search).get('cat') || 'all';
selectCategory(initialCategory, false);
