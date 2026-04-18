/* ================================================
   PINK ROSE — main.js
   Cursor · Petals · Loader · Nav · Cart ·
   Scroll Reveal · Parallax · Counters · Toast ·
   All page builder functions
   ================================================ */

/* ── CART STATE ── */
let cart = [];

/* ══════════════════════════════════════
   CUSTOM CURSOR
══════════════════════════════════════ */
const $c = document.getElementById('cur');
const $r = document.getElementById('cur2');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  $c.style.left = mx + 'px';
  $c.style.top  = my + 'px';
});
(function loop() {
  rx += (mx - rx) * .1;
  ry += (my - ry) * .1;
  $r.style.left = rx + 'px';
  $r.style.top  = ry + 'px';
  requestAnimationFrame(loop);
})();
document.addEventListener('mouseover', e => {
  if (e.target.closest('a,button,.pcard,.stk-card,.bento-item,.tmc,.tcard,.gal-item'))
    document.body.classList.add('hovering');
});
document.addEventListener('mouseout', () => document.body.classList.remove('hovering'));

/* ══════════════════════════════════════
   FALLING PETALS CANVAS
══════════════════════════════════════ */
(function () {
  const cv  = document.getElementById('petalCanvas');
  if (!cv) return;
  const ctx = cv.getContext('2d');
  let W = cv.width  = window.innerWidth;
  let H = cv.height = window.innerHeight;
  window.addEventListener('resize', () => {
    W = cv.width  = window.innerWidth;
    H = cv.height = window.innerHeight;
  });

  const colors = ['#ffaac8','#ffcce0','#ff7aab','#ffe5ef','#ffd0e2','#ffb0cc','#ff85aa'];
  const petals = Array.from({ length: 26 }, () => ({
    x: Math.random() * W,
    y: Math.random() * H - H,
    w: 6  + Math.random() * 10,
    h: 10 + Math.random() * 14,
    rot:  Math.random() * Math.PI * 2,
    rs:   (Math.random() - .5) * .045,
    vx:   (Math.random() - .5) * .55,
    vy:   .6 + Math.random() * 1.2,
    a:    .2 + Math.random() * .45,
    color: colors[Math.floor(Math.random() * colors.length)],
    swayA: Math.random() * 1.6,
    swayF: .012 + Math.random() * .02,
    t: Math.random() * 100
  }));

  function draw() {
    ctx.clearRect(0, 0, W, H);
    petals.forEach(p => {
      p.t  += 1;
      p.x  += p.vx + Math.sin(p.t * p.swayF) * p.swayA;
      p.y  += p.vy;
      p.rot += p.rs;
      if (p.y > H + 20) { p.y = -20; p.x = Math.random() * W; }
      if (p.x < -20)  p.x = W + 20;
      if (p.x > W + 20) p.x = -20;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = p.a;
      ctx.beginPath();
      ctx.moveTo(0, -p.h * .5);
      ctx.bezierCurveTo( p.w * .5, -p.h * .3,  p.w * .5,  p.h * .3, 0,  p.h * .5);
      ctx.bezierCurveTo(-p.w * .5,  p.h * .3, -p.w * .5, -p.h * .3, 0, -p.h * .5);
      ctx.fillStyle = p.color;
      ctx.fill();
      ctx.restore();
    });
    requestAnimationFrame(draw);
  }
  draw();
})();

/* ══════════════════════════════════════
   LOADER
══════════════════════════════════════ */
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) loader.classList.add('out');
    initAll();
  }, 2500);
});

/* ══════════════════════════════════════
   NAV — scroll shadow
══════════════════════════════════════ */
window.addEventListener('scroll', () => {
  const nav = document.getElementById('nav');
  if (nav) nav.classList.toggle('scrolled', window.scrollY > 60);
  doParallax();
});

/* ══════════════════════════════════════
   PARALLAX BANNERS
══════════════════════════════════════ */
function doParallax() {
  // named banner images (home page)
  [['pb1', 'pb1img'], ['pb2', 'pb2img'], ['pb3', 'pb3img']].forEach(([bid, iid]) => {
    const b   = document.getElementById(bid);
    const img = document.getElementById(iid);
    if (!b || !img) return;
    const rect = b.getBoundingClientRect();
    const prog = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
    img.style.transform = `translateY(${-(prog - .5) * 80}px)`;
  });
  // generic par-banners on other pages
  document.querySelectorAll('.par-banner').forEach(b => {
    const img = b.querySelector('.par-img');
    if (!img || img.id) return;   // skip if already handled above
    const rect = b.getBoundingClientRect();
    const prog = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
    img.style.transform = `translateY(${-(prog - .5) * 70}px)`;
  });
}

/* ══════════════════════════════════════
   SCROLL REVEAL
══════════════════════════════════════ */
function initReveal() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting)
        setTimeout(() => e.target.classList.add('vis'), i * 60);
    });
  }, { threshold: .12 });

  document.querySelectorAll('.sr, .sr-l, .sr-r, .sr-s, .img-reveal').forEach(el => {
    if (!el.classList.contains('vis')) obs.observe(el);
  });

  // bento stagger
  document.querySelectorAll('.bento-item').forEach((el, i) => {
    if (!el.classList.contains('bvis')) {
      const bo = new IntersectionObserver(entries => {
        entries.forEach(e => { if (e.isIntersecting) setTimeout(() => e.target.classList.add('bvis'), i * 80); });
      }, { threshold: .15 });
      bo.observe(el);
    }
  });
}

/* ══════════════════════════════════════
   COUNTERS (home page hero stats)
══════════════════════════════════════ */
function initCounters() {
  const obs = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      cnt('cn1', 5000, '+');
      cnt('cn2', 80,   '+');
      cnt('cn3', 12000,'+');
      obs.disconnect();
    }
  }, { threshold: .4 });
  const el = document.querySelector('.hero-stats');
  if (el) obs.observe(el);
}
function cnt(id, target, suf = '') {
  const el = document.getElementById(id);
  if (!el) return;
  let n = 0;
  const step = Math.ceil(target / 55);
  const t = setInterval(() => {
    n = Math.min(n + step, target);
    el.textContent = n + (n >= target ? suf : '');
    if (n >= target) clearInterval(t);
  }, 22);
}

/* ══════════════════════════════════════
   TOAST
══════════════════════════════════════ */
function toast(msg, icon = '🌸') {
  const t = document.createElement('div');
  t.className = 'tst';
  t.innerHTML = `<span>${icon}</span><span>${msg}</span>`;
  document.getElementById('toasts').appendChild(t);
  setTimeout(() => {
    t.classList.add('out');
    setTimeout(() => t.remove(), 380);
  }, 3000);
}

/* ══════════════════════════════════════
   CART
══════════════════════════════════════ */
function addToCart(id, e) {
  if (e) { e.stopPropagation(); e.preventDefault(); }
  const p = PRODS.find(x => x.id === id);
  if (!p) return;
  const ex = cart.find(x => x.id === id);
  if (ex) ex.qty++;
  else cart.push({ ...p, qty: 1 });
  updateBadge();
  renderCart();
  toast(p.name + ' added to cart 🛒', '🛒');
}
function removeFromCart(id) {
  cart = cart.filter(x => x.id !== id);
  updateBadge(); renderCart();
}
function chQty(id, d) {
  const it = cart.find(x => x.id === id);
  if (!it) return;
  it.qty = Math.max(1, it.qty + d);
  renderCart(); updateBadge();
}
function updateBadge() {
  const n = cart.reduce((a, x) => a + x.qty, 0);
  const b = document.getElementById('navBadge');
  if (b) { b.textContent = n; b.style.display = n > 0 ? 'flex' : 'none'; }
  const cn = document.getElementById('cartN');
  if (cn) cn.textContent = n;
}
function openCart() {
  document.getElementById('cartDrawer').classList.add('open');
  document.getElementById('cartScrim').classList.add('open');
  renderCart();
}
function closeCart() {
  document.getElementById('cartDrawer').classList.remove('open');
  document.getElementById('cartScrim').classList.remove('open');
}
function renderCart() {
  const body = document.getElementById('cartBody');
  const ft   = document.getElementById('cartFt');
  if (!body) return;
  if (!cart.length) {
    body.innerHTML = `<div class="cart-empty"><div class="ce-icon">🌸</div><div class="ce-text">Your cart is empty</div><div style="font-size:.75rem;color:var(--ink3)">Browse our beautiful products</div></div>`;
    if (ft) ft.style.display = 'none';
    return;
  }
  body.innerHTML = cart.map(it => `
    <div class="ci">
      <div class="ci-img"><img src="${it.img}" alt="${it.name}"/></div>
      <div class="ci-info">
        <div class="ci-name">${it.name}</div>
        <div class="ci-price">₹${(it.price * it.qty).toLocaleString()}</div>
        <div class="ci-ctrl">
          <button class="qb" onclick="chQty(${it.id},-1)">−</button>
          <span class="qn">${it.qty}</span>
          <button class="qb" onclick="chQty(${it.id},1)">+</button>
          <button class="ci-rm" onclick="removeFromCart(${it.id})">🗑️</button>
        </div>
      </div>
    </div>`).join('');
  const sub  = cart.reduce((a, x) => a + x.price * x.qty, 0);
  const ship = sub >= 999 ? 0 : 99;
  document.getElementById('cSub').textContent   = '₹' + sub.toLocaleString();
  document.getElementById('cShip').textContent  = ship === 0 ? 'FREE' : '₹' + ship;
  document.getElementById('cTotal').textContent = '₹' + (sub + ship).toLocaleString();
  if (ft) ft.style.display = 'block';
}

/* ══════════════════════════════════════
   PRODUCT CARD HTML
══════════════════════════════════════ */
function prodCard(p) {
  const disc = p.old ? Math.round((1 - p.price / p.old) * 100) : 0;
  const bmap = { new:'b-new', hot:'b-hot', sale:'b-sale', organic:'b-organic', bestseller:'b-hot' };
  return `
  <div class="pcard sr">
    <div class="pc-img">
      <img src="${p.img}" alt="${p.name}" loading="lazy"/>
      ${p.badge ? `<span class="pc-badge ${bmap[p.badge] || 'b-new'}">${p.badge}</span>` : ''}
      <div class="pc-actions">
        <button class="pca-btn" onclick="toast('Added to wishlist!','❤️')">🤍</button>
        <button class="pca-btn" onclick="toast('Quick view soon!','👁️')">👁️</button>
      </div>
      <div class="pc-quick" onclick="addToCart(${p.id},event)">+ Quick Add</div>
    </div>
    <div class="pc-body">
      <div class="pc-brand">${p.brand}</div>
      <div class="pc-name">${p.name}</div>
      <div class="pc-stars">${'★'.repeat(Math.floor(p.rating))}${'☆'.repeat(5 - Math.floor(p.rating))} <span style="font-size:.63rem;color:var(--ink3)">(${p.reviews})</span></div>
      <div>
        <span class="pc-price">₹${p.price.toLocaleString()}</span>
        ${p.old ? `<span class="pc-old">₹${p.old.toLocaleString()}</span>` : ''}
        ${disc  ? `<span style="font-size:.6rem;color:#4caf7d"> ${disc}% off</span>` : ''}
      </div>
    </div>
    <div class="pc-foot"><button class="add-btn" onclick="addToCart(${p.id},event)">🛒 Add to Cart</button></div>
  </div>`;
}

/* ══════════════════════════════════════
   BUILD: HOME PRODUCTS (4 items)
══════════════════════════════════════ */
function buildHomeProd() {
  const el = document.getElementById('homePrGrid');
  if (!el) return;
  el.innerHTML = PRODS.slice(0, 4).map(prodCard).join('');
}

/* ══════════════════════════════════════
   BUILD: SHOP PAGE
══════════════════════════════════════ */
function buildShop() {
  const grid = document.getElementById('shopGrid');
  const tabs = document.getElementById('shopTabs');
  if (!grid || !tabs) return;
  const cats = ['All', ...new Set(PRODS.map(p => p.cat))];
  tabs.innerHTML = cats.map((c, i) =>
    `<button class="ftab${i === 0 ? ' active' : ''}" onclick="filterShop('${c}',this)">${c.charAt(0).toUpperCase() + c.slice(1)}</button>`
  ).join('');
  grid.innerHTML = PRODS.map(prodCard).join('');
}
function filterShop(cat, btn) {
  document.querySelectorAll('#shopTabs .ftab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const list = cat === 'All' ? PRODS : PRODS.filter(p => p.cat === cat);
  document.getElementById('shopGrid').innerHTML = list.map(prodCard).join('');
  setTimeout(initReveal, 80);
}

/* ══════════════════════════════════════
   BUILD: SERVICES TICKER (home)
══════════════════════════════════════ */
function buildSvcTicker() {
  const track = document.getElementById('svcTicker');
  if (!track) return;
  const double = [...SVCS, ...SVCS];
  track.innerHTML = double.map(s => `
    <div class="stk-card">
      <div class="stk-img"><img src="${s.img}" alt="${s.name}" loading="lazy"/><div class="stk-overlay"></div></div>
      <div class="stk-body">
        <div class="stk-cat">${s.cat}</div>
        <div class="stk-name">${s.name}</div>
        <div class="stk-meta"><span class="stk-price">₹${s.price.toLocaleString()}</span><span class="stk-dur">⏱ ${s.dur}</span></div>
      </div>
    </div>`).join('');
}

/* ══════════════════════════════════════
   BUILD: SERVICES PAGE
══════════════════════════════════════ */
function buildSvcPage() {
  const grid   = document.getElementById('svcPageGrid');
  const tabsEl = document.getElementById('svcPageTabs');
  if (!grid || !tabsEl) return;
  const cats = ['all', ...new Set(SVCS.map(s => s.cat))];
  tabsEl.innerHTML = cats.map((c, i) =>
    `<button style="padding:.9rem 1.4rem;font-size:.6rem;letter-spacing:.18em;text-transform:uppercase;background:none;border:none;border-bottom:2.5px solid ${i === 0 ? 'var(--p5)' : 'transparent'};color:${i === 0 ? 'var(--p5)' : 'var(--ink3)'};flex-shrink:0;transition:all .3s;margin-bottom:-1px"
       onclick="filterSvcs('${c}',this)">${c.charAt(0).toUpperCase() + c.slice(1)}</button>`
  ).join('');
  renderSvcGrid('all');
}
function filterSvcs(cat, btn) {
  document.querySelectorAll('#svcPageTabs button').forEach(b => {
    b.style.color = 'var(--ink3)';
    b.style.borderBottomColor = 'transparent';
  });
  btn.style.color = 'var(--p5)';
  btn.style.borderBottomColor = 'var(--p5)';
  renderSvcGrid(cat);
}
function renderSvcGrid(cat) {
  const svcs = cat === 'all' ? SVCS : SVCS.filter(s => s.cat === cat);
  document.getElementById('svcPageGrid').innerHTML = svcs.map(s => `
    <div class="svgcard sr">
      <div class="svgcard-img">
        <img src="${s.img}" alt="${s.name}" loading="lazy"/>
        <span class="svgcard-dur">⏱ ${s.dur}</span>
      </div>
      <div class="svgcard-body">
        <div class="svgcard-cat">${s.cat}</div>
        <div class="svgcard-name">${s.name}</div>
        <p class="svgcard-desc">${s.desc}</p>
        <div class="svgcard-footer">
          <span class="svgcard-price">₹${s.price.toLocaleString()}</span>
          <button class="btn-pk" style="padding:.55rem 1.1rem;font-size:.6rem"
            onclick="toast('${s.name} booking confirmed! 📅','📅')">Book Now</button>
        </div>
      </div>
    </div>`).join('');
  setTimeout(initReveal, 80);
}

/* ══════════════════════════════════════
   BUILD: BENTO GALLERY (home)
══════════════════════════════════════ */
function buildBento() {
  const el = document.getElementById('bentoGrid');
  if (!el) return;
  el.innerHTML = BENTO_DATA.map(b =>
    `<div class="bento-item"><img src="${b.img}" alt="${b.label}" loading="lazy"/><div class="bento-ov"><span class="bento-lbl">${b.label}</span></div></div>`
  ).join('');
}

/* ══════════════════════════════════════
   BUILD: TESTIMONIALS
══════════════════════════════════════ */
function buildTestis() {
  const el = document.getElementById('testiGrid');
  if (!el) return;
  el.innerHTML = TESTIS.map((t, i) => `
    <div class="tcard sr d${i + 1}">
      <div class="tc-corner"></div>
      <div class="tc-stars">★★★★★</div>
      <p class="tc-text">"${t.text}"</p>
      <div class="tc-author">
        <div class="tc-av"><img src="${t.img}" alt="${t.name}" loading="lazy"/></div>
        <div><div class="tc-name">${t.name}</div><div class="tc-role">${t.role}</div></div>
      </div>
    </div>`).join('');
}

/* ══════════════════════════════════════
   BUILD: TEAM GRID
══════════════════════════════════════ */
function buildTeam(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.innerHTML = TEAM.map((m, i) => `
    <div class="tmc sr d${i + 1}">
      <div class="tmc-img">
        <img src="${m.img}" alt="${m.name}" loading="lazy"/>
        <div class="tmc-ov">
          <div class="tov-name">${m.name}</div>
          <div class="tov-spec">${m.spec}</div>
          <div class="tov-socs"><a class="tov-s" href="#">ig</a><a class="tov-s" href="#">fb</a></div>
        </div>
      </div>
      <div class="tmc-name">${m.name}</div>
      <div class="tmc-role">${m.role}</div>
    </div>`).join('');
}

/* ══════════════════════════════════════
   BUILD: GALLERY PAGE
══════════════════════════════════════ */
function buildGallery(filter = 'all') {
  const grid = document.getElementById('galGrid');
  const tabs = document.getElementById('galTabs');
  if (!grid || !tabs) return;
  const cats = ['all','bridal','hair','nails','facial','makeup','spa'];
  tabs.innerHTML = cats.map(c =>
    `<button class="ftab${c === filter ? ' active' : ''}" onclick="buildGallery('${c}')">${c.charAt(0).toUpperCase() + c.slice(1)}</button>`
  ).join('');
  const items = filter === 'all' ? GALLERY_DATA : GALLERY_DATA.filter(g => g.cat === filter);
  grid.innerHTML = items.map(g =>
    `<div class="gal-item sr"><img src="${g.img}" alt="${g.label}" loading="lazy"/><div class="gal-ov"><span class="gal-lbl">${g.label}</span></div></div>`
  ).join('');
  setTimeout(initReveal, 80);
}

/* ══════════════════════════════════════
   BOOKING FORM
══════════════════════════════════════ */
function handleBooking(e) {
  e.preventDefault();
  const btn = e.target;
  btn.textContent = 'Sending…';
  btn.disabled = true;
  setTimeout(() => {
    btn.style.display = 'none';
    const ok = document.getElementById('bkSuccess');
    if (ok) ok.style.display = 'block';
    toast('Appointment booked! 🌸', '📅');
  }, 1400);
}

/* ══════════════════════════════════════
   3D IMAGE TILT (magnetic hover)
══════════════════════════════════════ */
document.addEventListener('mousemove', e => {
  document.querySelectorAll('.tmc-img, .about-img, .bs-left').forEach(img => {
    const rect = img.getBoundingClientRect();
    if (e.clientX < rect.left - 80 || e.clientX > rect.right  + 80 ||
        e.clientY < rect.top  - 80 || e.clientY > rect.bottom + 80) return;
    const cx = rect.left + rect.width  / 2;
    const cy = rect.top  + rect.height / 2;
    const dx = (e.clientX - cx) / rect.width;
    const dy = (e.clientY - cy) / rect.height;
    img.style.transform = `perspective(800px) rotateY(${dx * 5}deg) rotateX(${-dy * 5}deg)`;
  });
});
document.addEventListener('mouseleave', () => {
  document.querySelectorAll('.tmc-img, .about-img, .bs-left')
    .forEach(img => img.style.transform = '');
});

/* ══════════════════════════════════════
   INIT ALL — called after loader
══════════════════════════════════════ */
function initAll() {
  buildSvcTicker();
  buildBento();
  buildTestis();
  buildTeam('teamGrid');
  buildTeam('aboutTeamGrid');   // about page
  buildHomeProd();
  buildShop();
  buildSvcPage();
  buildGallery();
  initReveal();
  initCounters();
  setTimeout(doParallax, 200);
}
