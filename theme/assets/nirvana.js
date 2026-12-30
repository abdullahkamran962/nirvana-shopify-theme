/* NIRVANA theme scripts */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = (window.Shopify && Shopify.routes && Shopify.routes.root) || '/';

  // Mobile menu
  const toggle = $('[data-menu-toggle]');
  const menu = $('[data-menu]');
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const open = menu.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open);
      document.body.style.overflow = open ? 'hidden' : '';
    });
  }

  // Toast
  const toast = $('#cart-toast');
  let toastTimer;
  const say = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-on'), 2600);
  };

  const refreshCount = async () => {
    try {
      const cart = await (await fetch(root + 'cart.js')).json();
      $$('[data-cart-count]').forEach((el) => (el.textContent = cart.item_count));
    } catch (e) { /* ignore */ }
  };

  // Ajax add to cart (product cards + product page)
  document.addEventListener('submit', async (e) => {
    const form = e.target;
    if (!form.matches('.js-add, [data-product-form]')) return;
    if (e.submitter && e.submitter.name === 'checkout') return;
    e.preventDefault();
    const btn = form.querySelector('[type=submit]');
    if (btn) btn.disabled = true;
    try {
      const res = await fetch(root + 'cart/add.js', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.description || 'Could not add to cart');
      say(`${data.product_title || 'Item'} added to cart`);
      refreshCount();
    } catch (err) {
      say(err.message);
    } finally {
      if (btn) btn.disabled = false;
    }
  });

  // Variant picker on product page
  const pform = $('[data-product-form]');
  if (pform) {
    const variants = JSON.parse(($('[data-variants]', pform) || {}).textContent || '[]');
    const money = (cents) => {
      const fmt = (window.Shopify && Shopify.currency && Shopify.currency.active) || 'USD';
      return new Intl.NumberFormat(document.documentElement.lang || 'en', { style: 'currency', currency: fmt }).format(cents / 100);
    };
    pform.addEventListener('change', (e) => {
      if (!e.target.matches('[data-option]')) return;
      const chosen = $$('fieldset.opt', pform).map((fs) => (fs.querySelector('input:checked') || {}).value);
      const v = variants.find((x) => x.options.every((o, i) => o === chosen[i]));
      const add = $('[data-add]', pform);
      if (!v) { add.disabled = true; add.textContent = 'Unavailable'; return; }
      $('[data-variant-id]', pform).value = v.id;
      add.disabled = !v.available;
      add.textContent = v.available ? 'Add to cart' : 'Sold out';
      $('[data-price]').textContent = money(v.price);
      const cmp = $('[data-compare]');
      if (cmp) { cmp.hidden = !(v.compare_at_price > v.price); cmp.textContent = money(v.compare_at_price || 0); }
      if (v.featured_image) {
        const img = $('[data-main-img] img');
        if (img) { img.srcset = ''; img.src = v.featured_image.src; }
      }
      const url = new URL(location.href);
      url.searchParams.set('variant', v.id);
      history.replaceState(null, '', url);
    });
  }

  // Gallery thumbs
  $$('[data-thumb]').forEach((b) => b.addEventListener('click', () => {
    const img = $('[data-main-img] img');
    if (img) { img.srcset = ''; img.src = b.dataset.thumb; }
  }));

  // Collection sorting
  const sort = $('[data-sort]');
  if (sort) sort.addEventListener('change', () => {
    const url = new URL(location.href);
    url.searchParams.set('sort_by', sort.value);
    url.searchParams.delete('page');
    location.href = url;
  });

  // Countdown
  $$('[data-countdown]').forEach((el) => {
    const end = new Date(el.dataset.countdown).getTime();
    if (isNaN(end)) return;
    const pad = (n) => String(n).padStart(2, '0');
    const tick = () => {
      let t = Math.max(0, Math.floor((end - Date.now()) / 1000));
      const d = Math.floor(t / 86400); t -= d * 86400;
      const h = Math.floor(t / 3600); t -= h * 3600;
      const m = Math.floor(t / 60); const s = t - m * 60;
      $('[data-d]', el).textContent = pad(d);
      $('[data-h]', el).textContent = pad(h);
      $('[data-m]', el).textContent = pad(m);
      $('[data-s]', el).textContent = pad(s);
    };
    tick();
    setInterval(tick, 1000);
  });

  // Password recover toggle on login page
  $$('[data-recover-toggle]').forEach((b) => b.addEventListener('click', () => {
    $('[data-recover]').hidden = !$('[data-recover]').hidden;
    $('[data-login]').hidden = !$('[data-login]').hidden;
  }));
  if (location.hash === '#recover' && $('[data-recover]')) {
    $('[data-recover]').hidden = false;
    $('[data-login]').hidden = true;
  }
})();
