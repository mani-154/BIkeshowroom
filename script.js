/* ══════════════════════════════════════
   SUPERBIKES SHOWROOM — script.js
══════════════════════════════════════ */

// ─── BIKE DATA ───
const bikes = [
  { id:1,  name:"Royal Enfield GT 650",    spec:"649cc | 47 HP | Classic Café Racer",       category:"cafe",       price:350000,  tag:"Popular",
    img:"https://images.carandbike.com/cms/Royal_Enfield_Continental_GT_650_5_31ed8683a6.jpg",
    specs:[{val:"649cc",key:"Engine"},{val:"47 HP",key:"Power"},{val:"52 Nm",key:"Torque"},{val:"198 kg",key:"Weight"},{val:"160 km/h",key:"Top Speed"},{val:"2 cyl",key:"Cylinders"}],
    features:["Dual Channel ABS","Slip & Assist Clutch","Tripper Navigation","Retro Styling","LED Lights","USB Charging"],
    desc:"The Continental GT 650 is Royal Enfield's flagship café racer, blending classic British styling with modern performance." },

  { id:2,  name:"BMW S1000RR",             spec:"999cc | 205 HP | Super Sport Beast",        category:"supersport", price:2050000, tag:"Beast",
    img:"https://www.bmw-motorrad.in/content/dam/bmwmotorradnsc/common/images/models/sport/s1000rr/2018/multigallery/1_desktop_1920x1080_s1000rr.jpg.asset.1540217395089.jpg",
    specs:[{val:"999cc",key:"Engine"},{val:"205 HP",key:"Power"},{val:"113 Nm",key:"Torque"},{val:"197 kg",key:"Weight"},{val:"300 km/h",key:"Top Speed"},{val:"4 cyl",key:"Cylinders"}],
    features:["Dynamic Traction Control","Launch Control","Cornering ABS","Race Mode","HP Quickshifter+","LED DRL"],
    desc:"The BMW S1000RR is a superbike built for the track. Its inline-four delivers earth-shattering power with precise electronics." },

  { id:3,  name:"Kawasaki ZX-10R",         spec:"998cc | 203 HP | Track Machine",            category:"supersport", price:1550000, tag:"Track",
    img:"https://www.bossrides.in/wp-content/uploads/2023/03/kawasaki-ninja-zx10r-1-min-scaled-1.jpg",
    specs:[{val:"998cc",key:"Engine"},{val:"203 HP",key:"Power"},{val:"114.9 Nm",key:"Torque"},{val:"207 kg",key:"Weight"},{val:"299 km/h",key:"Top Speed"},{val:"4 cyl",key:"Cylinders"}],
    features:["KTRC Traction Control","KIBS ABS","Öhlins Suspension","Launch Control","Quick Shifter","Power Modes"],
    desc:"Kawasaki's pinnacle of supersport engineering. Developed directly from World Superbike Championship technology." },

  { id:4,  name:"Ducati Panigale V4",      spec:"1103cc | 215 HP | Italian Superbike",       category:"supersport", price:2650000, tag:"Italian",
    img:"https://wallpaperaccess.com/full/5165292.jpg",
    specs:[{val:"1103cc",key:"Engine"},{val:"215 HP",key:"Power"},{val:"124 Nm",key:"Torque"},{val:"195 kg",key:"Weight"},{val:"305 km/h",key:"Top Speed"},{val:"V4",key:"Cylinders"}],
    features:["DTC EVO","DWC","DLQ","Cornering Lights","Öhlins EC Suspension","Self-healing Wings"],
    desc:"The Panigale V4 is Italian art in motion. A MotoGP-derived V4 engine in a package that defines superbike perfection." },

  { id:5,  name:"Suzuki Hayabusa",         spec:"1340cc | 190 HP | Speed King",              category:"supersport", price:1650000, tag:"Legend",
    img:"https://live.staticflickr.com/65535/52628604336_1646239c69_c.jpg",
    specs:[{val:"1340cc",key:"Engine"},{val:"190 HP",key:"Power"},{val:"150 Nm",key:"Torque"},{val:"264 kg",key:"Weight"},{val:"299 km/h",key:"Top Speed"},{val:"4 cyl",key:"Cylinders"}],
    features:["Bi-directional Quick Shifter","10-Level Traction Control","Cornering ABS","Launch Control","Cruise Control","IMU"],
    desc:"The iconic Hayabusa — a motorcycle that rewrote the rules of speed. Its aerodynamic design is as legendary as its performance." },

  { id:6,  name:"Yamaha R1",               spec:"998cc | 200 HP | Racing DNA",               category:"supersport", price:2000000, tag:"Racing",
    img:"https://iconicmotorbikeauctions.com/wp-content/uploads/2023/06/Yamaha-R1-50th-Anniversary-Front-Right-Featured.jpg",
    specs:[{val:"998cc",key:"Engine"},{val:"200 HP",key:"Power"},{val:"112.4 Nm",key:"Torque"},{val:"200 kg",key:"Weight"},{val:"299 km/h",key:"Top Speed"},{val:"4 cyl",key:"Cylinders"}],
    features:["YRC Ride Control","Slide Control","Launch Control","Traction Control","Lift Control","IMU 6-Axis"],
    desc:"The YZF-R1 carries MotoGP-spec crossplane crankshaft technology delivering a unique firing order and unmatched feel." },

  { id:7,  name:"Honda CBR1000RR-R",       spec:"1000cc | 214 HP | Fireblade Power",         category:"supersport", price:2350000, tag:"Fire",
    img:"https://tse4.mm.bing.net/th/id/OIP.ndB30_FNGKb6S_LCVqrIOgHaE8?pid=Api&P=0&h=180",
    specs:[{val:"1000cc",key:"Engine"},{val:"214 HP",key:"Power"},{val:"113 Nm",key:"Torque"},{val:"201 kg",key:"Weight"},{val:"299 km/h",key:"Top Speed"},{val:"4 cyl",key:"Cylinders"}],
    features:["SHOWA BFF Fork","Honda E-Clutch","9-Level TC","Cornering ABS","Wheelie Control","Launch Control"],
    desc:"The Fireblade SP inherits direct tech from Honda's MotoGP RC213V. An apex predator engineered for the track." },

  { id:8,  name:"Aprilia RSV4",            spec:"1099cc | 217 HP | Italian Racing Beast",    category:"supersport", price:2400000, tag:"Apex",
    img:"https://tse2.mm.bing.net/th/id/OIP.fQJwQ2jAnaDRkNfrQuK5YAHaFj?pid=Api&P=0&h=180",
    specs:[{val:"1099cc",key:"Engine"},{val:"217 HP",key:"Power"},{val:"125 Nm",key:"Torque"},{val:"202 kg",key:"Weight"},{val:"305 km/h",key:"Top Speed"},{val:"V4",key:"Cylinders"}],
    features:["APRC Suite","Cornering ABS","AEMS","Öhlins Steering Damper","Traction Control","Wheelie Control"],
    desc:"Born from Aprilia Racing's WSBK dominance, the RSV4 is a V4 masterpiece that pushes the limits of street-legal performance." },

  { id:9,  name:"KTM RC 390",             spec:"373cc | 43 HP | Lightweight Track Bike",    category:"sport",      price:320000,  tag:"Entry",
    img:"https://tse2.mm.bing.net/th/id/OIP.9_nPYboWkUgYP0YeeaEGtgHaE7?pid=Api&P=0&h=180",
    specs:[{val:"373cc",key:"Engine"},{val:"43 HP",key:"Power"},{val:"37 Nm",key:"Torque"},{val:"163 kg",key:"Weight"},{val:"179 km/h",key:"Top Speed"},{val:"1 cyl",key:"Cylinders"}],
    features:["Cornering ABS","Slipper Clutch","Track Mode","TFT Display","LED Lighting","USB-C Charging"],
    desc:"The RC 390 is KTM's entry-level full fairing sportbike, offering track-focused geometry with everyday usability." },

  { id:10, name:"KTM Duke 890",           spec:"889cc | 121 HP | Naked Street Fighter",    category:"naked",      price:980000,  tag:"Street",
    img:"https://tse3.mm.bing.net/th/id/OIP.HAWIyMT3rcPIuKMl6KfdnAHaE7?pid=Api&P=0&h=180",
    specs:[{val:"889cc",key:"Engine"},{val:"121 HP",key:"Power"},{val:"99 Nm",key:"Torque"},{val:"169 kg",key:"Weight"},{val:"240 km/h",key:"Top Speed"},{val:"2 cyl",key:"Cylinders"}],
    features:["Cornering ABS","MTC Traction Control","WP Apex Suspension","5\" TFT Display","Track Mode","Supermoto Mode"],
    desc:"The Duke 890 R is the purebred naked streetfighter from KTM — agile, aggressive, and completely uncompromising." },

  { id:11, name:"Triumph Daytona 675",    spec:"675cc | 128 HP | British Supersport",       category:"supersport", price:1100000, tag:"British",
    img:"https://i0.wp.com/www.bike-urious.com/wp-content/uploads/Triumph-Daytona-675-Front-Right-Featured.jpg?fit=1200%2C918&ssl=1",
    specs:[{val:"675cc",key:"Engine"},{val:"128 HP",key:"Power"},{val:"69 Nm",key:"Torque"},{val:"183 kg",key:"Weight"},{val:"270 km/h",key:"Top Speed"},{val:"3 cyl",key:"Cylinders"}],
    features:["Brembo Brakes","Showa BPF Fork","ABS","Race Mode","Quickshifter","Pirelli Supercorsa"],
    desc:"Triumph's triple-cylinder supersport legend — the inline-three's unique sound and character is unmatched in its class." },

  { id:12, name:"Triumph Speed Triple 1200", spec:"1160cc | 178 HP | Naked Performance",   category:"naked",      price:1800000, tag:"Triple",
    img:"https://tse4.mm.bing.net/th/id/OIP.g040z7p4V3M-H4KlQP8ckAHaEK?pid=Api&P=0&h=180",
    specs:[{val:"1160cc",key:"Engine"},{val:"178 HP",key:"Power"},{val:"125 Nm",key:"Torque"},{val:"198 kg",key:"Weight"},{val:"275 km/h",key:"Top Speed"},{val:"3 cyl",key:"Cylinders"}],
    features:["5 Riding Modes","Öhlins Semi-Active","Cornering ABS","Brembo Stylema","Quickshifter","Hill Hold"],
    desc:"The Speed Triple 1200 RS is the ultimate expression of Triumph's naked performance — savage power meets sophisticated electronics." },

  { id:13, name:"MV Agusta F4",           spec:"998cc | 195 HP | Italian Art Machine",      category:"supersport", price:3200000, tag:"Art",
    img:"https://cdn.motor1.com/images/mgl/6ZzB2G/s1/mv-agusta-f4-rc---front-right-angle-view.jpg",
    specs:[{val:"998cc",key:"Engine"},{val:"195 HP",key:"Power"},{val:"111 Nm",key:"Torque"},{val:"193 kg",key:"Weight"},{val:"305 km/h",key:"Top Speed"},{val:"4 cyl",key:"Cylinders"}],
    features:["MVICS 2.0","Öhlins TTX Suspension","Brembo M50","Carbon Fibre Parts","Quick Shift EAS 2.0","DTC"],
    desc:"The F4 is arguably the most beautiful motorcycle ever made. Designed by Massimo Tamburini — a rolling sculpture." },

  { id:14, name:"MV Agusta Brutale 1000", spec:"998cc | 208 HP | Hyper Naked Beast",        category:"naked",      price:3500000, tag:"Brute",
    img:"https://tse4.mm.bing.net/th/id/OIP.vjNPeFzIaL34pYT_-6h1VwHaE8?pid=Api&P=0&h=180",
    specs:[{val:"998cc",key:"Engine"},{val:"208 HP",key:"Power"},{val:"116.5 Nm",key:"Torque"},{val:"186 kg",key:"Weight"},{val:"302 km/h",key:"Top Speed"},{val:"4 cyl",key:"Cylinders"}],
    features:["MVICS 2.0","8 Riding Modes","Öhlins Smart EC 2.0","Brembo Stylema","EAS 2.0","Carbon Exhaust"],
    desc:"The most powerful production naked bike MV Agusta has ever made — 208 HP with the soul of pure Italian engineering." },

  { id:15, name:"Honda CB650R",           spec:"649cc | 95 HP | Neo Sports Café",           category:"cafe",       price:875000,  tag:"Neo",
    img:"https://tse3.mm.bing.net/th/id/OIP.5lzG3TKTF7tGpr4hkuzrFwHaE7?pid=Api&P=0&h=180",
    specs:[{val:"649cc",key:"Engine"},{val:"95 HP",key:"Power"},{val:"63 Nm",key:"Torque"},{val:"202 kg",key:"Weight"},{val:"220 km/h",key:"Top Speed"},{val:"4 cyl",key:"Cylinders"}],
    features:["Dual Channel ABS","Showa SFF Fork","Assist & Slipper Clutch","Selectable Modes","Full LED","USB Charging"],
    desc:"The CB650R embodies Honda's Neo Sports Café philosophy — modern 4-cylinder performance wrapped in retro-inspired naked style." },

  { id:16, name:"Kawasaki Ninja H2",      spec:"998cc | 231 HP | Supercharged Monster",    category:"supersport", price:3600000, tag:"Supercharged",
    img:"https://tse3.mm.bing.net/th/id/OIP.Yc_DzRx5W5-zyWD9pfQfWAHaFN?pid=Api&P=0&h=180",
    specs:[{val:"998cc",key:"Engine"},{val:"231 HP",key:"Power"},{val:"141.7 Nm",key:"Torque"},{val:"238 kg",key:"Weight"},{val:"400 km/h",key:"Top Speed"},{val:"SC 4-cyl",key:"Engine"}],
    features:["Centrifugal Supercharger","KIBS Cornering ABS","KTRC","Launch Control","KQS Quickshifter","Öhlins"],
    desc:"The Ninja H2 is the world's first production supercharged motorcycle — a technological milestone pushing boundaries of physics." },

  { id:17, name:"Harley Davidson Fat Boy",spec:"1868cc | Milwaukee-Eight Engine",           category:"cruiser",    price:2100000, tag:"Icon",
    img:"https://tse4.mm.bing.net/th/id/OIP.1sBoRKz9VBn2vA9h4H858AHaE8?pid=Api&P=0&h=180",
    specs:[{val:"1868cc",key:"Engine"},{val:"93 HP",key:"Power"},{val:"155 Nm",key:"Torque"},{val:"317 kg",key:"Weight"},{val:"180 km/h",key:"Top Speed"},{val:"V-Twin",key:"Cylinders"}],
    features:["Milwaukee-Eight 114","Reflex Defensive ABS","RDRS","Drag Torque Slip Control","Cruise Control","Chrome Wheels"],
    desc:"The Fat Boy is Harley-Davidson's most iconic cruiser — timeless, powerful, and unmistakable in its silhouette." },

  { id:18, name:"Harley Davidson Iron 883",spec:"883cc | Classic Cruiser Style",            category:"cruiser",    price:1050000, tag:"Classic",
    img:"https://tse1.mm.bing.net/th/id/OIP.c2XOvT6HppMD0RJOqzI0owHaFw?pid=Api&P=0&h=180",
    specs:[{val:"883cc",key:"Engine"},{val:"50 HP",key:"Power"},{val:"68 Nm",key:"Torque"},{val:"256 kg",key:"Weight"},{val:"165 km/h",key:"Top Speed"},{val:"V-Twin",key:"Cylinders"}],
    features:["Evolution V-Twin","ABS","Drag Bars","Blacked Out Style","Low Seat Height","Drag Race Look"],
    desc:"The Iron 883 is the go-to entry point into Harley's Sportster family — raw, stripped, and dripping with attitude." },

  { id:19, name:"Benelli TNT 600i",       spec:"600cc | 85 HP | Italian Streetfighter",    category:"naked",      price:620000,  tag:"Value",
    img:"https://tse2.mm.bing.net/th/id/OIP.3T2PwzZifqcerOisdQx_QgHaEB?pid=Api&P=0&h=180",
    specs:[{val:"600cc",key:"Engine"},{val:"85 HP",key:"Power"},{val:"54.6 Nm",key:"Torque"},{val:"240 kg",key:"Weight"},{val:"220 km/h",key:"Top Speed"},{val:"4 cyl",key:"Cylinders"}],
    features:["Dual Channel ABS","Trellis Frame","Upside-down Fork","LED Headlamp","Slipper Clutch","TFT Display"],
    desc:"The Benelli TNT 600i delivers Italian flair with an inline-four punch at an accessible price point for naked bike enthusiasts." },

  { id:20, name:"Yamaha MT-09",           spec:"889cc | 117 HP | Hyper Naked",             category:"naked",      price:1040000, tag:"Hyper",
    img:"https://tse2.mm.bing.net/th/id/OIP.xJzElNsLqVNShvn9pQGMYQHaF6?pid=Api&P=0&h=180",
    specs:[{val:"889cc",key:"Engine"},{val:"117 HP",key:"Power"},{val:"93 Nm",key:"Torque"},{val:"193 kg",key:"Weight"},{val:"243 km/h",key:"Top Speed"},{val:"3 cyl",key:"Cylinders"}],
    features:["YRC Ride Control","A&S Clutch","KYB USD Fork","4.2\" TFT","Quick Shift","3 Power Modes"],
    desc:"The MT-09 is Yamaha's hyper naked — a triple-cylinder crossplane howler designed to stir every sense." },

  { id:21, name:"Yamaha MT-10",           spec:"998cc | 165 HP | Street Monster",          category:"naked",      price:1550000, tag:"Monster",
    img:"https://tse3.mm.bing.net/th/id/OIP.naxDXSUEkNJ0KxZNTyCq-wHaE7?pid=Api&P=0&h=180",
    specs:[{val:"998cc",key:"Engine"},{val:"165 HP",key:"Power"},{val:"111 Nm",key:"Torque"},{val:"210 kg",key:"Weight"},{val:"260 km/h",key:"Top Speed"},{val:"4 cyl",key:"Cylinders"}],
    features:["6-Axis IMU","YRC Package","Cornering ABS","D-MODE","Quick Shift","Semi-Active KYB Suspension"],
    desc:"The MT-10 SP harnesses the R1's crossplane engine in a naked body — immense power with street-focused agility." }
];

// ─── COUPON CODES ───
const COUPONS = {
  'SUPERBIKE10': { type:'percent', value:10,   label:'10% Off' },
  'FLAT5000':    { type:'flat',    value:5000,  label:'₹5,000 Off' },
  'NEWRIDER':    { type:'percent', value:5,    label:'5% Off' },
  'HYDBIKE15':   { type:'percent', value:15,   label:'15% Off' }
};

// ─── STATE ───
let cart = [];
let currentBike = null;
let appliedCoupon = null;
let currentTheme = 'dark';

// ─── UTILS ───
function fmtPrice(p) {
  if (p >= 100000) return '₹' + (p / 100000).toFixed(2).replace(/\.?0+$/, '') + 'L';
  return '₹' + p.toLocaleString('en-IN');
}

function calcEMI(price, months, rate) {
  if (rate === 0) return price / months;
  const r = rate / 1200;
  return price * r * Math.pow(1+r, months) / (Math.pow(1+r, months) - 1);
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2600);
}

// ─── THEME ───
function setTheme(theme) {
  currentTheme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  const icon = theme === 'dark' ? '🌙' : '☀️';
  document.getElementById('themeToggle').textContent = icon;
  const ct = document.getElementById('checkoutThemeToggle');
  if (ct) ct.textContent = icon;
}

document.getElementById('themeToggle').addEventListener('click', () => {
  setTheme(currentTheme === 'dark' ? 'light' : 'dark');
});
document.getElementById('checkoutThemeToggle').addEventListener('click', () => {
  setTheme(currentTheme === 'dark' ? 'light' : 'dark');
});

// ─── RENDER BIKE CARDS ───
function renderCards(list) {
  const grid = document.getElementById('bikeGrid');
  grid.innerHTML = '';
  list.forEach(b => {
    const card = document.createElement('div');
    card.className = 'bike-card';
    card.dataset.id = b.id;
    card.innerHTML = `
      <div class="bike-img-wrap">
        <img src="${b.img}" alt="${b.name}" loading="lazy">
        <div class="bike-overlay">
          <button class="view-btn" onclick="openBikeModal(${b.id});event.stopPropagation()">View Details</button>
        </div>
        <span class="bike-tag">${b.tag}</span>
      </div>
      <div class="bike-body">
        <h3>${b.name}</h3>
        <div class="bike-spec">${b.spec}</div>
        <div class="bike-price">${fmtPrice(b.price)}</div>
        <div class="bike-price-sub">Ex-showroom • EMI available</div>
        <div class="card-actions">
          <button class="btn-cart" onclick="addToCart(${b.id});event.stopPropagation()">🛒 Add to Cart</button>
          <button class="btn-wish" onclick="toggleWishCard(this);event.stopPropagation()">♡</button>
        </div>
      </div>`;
    card.addEventListener('click', () => openBikeModal(b.id));
    grid.appendChild(card);
  });
}

renderCards(bikes);

// ─── FILTER ───
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.filter;
    const list = f === 'all' ? bikes : bikes.filter(b => b.category === f);
    renderCards(list);
    document.getElementById('noResults').style.display = list.length ? 'none' : 'block';
  });
});

// ─── SEARCH ───
const searchInput = document.getElementById('searchInput');
const dropdown = document.getElementById('searchDropdown');

searchInput.addEventListener('input', () => {
  const q = searchInput.value.toLowerCase().trim();
  if (!q) { dropdown.style.display = 'none'; return; }
  const results = bikes.filter(b =>
    b.name.toLowerCase().includes(q) ||
    b.spec.toLowerCase().includes(q) ||
    b.category.toLowerCase().includes(q)
  );
  if (!results.length) {
    dropdown.innerHTML = `<div class="drop-item"><div class="drop-item-info"><strong>No results</strong><span>Try a different term</span></div></div>`;
  } else {
    dropdown.innerHTML = results.map(b => `
      <div class="drop-item" onclick="openBikeModal(${b.id});dropdown.style.display='none';searchInput.value=''">
        <img src="${b.img}" alt="${b.name}">
        <div class="drop-item-info">
          <strong>${b.name}</strong>
          <span>${b.spec} — ${fmtPrice(b.price)}</span>
        </div>
      </div>`).join('');
  }
  dropdown.style.display = 'block';
});

document.addEventListener('click', e => {
  if (!e.target.closest('.search-wrap')) dropdown.style.display = 'none';
});

// ─── BIKE MODAL ───
function openBikeModal(id) {
  const b = bikes.find(x => x.id === id);
  if (!b) return;
  currentBike = b;

  document.getElementById('modalImg').src = b.img;
  document.getElementById('modalImg').alt = b.name;
  document.getElementById('modalTitle').textContent = b.name;
  document.getElementById('modalSpec').textContent = b.spec;
  document.getElementById('modalPrice').textContent = fmtPrice(b.price);
  document.getElementById('modalDesc').textContent = b.desc;

  document.getElementById('modalSpecs').innerHTML = b.specs.map(s =>
    `<div class="spec-box"><div class="spec-val">${s.val}</div><div class="spec-key">${s.key}</div></div>`
  ).join('');

  document.getElementById('modalFeatures').innerHTML = b.features.map(f =>
    `<span class="feature-tag">✓ ${f}</span>`
  ).join('');

  document.getElementById('bikeModalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeBikeModal() {
  document.getElementById('bikeModalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

document.getElementById('closeBikeModal').addEventListener('click', closeBikeModal);
document.getElementById('bikeModalOverlay').addEventListener('click', e => {
  if (e.target === document.getElementById('bikeModalOverlay')) closeBikeModal();
});

document.getElementById('modalCartBtn').addEventListener('click', () => {
  if (currentBike) { addToCart(currentBike.id); closeBikeModal(); }
});

document.getElementById('modalWishBtn').addEventListener('click', function() {
  const wished = this.textContent.includes('♥');
  this.textContent = wished ? '♡ Wishlist' : '♥ Wishlisted';
  showToast(wished ? 'Removed from wishlist' : (currentBike?.name || '') + ' wishlisted!');
});

// ─── CART ───
function addToCart(id) {
  const b = bikes.find(x => x.id === id);
  if (!b) return;
  const ex = cart.find(x => x.id === id);
  if (!ex) cart.push({...b, qty:1});
  else ex.qty++;
  updateCartUI();
  showToast(`${b.name} added to cart!`);
}

function removeFromCart(id) {
  cart = cart.filter(x => x.id !== id);
  updateCartUI();
}

function changeQty(id, delta) {
  const item = cart.find(x => x.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(x => x.id !== id);
  updateCartUI();
}

function updateCartUI() {
  const count = cart.reduce((a, b) => a + b.qty, 0);
  document.getElementById('cartCount').textContent = count;
  document.getElementById('cartCountFloat').textContent = count;

  const subtotal = cart.reduce((a, b) => a + b.price * b.qty, 0);
  document.getElementById('cartTotal').textContent = fmtPrice(subtotal);

  const itemsEl = document.getElementById('cartItems');
  if (!cart.length) {
    itemsEl.innerHTML = '<div class="cart-empty">Your cart is empty. Add a superbike!</div>';
  } else {
    itemsEl.innerHTML = cart.map(b => `
      <div class="cart-item">
        <img src="${b.img}" alt="${b.name}">
        <div class="cart-item-info">
          <div class="cart-item-name">${b.name}</div>
          <div class="cart-item-spec">${b.spec}</div>
          <div class="cart-item-qty">
            <button class="qty-btn" onclick="changeQty(${b.id},-1)">−</button>
            <span class="qty-val">${b.qty}</span>
            <button class="qty-btn" onclick="changeQty(${b.id},1)">+</button>
          </div>
          <div class="cart-item-price">${fmtPrice(b.price)} × ${b.qty}</div>
        </div>
        <button class="cart-item-remove" onclick="removeFromCart(${b.id})">✕</button>
      </div>`).join('');
  }

  // also update checkout order items if visible
  updateOrderSummary();
}

function toggleCart() {
  const drawer = document.getElementById('cartDrawer');
  const overlay = document.getElementById('cartOverlay');
  drawer.classList.toggle('open');
  overlay.classList.toggle('show');
}

document.getElementById('cartOverlay').addEventListener('click', toggleCart);
document.getElementById('cartBtnHeader').addEventListener('click', toggleCart);

// ─── CHECKOUT ───
function openCheckout() {
  if (cart.length === 0) { showToast('Add at least one bike to cart!'); return; }
  toggleCart();
  document.getElementById('checkoutPage').style.display = 'block';
  document.getElementById('mainHeader').style.display = 'none';
  document.querySelector('.hero').style.display = 'none';
  document.querySelector('.filter-bar').style.display = 'none';
  document.querySelector('.bikes').style.display = 'none';
  document.querySelector('.contact').style.display = 'none';
  document.querySelector('footer').style.display = 'none';
  document.querySelector('.cart-btn-float').style.display = 'none';
  window.scrollTo(0, 0);
  updateOrderSummary();
  // Set first payment method active
  setPayMethod('cod');
}

function closeCheckout() {
  document.getElementById('checkoutPage').style.display = 'none';
  document.getElementById('mainHeader').style.display = '';
  document.querySelector('.hero').style.display = '';
  document.querySelector('.filter-bar').style.display = '';
  document.querySelector('.bikes').style.display = '';
  document.querySelector('.contact').style.display = '';
  document.querySelector('footer').style.display = '';
  document.querySelector('.cart-btn-float').style.display = '';
}

document.getElementById('goCheckoutBtn').addEventListener('click', openCheckout);
document.getElementById('backToShop').addEventListener('click', closeCheckout);

// ─── ORDER SUMMARY CALC ───
function updateOrderSummary() {
  const subtotal   = cart.reduce((a, b) => a + b.price * b.qty, 0);
  const onRoad     = Math.round(subtotal * 0.12); // ~12% for RTO+Insurance
  const shipping   = parseInt(document.getElementById('coShipping')?.value || 0);
  let   discount   = 0;

  if (appliedCoupon) {
    const c = COUPONS[appliedCoupon];
    if (c.type === 'percent') discount = Math.round(subtotal * c.value / 100);
    else discount = Math.min(c.value, subtotal);
  }

  const total = subtotal + onRoad + shipping - discount;

  // Render order items
  const oi = document.getElementById('orderItems');
  if (oi) {
    oi.innerHTML = cart.map(b => `
      <div class="order-item">
        <img src="${b.img}" alt="${b.name}">
        <div class="order-item-info">
          <div class="order-item-name">${b.name}</div>
          <div class="order-item-spec">Qty: ${b.qty}</div>
        </div>
        <div class="order-item-price">${fmtPrice(b.price * b.qty)}</div>
      </div>`).join('');
  }

  setText('sumSubtotal', fmtPrice(subtotal));
  setText('sumOnRoad',   fmtPrice(onRoad));
  setText('sumShipping', shipping === 0 ? 'FREE' : fmtPrice(shipping));
  setText('sumTotal',    fmtPrice(total));

  // EMI preview
  updateEMIPreview(total);

  // Discount row
  const dr = document.getElementById('discountRow');
  if (dr) {
    if (discount > 0) {
      dr.style.display = 'flex';
      setText('discountCodeTag', appliedCoupon);
      setText('sumDiscount', '−' + fmtPrice(discount));
    } else {
      dr.style.display = 'none';
    }
  }
}

function setText(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}

// Update summary when shipping changes
document.getElementById('coShipping')?.addEventListener('change', updateOrderSummary);

// ─── EMI PREVIEW ───
function updateEMIPreview(totalPrice) {
  const sel = document.getElementById('emiTenure');
  const preview = document.getElementById('emiPreview');
  if (!sel || !preview) return;
  if (!totalPrice) {
    const sub = cart.reduce((a,b)=>a+b.price*b.qty,0);
    totalPrice = sub + Math.round(sub*0.12);
  }
  const [months, rate] = sel.value.split('_').map(Number);
  const emi = calcEMI(totalPrice, months, rate);
  preview.textContent = `₹${Math.round(emi).toLocaleString('en-IN')} / month × ${months} months`;
}

document.getElementById('emiTenure')?.addEventListener('change', () => updateEMIPreview());

// ─── PAYMENT METHOD TABS ───
function setPayMethod(method) {
  document.querySelectorAll('.pay-method-card').forEach(c => {
    c.classList.toggle('active', c.dataset.method === method);
  });
  document.querySelectorAll('.pay-detail').forEach(d => {
    d.classList.toggle('active', d.id === 'detail-' + method);
  });
  if (method === 'emi') updateEMIPreview();
}

document.querySelectorAll('.pay-method-card').forEach(card => {
  card.addEventListener('click', () => {
    const method = card.dataset.method;
    // Set radio
    card.querySelector('input[type="radio"]').checked = true;
    setPayMethod(method);
  });
});

// Init
setPayMethod('cod');

// ─── COUPON ───
document.getElementById('applyCouponBtn').addEventListener('click', () => {
  const code = document.getElementById('couponInput').value.trim().toUpperCase();
  applyCouponCode(code);
});

document.getElementById('couponInput').addEventListener('keydown', e => {
  if (e.key === 'Enter') document.getElementById('applyCouponBtn').click();
});

function applyCouponCode(code) {
  document.getElementById('couponInput').value = code;
  const msg = document.getElementById('couponMsg');
  if (COUPONS[code]) {
    appliedCoupon = code;
    const c = COUPONS[code];
    msg.className = 'coupon-msg success';
    msg.textContent = `✅ Coupon "${code}" applied — ${c.label}`;
    showToast(`${c.label} applied!`);
  } else {
    appliedCoupon = null;
    msg.className = 'coupon-msg error';
    msg.textContent = code ? `❌ Invalid coupon code "${code}"` : '❌ Please enter a coupon code';
  }
  updateOrderSummary();
}

// ─── BANK SELECTION ───
function selectBank(btn) {
  document.querySelectorAll('.bank-opt').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

// ─── WISHLIST (card) ───
function toggleWishCard(btn) {
  btn.classList.toggle('active');
  btn.textContent = btn.classList.contains('active') ? '♥' : '♡';
}

// ─── FORM VALIDATION ───
function validateCheckout() {
  let valid = true;
  const required = [
    { id:'coName',    label:'Full Name' },
    { id:'coPhone',   label:'Phone Number' },
    { id:'coAddress', label:'Address' },
    { id:'coCity',    label:'City' },
    { id:'coPIN',     label:'PIN Code' }
  ];

  required.forEach(f => {
    const el = document.getElementById(f.id);
    if (!el.value.trim()) {
      el.classList.add('error');
      valid = false;
    } else {
      el.classList.remove('error');
    }
  });

  if (!valid) { showToast('Please fill all required fields!'); return false; }

  // Phone validation
  const phone = document.getElementById('coPhone').value.replace(/\s/g,'');
  if (!/^(\+91)?[6-9]\d{9}$/.test(phone)) {
    document.getElementById('coPhone').classList.add('error');
    showToast('Please enter a valid Indian phone number!');
    return false;
  }

  // PIN validation
  const pin = document.getElementById('coPIN').value;
  if (!/^\d{6}$/.test(pin)) {
    document.getElementById('coPIN').classList.add('error');
    showToast('Please enter a valid 6-digit PIN code!');
    return false;
  }

  // Payment-specific validation
  const method = document.querySelector('input[name="payMethod"]:checked')?.value;
  if (method === 'upi') {
    const txn = document.getElementById('upiTxnId').value.trim();
    if (!txn) { showToast('Please enter UPI Transaction ID!'); return false; }
  }
  if (method === 'emi') {
    const card = document.getElementById('emiCard').value.trim();
    const bank = document.getElementById('emiBank').value.trim();
    if (!card || card.length < 4) { showToast('Please enter last 4 digits of your card!'); return false; }
    if (!bank) { showToast('Please enter your bank name!'); return false; }
  }
  if (method === 'bank') {
    if (!document.querySelector('.bank-opt.active')) { showToast('Please select a bank!'); return false; }
  }

  return true;
}

// ─── PLACE ORDER ───
document.getElementById('placeOrderBtn').addEventListener('click', () => {
  if (!validateCheckout()) return;

  const method    = document.querySelector('input[name="payMethod"]:checked')?.value || 'cod';
  const name      = document.getElementById('coName').value.trim();
  const phone     = document.getElementById('coPhone').value.trim();
  const address   = document.getElementById('coAddress').value.trim();
  const city      = document.getElementById('coCity').value.trim();
  const pin       = document.getElementById('coPIN').value.trim();
  const state     = document.getElementById('coState').value;
  const shipping  = parseInt(document.getElementById('coShipping').value);

  const subtotal  = cart.reduce((a,b) => a + b.price * b.qty, 0);
  const onRoad    = Math.round(subtotal * 0.12);
  let discount    = 0;
  if (appliedCoupon) {
    const c = COUPONS[appliedCoupon];
    discount = c.type === 'percent' ? Math.round(subtotal * c.value / 100) : Math.min(c.value, subtotal);
  }
  const total = subtotal + onRoad + shipping - discount;

  const methodLabel = { cod:'Cash on Delivery', upi:'UPI', emi:'EMI', bank:'Net Banking' };
  const shippingLabel = shipping === 0 ? 'Showroom Pickup (FREE)' : shipping === 4999 ? 'Home Delivery' : 'Express Delivery';
  const orderId = 'SB' + Date.now().toString().slice(-8);

  // Build success
  const successMsg = document.getElementById('successMsg');
  successMsg.textContent = `Thank you, ${name}! Your order has been placed successfully.`;

  const details = document.getElementById('successDetails');
  details.innerHTML = `
    <div>🔖 Order ID: <strong>${orderId}</strong></div>
    <div>🏍️ Bikes: ${cart.map(b => b.name + (b.qty > 1 ? ' ×'+b.qty : '')).join(', ')}</div>
    <div>💰 Total: <strong style="color:var(--fire)">${fmtPrice(total)}</strong></div>
    <div>💳 Payment: ${methodLabel[method]}</div>
    <div>🚚 Delivery: ${shippingLabel}</div>
    <div>📍 Address: ${address}, ${city}, ${state} — ${pin}</div>
    <div>📞 Contact: ${phone}</div>
    ${appliedCoupon ? `<div>🎟️ Coupon: ${appliedCoupon} (${COUPONS[appliedCoupon].label})</div>` : ''}
  `;

  // Show success overlay
  closeCheckout();
  document.getElementById('orderSuccess').style.display = 'flex';
  window.scrollTo(0, 0);
});

// ─── RESET AFTER ORDER ───
function resetAfterOrder() {
  cart = [];
  appliedCoupon = null;
  updateCartUI();
  document.getElementById('orderSuccess').style.display = 'none';
  document.getElementById('couponMsg').textContent = '';
  document.getElementById('couponInput').value = '';
  // Reset form fields
  ['coName','coPhone','coAddress','coCity','coPIN','upiTxnId','emiCard','emiBank'].forEach(id => {
    const el = document.getElementById(id);
    if (el) { el.value = ''; el.classList.remove('error'); }
  });
  document.getElementById('coState').value = '';
  document.getElementById('coShipping').value = '0';
  document.querySelectorAll('.bank-opt').forEach(b => b.classList.remove('active'));
  setPayMethod('cod');
  window.scrollTo(0, 0);
}

// ─── REMOVE error class on input ───
document.querySelectorAll('input, select').forEach(el => {
  el.addEventListener('input', () => el.classList.remove('error'));
});