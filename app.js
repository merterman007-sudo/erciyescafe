const MENU = [
  {
    id: 'sicak-icecekler',
    title: 'Sıcak İçecekler',
    photo: 'assets/coffee.jpg',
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
    photo: 'assets/soguk-kahveler.jpg',
    items: [
      { name: 'Ice Americano', price: 140, note: 'Tek shot espresso, su, buz' },
      { name: 'Ice Latte', price: 140, note: 'Tek shot espresso, süt, buz' }
    ]
  },
  {
    id: 'frozen-milkshake',
    title: 'Frozen & Milkshake',
    photo: 'assets/dessert2.jpg',
    items: [
      { name: 'Frozen', price: 150, note: 'Çilek, mango, böğürtlen' },
      { name: 'Milkshake', price: 150, note: 'Çikolata, muz, vanilya, çilek, mix' }
    ]
  },
  {
    id: 'tatlilar',
    title: 'Tatlılar',
    photo: 'assets/dessert1.jpg',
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
    photo: 'assets/softdrinks.jpg',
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
    photo: 'assets/tostlar.png',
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
    photo: 'assets/gozlemeler.png',
    items: [
      { name: 'Kaşarlı Gözleme', price: 230, note: 'Patates ile servis edilir' },
      { name: 'Sucuk-Kaşar Gözleme', price: 230, note: 'Patates ile servis edilir' },
      { name: 'Beyaz Peynirli Gözleme', price: 230, note: 'Yoğurt, mevsim meyveleri' }
    ]
  },
  {
    id: 'atistirmaliklar',
    title: 'Atıştırmalıklar',
    photo: 'assets/breakfast.jpg',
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
    photo: 'assets/izgaralar.png',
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

const showcaseEl = document.querySelector('.category-showcase');
const photoCategoryGridEl = document.getElementById('photo-category-grid');
const menuPanelEl = document.getElementById('menu-panel');
const menuRootEl = document.getElementById('menu-root');
const searchInputEl = document.getElementById('search-input');
const clearBtnEl = document.getElementById('clear-btn');

let activeCategoryId = null;
let query = '';

const formatPrice = (price) => `${Number(price).toLocaleString('tr-TR')} TL`;

function getCategoryFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const cat = params.get('cat');
  if (!cat) return null;
  return MENU.some((category) => category.id === cat) ? cat : null;
}

function setCategoryInUrl(categoryId, options = {}) {
  const { replace = false } = options;
  const url = new URL(window.location.href);

  if (categoryId) {
    url.searchParams.set('cat', categoryId);
  } else {
    url.searchParams.delete('cat');
  }

  const method = replace ? 'replaceState' : 'pushState';
  window.history[method]({ cat: categoryId || null }, '', url);
}

function createPhotoCategoryButtons() {
  photoCategoryGridEl.innerHTML = '';

  for (const category of MENU) {
    const card = document.createElement('button');
    card.className = 'photo-cat-btn';
    card.dataset.category = category.id;
    card.innerHTML = `
      <img src="${category.photo}" alt="${category.title}" />
      <span class="photo-cat-title">${category.title}</span>
    `;
    photoCategoryGridEl.appendChild(card);
  }
}

function getActiveCategory() {
  return MENU.find((category) => category.id === activeCategoryId) || null;
}

function getFilteredItems(items) {
  if (!query) return items;
  const needle = query.toLowerCase();
  return items.filter((item) => item.name.toLowerCase().includes(needle));
}

function renderHome() {
  showcaseEl.classList.remove('is-hidden');
  menuPanelEl.classList.add('is-hidden');
  menuRootEl.innerHTML = '';
  query = '';
  searchInputEl.value = '';
}

function renderByRoute() {
  activeCategoryId = getCategoryFromUrl();
  if (activeCategoryId) {
    renderMenu();
  } else {
    renderHome();
  }
}

function renderMenu() {
  const category = getActiveCategory();
  if (!category) {
    renderHome();
    return;
  }

  showcaseEl.classList.add('is-hidden');
  menuPanelEl.classList.remove('is-hidden');

  const filteredItems = getFilteredItems(category.items);

  if (!filteredItems.length) {
    menuRootEl.innerHTML = '<div class="empty-state">Bu kategoride aramana uygun ürün bulunamadı.</div>';
    return;
  }

  const itemsMarkup = filteredItems
    .map((item) => {
      const noteMarkup = item.note ? `<div class="item-note">${item.note}</div>` : '';
      return `
        <div class="item-row">
          <div>
            <div class="item-name">${item.name}</div>
            ${noteMarkup}
          </div>
          <div class="item-price">${formatPrice(item.price)}</div>
        </div>
      `;
    })
    .join('');

  menuRootEl.innerHTML = `
    <article class="menu-category">
      <div class="menu-head">
        <h3>${category.title}</h3>
        <span class="item-count">${filteredItems.length} ürün</span>
      </div>
      <div class="item-list">${itemsMarkup}</div>
    </article>
  `;
}

photoCategoryGridEl.addEventListener('click', (event) => {
  const target = event.target;
  if (!(target instanceof Element)) return;
  const button = target.closest('.photo-cat-btn');
  if (!(button instanceof HTMLButtonElement)) return;

  const next = button.dataset.category;
  if (!next) return;

  setCategoryInUrl(next);
  renderByRoute();
});

searchInputEl.addEventListener('input', (event) => {
  const target = event.target;
  if (!(target instanceof HTMLInputElement)) return;
  query = target.value.trim();
  renderMenu();
});

clearBtnEl.addEventListener('click', () => {
  query = '';
  searchInputEl.value = '';
  renderMenu();
});

window.addEventListener('popstate', () => {
  renderByRoute();
});

createPhotoCategoryButtons();
setCategoryInUrl(getCategoryFromUrl(), { replace: true });
renderByRoute();
