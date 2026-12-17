(() => {
  'use strict';
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const money = value => new Intl.NumberFormat(KAOX_CONFIG.currencyLocale, {style:'currency', currency:KAOX_CONFIG.currency, maximumFractionDigits:0}).format(value);
  const discountedPrice = base => Number.isFinite(base) && base > 0 ? Math.round(base * (1 - KAOX_CONFIG.discountPercent / 100)) : null;
  const safeText = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const storageKey = 'kaox-cart-v2';
  let cart = loadCart();
  let activeFilter = 'Todos';
  let activeProductId = null;
  let toastTimer;

  function loadCart(){
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
      return Array.isArray(saved) ? saved.filter(item => item && typeof item.key === 'string' && Number.isInteger(item.qty) && item.qty > 0) : [];
    } catch { return []; }
  }
  function saveCart(){
    try { localStorage.setItem(storageKey, JSON.stringify(cart)); } catch { /* private browsing may block storage; cart still works for this session */ }
  }
  function productById(id){ return KAOX_PRODUCTS.find(product => product.id === id); }
  function packageByIds(productId, packageId){
    const product = productById(productId);
    return product ? product.packages.find(pack => pack.id === packageId) : null;
  }
  function cartQuantity(){ return cart.reduce((sum, item) => sum + item.qty, 0); }
  function priceLabel(pack){
    const price = discountedPrice(pack.price);
    return price === null ? 'Precio por confirmar' : money(price);
  }
  function renderProducts(){
    const query = $('#game-search').value.trim().toLocaleLowerCase('es');
    const sort = $('#sort-select').value;
    let products = KAOX_PRODUCTS.filter(product => {
      const matchesFilter = activeFilter === 'Todos' || product.category === activeFilter;
      const haystack = [product.name, product.subtitle, product.category, product.description, ...product.packages.map(pack => pack.name)].join(' ').toLocaleLowerCase('es');
      return matchesFilter && (!query || haystack.includes(query));
    });
    if(sort === 'az') products.sort((a,b) => a.name.localeCompare(b.name, 'es'));
    if(sort === 'za') products.sort((a,b) => b.name.localeCompare(a.name, 'es'));
    $('#visible-count').textContent = products.length;
    $('#games-grid').innerHTML = products.map(product => `
      <article class="game-card reveal" data-product="${safeText(product.id)}">
        <div class="game-art" data-game="${safeText(product.name)}">
          <img src="${safeText(product.imageUrl)}" alt="Imagen de ${safeText(product.name)}" loading="lazy" decoding="async" referrerpolicy="no-referrer" width="900" height="540" onerror="this.onerror=null;this.hidden=true;this.parentElement.classList.add('image-fallback')">
          ${product.tag ? `<span class="game-tag ${safeText(product.tagTone || '')}">${safeText(product.tag)}</span>` : ''}
          <span class="game-logo-mark">${safeText(product.name)}</span>
        </div>
        <div class="game-card-body">
          <div class="game-title-row"><h3 class="game-title">${safeText(product.name)}</h3></div>
          <p class="game-subtitle">${safeText(product.subtitle)}</p>
          <span class="game-category">${safeText(product.category)}</span>
          <div class="game-actions"><span class="price-hint">${product.packages.some(pack => discountedPrice(pack.price) !== null) ? 'Desde' : 'Paquetes'}<b>${(() => { const prices = product.packages.map(pack => discountedPrice(pack.price)).filter(price => price !== null); return prices.length ? money(Math.min(...prices)) : 'Precio por confirmar'; })()}</b></span><button class="card-add" data-open-product="${safeText(product.id)}">VER PAQUETES <span class="card-plus">＋</span></button></div>
        </div>
      </article>`).join('');
    observeRevealElements($('#games-grid'));
    $('#empty-state').hidden = products.length !== 0;
    $('#games-grid').hidden = products.length === 0;
  }

  function openProduct(productId){
    const product = productById(productId);
    if(!product) return;
    activeProductId = productId;
    $('#modal-art').dataset.game = product.name;
    $('#modal-art').classList.remove('image-fallback');
    $('#modal-art').innerHTML = `<img src="${safeText(product.imageUrl)}" alt="Imagen de ${safeText(product.name)}" decoding="async" referrerpolicy="no-referrer" onerror="this.onerror=null;this.hidden=true;this.parentElement.classList.add('image-fallback')">`;
    $('#modal-category').textContent = `${product.category.toUpperCase()} / ${product.subtitle.toUpperCase()}`;
    $('#modal-title').textContent = product.name;
    $('#modal-description').textContent = product.description;
    $('#package-select').innerHTML = product.packages.map((pack,index) => `<option value="${safeText(pack.id)}">${safeText(pack.name)} — ${priceLabel(pack)}</option>`).join('');
    updateModalPrice();
    $('#product-modal-wrap').classList.add('open');
    $('#modal-backdrop').classList.add('show');
    $('#product-modal-wrap').setAttribute('aria-hidden','false');
    document.body.classList.add('modal-open');
    $('#close-modal').focus();
  }
  function closeProduct(){
    $('#product-modal-wrap').classList.remove('open');
    $('#modal-backdrop').classList.remove('show');
    $('#product-modal-wrap').setAttribute('aria-hidden','true');
    document.body.classList.remove('modal-open');
    activeProductId = null;
  }
  function updateModalPrice(){
    const pack = packageByIds(activeProductId, $('#package-select').value);
    $('#modal-price').textContent = pack ? priceLabel(pack) : 'Por confirmar';
  }
  function addToCart(productId, packageId){
    const product = productById(productId);
    const pack = packageByIds(productId, packageId);
    if(!product || !pack) return;
    const key = `${productId}::${packageId}`;
    const existing = cart.find(item => item.key === key);
    if(existing) existing.qty = Math.min(existing.qty + 1, 99);
    else cart.push({key, productId, packageId, qty:1});
    saveCart(); renderCart(); showToast();
  }
  function showToast(){
    const toast = $('#toast'); toast.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('show'), 1900);
  }
  function renderCart(){
    const count = cartQuantity();
    $('#cart-count').textContent = count;
    $('#drawer-count').textContent = `(${count})`;
    const itemsEl = $('#cart-items');
    if(cart.length === 0){
      itemsEl.innerHTML = `<div class="cart-empty"><div class="empty-cart-icon">▣</div><h3>TU CARRITO ESTÁ VACÍO</h3><p>Encuentra tu próximo power-up en el catálogo.</p><button class="btn btn-primary" id="back-to-catalog">EXPLORAR JUEGOS</button></div>`;
      $('#cart-checkout').hidden = true;
      return;
    }
    itemsEl.innerHTML = cart.map(item => {
      const product = productById(item.productId); const pack = packageByIds(item.productId,item.packageId);
      if(!product || !pack) return '';
      const line = discountedPrice(pack.price);
      return `<article class="cart-item" data-cart-key="${safeText(item.key)}">
        <div class="cart-item-art" data-game="${safeText(product.name)}"><img src="${safeText(product.imageUrl)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.onerror=null;this.hidden=true;this.parentElement.classList.add('image-fallback')"></div>
        <div><h4>${safeText(product.name)}</h4><p>${safeText(pack.name)}</p><div class="cart-item-controls"><button class="qty-btn" data-qty="-1" aria-label="Restar">−</button><span class="qty-num">${item.qty}</span><button class="qty-btn" data-qty="1" aria-label="Sumar">＋</button><button class="remove-item" data-remove="true">ELIMINAR</button></div></div>
        <div class="cart-item-price">${line === null ? 'Consultar' : money(line * item.qty)}</div>
      </article>`;
    }).join('');
    $('#cart-checkout').hidden = false;
    $('#subtotal-count').textContent = `${count} ${count === 1 ? 'unidad' : 'unidades'}`;
    const hasUnknown = cart.some(item => {const p=packageByIds(item.productId,item.packageId); return !p || discountedPrice(p.price) === null;});
    const knownTotal = cart.reduce((sum,item) => {const p=packageByIds(item.productId,item.packageId); const price=p ? discountedPrice(p.price) : null; return sum + (price === null ? 0 : price * item.qty);},0);
    $('#cart-total').textContent = hasUnknown ? (knownTotal > 0 ? `${money(knownTotal)} + por confirmar` : 'Por confirmar') : money(knownTotal);
  }
  function openCart(){
    $('#cart-drawer').classList.add('open'); $('#drawer-backdrop').classList.add('show');
    $('#cart-drawer').setAttribute('aria-hidden','false'); document.body.classList.add('drawer-open');
    $('#close-cart').focus();
  }
  function closeCart(){
    $('#cart-drawer').classList.remove('open'); $('#drawer-backdrop').classList.remove('show');
    $('#cart-drawer').setAttribute('aria-hidden','true'); document.body.classList.remove('drawer-open');
  }
  function sendWhatsApp(){
    if(cart.length === 0) return;
    const customerName = $('#customer-name').value.trim();
    const playerData = $('#player-data').value.trim();
    const notes = $('#order-notes').value.trim();
    let knownTotal = 0; let hasUnknown = false;
    const lines = cart.map((item,index) => {
      const product = productById(item.productId); const pack = packageByIds(item.productId,item.packageId);
      if(!product || !pack) return '';
      const price = discountedPrice(pack.price);
      if(price === null) hasUnknown = true; else knownTotal += price * item.qty;
      const priceText = price === null ? 'precio por confirmar' : `${money(price)} c/u · ${money(price * item.qty)} subtotal`;
      return `${index+1}. ${product.name} — ${pack.name}\n   Cantidad: ${item.qty}\n   ${priceText}`;
    }).filter(Boolean);
    const message = [
      `🎮 *NUEVO PEDIDO — ${KAOX_CONFIG.storeName}*`,
      'Hola, quiero consultar disponibilidad y realizar este pedido:',
      '', ...lines, '',
      `*Unidades:* ${cartQuantity()}`,
      `*Total estimado:* ${hasUnknown ? (knownTotal > 0 ? `${money(knownTotal)} + productos por cotizar` : 'Por confirmar por WhatsApp') : money(knownTotal)}`,
      `*Promoción aplicada:* ${KAOX_CONFIG.discountPercent}% sobre precios configurados`,
      '',
      customerName ? `*Nombre:* ${customerName}` : '',
      playerData ? `*ID / usuario del juego:* ${playerData}` : '',
      notes ? `*Notas:* ${notes}` : '',
      '', 'Por favor, confirmen el precio final, la disponibilidad y las instrucciones para continuar. ¡Gracias!'
    ].filter(Boolean).join('\n');
    const url = `https://wa.me/${KAOX_CONFIG.whatsapp}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  // Scroll reveals for static and dynamically rendered catalog cards.
  let revealObserver = null;
  function observeRevealElements(scope = document){
    if(!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches){
      scope.querySelectorAll('.reveal').forEach(node => node.classList.add('is-visible'));
      return;
    }
    if(!revealObserver){
      revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if(entry.isIntersecting){ entry.target.classList.add('is-visible'); revealObserver.unobserve(entry.target); }
        });
      }, {threshold:.12, rootMargin:'0px 0px -35px 0px'});
    }
    scope.querySelectorAll('.reveal:not(.is-visible)').forEach(node => revealObserver.observe(node));
  }

  // Custom pointer: enabled only on desktop devices with a real mouse.
  function initCustomCursor(){
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(!finePointer || reducedMotion) return;
    const ring = $('#cursor-ring'), dot = $('#cursor-dot'), glow = $('#cursor-glow');
    if(!ring || !dot || !glow) return;
    document.body.classList.add('custom-cursor-enabled');
    let lastTrail = 0;
    let ringX = window.innerWidth / 2, ringY = window.innerHeight / 2;
    let targetX = ringX, targetY = ringY;
    const place = (node, x, y) => { node.style.transform = `translate3d(${x}px,${y}px,0)`; };
    const animateRing = () => {
      ringX += (targetX - ringX) * .22;
      ringY += (targetY - ringY) * .22;
      place(ring, ringX, ringY);
      requestAnimationFrame(animateRing);
    };
    requestAnimationFrame(animateRing);
    document.addEventListener('pointermove', event => {
      targetX = event.clientX; targetY = event.clientY;
      place(dot, targetX, targetY); place(glow, targetX, targetY);
      const now = performance.now();
      if(now - lastTrail > 58){
        lastTrail = now;
        const trail = document.createElement('i');
        trail.className = 'cursor-trail';
        trail.style.left = `${targetX - 2}px`;
        trail.style.top = `${targetY - 2}px`;
        document.body.appendChild(trail);
        trail.addEventListener('animationend', () => trail.remove(), {once:true});
      }
    }, {passive:true});
    document.addEventListener('pointerover', event => {
      if(event.target.closest('a,button,select,summary,.game-card,[role="button"]')) ring.classList.add('is-hovering');
    });
    document.addEventListener('pointerout', event => {
      if(event.target.closest('a,button,select,summary,.game-card,[role="button"]')) ring.classList.remove('is-hovering');
    });
    document.addEventListener('pointerdown', () => ring.classList.add('is-clicking'));
    document.addEventListener('pointerup', () => ring.classList.remove('is-clicking'));
  }

  // Lightweight 3D tilt on game cards. Disabled for touch screens.
  function initCardTilt(){
    if(!window.matchMedia('(hover: hover) and (pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const grid = $('#games-grid');
    grid.addEventListener('pointermove', event => {
      const card = event.target.closest('.game-card');
      if(!card) return;
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      const rotateY = (x - .5) * 7;
      const rotateX = (.5 - y) * 7;
      card.style.setProperty('--shine-x', `${x * 100}%`);
      card.style.setProperty('--shine-y', `${y * 100}%`);
      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
    });
    grid.addEventListener('pointerleave', event => {
      const card = event.target.closest('.game-card');
      if(card) card.style.transform = '';
    }, true);
  }

  // Catalog controls
  $('#filter-row').addEventListener('click', event => {
    const button = event.target.closest('[data-filter]'); if(!button) return;
    activeFilter = button.dataset.filter;
    $$('.filter-chip').forEach(chip => chip.classList.toggle('active', chip === button));
    renderProducts();
  });
  $('#game-search').addEventListener('input', renderProducts);
  $('#sort-select').addEventListener('change', renderProducts);
  $('#clear-search').addEventListener('click', () => {$('#game-search').value=''; activeFilter='Todos'; $$('.filter-chip').forEach((chip,i)=>chip.classList.toggle('active',i===0)); renderProducts();});
  $('#games-grid').addEventListener('click', event => {const button=event.target.closest('[data-open-product]'); if(button) openProduct(button.dataset.openProduct);});
  $('#package-select').addEventListener('change', updateModalPrice);
  $('#modal-add').addEventListener('click', () => {if(activeProductId){addToCart(activeProductId,$('#package-select').value); closeProduct(); openCart();}});
  $('#close-modal').addEventListener('click', closeProduct);
  $('#modal-backdrop').addEventListener('click', closeProduct);

  // Cart drawer and item actions
  $('#open-cart').addEventListener('click', openCart);
  $('#hero-cart').addEventListener('click', openCart);
  $('#close-cart').addEventListener('click', closeCart);
  $('#drawer-backdrop').addEventListener('click', closeCart);
  $('#cart-items').addEventListener('click', event => {
    if(event.target.id === 'back-to-catalog'){closeCart();$('#catalogo').scrollIntoView({behavior:'smooth'});return;}
    const row = event.target.closest('[data-cart-key]'); if(!row) return;
    const item = cart.find(entry => entry.key === row.dataset.cartKey); if(!item) return;
    if(event.target.closest('[data-remove]')) cart = cart.filter(entry => entry.key !== item.key);
    else {const change = Number(event.target.closest('[data-qty]')?.dataset.qty || 0); if(change) item.qty = Math.max(1,Math.min(99,item.qty+change));}
    saveCart(); renderCart();
  });
  $('#send-whatsapp').addEventListener('click', sendWhatsApp);

  // Mobile menu, keyboard shortcuts, escape key
  $('#mobile-menu-btn').addEventListener('click', () => {
    const nav = $('#mobile-nav'); const open = nav.classList.toggle('open');
    $('#mobile-menu-btn').setAttribute('aria-expanded', String(open));
    $('#mobile-menu-btn').textContent = open ? '×' : '☰';
  });
  $$('#mobile-nav a').forEach(link => link.addEventListener('click', () => {$('#mobile-nav').classList.remove('open');$('#mobile-menu-btn').setAttribute('aria-expanded','false');$('#mobile-menu-btn').textContent='☰';}));
  document.addEventListener('keydown', event => {
    if((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k'){event.preventDefault();$('#game-search').focus();$('#catalogo').scrollIntoView({behavior:'smooth'});}
    if(event.key === 'Escape'){closeCart();closeProduct();$('#mobile-nav').classList.remove('open');}
  });

  $('#current-year').textContent = new Date().getFullYear();
  document.querySelectorAll('.section-heading,.steps-grid .step-card,.promo-band,.faq-list details,.catalog-tools,.filter-row').forEach(node => node.classList.add('reveal'));
  document.body.classList.add('motion-ready');
  renderProducts(); renderCart();
  observeRevealElements(document);
  initCustomCursor();
  initCardTilt();
})();
