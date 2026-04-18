/* ================================
   SPUICT12267 — Main JavaScript
   All systems 100% functional
   ================================ */

// ===== STATE =====
let CART = JSON.parse(localStorage.getItem('sp_cart') || '[]');
let WISH = JSON.parse(localStorage.getItem('sp_wish') || '[]');
let COMPARE = JSON.parse(localStorage.getItem('sp_cmp') || '[]');

// ===== PRODUCTS DATABASE =====
const PRODUCTS = [
  // Supreme
  { id:1,  brand:'Supreme', name:'Box Logo Tee — Black', cat:'T-Shirts', price:3500,  oldPrice:null,   badge:'limited', sizes:['S','M','L','XL','XXL'], colors:['Black','White','Red'], rating:4.9, reviews:284,
    img:'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&q=85',
    img2:'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=85' },
  { id:2,  brand:'Supreme', name:'Script Logo Hoodie', cat:'Hoodies', price:5900,  oldPrice:7200, badge:'sale', sizes:['S','M','L','XL'], colors:['Navy','Black','Grey'], rating:4.8, reviews:156,
    img:'images.jpg',
    img2:'ดาวน์โหลด (1).jpg' },
  // Off-White
  { id:3,  brand:'Off-White', name:'Diagonal Arrow Tee', cat:'T-Shirts', price:4200,  oldPrice:null,   badge:'new',     sizes:['XS','S','M','L','XL'], colors:['White','Black'], rating:4.7, reviews:203,
    img:'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=600&q=85',
    img2:'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=600&q=85' },
  { id:4,  brand:'Off-White', name:'Virgil Industrial Belt', cat:'Accessories', price:3800,  oldPrice:null,   badge:'hot',     sizes:['One Size'], colors:['Yellow','Black'], rating:4.6, reviews:119,
    img:'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=85',
    img2:'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=85' },
  // Stussy
  { id:5,  brand:'Stussy', name:'Stock Logo Jacket', cat:'Jackets', price:6800,  oldPrice:8500, badge:'sale', sizes:['S','M','L','XL'], colors:['Black','Olive','Tan'], rating:4.9, reviews:342,
    img:'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=85',
    img2:'https://images.unsplash.com/photo-1542219550-37153d387c27?w=600&q=85' },
  { id:6,  brand:'Stussy', name:'8 Ball Fleece Pant', cat:'Bottoms', price:2800,  oldPrice:null,   badge:'new',     sizes:['S','M','L','XL','XXL'], colors:['Black','Grey'], rating:4.5, reviews:87,
    img:'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&q=85',
    img2:'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=600&q=85' },
  // A Bathing Ape (BAPE)
  { id:7,  brand:'BAPE', name:'Shark Full-Zip Hoodie', cat:'Hoodies', price:12500, oldPrice:null,   badge:'limited', sizes:['S','M','L','XL'], colors:['Camo Green','Pink','Black'], rating:4.9, reviews:512,
    img:'https://images.unsplash.com/photo-1616150638538-ffb0679a3fc4?w=600&q=85',
    img2:'https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=600&q=85' },
  { id:8,  brand:'BAPE', name:'1st Camo Tee', cat:'T-Shirts', price:3200,  oldPrice:4000, badge:'sale', sizes:['S','M','L','XL'], colors:['Camo','White'], rating:4.6, reviews:198,
    img:'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=600&q=85',
    img2:'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=600&q=85' },
  // Palace
  { id:9,  brand:'Palace', name:'Tri-Ferg Cap', cat:'Accessories', price:2200,  oldPrice:null,   badge:'hot',     sizes:['One Size'], colors:['Black','White','Navy'], rating:4.7, reviews:234,
    img:'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=600&q=85',
    img2:'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=600&q=85' },
  { id:10, brand:'Palace', name:'Corduroy Track Jacket', cat:'Jackets', price:5500,  oldPrice:6800, badge:'sale', sizes:['S','M','L','XL'], colors:['Navy','Red','Black'], rating:4.8, reviews:145,
    img:'https://images.unsplash.com/photo-1542219550-37153d387c27?w=600&q=85',
    img2:'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=85' },
  // Kith
  { id:11, brand:'Kith', name:'Williams III Tee', cat:'T-Shirts', price:2800,  oldPrice:null,   badge:'new',     sizes:['XS','S','M','L','XL','XXL'], colors:['White','Black','Sand'], rating:4.5, reviews:89,
    img:'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=85',
    img2:'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&q=85' },
  { id:12, brand:'Kith', name:'Monday Program Shorts', cat:'Bottoms', price:2400,  oldPrice:3000, badge:'sale', sizes:['S','M','L','XL'], colors:['Black','Cobalt','Sand'], rating:4.4, reviews:67,
    img:'https://images.unsplash.com/photo-1574180566232-aaad1b5b8450?w=600&q=85',
    img2:'https://images.unsplash.com/photo-1553283082-1f5d73d6b1fc?w=600&q=85' },
  // Anti Social Social Club
  { id:13, brand:'ASSC', name:'Kkoch Hoodie Pink', cat:'Hoodies', price:3600,  oldPrice:null,   badge:'hot',     sizes:['S','M','L','XL'], colors:['Pink','White','Black'], rating:4.3, reviews:176,
    img:'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=600&q=85',
    img2:'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=600&q=85' },
  { id:14, brand:'ASSC', name:'Mind Games Tote Bag', cat:'Bags', price:1800,  oldPrice:null,   badge:'new',     sizes:['One Size'], colors:['White','Black'], rating:4.2, reviews:54,
    img:'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=85',
    img2:'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=85' },
  // Neighborhood
  { id:15, brand:'Neighborhood', name:'NH x Dickies Work Shirt', cat:'Shirts', price:4500,  oldPrice:5500, badge:'sale', sizes:['S','M','L','XL'], colors:['Olive','Black','Khaki'], rating:4.7, reviews:93,
    img:'https://images.unsplash.com/photo-1603251578711-3290ca1a0187?w=600&q=85',
    img2:'https://images.unsplash.com/photo-1603251578711-3290ca1a0187?w=600&q=85' },
  { id:16, brand:'Neighborhood', name:'Skull Graphic Tee', cat:'T-Shirts', price:2600,  oldPrice:null,   badge:'limited', sizes:['S','M','L','XL'], colors:['Black','White'], rating:4.6, reviews:112,
    img:'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&q=85',
    img2:'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=600&q=85' },
];

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initCursor();
  initNav();
  initCart();
  initWishlist();
  initSearch();
  initReveal();
  initBackToTop();
  initCountUp();
  if (document.getElementById('shopGrid')) initShop();
  if (document.getElementById('detail-wrap')) initDetail();
  updateCartBadge();
  updateWishIcons();
});

// ===== LOADER =====
function initLoader() {
  const ld = document.getElementById('loader');
  if (!ld) return;
  setTimeout(() => ld.classList.add('out'), 2200);
}

// ===== CURSOR =====
function initCursor() {
  const c = document.getElementById('cur');
  const r = document.getElementById('cur-ring');
  if (!c || !r) return;
  let mx=0, my=0, rx=0, ry=0;
  document.addEventListener('mousemove', e => { mx=e.clientX; my=e.clientY; c.style.left=mx+'px'; c.style.top=my+'px'; });
  const rAF = () => { rx+=(mx-rx)*.13; ry+=(my-ry)*.13; r.style.left=rx+'px'; r.style.top=ry+'px'; requestAnimationFrame(rAF); };
  rAF();
  document.addEventListener('mousedown', () => c.style.transform='translate(-50%,-50%) scale(.7)');
  document.addEventListener('mouseup', () => c.style.transform='translate(-50%,-50%) scale(1)');
  document.querySelectorAll('a,button,.pc,.member-card').forEach(el => {
    el.addEventListener('mouseenter', () => { r.style.width='50px'; r.style.height='50px'; r.style.opacity='.25'; });
    el.addEventListener('mouseleave', () => { r.style.width='32px'; r.style.height='32px'; r.style.opacity='.4'; });
  });
}

// ===== NAVBAR =====
function initNav() {
  const nav = document.getElementById('nav');
  if (nav) window.addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY>60));
  window.toggleMenu = () => document.getElementById('mmenu')?.classList.toggle('show');
}

// ===== REVEAL =====
function initReveal() {
  const obs = new IntersectionObserver(es => es.forEach(e => {
    if(e.isIntersecting) { e.target.classList.add('on'); obs.unobserve(e.target); }
  }), { threshold:0.05, rootMargin:'0px 0px -40px 0px' });
  document.querySelectorAll('.rv,.rl,.rr').forEach(el => obs.observe(el));
}
window.initReveal = initReveal;

// ===== BACK TO TOP =====
function initBackToTop() {
  const btn = document.getElementById('btt');
  if (!btn) return;
  window.addEventListener('scroll', () => btn.classList.toggle('on', scrollY > 500));
  btn.addEventListener('click', () => scrollTo({ top:0, behavior:'smooth' }));
}

// ===== COUNT UP =====
function initCountUp() {
  const obs = new IntersectionObserver(es => {
    es.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = parseInt(el.dataset.n);
      const suffix = el.dataset.s || '';
      let cur = 0;
      const step = target / (1600/16);
      const t = setInterval(() => {
        cur = Math.min(cur + step, target);
        el.textContent = Math.floor(cur).toLocaleString() + suffix;
        if (cur >= target) clearInterval(t);
      }, 16);
      obs.unobserve(el);
    });
  }, { threshold:.4 });
  document.querySelectorAll('[data-n]').forEach(el => obs.observe(el));
}

// ===== TOAST =====
function toast(msg, color = 'var(--accent)') {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.style.borderLeftColor = color;
  t.classList.add('in');
  clearTimeout(t._t);
  t._t = setTimeout(() => t.classList.remove('in'), 2800);
}

// ===== CART SYSTEM =====
function initCart() {
  document.getElementById('cart-dim')?.addEventListener('click', closeCart);
  window.openCart = openCart;
  window.closeCart = closeCart;
  window.addToCart = addToCart;
  window.removeFromCart = removeFromCart;
  window.changeQty = changeQty;
  renderCart();
}

function openCart() {
  document.getElementById('cart-panel')?.classList.add('show');
  document.getElementById('cart-dim')?.classList.add('show');
  document.getElementById('wish-panel')?.classList.remove('show');
  renderCart();
}
function closeCart() {
  document.getElementById('cart-panel')?.classList.remove('show');
  document.getElementById('cart-dim')?.classList.remove('show');
}

function addToCart(id, size, color) {
  const p = PRODUCTS.find(x => x.id===id);
  if (!p) return;
  const key = `${id}__${size}__${color}`;
  const ex = CART.find(i => i.key===key);
  if (ex) ex.qty++;
  else CART.push({ key, id, brand:p.brand, name:p.name, price:p.price, img:p.img, size, color, qty:1 });
  saveCart();
  updateCartBadge();
  renderCart();
  toast(`✓  Added to cart — ${p.name}`);
  openCart();
}

function removeFromCart(key) {
  CART = CART.filter(i => i.key !== key);
  saveCart();
  updateCartBadge();
  renderCart();
}

function changeQty(key, d) {
  const it = CART.find(i => i.key===key);
  if (!it) return;
  it.qty += d;
  if (it.qty <= 0) return removeFromCart(key);
  saveCart();
  updateCartBadge();
  renderCart();
}

function saveCart() { localStorage.setItem('sp_cart', JSON.stringify(CART)); }

function updateCartBadge() {
  const total = CART.reduce((s,i)=>s+i.qty,0);
  document.querySelectorAll('.cart-badge').forEach(el => { el.textContent=total; el.style.display=total?'flex':'none'; });
}

function renderCart() {
  const body = document.getElementById('cp-body');
  if (!body) return;
  if (!CART.length) {
    body.innerHTML = `<div class="cp-empty"><div class="cp-empty-ico">🛍️</div><p>Your cart is empty</p></div>`;
  } else {
    body.innerHTML = CART.map(it => `
      <div class="ci">
        <img src="${it.img}" class="ci-img" alt="${it.name}">
        <div class="ci-info">
          <div class="ci-brand">${it.brand}</div>
          <div class="ci-name">${it.name}</div>
          <div class="ci-var">${it.size} / ${it.color}</div>
          <div class="ci-price">฿${(it.price * it.qty).toLocaleString()}</div>
          <div class="ci-qty">
            <button class="ciq" onclick="changeQty('${it.key}',-1)">−</button>
            <span>${it.qty}</span>
            <button class="ciq" onclick="changeQty('${it.key}',1)">+</button>
            <button class="ci-rm" onclick="removeFromCart('${it.key}')">✕ remove</button>
          </div>
        </div>
      </div>`).join('');
  }
  const sub = CART.reduce((s,i)=>s+i.price*i.qty,0);
  const free = sub >= 2000;
  const el = document.getElementById('cp-sub');
  const ship = document.getElementById('cp-ship');
  if (el) el.textContent = `฿${sub.toLocaleString()}`;
  if (ship) { ship.textContent = free ? 'FREE' : `฿150`; ship.style.color = free?'var(--accent)':'inherit'; }
  const total = document.getElementById('cp-total');
  if (total) total.textContent = `฿${(sub + (free?0:150)).toLocaleString()}`;
}

// ===== WISHLIST =====
function initWishlist() {
  window.openWish = openWish;
  window.closeWish = closeWish;
  window.toggleWish = toggleWish;
  window.moveWishToCart = moveWishToCart;
}

function openWish() {
  document.getElementById('wish-panel')?.classList.add('show');
  document.getElementById('cart-dim')?.classList.add('show');
  document.getElementById('cart-panel')?.classList.remove('show');
  renderWish();
}
function closeWish() {
  document.getElementById('wish-panel')?.classList.remove('show');
  document.getElementById('cart-dim')?.classList.remove('show');
}

function toggleWish(id) {
  const idx = WISH.indexOf(id);
  const p = PRODUCTS.find(x=>x.id===id);
  if (idx > -1) { WISH.splice(idx,1); toast(`Removed from wishlist — ${p?.name}`,'#666'); }
  else { WISH.push(id); toast(`♥  Saved to wishlist — ${p?.name}`); }
  localStorage.setItem('sp_wish', JSON.stringify(WISH));
  updateWishIcons();
  renderWish();
}

function moveWishToCart(id) {
  const p = PRODUCTS.find(x=>x.id===id);
  if (!p) return;
  addToCart(id, p.sizes[0], p.colors[0]);
  const idx = WISH.indexOf(id);
  if (idx>-1) { WISH.splice(idx,1); localStorage.setItem('sp_wish',JSON.stringify(WISH)); updateWishIcons(); }
}

function updateWishIcons() {
  document.querySelectorAll('[data-wish]').forEach(el => {
    const id = parseInt(el.dataset.wish);
    el.classList.toggle('on', WISH.includes(id));
    el.innerHTML = WISH.includes(id) ? '♥' : '♡';
    el.title = WISH.includes(id) ? 'Remove from wishlist' : 'Add to wishlist';
  });
  const wb = document.querySelector('.wish-badge');
  if (wb) { wb.textContent = WISH.length; wb.style.display = WISH.length?'flex':'none'; }
}

function renderWish() {
  const body = document.getElementById('wp-body');
  if (!body) return;
  if (!WISH.length) {
    body.innerHTML = `<div class="cp-empty"><div class="cp-empty-ico">♡</div><p>No saved items</p></div>`;
    return;
  }
  body.innerHTML = WISH.map(id => {
    const p = PRODUCTS.find(x=>x.id===id);
    if (!p) return '';
    return `<div class="wi">
      <img src="${p.img}" class="wi-img" alt="${p.name}">
      <div>
        <div style="font-size:.6rem;letter-spacing:2px;color:var(--gray);text-transform:uppercase;margin-bottom:3px">${p.brand}</div>
        <div class="wi-name">${p.name}</div>
        <div class="wi-price">฿${p.price.toLocaleString()}</div>
        <button class="wi-add" onclick="moveWishToCart(${id})">Add to Cart</button>
        <button class="wi-rm" onclick="toggleWish(${id})">✕ Remove</button>
      </div>
    </div>`;
  }).join('');
}

// ===== SEARCH =====
function initSearch() {
  window.openSearch = () => {
    document.getElementById('search-ov')?.classList.add('show');
    setTimeout(() => document.getElementById('s-input')?.focus(), 100);
  };
  window.closeSearch = () => document.getElementById('search-ov')?.classList.remove('show');
  const input = document.getElementById('s-input');
  if (input) {
    input.addEventListener('input', e => {
      const q = e.target.value.trim().toLowerCase();
      const res = document.getElementById('s-results');
      if (!res) return;
      if (!q) { res.innerHTML = ''; return; }
      const found = PRODUCTS.filter(p => p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q) || p.cat.toLowerCase().includes(q)).slice(0,8);
      res.innerHTML = found.length
        ? found.map(p=>`<div class="sr-item" onclick="window.location.href='product.html?id=${p.id}';closeSearch()">${p.brand} — ${p.name}</div>`).join('')
        : `<div class="sr-item" style="opacity:.4">No results for "${q}"</div>`;
    });
    input.addEventListener('keydown', e => { if(e.key==='Escape') closeSearch(); });
  }
  document.getElementById('s-close')?.addEventListener('click', closeSearch);
}

// ===== SHOP PAGE =====
function initShop() {
  const params = new URLSearchParams(location.search);
  renderShop(PRODUCTS);
  setupShopFilters();
  const search = params.get('q');
  if (search) {
    const si = document.getElementById('shop-search');
    if (si) { si.value = search; filterShop(); }
  }
}

function renderShop(items) {
  const grid = document.getElementById('shopGrid');
  const cnt = document.getElementById('resultCount');
  if (!grid) return;
  if (cnt) cnt.textContent = items.length;
  if (!items.length) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:80px 24px">
      <div style="font-size:2.5rem;margin-bottom:16px">🔍</div>
      <p style="font-size:.72rem;letter-spacing:3px;text-transform:uppercase;color:var(--gray)">No products found</p>
    </div>`; return;
  }
  grid.style.display = 'grid';
  grid.innerHTML = items.map(p => productCard(p)).join('');
  // Force reveal for dynamically rendered cards
  setTimeout(() => {
    grid.querySelectorAll('.rv').forEach(el => el.classList.add('on'));
    initReveal();
    updateWishIcons();
  }, 50);
  // Reattach quick add
  grid.querySelectorAll('.pc-atc').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const id = parseInt(btn.dataset.id);
      const prod = PRODUCTS.find(x=>x.id===id);
      if (prod) addToCart(id, prod.sizes[0], prod.colors[0]);
    });
  });
}

function productCard(p) {
  return `<div class="pc rv">
    <div class="pc-img-wrap">
      <img src="${p.img}" class="pc-img" alt="${p.name}" loading="lazy">
      <img src="${p.img2}" class="pc-img2" alt="${p.name}" loading="lazy">
      ${p.badge?`<div class="pc-badge ${p.badge}">${p.badge==='new'?'NEW':p.badge==='sale'?'SALE':p.badge==='hot'?'HOT':'LIMITED'}</div>`:''}
      <div class="pc-actions">
        <button class="pc-atc" data-id="${p.id}">+ Add to Cart</button>
      </div>
      <div class="pc-top-actions">
        <button class="pc-icon-btn ${WISH.includes(p.id)?'on':''}" data-wish="${p.id}" onclick="toggleWish(${p.id})">
          ${WISH.includes(p.id)?'♥':'♡'}
        </button>
        <button class="pc-icon-btn" onclick="window.location.href='product.html?id=${p.id}'" title="Quick View">👁</button>
      </div>
    </div>
    <div class="pc-info">
      <div class="pc-brand">${p.brand}</div>
      <div class="pc-name"><a href="product.html?id=${p.id}">${p.name}</a></div>
      <div class="pc-bottom">
        <div class="pc-price">
          ${p.oldPrice?`<span class="old">฿${p.oldPrice.toLocaleString()}</span>`:''}
          <span class="${p.oldPrice?'disc':''}">฿${p.price.toLocaleString()}</span>
        </div>
        <div class="pc-rating">${'★'.repeat(Math.round(p.rating))} <span style="color:var(--gray);font-size:.6rem">(${p.reviews})</span></div>
      </div>
    </div>
  </div>`;
}

function setupShopFilters() {
  document.querySelectorAll('[data-cat]').forEach(btn => btn.addEventListener('click', () => {
    document.querySelectorAll('[data-cat]').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active'); filterShop();
  }));
  document.querySelectorAll('[data-brand]').forEach(btn => btn.addEventListener('click', () => {
    btn.classList.toggle('active'); filterShop();
  }));
  document.querySelectorAll('[data-sz]').forEach(btn => btn.addEventListener('click', () => {
    document.querySelectorAll('[data-sz]').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active'); filterShop();
  }));
  document.getElementById('pr-range')?.addEventListener('input', e => {
    document.getElementById('pr-val').textContent = `฿${Number(e.target.value).toLocaleString()}`;
    filterShop();
  });
  document.getElementById('sort-sel')?.addEventListener('change', filterShop);
  document.getElementById('shop-search')?.addEventListener('input', filterShop);
}

function filterShop() {
  let items = [...PRODUCTS];
  const cat = document.querySelector('[data-cat].active')?.dataset.cat;
  if (cat && cat !== 'all') items = items.filter(p=>p.cat===cat);

  // Support both checkbox (input[data-brand]:checked) and button ([data-brand].active)
  const brandCheckboxes = [...document.querySelectorAll('input[data-brand]:checked')].map(b=>b.dataset.brand);
  const brandButtons = [...document.querySelectorAll('button[data-brand].active')].map(b=>b.dataset.brand);
  const brands = [...new Set([...brandCheckboxes, ...brandButtons])];
  if (brands.length) items = items.filter(p=>brands.includes(p.brand));

  const sz = document.querySelector('[data-sz].active')?.dataset.sz;
  if (sz && sz !== 'all') items = items.filter(p=>p.sizes.includes(sz));
  const maxP = parseInt(document.getElementById('pr-range')?.value || 99999);
  items = items.filter(p=>p.price<=maxP);
  const q = document.getElementById('shop-search')?.value.trim().toLowerCase();
  if (q) items = items.filter(p=>p.name.toLowerCase().includes(q)||p.brand.toLowerCase().includes(q)||p.cat.toLowerCase().includes(q));
  const sort = document.getElementById('sort-sel')?.value;
  if (sort==='pl') items.sort((a,b)=>a.price-b.price);
  else if (sort==='ph') items.sort((a,b)=>b.price-a.price);
  else if (sort==='top') items.sort((a,b)=>b.rating-a.rating);
  else if (sort==='newest') items = items.filter(p=>p.badge==='new').concat(items.filter(p=>p.badge!=='new'));
  renderShop(items);
}

window.clearFilters = () => {
  document.querySelector('[data-cat="all"]')?.click();
  document.querySelectorAll('input[data-brand]').forEach(b=>b.checked=false);
  document.querySelectorAll('button[data-brand].active').forEach(b=>b.classList.remove('active'));
  document.querySelector('[data-sz="all"]')?.click();
  const pr = document.getElementById('pr-range');
  if (pr) { pr.value=pr.max; document.getElementById('pr-val').textContent=`฿${Number(pr.max).toLocaleString()}`; }
  if (document.getElementById('shop-search')) document.getElementById('shop-search').value='';
  if (document.getElementById('sort-sel')) document.getElementById('sort-sel').value='';
  filterShop();
  toast('Filters cleared','#666');
};

// ===== PRODUCT DETAIL =====
function initDetail() {
  const params = new URLSearchParams(location.search);
  const id = parseInt(params.get('id')) || 1;
  const p = PRODUCTS.find(x=>x.id===id) || PRODUCTS[0];

  document.title = `${p.brand} ${p.name} — SPUICT12267`;
  document.getElementById('d-brand').textContent = p.brand;
  document.getElementById('d-name').textContent = p.name;
  document.getElementById('d-bc-name').textContent = p.name;
  document.getElementById('d-img').src = p.img;
  const t1 = document.getElementById('d-t1');
  const t2 = document.getElementById('d-t2');
  t1.src = p.img;
  // Some products have same img for img2, use a fallback if img2 missing
  t2.src = p.img2 || p.img;
  t2.onerror = function(){ this.src = p.img; };
  document.getElementById('d-price').textContent = `฿${p.price.toLocaleString()}`;
  if (p.oldPrice) {
    document.getElementById('d-old').textContent = `฿${p.oldPrice.toLocaleString()}`;
    document.getElementById('d-old').style.display = 'inline';
    document.getElementById('d-save').textContent = `Save ฿${(p.oldPrice-p.price).toLocaleString()}`;
    document.getElementById('d-save').style.display = 'inline-block';
  }
  if (p.badge) {
    const b = document.getElementById('d-badge');
    b.textContent = p.badge.toUpperCase(); b.className=`pc-badge ${p.badge}`; b.style.position='static';
    b.style.display='inline-block'; b.style.marginBottom='12px';
  }
  document.getElementById('d-rating-num').textContent = p.rating;
  document.getElementById('d-reviews').textContent = `${p.reviews} reviews`;
  document.getElementById('d-stars').textContent = '★'.repeat(Math.round(p.rating)) + '☆'.repeat(5-Math.round(p.rating));

  // Sizes
  const sWrap = document.getElementById('d-sizes');
  sWrap.innerHTML = p.sizes.map((s,i)=>`<button class="size-btn ${i===0?'sel':''}" data-size="${s}">${s}</button>`).join('');
  sWrap.querySelectorAll('.size-btn').forEach(btn=>btn.addEventListener('click',()=>{
    sWrap.querySelectorAll('.size-btn').forEach(b=>b.classList.remove('sel')); btn.classList.add('sel');
  }));

  // Colors
  const cWrap = document.getElementById('d-colors');
  cWrap.innerHTML = p.colors.map((c,i)=>`<button class="color-btn ${i===0?'sel':''}" data-color="${c}">${c}</button>`).join('');
  cWrap.querySelectorAll('.color-btn').forEach(btn=>btn.addEventListener('click',()=>{
    cWrap.querySelectorAll('.color-btn').forEach(b=>b.classList.remove('sel')); btn.classList.add('sel');
  }));

  // Qty
  let qty = 1;
  document.getElementById('d-minus').addEventListener('click', ()=>{ if(qty>1){qty--;document.getElementById('d-qty').textContent=qty;} });
  document.getElementById('d-plus').addEventListener('click', ()=>{ qty++;document.getElementById('d-qty').textContent=qty; });

  // Add to cart
  document.getElementById('d-atc').addEventListener('click', ()=>{
    const size = sWrap.querySelector('.sel')?.dataset.size || p.sizes[0];
    const color = cWrap.querySelector('.sel')?.dataset.color || p.colors[0];
    for(let i=0;i<qty;i++) addToCart(id, size, color);
  });

  // Wishlist btn
  const wb = document.getElementById('d-wish');
  const updateWB = () => {
    wb.textContent = WISH.includes(id) ? '♥  Saved' : '♡  Save';
    wb.classList.toggle('on', WISH.includes(id));
  };
  updateWB();
  wb.addEventListener('click', ()=>{ toggleWish(id); updateWB(); });

  // Thumbnails
  document.querySelectorAll('.d-thumb').forEach(t=>{
    t.addEventListener('click',()=>{
      document.getElementById('d-img').src=t.src;
      document.querySelectorAll('.d-thumb').forEach(x=>x.classList.remove('sel'));
      t.classList.add('sel');
    });
  });

  // Related
  const rel = PRODUCTS.filter(x=>x.cat===p.cat && x.id!==id).slice(0,4);
  const rg = document.getElementById('rel-grid');
  if (rg && rel.length) {
    rg.innerHTML = rel.map(x=>productCard(x)).join('');
    setTimeout(()=>{ rg.querySelectorAll('.rv,.rl,.rr').forEach(el=>el.classList.add('on')); updateWishIcons(); }, 30);
    rg.querySelectorAll('.pc-atc').forEach(btn=>btn.addEventListener('click',e=>{
      e.stopPropagation();
      const xid=parseInt(btn.dataset.id); const xp=PRODUCTS.find(y=>y.id===xid);
      if(xp) addToCart(xid,xp.sizes[0],xp.colors[0]);
    }));
  }
}

// ===== CHECKOUT SIMULATION =====
window.doCheckout = () => {
  if (!CART.length) { toast('Your cart is empty!','#666'); return; }
  const total = CART.reduce((s,i)=>s+i.price*i.qty,0);
  toast(`✓  Order placed! Total ฿${total.toLocaleString()}`,'var(--gold)');
  CART = []; saveCart(); updateCartBadge(); renderCart();
  setTimeout(closeCart, 1500);
};

// ===== NEWSLETTER =====
window.subscribeNewsletter = (input) => {
  const v = input?.value || document.querySelector('.nl-input')?.value;
  if (!v || !v.includes('@')) { toast('Please enter a valid email','#666'); return; }
  toast(`✓  Welcome to the crew! Code: SP10OFF`);
  if (input) input.value='';
  else { const el=document.querySelector('.nl-input'); if(el) el.value=''; }
};

// Export
window.filterShop = filterShop;
window.productCard = productCard;
window.PRODUCTS = PRODUCTS;
