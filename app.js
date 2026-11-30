const MENU = [
  { id:'sicak-icecekler', title:'Sıcak İçecekler', photo:'assets/hot-drinks-menu.jpg', items:[
    {name:'Çay',price:35},{name:'Fincan Çay',price:50},{name:'Oralet',price:35,note:'Kivi, karadut, portakal, muz'},
    {name:'Ballı Süt',price:150},{name:'Sıcak Çikolata',price:150},{name:'Sütlü Sahlep',price:150}]},
  { id:'bitki-caylari', title:'Bitki Çayları', photo:'assets/herbal-teas-menu.jpg', items:[
    {name:'Ihlamur',price:140},{name:'Kış Çayı',price:140},{name:'Yeşil Çay',price:140}]},
  { id:'sicak-kahveler', title:'Sıcak Kahveler', photo:'assets/hot-coffees-menu.jpg', items:[
    {name:'Türk Kahvesi',price:90},{name:'Double Türk Kahvesi',price:140},{name:'Menengiç Kahvesi',price:130},
    {name:'Espresso',price:120},{name:'Double Espresso',price:180},{name:'Latte',price:150},{name:'Cappuccino',price:150}]},
  { id:'soguk-kahveler', title:'Soğuk Kahveler & Serinleten Lezzetler', photo:'assets/iced-coffees-refreshers-menu.jpg', items:[
    {name:'Ice Americano',price:170},{name:'Ice Latte',price:170},{name:'Ice Karamel Latte',price:195},
    {name:'Milkshake',price:190,note:'Çikolata, çilek, vanilya'},{name:'Cool Lime',price:190},
    {name:'Çarkıfelek-Lime',price:190,note:'Orman meyveleri ve limon'}]},
  { id:'tatlilar-cerez', title:'Tatlılar & Çerez', photo:'assets/desserts-nuts-menu.jpg', items:[
    {name:'Profiterol',price:220},{name:'Magnolya',price:220},{name:'Karışık Çerez',price:250},{name:'Cips',price:150}]},
  { id:'tost-gozleme', title:'Tost & Gözleme', photo:'assets/toast-gozleme-menu.jpg', items:[
    {name:'Kaşarlı Tost',price:190},{name:'Çift Kaşarlı Tost',price:250},{name:'Sucuk Kaşarlı Tost',price:230},
    {name:'Mix Tost',price:240,note:'Biber, domates'},{name:'Kaşarlı Gözleme',price:260},{name:'Sucuk Kaşarlı Gözleme',price:260},
    {name:'Beyaz Peynirli Gözleme',price:260},{name:'Mix Gözleme',price:280}]},
  { id:'aperatifler', title:'Aperatifler & Atıştırmalıklar', photo:'assets/appetizers-menu.jpg', items:[
    {name:'Patates Kızartması',price:170},{name:'Soğan Halkası',price:170},
    {name:'Atıştırmalık Tabağı',price:440,note:'Soğan halkası, sosis, nugget, patates'},
    {name:'Sigara Böreği',price:240},{name:'Cordon Blue',price:370}]},
  { id:'ana-yemekler', title:'Ana Yemekler', photo:'assets/mains-menu.jpg', items:[
    {name:'Barbekü Soslu Tavuk',price:400},{name:'Soya Soslu Tavuk',price:400},{name:'Köri Soslu Tavuk',price:400},
    {name:'Tavuk Izgara',price:360},{name:'Mantı',price:350},{name:'Izgara Köfte',price:430}]},
  { id:'burgerler', title:'Burgerler', photo:'assets/burgers-menu.jpg', items:[
    {name:'Et Burger',price:380},{name:'Tavuk Burger',price:300}]},
  { id:'makarnalar', title:'Makarnalar', photo:'assets/penne-menu.jpg', items:[
    {name:'Kremalı Kekikli Penne',price:260},{name:'Penne Arabiata',price:260},{name:'Pesto Soslu Penne',price:290},{name:'Kaşar-Salça Penne',price:260}]},
  { id:'sandvicler', title:'Sandviçler', photo:'assets/sandwiches-menu.jpg', items:[
    {name:'Patso',price:180},{name:'Sosisli Patso',price:230},{name:'Kombo Patso',price:260},
    {name:'Beyaz Peynirli Sandviç',price:230},{name:'Ton Balıklı Sandviç',price:300}]},
  { id:'soguk-icecekler', title:'Soğuk İçecekler', photo:'assets/category-cold-drinks.jpg', items:[
    {name:'Su',price:30},{name:'Coca-Cola',price:100},{name:'Fanta',price:100},{name:'Sprite',price:100},{name:'Ice Tea',price:100},
    {name:'Cappy',price:100},{name:'Red Bull',price:150},{name:'Ayran',price:70},{name:'Limonata',price:80},
    {name:'Churchill',price:125},{name:'Soda',price:70},{name:'Meyveli Soda',price:80}]},
  { id:'nargile', title:'Nargile', photo:'assets/category-hookah.jpg', items:[
    {name:'Üzüm',price:400},{name:'Çift Elma-Anason',price:400},{name:'Nane',price:400},{name:'Dejavu',price:400},
    {name:'Pişmiş Şeftali',price:400},{name:'Turkish Mastic',price:400},{name:'Love 66',price:400},{name:'Portakal',price:400},
    {name:'Kavun',price:400},{name:'Elma',price:400},{name:'Plombir',price:400},{name:'Mango',price:400},
    {name:'Karpuz',price:400},{name:'Çilek',price:400}]},
  { id:'special-nargile', title:'Special Nargile', photo:'assets/special-hookah-menu.jpg', items:[
    {name:'Detox',price:450},{name:'Cola Bombası',price:450},{name:'MixBomb',price:450}]}
];

const gridEl=document.getElementById('photo-category-grid');
const tabsEl=document.getElementById('category-tabs-inner');
const menuRootEl=document.getElementById('menu-root');
const searchInputEl=document.getElementById('search-input');
const clearBtnEl=document.getElementById('clear-btn');
const summaryEl=document.getElementById('menu-summary');
const toTopEl=document.getElementById('to-top');
let currentMenu = MENU;
let menuRevision = null;
let refreshingMenu = false;
let activeCategoryId='all',query='';
const formatPrice=price=>price===null?'Fiyat bilgisi için sorunuz':`${Number(price).toLocaleString('tr-TR')} ₺`;
const normalize=value=>value.toLocaleLowerCase('tr-TR');
const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[character]);

function menuPhoto(path) {
  if (typeof path !== 'string') return '';
  if (/^assets\/(?:[a-z0-9_-]+\/)*[a-z0-9_-]+\.(?:jpg|jpeg|png|webp)$/i.test(path)) return path;
  const service = window.ERCIYES_MENU_API;
  if (!service || !path.startsWith(service)) return '';
  return /^\/images\/[a-f0-9-]+\.(?:jpg|png|webp)$/.test(path.slice(service.length)) ? path : '';
}

function categoryPhoto(category) {
  return menuPhoto(category.photo) || 'assets/hot-coffees-menu.jpg';
}

function categoryButton(category,kind){
  const button=document.createElement('button');button.type='button';button.dataset.category=category.id;
  if(kind==='tab'){
    button.className=`category-tab${activeCategoryId===category.id?' active':''}`;button.textContent=category.title;
    button.setAttribute('aria-pressed',String(activeCategoryId===category.id));
  }else{
    button.className='photo-cat-btn';button.setAttribute('aria-label',`${category.title}, ${category.items.length} ürün`);
    button.innerHTML=`<img src="${escapeHtml(categoryPhoto(category))}" alt="" loading="lazy"><span class="photo-cat-content"><span><span class="photo-cat-title">${escapeHtml(category.title)}</span><span class="photo-cat-count">${category.items.length} ürün</span></span><span class="photo-cat-arrow" aria-hidden="true">→</span></span>`;
  }return button;
}
function renderNavigation(){
  tabsEl.innerHTML='';const all=document.createElement('button');all.type='button';all.dataset.category='all';
  all.className=`category-tab${activeCategoryId==='all'?' active':''}`;all.textContent='Tüm Menü';all.setAttribute('aria-pressed',String(activeCategoryId==='all'));tabsEl.appendChild(all);
  currentMenu.forEach(category=>tabsEl.appendChild(categoryButton(category,'tab')));
}
function renderCategoryCards(){gridEl.innerHTML='';currentMenu.forEach(category=>gridEl.appendChild(categoryButton(category,'card')))}
function matchingCategories(){
  const needle=normalize(query),categories=activeCategoryId==='all'?currentMenu:currentMenu.filter(category=>category.id===activeCategoryId);
  const filtered = categories.map(category=>({...category,items:category.items.filter(item=>!needle||normalize(`${item.name} ${item.note||''}`).includes(needle))}));
  return needle ? filtered.filter(category => category.items.length) : filtered;
}
function renderItem(item) {
  const photo = menuPhoto(item.photo);
  const image = photo ? `<img class="item-photo" src="${escapeHtml(photo)}" alt="" loading="lazy" width="68" height="68">` : '';
  const note = item.note ? `<div class="item-note">${escapeHtml(item.note)}</div>` : '';
  return `<div class="item-row${photo ? ' has-photo' : ''}">${image}<div><div class="item-name">${escapeHtml(item.name)}</div>${note}</div><div class="item-price${item.price===null?' price-pending':''}">${formatPrice(item.price)}</div></div>`;
}
function renderMenu(){
  const categories=matchingCategories(),visibleProducts=categories.reduce((sum,category)=>sum+category.items.length,0);
  const totalProducts = currentMenu.reduce((sum, category) => sum + category.items.length, 0);
  gridEl.classList.toggle('is-hidden',activeCategoryId!=='all'||Boolean(query));clearBtnEl.classList.toggle('visible',Boolean(query));
  summaryEl.textContent=query?`${visibleProducts} eşleşen ürün`:`${currentMenu.length} kategori • ${totalProducts} ürün`;
  if (!currentMenu.length) {
    menuRootEl.innerHTML = '<div class="empty-state"><strong>Menü şu anda boş.</strong></div>';
    return;
  }
  if(activeCategoryId==='all'&&!query){menuRootEl.innerHTML='';return}
  if(!categories.length){menuRootEl.innerHTML='<div class="empty-state"><strong>Aradığınızı bulamadık.</strong>Başka bir ürün adı veya içerik deneyebilirsiniz.</div>';return}
  const backButton=activeCategoryId!=='all'?'<button class="menu-back" type="button" data-menu-back><span aria-hidden="true">←</span> Kategorilere dön</button>':'';
  menuRootEl.innerHTML = backButton + categories.map(category => `
    <article class="menu-category" id="${escapeHtml(category.id)}">
      <header class="menu-head">
        <img src="${escapeHtml(categoryPhoto(category))}" alt="" loading="lazy">
        <h3>${escapeHtml(category.title)}</h3>
        <span class="item-count">${category.items.length} ürün</span>
      </header>
      <div class="item-list">${category.items.map(renderItem).join('')}</div>
      ${category.items.length ? '' : '<p class="empty-state">Bu kategoride henüz ürün yok.</p>'}
    </article>`).join('');
}
function selectCategory(categoryId,{shouldScroll=true,historyMode='push'}={}){
  activeCategoryId=currentMenu.some(category=>category.id===categoryId)?categoryId:'all';renderNavigation();renderMenu();
  const url=new URL(window.location.href);activeCategoryId==='all'?url.searchParams.delete('cat'):url.searchParams.set('cat',activeCategoryId);
  if(historyMode==='push'&&url.href!==window.location.href)window.history.pushState({category:activeCategoryId},'',url);
  if(historyMode==='replace')window.history.replaceState({category:activeCategoryId},'',url);
  if(shouldScroll&&activeCategoryId!=='all')menuRootEl.scrollIntoView({behavior:'smooth',block:'start'});
}
function handleCategoryClick(event){const button=event.target.closest('[data-category]');if(!button)return;query='';searchInputEl.value='';selectCategory(button.dataset.category)}
gridEl.addEventListener('click',handleCategoryClick);tabsEl.addEventListener('click',handleCategoryClick);
menuRootEl.addEventListener('click',event=>{if(!event.target.closest('[data-menu-back]'))return;query='';searchInputEl.value='';selectCategory('all');document.getElementById('menu-title').scrollIntoView({behavior:'smooth',block:'start'})});
searchInputEl.addEventListener('input',()=>{query=searchInputEl.value.trim();if(query)activeCategoryId='all';renderNavigation();renderMenu()});
clearBtnEl.addEventListener('click',()=>{query='';searchInputEl.value='';selectCategory('all',{shouldScroll:false});searchInputEl.focus()});
window.addEventListener('popstate',()=>{query='';searchInputEl.value='';selectCategory(new URLSearchParams(window.location.search).get('cat')||'all',{shouldScroll:false,historyMode:'none'})});
window.addEventListener('scroll',()=>toTopEl.classList.toggle('visible',window.scrollY>650),{passive:true});
toTopEl.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
async function refreshPublicMenu() {
  const service = window.ERCIYES_MENU_API;
  if (!service || refreshingMenu) return;
  refreshingMenu = true;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch(service + '/api/menu', {
      cache: 'no-store', credentials: 'omit', signal: controller.signal
    });
    if (!response.ok) return;
    const data = await response.json();
    if (!Array.isArray(data.categories) || !Number.isInteger(data.revision) || data.revision === menuRevision) return;
    currentMenu = data.categories;
    menuRevision = data.revision;
    renderCategoryCards();
    const category = query ? 'all' : new URLSearchParams(window.location.search).get('cat');
    selectCategory(category || 'all', { shouldScroll: false, historyMode: 'none' });
  } catch {
    // Keep the last loaded menu available during network interruptions.
  } finally {
    clearTimeout(timeout);
    refreshingMenu = false;
  }
}

renderCategoryCards();
selectCategory(new URLSearchParams(window.location.search).get('cat') || 'all', {
  shouldScroll: false, historyMode: 'none'
});
refreshPublicMenu();
setInterval(() => { if (!document.hidden) refreshPublicMenu(); }, 60000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) refreshPublicMenu(); });
