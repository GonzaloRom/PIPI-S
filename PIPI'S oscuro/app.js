/* =========================================================
   MAISON ŌRA — app.js
   Lógica: navegación SPA, carrito, filtros, producto,
   checkout, microinteracciones, animaciones.
   ========================================================= */

'use strict';

// ─────────────────────────────────────────────
// 0. DARK MODE TOGGLE
// ─────────────────────────────────────────────

(function initTheme() {
  const saved = localStorage.getItem('ora_theme');
  if (saved) applyTheme(saved, false);
})();

function applyTheme(theme, animate) {
  if (animate === undefined) animate = true;
  document.documentElement.dataset.theme = theme;
  localStorage.setItem('ora_theme', theme);

  const btn  = document.getElementById('theme-btn');
  if (!btn) return;
  const sun  = btn.querySelector('.icon-sun');
  const moon = btn.querySelector('.icon-moon');

  if (theme === 'dark') {
    sun.style.display  = 'none';
    moon.style.display = 'block';
  } else {
    sun.style.display  = 'block';
    moon.style.display = 'none';
  }

  if (animate) {
    btn.style.transform = 'rotate(360deg)';
    setTimeout(() => { btn.style.transform = ''; }, 400);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('theme-btn');
  if (!btn) return;

  // Sincronizar ícono con tema ya guardado
  const current = document.documentElement.dataset.theme;
  if (current) applyTheme(current, false);

  btn.addEventListener('click', () => {
    const isDark = document.documentElement.dataset.theme === 'dark';
    applyTheme(isDark ? 'light' : 'dark');
  });
});

// ─────────────────────────────────────────────
// 1. DATOS DE PRODUCTOS
// ─────────────────────────────────────────────

const PRODUCTS = [
  {
    id: 1,
    name: 'Vestido Seda Nocturne',
    category: 'vestidos',
    price: 89000,
    badge: 'new',
    featured: true,
    bestseller: false,
    sizes: ['XS','S','M','L'],
    stock: { XS: 2, S: 5, M: 4, L: 1 },
    description: 'Vestido de corte recto en seda natural. Caída suave, apertura lateral y detalle de pliegues en el escote. Una prenda que habla por sí sola.',
    care: '100% Seda natural. Lavar a mano en agua fría con jabón neutro. No centrifugar. Planchar al vapor a baja temperatura.',
    img: 'https://images.unsplash.com/photo-1496217590455-aa63a8350eea?w=600&q=80',
    imgAlt: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1496217590455-aa63a8350eea?w=800&q=80',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80',
      'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&q=80',
    ]
  },
  {
    id: 2,
    name: 'Blazer Crepé Marengo',
    category: 'blazers',
    price: 74000,
    badge: 'new',
    featured: true,
    bestseller: true,
    sizes: ['S','M','L','XL'],
    stock: { S: 3, M: 6, L: 4, XL: 2 },
    description: 'Blazer de crepé en tono marengo profundo. Solapa satinada, botonera cubierta y hombros estructurados con caída impecable.',
    care: '70% Viscosa, 30% Poliéster. Limpieza en seco recomendada. Guardar en perchas acolchadas.',
    img: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80',
    imgAlt: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80',
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80',
    ]
  },
  {
    id: 3,
    name: 'Pantalón Wide Ivoire',
    category: 'pantalones',
    price: 62000,
    badge: null,
    featured: true,
    bestseller: true,
    sizes: ['XS','S','M','L','XL'],
    stock: { XS: 3, S: 5, M: 7, L: 4, XL: 2 },
    description: 'Pantalón de pernera amplia en tela liviana color marfil. Cierre invisible lateral, pretina alta y bolsillos internos funcionales.',
    care: '55% Lino, 45% Viscosa. Lavado a máquina en ciclo delicado a 30°C. Planchar húmedo.',
    img: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80',
    imgAlt: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80',
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80',
    ]
  },
  {
    id: 4,
    name: 'Falda Asimétrica Obsidiana',
    category: 'faldas',
    price: 55000,
    badge: null,
    featured: false,
    bestseller: true,
    sizes: ['XS','S','M','L'],
    stock: { XS: 1, S: 4, M: 5, L: 2 },
    description: 'Falda midi de corte asimétrico en tejido satinado negro. Detalle de pliegue frontal y apertura trasera. Ideal para el día y la noche.',
    care: '80% Acetato, 20% Elastano. Limpieza en seco. No lavar con agua.',
    img: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&q=80',
    imgAlt: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=80',
      'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&q=80',
    ]
  },
  {
    id: 5,
    name: 'Top Drapeado Champagne',
    category: 'tops',
    price: 42000,
    badge: 'new',
    featured: false,
    bestseller: true,
    sizes: ['XS','S','M'],
    stock: { XS: 2, S: 3, M: 4 },
    description: 'Top drapeado de cuello halter en tono champagne. Tejido fluido con textura mate. Sin mangas, con amarre trasero ajustable.',
    care: '100% Modal. Lavar a mano en agua fría. No usar secadora. Extender en horizontal para secar.',
    img: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600&q=80',
    imgAlt: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&q=80',
    ]
  },
  {
    id: 6,
    name: 'Vestido Camisero Sahara',
    category: 'vestidos',
    price: 68000,
    badge: null,
    featured: false,
    bestseller: false,
    sizes: ['S','M','L','XL'],
    stock: { S: 4, M: 6, L: 3, XL: 2 },
    description: 'Vestido camisero en algodón pima color sahara. Largo midi, botonera nacarada, cinturón a tono y manga larga con botón.',
    care: '100% Algodón Pima. Lavado a máquina a 30°C. Planchar a temperatura media.',
    img: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&q=80',
    imgAlt: 'https://images.unsplash.com/photo-1496217590455-aa63a8350eea?w=600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&q=80',
      'https://images.unsplash.com/photo-1496217590455-aa63a8350eea?w=800&q=80',
    ]
  },
  {
    id: 7,
    name: 'Blazer Oversized Ecru',
    category: 'blazers',
    price: 81000,
    badge: null,
    featured: false,
    bestseller: false,
    sizes: ['S','M','L'],
    stock: { S: 3, M: 5, L: 4 },
    description: 'Blazer oversized de lana liviana en tono ecru. Solapa amplia, cuatro bolsillos de parche y botón dorado. El clásico reinventado.',
    care: '90% Lana liviana, 10% Cachemira. Limpieza en seco. Guardar doblado en lugar fresco.',
    img: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&q=80',
    imgAlt: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80',
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80',
    ]
  },
  {
    id: 8,
    name: 'Falda Plisada Greige',
    category: 'faldas',
    price: 51000,
    badge: null,
    featured: false,
    bestseller: false,
    sizes: ['XS','S','M','L','XL'],
    stock: { XS: 3, S: 5, M: 6, L: 3, XL: 1 },
    description: 'Falda plisada de largo maxi en chiffon color greige. Cintura elástica cubierta y caída sublime que se mueve con el viento.',
    care: '100% Poliéster Chiffon premium. Lavar a mano o ciclo delicado a 30°C. No retorcer.',
    img: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=600&q=80',
    imgAlt: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&q=80',
    ]
  },
  {
    id: 9,
    name: 'Top Canalé Tórtola',
    category: 'tops',
    price: 34000,
    badge: null,
    featured: false,
    bestseller: false,
    sizes: ['XS','S','M','L'],
    stock: { XS: 4, S: 6, M: 5, L: 2 },
    description: 'Top canalé ajustado en tono tórtola. Cuello bote, manga larga y tejido de punto acanalado de algodón orgánico certificado.',
    care: '95% Algodón orgánico, 5% Elastano. Lavado a máquina a 30°C, del revés. No usar secadora.',
    img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80',
    imgAlt: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80',
    ]
  },
  {
    id: 10,
    name: 'Vestido Midi Negro Clásico',
    category: 'vestidos',
    price: 72000,
    badge: null,
    featured: false,
    bestseller: false,
    sizes: ['XS','S','M','L','XL'],
    stock: { XS: 2, S: 4, M: 6, L: 4, XL: 2 },
    description: 'El vestido negro que toda mujer necesita. Corte midi recto, escote en V sutil, sin mangas y cremallera invisible lateral.',
    care: '65% Viscosa, 35% Poliéster. Lavado a mano o seco. Planchar del revés.',
    img: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80',
    imgAlt: 'https://images.unsplash.com/photo-1496217590455-aa63a8350eea?w=600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80',
    ]
  },
  {
    id: 11,
    name: 'Pantalón Culotte Arena',
    category: 'pantalones',
    price: 58000,
    badge: 'new',
    featured: false,
    bestseller: false,
    sizes: ['XS','S','M','L'],
    stock: { XS: 3, S: 5, M: 4, L: 2 },
    description: 'Pantalón culotte en color arena con caída perfecta. Talle alto, tablones frontales y tejido liso de gran calidad estructural.',
    care: '60% Lino, 40% Viscosa. Lavar a mano. Planchar húmedo.',
    img: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&q=80',
    imgAlt: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80',
    ]
  },
  {
    id: 12,
    name: 'Blazer Satinado Medianoche',
    category: 'blazers',
    price: 93000,
    badge: null,
    featured: false,
    bestseller: false,
    sizes: ['S','M','L'],
    stock: { S: 2, M: 3, L: 2 },
    description: 'Blazer de tejido satinado en azul medianoche profundo. Corte entallado, solapa en punta y forro en seda natural. Pura sofisticación.',
    care: '100% Poliéster satinado premium. Limpieza en seco exclusivamente.',
    img: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80',
    imgAlt: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80',
    ]
  }
];

// ─────────────────────────────────────────────
// 2. ESTADO GLOBAL
// ─────────────────────────────────────────────

const STATE = {
  cart: JSON.parse(localStorage.getItem('ora_cart') || '[]'),
  currentProduct: null,
  selectedSize: null,
  filters: { categories: [], sizes: [], price: 'all' },
  currentPage: 'home'
};

// ─────────────────────────────────────────────
// 3. HELPERS
// ─────────────────────────────────────────────

const fmt = n => '$' + n.toLocaleString('es-AR');
const $ = id => document.getElementById(id);
const $$ = sel => document.querySelectorAll(sel);

function saveCart() {
  localStorage.setItem('ora_cart', JSON.stringify(STATE.cart));
}

function showToast(msg) {
  const t = $('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2600);
}

// ─────────────────────────────────────────────
// 4. LOADER
// ─────────────────────────────────────────────

window.addEventListener('load', () => {
  setTimeout(() => {
    $('loader').classList.add('hidden');
    renderHome();
  }, 1800);
});

// ─────────────────────────────────────────────
// 5. CURSOR PERSONALIZADO
// ─────────────────────────────────────────────

const cursor   = $('cursor');
const follower = $('cursor-follower');

let mouseX = 0, mouseY = 0;
let fX = 0, fY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX; mouseY = e.clientY;
  cursor.style.left   = mouseX + 'px';
  cursor.style.top    = mouseY + 'px';
});

function animateFollower() {
  fX += (mouseX - fX) * 0.12;
  fY += (mouseY - fY) * 0.12;
  follower.style.left = fX + 'px';
  follower.style.top  = fY + 'px';
  requestAnimationFrame(animateFollower);
}
animateFollower();

document.addEventListener('mouseover', e => {
  if (e.target.closest('a, button, .product-card, .size-chip, .size-btn, label')) {
    follower.classList.add('cursor-grow');
  } else {
    follower.classList.remove('cursor-grow');
  }
});

// ─────────────────────────────────────────────
// 6. HEADER SCROLL
// ─────────────────────────────────────────────

window.addEventListener('scroll', () => {
  $('header').classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// ─────────────────────────────────────────────
// 7. MENÚ MOBILE
// ─────────────────────────────────────────────

$('menu-btn').addEventListener('click', () => {
  $('menu-btn').classList.toggle('open');
  $('mobile-menu').classList.toggle('open');
  document.body.style.overflow = $('mobile-menu').classList.contains('open') ? 'hidden' : '';
});

$$('.mobile-nav-link').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const page = link.dataset.page;
    closeMobileMenu();
    navigateTo(page);
  });
});

function closeMobileMenu() {
  $('menu-btn').classList.remove('open');
  $('mobile-menu').classList.remove('open');
  document.body.style.overflow = '';
}

// ─────────────────────────────────────────────
// 8. NAVEGACIÓN SPA
// ─────────────────────────────────────────────

function navigateTo(page, product = null) {
  // Ocultar página actual
  const current = document.querySelector('.page.active');
  if (current) {
    current.classList.remove('active');
    setTimeout(() => { current.style.display = 'none'; }, 50);
  }

  STATE.currentPage = page;

  // Mostrar nueva página
  const next = $('page-' + page);
  if (!next) return;

  setTimeout(() => {
    next.style.display = 'block';
    requestAnimationFrame(() => next.classList.add('active'));
  }, 80);

  // Actualizar nav
  $$('.nav-link').forEach(l => l.classList.toggle('active', l.dataset.page === page));

  // Scroll top
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Mostrar/ocultar footer
  const noFooter = ['cart','checkout','success'];
  $('footer').style.display = noFooter.includes(page) ? 'none' : '';

  // Renderizar contenido según página
  switch (page) {
    case 'home':    renderHome(); break;
    case 'catalog': renderCatalog(); break;
    case 'product': if (product) renderProduct(product); break;
    case 'cart':    renderCart(); break;
    case 'checkout': renderCheckout(); break;
  }
}

// Delegar clicks en links con data-page
document.addEventListener('click', e => {
  const link = e.target.closest('[data-page]');
  if (!link) return;
  e.preventDefault();
  const page = link.dataset.page;
  navigateTo(page);
});

// ─────────────────────────────────────────────
// 9. HERO SLIDER
// ─────────────────────────────────────────────

let heroIdx = 0;
const heroImgs = $$('.hero-img');
if (heroImgs.length) {
  heroImgs[0].classList.add('active');
  setInterval(() => {
    heroImgs[heroIdx].classList.remove('active');
    heroIdx = (heroIdx + 1) % heroImgs.length;
    heroImgs[heroIdx].classList.add('active');
  }, 5000);
}

// ─────────────────────────────────────────────
// 10. RENDER HOME
// ─────────────────────────────────────────────

function renderHome() {
  const featured = PRODUCTS.filter(p => p.featured).slice(0, 3);
  const best     = PRODUCTS.filter(p => p.bestseller).slice(0, 4);
  $('featured-grid').innerHTML   = featured.map(p => productCardHTML(p)).join('');
  $('bestseller-grid').innerHTML = best.map(p => productCardHTML(p)).join('');
  bindCardClicks();
}

function productCardHTML(p) {
  const badgeHTML = p.badge
    ? `<span class="card-badge ${p.badge === 'new' ? 'new' : ''}">${p.badge === 'new' ? 'Nuevo' : p.badge}</span>`
    : '';
  return `
    <article class="product-card" data-id="${p.id}">
      <div class="card-img-wrapper">
        ${badgeHTML}
        <img src="${p.img}" alt="${p.name}" loading="lazy" />
        <img src="${p.imgAlt}" alt="${p.name} alternativo" class="card-img-hover" loading="lazy" />
        <div class="card-actions">
          <button class="card-quick-buy" data-id="${p.id}">Ver producto</button>
        </div>
      </div>
      <div class="card-info">
        <div>
          <p class="card-category">${p.category}</p>
          <h3 class="card-name">${p.name}</h3>
        </div>
        <span class="card-price">${fmt(p.price)}</span>
      </div>
    </article>`;
}

function bindCardClicks() {
  $$('.product-card').forEach(card => {
    card.addEventListener('click', e => {
      if (e.target.classList.contains('card-quick-buy')) return;
      const id = parseInt(card.dataset.id);
      const product = PRODUCTS.find(p => p.id === id);
      if (product) navigateTo('product', product);
    });
  });
  $$('.card-quick-buy').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const id = parseInt(btn.dataset.id);
      const product = PRODUCTS.find(p => p.id === id);
      if (product) navigateTo('product', product);
    });
  });
}

// ─────────────────────────────────────────────
// 11. RENDER CATALOG
// ─────────────────────────────────────────────

function renderCatalog() {
  applyFilters();
}

function applyFilters() {
  const cats = Array.from($$('.filter-cat:checked')).map(c => c.value);
  const sizes = Array.from($$('.size-chip.active')).map(c => c.dataset.size);
  const price = document.querySelector('.filter-price:checked')?.value || 'all';

  let filtered = [...PRODUCTS];

  if (cats.length) filtered = filtered.filter(p => cats.includes(p.category));

  if (sizes.length) filtered = filtered.filter(p =>
    sizes.some(s => p.sizes.includes(s))
  );

  if (price === 'low')  filtered = filtered.filter(p => p.price <= 50000);
  if (price === 'mid')  filtered = filtered.filter(p => p.price > 50000 && p.price <= 80000);
  if (price === 'high') filtered = filtered.filter(p => p.price > 80000);

  $('catalog-count').textContent = `${filtered.length} prenda${filtered.length !== 1 ? 's' : ''}`;
  $('products-grid').innerHTML = filtered.length
    ? filtered.map(p => productCardHTML(p)).join('')
    : '<p style="color:var(--warm-gray);font-size:.82rem;grid-column:1/-1;padding:48px 0;text-align:center;">No se encontraron prendas con esos filtros.</p>';
  bindCardClicks();
}

// Filtros listeners
document.addEventListener('change', e => {
  if (e.target.classList.contains('filter-cat') || e.target.classList.contains('filter-price')) {
    applyFilters();
  }
});

$$('.size-chip').forEach(chip => {
  chip.addEventListener('click', () => {
    chip.classList.toggle('active');
    if (STATE.currentPage === 'catalog') applyFilters();
  });
});

$('reset-filters').addEventListener('click', () => {
  $$('.filter-cat').forEach(c => c.checked = false);
  $$('.size-chip').forEach(c => c.classList.remove('active'));
  document.querySelector('.filter-price[value="all"]').checked = true;
  applyFilters();
});

// Filter toggle mobile
$('filter-toggle').addEventListener('click', () => {
  $('filters-content').classList.toggle('open');
});

// ─────────────────────────────────────────────
// 12. RENDER PRODUCT DETAIL
// ─────────────────────────────────────────────

function renderProduct(product) {
  STATE.currentProduct = product;
  STATE.selectedSize = null;

  // Info
  $('product-category').textContent = product.category;
  $('product-name').textContent      = product.name;
  $('product-price').textContent     = fmt(product.price);
  $('product-description').textContent = product.description;
  $('product-care').textContent      = product.care;

  // Stock label
  const totalStock = Object.values(product.stock).reduce((a, b) => a + b, 0);
  const stockLabel = $('stock-label');
  if (totalStock <= 5) {
    stockLabel.textContent = 'Últimas unidades disponibles';
    stockLabel.style.color = '#c0854a';
  } else {
    stockLabel.textContent = 'En stock · Despacho en 24 hs';
    stockLabel.style.color = '';
  }

  // Galería
  const mainImg = $('gallery-main-img');
  mainImg.src = product.gallery[0];
  mainImg.alt = product.name;

  const thumbsContainer = $('gallery-thumbs');
  thumbsContainer.innerHTML = product.gallery.map((src, i) => `
    <div class="gallery-thumb ${i === 0 ? 'active' : ''}" data-index="${i}">
      <img src="${src}" alt="${product.name} ${i + 1}" loading="lazy" />
    </div>`).join('');

  thumbsContainer.querySelectorAll('.gallery-thumb').forEach(thumb => {
    thumb.addEventListener('click', () => {
      thumbsContainer.querySelectorAll('.gallery-thumb').forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
      mainImg.style.opacity = '0';
      mainImg.style.transform = 'scale(1.04)';
      setTimeout(() => {
        mainImg.src = product.gallery[parseInt(thumb.dataset.index)];
        mainImg.style.opacity = '1';
        mainImg.style.transform = 'scale(1)';
      }, 220);
    });
  });
  mainImg.style.transition = 'opacity 0.3s ease, transform 0.3s ease';

  // Talles
  const sizesContainer = $('size-options');
  sizesContainer.innerHTML = product.sizes.map(s => {
    const outOfStock = (product.stock[s] || 0) === 0;
    return `<button class="size-btn ${outOfStock ? 'out-of-stock' : ''}" data-size="${s}" ${outOfStock ? 'disabled' : ''}>${s}</button>`;
  }).join('');

  sizesContainer.querySelectorAll('.size-btn:not(.out-of-stock)').forEach(btn => {
    btn.addEventListener('click', () => {
      sizesContainer.querySelectorAll('.size-btn').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      STATE.selectedSize = btn.dataset.size;
    });
  });

  // Acordeón
  $$('.accordion-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const content = btn.nextElementSibling;
      const isOpen = content.classList.contains('open');
      $$('.accordion-content').forEach(c => c.classList.remove('open'));
      $$('.accordion-btn').forEach(b => b.classList.remove('open'));
      if (!isOpen) {
        content.classList.add('open');
        btn.classList.add('open');
      }
    });
  });

  // Botón add to cart
  const addBtn = $('add-to-cart');
  addBtn.onclick = () => {
    if (!STATE.selectedSize) {
      showToast('Seleccioná un talle primero');
      sizesContainer.querySelectorAll('.size-btn').forEach(b => {
        b.style.animation = 'none';
        requestAnimationFrame(() => { b.style.animation = ''; });
      });
      return;
    }
    addToCart(product, STATE.selectedSize);
    addBtn.classList.add('added');
    addBtn.textContent = '✓ Agregado al carrito';
    setTimeout(() => {
      addBtn.classList.remove('added');
      addBtn.textContent = 'Agregar al carrito';
    }, 2000);
  };
}

// ─────────────────────────────────────────────
// 13. CARRITO
// ─────────────────────────────────────────────

function addToCart(product, size) {
  const existing = STATE.cart.find(i => i.id === product.id && i.size === size);
  if (existing) {
    existing.qty++;
  } else {
    STATE.cart.push({ id: product.id, name: product.name, price: product.price, size, qty: 1, img: product.img });
  }
  saveCart();
  updateCartUI();
  openCartSidebar();
  showToast(`${product.name} — Talle ${size} agregado`);
}

function removeFromCart(id, size) {
  STATE.cart = STATE.cart.filter(i => !(i.id === id && i.size === size));
  saveCart();
  updateCartUI();
  if (STATE.currentPage === 'cart') renderCart();
}

function updateQty(id, size, delta) {
  const item = STATE.cart.find(i => i.id === id && i.size === size);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  saveCart();
  updateCartUI();
  if (STATE.currentPage === 'cart') renderCart();
}

function cartTotal() {
  return STATE.cart.reduce((sum, i) => sum + i.price * i.qty, 0);
}

function updateCartUI() {
  const count = STATE.cart.reduce((s, i) => s + i.qty, 0);
  const countEl = $('cart-count');
  countEl.textContent = count;
  countEl.classList.toggle('bounce', count > 0);
  setTimeout(() => countEl.classList.remove('bounce'), 300);

  // Sidebar items
  const container = $('cart-sidebar-items');
  if (STATE.cart.length === 0) {
    container.innerHTML = '<p class="cart-empty">Tu carrito está vacío.</p>';
  } else {
    container.innerHTML = STATE.cart.map(item => `
      <div class="sidebar-cart-item">
        <img src="${item.img}" alt="${item.name}" />
        <div class="sidebar-item-info">
          <p class="ci-name">${item.name}</p>
          <p class="ci-meta">Talle ${item.size} · Cant. ${item.qty}</p>
          <p class="ci-price">${fmt(item.price * item.qty)}</p>
        </div>
      </div>`).join('');
  }
  $('cart-sidebar-total').textContent = fmt(cartTotal());
}

// Cart sidebar
$('cart-btn').addEventListener('click', () => {
  updateCartUI();
  openCartSidebar();
});
$('cart-close').addEventListener('click', closeCartSidebar);
$('cart-overlay').addEventListener('click', closeCartSidebar);

function openCartSidebar() {
  $('cart-sidebar').classList.add('open');
  $('cart-overlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeCartSidebar() {
  $('cart-sidebar').classList.remove('open');
  $('cart-overlay').classList.remove('open');
  document.body.style.overflow = '';
}

$('sidebar-checkout').addEventListener('click', () => {
  closeCartSidebar();
  navigateTo('cart');
});

// ─────────────────────────────────────────────
// 14. RENDER CART PAGE
// ─────────────────────────────────────────────

function renderCart() {
  const container = $('cart-items');
  if (STATE.cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty-page">
        <h2>Tu carrito está vacío</h2>
        <p>Explorá nuestra colección y encontrá tu próxima prenda favorita.</p>
        <a href="#" class="btn-primary" data-page="catalog">Ver colección</a>
      </div>`;
    $('summary-subtotal').textContent = fmt(0);
    $('summary-total').textContent    = fmt(0);
    return;
  }

  container.innerHTML = STATE.cart.map(item => `
    <div class="cart-item">
      <img class="cart-item-img" src="${item.img}" alt="${item.name}" />
      <div class="cart-item-details">
        <p class="cart-item-name">${item.name}</p>
        <p class="cart-item-meta">Talle ${item.size}</p>
        <div class="cart-item-qty">
          <button class="qty-btn" data-id="${item.id}" data-size="${item.size}" data-delta="-1">−</button>
          <span class="qty-val">${item.qty}</span>
          <button class="qty-btn" data-id="${item.id}" data-size="${item.size}" data-delta="1">+</button>
        </div>
      </div>
      <span class="cart-item-price">${fmt(item.price * item.qty)}</span>
      <button class="cart-item-remove" data-id="${item.id}" data-size="${item.size}" aria-label="Eliminar">×</button>
    </div>`).join('');

  const total = cartTotal();
  $('summary-subtotal').textContent = fmt(total);
  $('summary-total').textContent    = fmt(total);

  // Listeners
  $$('.qty-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      updateQty(parseInt(btn.dataset.id), btn.dataset.size, parseInt(btn.dataset.delta));
    });
  });
  $$('.cart-item-remove').forEach(btn => {
    btn.addEventListener('click', () => {
      removeFromCart(parseInt(btn.dataset.id), btn.dataset.size);
    });
  });
}

$('go-checkout').addEventListener('click', () => {
  if (STATE.cart.length === 0) {
    showToast('Tu carrito está vacío');
    return;
  }
  navigateTo('checkout');
});

// ─────────────────────────────────────────────
// 15. CHECKOUT
// ─────────────────────────────────────────────

function renderCheckout() {
  const container = $('checkout-items');
  container.innerHTML = STATE.cart.map(item => `
    <div class="checkout-item">
      <img src="${item.img}" alt="${item.name}" />
      <div class="checkout-item-info">
        <p class="ci-name">${item.name}</p>
        <p class="ci-meta">Talle ${item.size} · Cant. ${item.qty}</p>
      </div>
      <span class="checkout-item-price">${fmt(item.price * item.qty)}</span>
    </div>`).join('');

  const subtotal = cartTotal();
  $('checkout-subtotal').textContent = fmt(subtotal);
  $('checkout-total').textContent    = fmt(subtotal + 2500);
}

$('confirm-order').addEventListener('click', () => {
  const nombre   = $('ch-nombre').value.trim();
  const apellido = $('ch-apellido').value.trim();
  const email    = $('ch-email').value.trim();
  const calle    = $('ch-calle').value.trim();

  if (!nombre || !apellido || !email || !calle) {
    showToast('Completá los campos requeridos');
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showToast('Email inválido');
    return;
  }

  // Simular compra exitosa
  const orderNum = 'ORD-' + Math.floor(100000 + Math.random() * 900000);
  $('order-number').textContent = orderNum;
  STATE.cart = [];
  saveCart();
  updateCartUI();
  navigateTo('success');
});

// ─────────────────────────────────────────────
// 16. ANIMACIONES SCROLL (Intersection Observer)
// ─────────────────────────────────────────────

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animation = 'fadeInUp 0.7s ease forwards';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

function observeElements() {
  $$('.value-item, .measure-step, .channel-card').forEach(el => observer.observe(el));
}

// ─────────────────────────────────────────────
// 17. INIT
// ─────────────────────────────────────────────

function init() {
  // Mostrar home por defecto (cuando loader termine)
  setTimeout(() => {
    updateCartUI();
    observeElements();
    // Activar primer hero image
    const h1 = document.querySelector('.hero-img-1');
    if (h1) h1.classList.add('active');
  }, 1900);
}

init();
