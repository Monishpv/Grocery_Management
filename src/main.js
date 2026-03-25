import './styles.css';

const categories = [
  { name: 'Fresh Vegetables', icon: '🥬', focus: '120+ farms connected' },
  { name: 'Fruits', icon: '🍊', focus: '25 min restock' },
  { name: 'Dairy & Bakery', icon: '🥛', focus: 'Cold-chain monitored' },
  { name: 'Snacks Store', icon: '🥨', focus: 'Trending right now' },
  { name: 'Beverages', icon: '🧃', focus: 'Realtime batch updates' },
  { name: 'Household Care', icon: '🧴', focus: 'Low-stock alerts' },
];

const highlights = [
  '10-minute dashboard refresh',
  'Live inventory sync',
  'Smart delivery slotting',
  'Vendor performance analytics',
];

const products = [
  {
    name: 'Premium Banana Robusta',
    unit: '1 kg',
    price: 52,
    oldPrice: 68,
    rating: 4.8,
    tag: 'Best Seller',
    color: 'linear-gradient(135deg, #fee08b, #f6b93b)',
  },
  {
    name: 'Farm Fresh Tomato',
    unit: '500 g',
    price: 24,
    oldPrice: 30,
    rating: 4.6,
    tag: 'Flash Deal',
    color: 'linear-gradient(135deg, #ff9a9e, #ff6b6b)',
  },
  {
    name: 'Organic Whole Milk',
    unit: '1 litre',
    price: 38,
    oldPrice: 45,
    rating: 4.9,
    tag: 'Cold Storage',
    color: 'linear-gradient(135deg, #dff9fb, #7ed6df)',
  },
  {
    name: 'Aashirvaad Atta',
    unit: '5 kg',
    price: 289,
    oldPrice: 330,
    rating: 4.7,
    tag: 'Top Rated',
    color: 'linear-gradient(135deg, #f6e58d, #ffbe76)',
  },
  {
    name: 'Cold Pressed Juice',
    unit: '750 ml',
    price: 119,
    oldPrice: 149,
    rating: 4.5,
    tag: 'New Arrival',
    color: 'linear-gradient(135deg, #c7ecee, #badc58)',
  },
  {
    name: 'Dishwash Liquid',
    unit: '2 litres',
    price: 185,
    oldPrice: 220,
    rating: 4.4,
    tag: 'Home Care',
    color: 'linear-gradient(135deg, #e0c3fc, #8ec5fc)',
  },
];

const initialMetrics = [
  { label: 'Orders processed today', value: 1842, suffix: '+', delta: [5, 18] },
  { label: 'Active delivery partners', value: 126, suffix: '', delta: [1, 4] },
  { label: 'Warehouse fill rate', value: 96, suffix: '%', delta: [-1, 1] },
  { label: 'Live customer sessions', value: 412, suffix: '', delta: [6, 22] },
];

const feedTemplates = [
  'New order confirmed for {{item}} in {{zone}}.',
  'Inventory auto-restocked for {{item}}.',
  'Delivery slot assigned in {{zone}} hub.',
  'Vendor update received for {{item}}.',
  'High demand detected for {{item}} in {{zone}}.',
];

const items = ['Banana', 'Tomato', 'Milk', 'Atta', 'Orange Juice', 'Dishwash'];
const zones = ['Koramangala', 'Indiranagar', 'Whitefield', 'HSR Layout', 'Jayanagar'];

const app = document.querySelector('#app');

app.innerHTML = `
  <div class="shell">
    <header class="topbar">
      <div class="brand-block">
        <div class="brand-mark">F</div>
        <div>
          <p class="eyebrow">Realtime grocery commerce</p>
          <h1>FreshBasket Live</h1>
        </div>
      </div>
      <label class="search-bar">
        <span>🔍</span>
        <input type="text" placeholder="Search for atta, fruits, dairy, snacks..." />
      </label>
      <div class="topbar-actions">
        <button class="pill-button">Login</button>
        <button class="cart-button">🛒 Cart <span id="cartCount">3</span></button>
      </div>
    </header>

    <main>
      <section class="hero-card">
        <div class="hero-copy">
          <span class="status-chip online">● Platform live</span>
          <h2>BigBasket-inspired grocery management website with live operations.</h2>
          <p>
            Monitor inventory, showcase product deals, manage orders, and simulate a real-time
            shopping experience in one fast, modern interface.
          </p>
          <div class="hero-actions">
            <button class="primary-button">Start shopping</button>
            <button class="secondary-button">View dashboard</button>
          </div>
          <div class="highlight-row">
            ${highlights.map((item) => `<span>${item}</span>`).join('')}
          </div>
        </div>
        <div class="hero-panel">
          <div class="mini-card live-clock">
            <p>Current server time</p>
            <strong id="liveClock">--:--:--</strong>
            <span id="liveDate">Loading date...</span>
          </div>
          <div class="mini-card gradient">
            <p>Delivery promise</p>
            <strong>10 mins - 45 mins</strong>
            <span>Optimized by route intelligence</span>
          </div>
          <div class="mini-card">
            <p>Realtime order queue</p>
            <strong id="queueValue">128</strong>
            <span>Autobalanced across 5 zones</span>
          </div>
        </div>
      </section>

      <section class="section-block">
        <div class="section-heading">
          <div>
            <p class="eyebrow">Shop by category</p>
            <h3>Popular grocery aisles</h3>
          </div>
          <a href="#">See all</a>
        </div>
        <div class="category-grid">
          ${categories
            .map(
              (category) => `
                <article class="category-card">
                  <div class="category-icon">${category.icon}</div>
                  <h4>${category.name}</h4>
                  <p>${category.focus}</p>
                </article>
              `,
            )
            .join('')}
        </div>
      </section>

      <section class="section-block promo-layout">
        <div class="promo-banner">
          <p class="eyebrow">Fresh deals every minute</p>
          <h3>Save up to 40% on daily essentials.</h3>
          <p>
            Designed as a ready-to-run clone-inspired landing page with polished cards, live data,
            and storefront interactions.
          </p>
        </div>
        <div class="stats-grid" id="statsGrid"></div>
      </section>

      <section class="section-block">
        <div class="section-heading">
          <div>
            <p class="eyebrow">Best sellers</p>
            <h3>Trending products</h3>
          </div>
          <a href="#">Refresh deals</a>
        </div>
        <div class="product-grid">
          ${products
            .map(
              (product, index) => `
                <article class="product-card">
                  <div class="product-visual" style="background:${product.color}">
                    <span>${product.tag}</span>
                  </div>
                  <div class="product-body">
                    <div>
                      <h4>${product.name}</h4>
                      <p>${product.unit}</p>
                    </div>
                    <div class="price-row">
                      <strong>₹${product.price}</strong>
                      <span>₹${product.oldPrice}</span>
                    </div>
                    <div class="card-footer">
                      <small>⭐ ${product.rating}</small>
                      <button class="add-button" data-index="${index}">Add</button>
                    </div>
                  </div>
                </article>
              `,
            )
            .join('')}
        </div>
      </section>

      <section class="section-block realtime-layout">
        <div class="live-feed-card">
          <div class="section-heading slim">
            <div>
              <p class="eyebrow">Realtime updates</p>
              <h3>Operations feed</h3>
            </div>
            <span class="status-chip">Auto-refresh</span>
          </div>
          <div id="liveFeed" class="live-feed"></div>
        </div>
        <aside class="management-card">
          <div class="section-heading slim">
            <div>
              <p class="eyebrow">Management panel</p>
              <h3>Control tower</h3>
            </div>
          </div>
          <div class="inventory-list" id="inventoryList"></div>
          <div class="slot-card">
            <p>Next express slot</p>
            <strong id="slotTime">6:30 PM - 7:00 PM</strong>
            <span>92 riders available now</span>
          </div>
        </aside>
      </section>
    </main>
  </div>
`;

const state = {
  cartCount: 3,
  queue: 128,
  metrics: initialMetrics.map((metric) => ({ ...metric })),
  inventory: products.map((product, index) => ({
    name: product.name,
    stock: 40 + index * 11,
    velocity: ['Stable', 'High', 'Medium'][index % 3],
  })),
};

const statsGrid = document.querySelector('#statsGrid');
const liveFeed = document.querySelector('#liveFeed');
const inventoryList = document.querySelector('#inventoryList');
const cartCount = document.querySelector('#cartCount');
const queueValue = document.querySelector('#queueValue');
const slotTime = document.querySelector('#slotTime');

const slotOptions = [
  '6:30 PM - 7:00 PM',
  '7:00 PM - 7:30 PM',
  '7:30 PM - 8:00 PM',
  '8:00 PM - 8:30 PM',
];

function renderMetrics() {
  statsGrid.innerHTML = state.metrics
    .map(
      (metric) => `
        <article class="stat-card">
          <p>${metric.label}</p>
          <strong>${metric.value}${metric.suffix}</strong>
        </article>
      `,
    )
    .join('');
}

function renderInventory() {
  inventoryList.innerHTML = state.inventory
    .map(
      (item) => `
        <div class="inventory-item">
          <div>
            <strong>${item.name}</strong>
            <p>${item.velocity} demand</p>
          </div>
          <span>${item.stock} units</span>
        </div>
      `,
    )
    .join('');
}

function pushFeedMessage(message) {
  const entry = document.createElement('div');
  entry.className = 'feed-item';
  entry.innerHTML = `<strong>Live</strong><p>${message}</p><span>${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</span>`;
  liveFeed.prepend(entry);

  while (liveFeed.children.length > 6) {
    liveFeed.removeChild(liveFeed.lastElementChild);
  }
}

function randomFeedMessage() {
  const template = feedTemplates[Math.floor(Math.random() * feedTemplates.length)];
  return template
    .replace('{{item}}', items[Math.floor(Math.random() * items.length)])
    .replace('{{zone}}', zones[Math.floor(Math.random() * zones.length)]);
}

function updateClock() {
  const now = new Date();
  document.querySelector('#liveClock').textContent = now.toLocaleTimeString();
  document.querySelector('#liveDate').textContent = now.toLocaleDateString(undefined, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function updateRealtimeState() {
  state.queue += Math.floor(Math.random() * 7) - 2;
  state.queue = Math.max(96, state.queue);
  queueValue.textContent = state.queue;

  state.metrics = state.metrics.map((metric) => {
    const [minDelta, maxDelta] = metric.delta;
    const change = Math.floor(Math.random() * (maxDelta - minDelta + 1)) + minDelta;
    const nextValue = metric.label === 'Warehouse fill rate'
      ? Math.max(88, Math.min(99, metric.value + change))
      : Math.max(1, metric.value + change);
    return { ...metric, value: nextValue };
  });

  state.inventory = state.inventory.map((item) => ({
    ...item,
    stock: Math.max(12, item.stock + Math.floor(Math.random() * 9) - 4),
  }));

  slotTime.textContent = slotOptions[Math.floor(Math.random() * slotOptions.length)];

  renderMetrics();
  renderInventory();
  pushFeedMessage(randomFeedMessage());
}

renderMetrics();
renderInventory();
updateClock();
pushFeedMessage('Platform initialized. Realtime grocery dashboard is running.');
pushFeedMessage(randomFeedMessage());
pushFeedMessage(randomFeedMessage());

setInterval(updateClock, 1000);
setInterval(updateRealtimeState, 3500);

document.querySelectorAll('.add-button').forEach((button) => {
  button.addEventListener('click', () => {
    state.cartCount += 1;
    cartCount.textContent = state.cartCount;
    pushFeedMessage('Customer cart updated successfully.');
  });
});
