// Cyvanta starter JS: dynamic posts, products, cart, and UI interactions.
// NOTE: This is a frontend-only prototype. Integrate server-side/payment providers for production.

document.addEventListener('DOMContentLoaded', () => {
  // Sample data: replace with your real posts/products or fetch from an API/markdown files
  const posts = [
    { id:1, title:"How to Secure a Small Network", excerpt:"Step-by-step hardening for small business networks.", date:"2025-06-05" },
    { id:2, title:"Threat Hunting with Open Tools", excerpt:"Practical hunting pipelines using free tools.", date:"2025-05-20" },
    { id:3, title:"Supply Chain Security Essentials", excerpt:"Design choices to reduce risk in your software supply chain.", date:"2025-04-12" }
  ];

  const products = [
    { id: 'book-1', title:"Practical Pentesting (eBook)", price:29.99, img:"https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=800&auto=format&fit=crop&s=5e6b4b2b9b0b6ec8" },
    { id: 'tool-1', title:"Recon Toolkit (License)", price:49.00, img:"https://images.unsplash.com/photo-1518779578993-ec3579fee39f?q=80&w=800&auto=format&fit=crop&s=9d2e9f6d5e3a6f62" },
    { id: 'bundle-1', title:"Starter Bundle (Book + Tool)", price:69.00, img:"https://images.unsplash.com/photo-1517976487492-5750f3195933?q=80&w=800&auto=format&fit=crop&s=7c7c1ff1b9f7b1a6" }
  ];

  // Render posts and products
  const postsContainer = document.getElementById('posts');
  posts.forEach(p => {
    const el = document.createElement('article');
    el.className = 'glass card';
    el.innerHTML = `<h3>${escapeHtml(p.title)}</h3>
                    <div class="meta">${p.date}</div>
                    <p>${escapeHtml(p.excerpt)}</p>
                    <div><a class="btn btn-outline" href="#">Read</a></div>`;
    postsContainer.appendChild(el);
  });

  const productsContainer = document.getElementById('products-list');
  products.forEach(prod => {
    const el = document.createElement('div');
    el.className = 'glass product-card';
    el.innerHTML = `
      <img src="${prod.img}" alt="${escapeHtml(prod.title)}">
      <div>
        <h4>${escapeHtml(prod.title)}</h4>
        <div class="price">$${prod.price.toFixed(2)}</div>
        <p class="meta">Digital download - delivered after purchase</p>
        <div class="actions">
          <button class="btn btn-primary add-to-cart" data-id="${prod.id}">Add to cart</button>
          <button class="btn btn-ghost" onclick="alert('Details coming soon')">Details</button>
        </div>
      </div>`;
    productsContainer.appendChild(el);
  });

  // Cart management (simple, client-side, persisted to localStorage)
  const CART_KEY = 'cyvanta_cart_v1';
  let cart = loadCart();

  updateCartUI();

  // Event delegation for add-to-cart
  document.body.addEventListener('click', (e) => {
    if (e.target.matches('.add-to-cart')) {
      const id = e.target.getAttribute('data-id');
      const prod = products.find(p => p.id === id);
      addToCart(prod);
    }
  });

  // Cart drawer toggle
  const cartToggle = document.getElementById('cart-toggle');
  const cartDrawer = document.getElementById('cart-drawer');
  const cartClose = document.getElementById('cart-close');
  cartToggle.addEventListener('click', () => { openCart(); });
  cartClose.addEventListener('click', () => { closeCart(); });

  // Checkout placeholder
  const checkoutBtn = document.getElementById('checkout-btn');
  checkoutBtn.addEventListener('click', () => {
    if (cart.items.length === 0) {
      alert('Your cart is empty.');
      return;
    }
    // Replace this with Stripe/PayPal checkout server flow.
    // For production:
    // 1) Create a server endpoint that creates a Stripe Checkout Session with your product IDs and prices.
    // 2) Redirect to the session URL returned by your server.
    // See: https://stripe.com/docs/payments/checkout
    alert('Checkout is a placeholder in this prototype. Integrate Stripe/PayPal server-side for real purchases.');
  });

  // Newsletter form (placeholder)
  document.getElementById('newsletter-form').addEventListener('submit', (ev) => {
    ev.preventDefault();
    const email = document.getElementById('email').value;
    // Hook this to Mailchimp/ConvertKit/Your CMS via an API or form action.
    alert('Thanks! ' + email + ' added to the list (placeholder).');
    ev.target.reset();
  });

  // Nav toggle for mobile
  const navToggle = document.getElementById('nav-toggle');
  const mainNav = document.getElementById('main-nav');
  navToggle.addEventListener('click', () => {
    const expanded = mainNav.style.display === 'flex';
    mainNav.style.display = expanded ? 'none' : 'flex';
  });

  // set year
  document.getElementById('year').textContent = new Date().getFullYear();

  // Helper functions
  function addToCart(product){
    const existing = cart.items.find(i => i.id === product.id);
    if (existing) existing.qty++;
    else cart.items.push({ id: product.id, title: product.title, price: product.price, img: product.img, qty:1 });
    saveCart();
    updateCartUI();
    openCart();
  }

  function removeFromCart(productId){
    cart.items = cart.items.filter(i => i.id !== productId);
    saveCart();
    updateCartUI();
  }

  function setQty(productId, qty){
    const item = cart.items.find(i => i.id === productId);
    if (!item) return;
    item.qty = Math.max(1, qty);
    saveCart();
    updateCartUI();
  }

  function updateCartUI(){
    const ct = cart.items.reduce((s,i) => s + i.qty, 0);
    document.getElementById('cart-count').textContent = ct;
    const total = cart.items.reduce((s,i) => s + i.qty*i.price, 0);
    document.getElementById('cart-total').textContent = total.toFixed(2);

    const container = document.getElementById('cart-items');
    container.innerHTML = '';
    if (cart.items.length === 0) {
      container.innerHTML = '<div class="meta">Your cart is empty.</div>';
      return;
    }
    cart.items.forEach(i => {
      const el = document.createElement('div');
      el.className = 'cart-item';
      el.innerHTML = `
        <img src="${i.img}" alt="${escapeHtml(i.title)}">
        <div style="flex:1">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <strong>${escapeHtml(i.title)}</strong>
            <button class="btn btn-ghost remove" data-id="${i.id}" aria-label="Remove">Remove</button>
          </div>
          <div class="meta">$${i.price.toFixed(2)} each</div>
          <div style="margin-top:0.5rem;display:flex;gap:0.5rem;align-items:center">
            <input type="number" min="1" value="${i.qty}" data-id="${i.id}" class="qty-input" style="width:64px;padding:6px;border-radius:8px;border:1px solid rgba(255,255,255,0.04);background:transparent;color:inherit">
            <div style="flex:1;text-align:right;font-weight:700;color:var(--yellow)">$${(i.price * i.qty).toFixed(2)}</div>
          </div>
        </div>
      `;
      container.appendChild(el);
    });

    // attach remove & qty listeners
    container.querySelectorAll('.remove').forEach(btn => {
      btn.addEventListener('click', () => removeFromCart(btn.getAttribute('data-id')));
    });
    container.querySelectorAll('.qty-input').forEach(inp => {
      inp.addEventListener('change', () => {
        const id = inp.getAttribute('data-id');
        const qty = parseInt(inp.value) || 1;
        setQty(id, qty);
      });
    });
  }

  function openCart(){
    cartDrawer.classList.add('open');
    cartDrawer.setAttribute('aria-hidden','false');
  }
  function closeCart(){
    cartDrawer.classList.remove('open');
    cartDrawer.setAttribute('aria-hidden','true');
  }

  function saveCart(){
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }
  function loadCart(){
    try{
      const data = JSON.parse(localStorage.getItem(CART_KEY));
      if (data && Array.isArray(data.items)) return data;
    }catch(e){}
    return { items: [] };
  }

  // Basic HTML escaping for injected content
  function escapeHtml(str){
    return (''+str).replace(/[&<>"']/g, (s) => {
      const map = {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'};
      return map[s];
    });
  }

});