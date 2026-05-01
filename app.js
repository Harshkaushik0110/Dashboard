// ── Config ──────────────────────────────────────────────────────
const BASE = 'https://wanderlust-2-fm98.onrender.com';

// ── State ────────────────────────────────────────────────────────
let LISTINGS = [];
let barChart = null;
let lineChart = null;

// ── Data Fetching ─────────────────────────────────────────────────
async function fetchListings() {
  try {
    const resp = await fetch("https://wanderlust-2-fm98.onrender.com/api/listings");
    const data = await resp.json();
    if (data && data.length > 0) return data;
  } catch (e) {
    console.error("Sync error:", e);
  }
  return null;
}

// ── Fallback Data ─────────────────────────────────────────────────
function fallbackListings() {
  return [
    { id: '683d1a714cadef90485f3ab6', title: 'Modern Loft in Downtown', price: 1200, city: 'New York City', country: 'United States', img: 'https://res.cloudinary.com/dgwbk6iup/image/upload/v1748834928/wounderlust_dev/wluo2seqqagkhuafwpwn.avif', desc: 'Stay in the heart of the city in this stylish loft apartment.' },
    { id: '683d205a4cadef90485f3b28', title: 'Rustic Log Cabin in Montana', price: 1100, city: 'Montana', country: 'United States', img: 'https://res.cloudinary.com/dgwbk6iup/image/upload/v1748836441/wounderlust_dev/b9ahxkmoqel0fb9bpfkt.avif', desc: 'Escape to the wilderness in this authentic log cabin.' },
    { id: '683d1a194cadef90485f3ab0', title: 'Cozy Beachfront Cottage', price: 1500, city: 'Malibu', country: 'United States', img: 'https://res.cloudinary.com/dgwbk6iup/image/upload/v1748834840/wounderlust_dev/vdxqmwf83zfgkd3n322a.avif', desc: 'Wake up to the sound of waves in this charming beachfront cottage.' },
    { id: '683d1db24cadef90485f3af2', title: 'Private Island Retreat', price: 10000, city: 'Maldives', country: 'Maldives', img: 'https://res.cloudinary.com/dgwbk6iup/image/upload/v1748835761/wounderlust_dev/elygvurtrada4agirdgz.avif', desc: 'Have an entire island to yourself in the Indian Ocean.' },
    { id: '683d1efe4cadef90485f3b10', title: 'Art Deco Apartment in Miami', price: 1000, city: 'Miami', country: 'United States', img: 'https://res.cloudinary.com/dgwbk6iup/image/upload/v1748836094/wounderlust_dev/fey9pludzeyyumgd1eoe.avif', desc: 'Experience the glamour of 1920s architecture.' },
    { id: '683d21e24cadef90485f3b4c', title: 'Luxury Villa in the Maldives', price: 6000, city: 'Maldives', country: 'Maldives', img: 'https://res.cloudinary.com/dgwbk6iup/image/upload/v1748836834/wounderlust_dev/yhtiukbmpfj1jrmmgmyw.avif', desc: 'Overwater villa with stunning views of the Indian Ocean.' },
    { id: '683d22534cadef90485f3b58', title: 'Secluded Beach House in Costa Rica', price: 1800, city: 'Costa Rica', country: 'Costa Rica', img: 'https://res.cloudinary.com/dgwbk6iup/image/upload/v1748836947/wounderlust_dev/wvbcfnnor3qz9lcz5xk7.avif', desc: 'Surf, sunbathe, and explore the rainforest.' },
    { id: '683d1be84cadef90485f3ace', title: 'Beachfront Paradise', price: 2000, city: 'Bali', country: 'Indonesia', img: 'https://res.cloudinary.com/dgwbk6iup/image/upload/v1748835303/wounderlust_dev/o2rq43marxmvofjw5nlp.avif', desc: 'A true paradise on the shores of Bali.' },
    { id: '683d1fea4cadef90485f3b22', title: 'Desert Oasis in Dubai', price: 5000, city: 'Dubai', country: 'UAE', img: 'https://res.cloudinary.com/dgwbk6iup/image/upload/v1748836329/wounderlust_dev/utd8rdccpx45rfko9msg.avif', desc: 'Luxurious sanctuary in the desert with private pool.' },
    { id: '683d221d4cadef90485f3b52', title: 'Ski Chalet in Aspen', price: 4000, city: 'Aspen', country: 'United States', img: 'https://res.cloudinary.com/dgwbk6iup/image/upload/v1748836892/wounderlust_dev/plw9f246le3mbctbtb4k.avif', desc: 'Slope-side luxury chalet with hot tub.' },
    { id: '683d1ac64cadef90485f3abc', title: 'Mountain Retreat', price: 1000, city: 'Colorado', country: 'United States', img: 'https://res.cloudinary.com/dgwbk6iup/image/upload/v1748835014/wounderlust_dev/kl20wpwxrri89brubt7v.avif', desc: 'Peaceful mountain retreat surrounded by pine forests.' },
    { id: '683d1d5e4cadef90485f3aec', title: 'Historic Canal House', price: 1800, city: 'Amsterdam', country: 'Netherlands', img: 'https://res.cloudinary.com/dgwbk6iup/image/upload/v1748835678/wounderlust_dev/li6h3ugmrnionfgmo3po.avif', desc: 'Live like a local in a 17th century canal house.' },
    { id: '683d21274cadef90485f3b3a', title: 'Historic Cottage in Charleston', price: 1600, city: 'Charleston', country: 'United States', img: 'https://res.cloudinary.com/dgwbk6iup/image/upload/v1748836647/wounderlust_dev/ndqrbkfa9soirvnp11m0.avif', desc: 'Lovingly restored antebellum cottage.' },
    { id: '683d1cd64cadef90485f3ae0', title: 'Ski-In/Ski-Out Chalet', price: 3000, city: 'Whistler', country: 'Canada', img: 'https://res.cloudinary.com/dgwbk6iup/image/upload/v1748835541/wounderlust_dev/hjihmphiutsssr0qdj8d.avif', desc: 'Walk straight from your door to the slopes.' },
    { id: '683d1dfe4cadef90485f3af8', title: 'Charming Cottage in the Cotswolds', price: 1200, city: 'Cotswolds', country: 'United Kingdom', img: 'https://res.cloudinary.com/dgwbk6iup/image/upload/v1748835837/wounderlust_dev/ej1heoqsvwvrhgulakld.avif', desc: 'Quintessential English countryside charm.' },
    { id: '683d1eca4cadef90485f3b0a', title: 'Mountain View Cabin in Banff', price: 1500, city: 'Banff', country: 'Canada', img: 'https://res.cloudinary.com/dgwbk6iup/image/upload/v1748836042/wounderlust_dev/l4kmgehyfhzcgq5fytjl.avif', desc: 'Panoramic Rocky Mountain views in Banff National Park.' },
    { id: '683d1c874cadef90485f3ada', title: 'Luxury Penthouse with City Views', price: 3500, city: 'New York City', country: 'United States', img: 'https://res.cloudinary.com/dgwbk6iup/image/upload/v1748835463/wounderlust_dev/fmpggca3wj3j1vzvj224.avif', desc: 'Floor-to-ceiling windows and sweeping skyline views.' },
    { id: '683d20ab4cadef90485f3b2e', title: 'Beachfront Villa in Greece', price: 2500, city: 'Santorini', country: 'Greece', img: 'https://res.cloudinary.com/dgwbk6iup/image/upload/v1748836522/wounderlust_dev/auc47et8lvprtsaxwlp7.avif', desc: 'Iconic whitewashed villa perched above the caldera.' },
    { id: '683d21654cadef90485f3b40', title: 'Modern Apartment in Tokyo', price: 2000, city: 'Tokyo', country: 'Japan', img: 'https://res.cloudinary.com/dgwbk6iup/image/upload/v1748836708/wounderlust_dev/ianftik7fqjagnuuwlwu.avif', desc: 'Ultra-modern apartment in Shibuya.' },
    { id: '683d1f7c4cadef90485f3b1c', title: 'Historic Castle in Scotland', price: 4000, city: 'Highlands', country: 'United Kingdom', img: 'https://res.cloudinary.com/dgwbk6iup/image/upload/v1748836220/wounderlust_dev/g5rvgb4au5t9euluknhx.avif', desc: 'Sleep in a real castle on the Scottish Highlands.' },
    { id: '683d1b114cadef90485f3ac2', title: 'Historic Villa in Tuscany', price: 2500, city: 'Tuscany', country: 'Italy', img: 'https://res.cloudinary.com/dgwbk6iup/image/upload/v1748835088/wounderlust_dev/hmiff7gmj0tvtes9pa17.avif', desc: 'Sun-soaked villa among the vineyards of Tuscany.' },
    { id: '683d20ef4cadef90485f3b34', title: 'Eco-Friendly Treehouse Retreat', price: 750, city: 'Oregon', country: 'United States', img: 'https://res.cloudinary.com/dgwbk6iup/image/upload/v1748836591/wounderlust_dev/vogppb43kno9tn0eivno.avif', desc: 'Sustainably built treehouse in Pacific Northwest forest.' },
    { id: '683d1f3c4cadef90485f3b16', title: 'Tropical Villa in Phuket', price: 3000, city: 'Phuket', country: 'Thailand', img: 'https://res.cloudinary.com/dgwbk6iup/image/upload/v1748836155/wounderlust_dev/m1pm2zefpxvgroaijfuf.avif', desc: 'Lush tropical gardens and infinity pool.' },
    { id: '683d1e454cadef90485f3afe', title: 'Historic Brownstone in Boston', price: 2200, city: 'Boston', country: 'United States', img: 'https://res.cloudinary.com/dgwbk6iup/image/upload/v1748835909/wounderlust_dev/pvegdy5its6bkk5rhzjx.avif', desc: 'Classic Back Bay brownstone with original woodwork.' },
    { id: '683d1b884cadef90485f3ac8', title: 'Secluded Treehouse Getaway', price: 800, city: 'Vermont', country: 'United States', img: 'https://res.cloudinary.com/dgwbk6iup/image/upload/v1748837251/wounderlust_dev/mb9xnjhjj59ltqlhaxhh.avif', desc: 'Private treehouse in the Green Mountains.' },
    { id: '683d1c404cadef90485f3ad4', title: 'Rustic Cabin by the Lake', price: 900, city: 'Minnesota', country: 'United States', img: 'https://res.cloudinary.com/dgwbk6iup/image/upload/v1748835392/wounderlust_dev/mztfsqf26uzxqwoydhak.avif', desc: 'Fish, kayak, and watch the sunset from the dock.' },
    { id: '683d1d194cadef90485f3ae6', title: 'Safari Lodge in the Serengeti', price: 4000, city: 'Serengeti', country: 'Tanzania', img: 'https://res.cloudinary.com/dgwbk6iup/image/upload/v1748835609/wounderlust_dev/gwr6kpxk161qlf7tqct2.avif', desc: 'Wake up to lions roaring in this luxury tented lodge.' },
    { id: '683d1e8d4cadef90485f3b04', title: 'Beachfront Bungalow in Bali', price: 1800, city: 'Bali', country: 'Indonesia', img: 'https://res.cloudinary.com/dgwbk6iup/image/upload/v1748835981/wounderlust_dev/oaxjufkej3jbxif0p0kg.avif', desc: 'Traditional Balinese bungalow steps from the Indian Ocean.' },
    { id: '683d219d4cadef90485f3b46', title: 'Lakefront Cabin in New Hampshire', price: 1200, city: 'New Hampshire', country: 'United States', img: 'https://res.cloudinary.com/dgwbk6iup/image/upload/v1748836764/wounderlust_dev/vwzils0ikuzfkedzdhfy.avif', desc: 'Classic New England lake cabin with kayaks and firepits.' }
  ];
}

// ── Sync Status (text-only, no dot) ──────────────────────────────
function setSyncStatus(txt) {
  document.getElementById('syncTxt').textContent = txt;
}

// ── Dashboard Init ────────────────────────────────────────────────
function initDashboard(listings) {
  LISTINGS = listings;
  document.getElementById('loadingMsg').style.display = 'none';
  const mc = document.getElementById('mainContent');
  mc.style.display = 'flex';

  const prices = listings.map(l => l.price);
  const avg = Math.round(prices.reduce((a, b) => a + b, 0) / prices.length);
  const cheapest = listings.reduce((a, b) => a.price < b.price ? a : b);
  const priciest = listings.reduce((a, b) => a.price > b.price ? a : b);

  document.getElementById('kTotal').textContent = listings.length;
  document.getElementById('kTotalS').textContent = 'Live from your site';
  document.getElementById('kAvg').textContent = '₹' + avg.toLocaleString();
  document.getElementById('kCheap').textContent = '₹' + cheapest.price.toLocaleString();
  document.getElementById('kCheapS').textContent = cheapest.title.slice(0, 20) + '…';
  document.getElementById('kExp').textContent = '₹' + priciest.price.toLocaleString();
  document.getElementById('kExpS').textContent = priciest.title.slice(0, 20) + '…';

  renderBarChart(listings);
  renderLineChart(listings);
  populateSelects(listings);
}

// ── Bar Chart ─────────────────────────────────────────────────────
function renderBarChart(listings) {
  const cityMap = {};
  const cityPrice = {};
  listings.forEach(l => {
    const c = l.city || l.country || 'Other';
    cityMap[c] = (cityMap[c] || 0) + 1;
    if (!cityPrice[c]) cityPrice[c] = [];
    cityPrice[c].push(l.price);
  });
  const sorted = Object.entries(cityMap).sort((a, b) => b[1] - a[1]).slice(0, 10);
  const labels = sorted.map(([c]) => c.length > 18 ? c.slice(0, 18) + '…' : c);
  const counts = sorted.map(([c]) => cityMap[c]);
  const avgPrices = sorted.map(([c]) => Math.round(cityPrice[c].reduce((a, b) => a + b, 0) / cityPrice[c].length / 100));

  if (barChart) barChart.destroy();
  barChart = new Chart(document.getElementById('barC'), {
    type: 'bar',
    data: {
      labels,
      datasets: [
        { label: 'Listings', data: counts, backgroundColor: 'rgba(255,255,255,0.85)', borderRadius: 3, borderSkipped: false, yAxisID: 'y' },
        { label: 'Avg price (₹00s)', data: avgPrices, backgroundColor: 'rgba(255,255,255,0.32)', borderRadius: 3, borderSkipped: false, yAxisID: 'y' }
      ]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: { callbacks: { label: c => c.datasetIndex === 0 ? ` Listings: ${c.parsed.x}` : `Avg: ₹${c.parsed.x * 100}` } }
      },
      scales: {
        x: { ticks: { color: 'rgba(255,255,255,0.7)', font: { size: 10 } }, grid: { color: 'rgba(255,255,255,0.1)' }, border: { color: 'transparent' } },
        y: { ticks: { color: 'rgba(255,255,255,0.85)', font: { size: 10 } }, grid: { display: false }, border: { color: 'transparent' } }
      }
    }
  });
}

// ── Line Chart ────────────────────────────────────────────────────
function renderLineChart(listings) {
  const sorted = [...listings].sort((a, b) => a.price - b.price);
  const buckets = 10;
  const min = sorted[0].price;
  const max = sorted[sorted.length - 1].price;
  const step = Math.ceil((max - min) / buckets);
  const distData = Array.from({ length: buckets }, (_, i) => {
    const lo = min + i * step, hi = min + (i + 1) * step;
    return { x: Math.round((lo + hi) / 2), y: sorted.filter(l => l.price >= lo && l.price < hi).length };
  });
  const cumData = [];
  let cum = 0;
  distData.forEach(d => { cum += d.y; cumData.push({ x: d.x, y: cum }); });

  if (lineChart) lineChart.destroy();
  lineChart = new Chart(document.getElementById('lineC'), {
    type: 'line',
    data: {
      datasets: [
        { label: 'Listings count', data: distData, borderColor: 'rgba(255,255,255,0.9)', backgroundColor: 'rgba(255,255,255,0.15)', fill: true, tension: 0.4, pointRadius: 3, pointBackgroundColor: 'rgba(255,255,255,0.9)' },
        { label: 'Cumulative', data: cumData, borderColor: 'rgba(255,255,255,0.45)', backgroundColor: 'rgba(255,255,255,0.05)', fill: true, tension: 0.4, pointRadius: 2, borderDash: [5, 4], pointBackgroundColor: 'rgba(255,255,255,0.45)' }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: { callbacks: { label: c => ` ${c.dataset.label}: ${c.parsed.y}` } }
      },
      scales: {
        x: { type: 'linear', title: { display: true, text: 'Price (₹)', color: 'rgba(255,255,255,0.6)', font: { size: 9 } }, ticks: { color: 'rgba(255,255,255,0.7)', font: { size: 9 }, callback: v => '₹' + Number(v).toLocaleString() }, grid: { color: 'rgba(255,255,255,0.1)' }, border: { color: 'transparent' } },
        y: { title: { display: true, text: 'Listings', color: 'rgba(255,255,255,0.6)', font: { size: 9 } }, ticks: { color: 'rgba(255,255,255,0.7)', font: { size: 9 } }, grid: { color: 'rgba(255,255,255,0.1)' }, border: { color: 'transparent' } }
      }
    }
  });
}

// ── Selects ───────────────────────────────────────────────────────
function populateSelects(listings) {
  const sA = document.getElementById('selA');
  const sB = document.getElementById('selB');
  listings.forEach(l => {
    const o = document.createElement('option');
    o.value = l.id;
    o.textContent = l.title + ' — ₹' + l.price.toLocaleString();
    sA.appendChild(o.cloneNode(true));
    sB.appendChild(o);
  });
  sA.addEventListener('change', checkReady);
  sB.addEventListener('change', checkReady);
}

function checkReady() {
  const a = document.getElementById('selA').value;
  const b = document.getElementById('selB').value;
  document.getElementById('cmpBtn').disabled = !(a && b && a !== b);
}

// ── Compare ───────────────────────────────────────────────────────
function doCompare() {
  const idA = document.getElementById('selA').value;
  const idB = document.getElementById('selB').value;
  const lA = LISTINGS.find(l => l.id === idA);
  const lB = LISTINGS.find(l => l.id === idB);
  if (!lA || !lB) return;

  const metrics = [
    { label: 'Price/night', a: lA.price, b: lB.price, fmtA: '₹' + lA.price.toLocaleString(), fmtB: '₹' + lB.price.toLocaleString(), lowerBetter: true },
    { label: 'Value score', a: Math.round(10000 / lA.price * 10) / 10, b: Math.round(10000 / lB.price * 10) / 10, fmtA: (Math.round(10000 / lA.price * 10) / 10).toFixed(1), fmtB: (Math.round(10000 / lB.price * 10) / 10).toFixed(1), lowerBetter: false }
  ];

  let aW = 0, bW = 0;
  let diffHtml = '<div class="diff-bars">';
  metrics.forEach(m => {
    const mx = Math.max(m.a, m.b, 1);
    const wA = Math.round(m.a / mx * 100);
    const wB = Math.round(m.b / mx * 100);
    const aWin = m.lowerBetter ? m.a < m.b : m.a > m.b;
    const bWin = m.lowerBetter ? m.b < m.a : m.b > m.a;
    if (aWin) aW++;
    if (bWin) bW++;
    diffHtml += `
      <div class="diff-metric">
        <div class="diff-label">
          <span>${m.label}</span>
          <span style="display:flex;gap:14px;">
            <span style="opacity:${aWin ? 1 : 0.5}">${m.fmtA}${aWin ? ' ★' : ''}</span>
            <span style="opacity:${bWin ? 1 : 0.5}">${m.fmtB}${bWin ? ' ★' : ''}</span>
          </span>
        </div>
        <div class="diff-track">
          <div class="diff-bw"><div class="diff-b" style="width:${wA}%;background:rgba(255,255,255,${aWin ? 0.88 : 0.32});margin-left:auto;"></div></div>
          <div style="font-size:9px;color:rgba(255,255,255,.3);text-align:center">vs</div>
          <div class="diff-bw"><div class="diff-b" style="width:${wB}%;background:rgba(255,255,255,${bWin ? 0.88 : 0.32});"></div></div>
        </div>
      </div>`;
  });
  diffHtml += '</div>';

  const winner = aW > bW ? lA : bW > aW ? lB : null;
  const winnerHtml = winner
    ? `<div class="winner-row">Overall winner <div class="winner-name">${winner.title}</div><div style="font-size:9px;color:rgba(255,255,255,.55);margin-top:2px;">Saves ₹${Math.abs(lA.price - lB.price).toLocaleString()} vs the other · <a href="${BASE}/listings/${winner.id}" style="color:rgba(255,255,255,.6)" target="_blank">View listing ↗</a></div></div>`
    : `<div class="winner-row">It's a tie! Choose by location or vibe.</div>`;

  document.getElementById('compResult').innerHTML = `
    <div class="cards">
      <div class="card">
        <img src="${lA.img}" alt="${lA.title}" onerror="this.style.display='none'">
        <div class="card-body">
          <span style="font-size:9px;padding:2px 7px;border-radius:9px;background:rgba(255,255,255,.2);color:#fff">A</span>
          <a class="card-link" href="${BASE}/listings/${lA.id}" target="_blank">View ↗</a>
          <div class="card-title" style="margin-top:5px">${lA.title}</div>
          <div class="card-loc">${lA.city || ''}, ${lA.country || ''}</div>
          <div class="card-desc">${lA.desc || ''}</div>
          <div class="card-price">₹${lA.price.toLocaleString()}<span style="font-size:10px;font-weight:400;color:rgba(255,255,255,.6)">/night</span></div>
          <div class="card-price-sub">+18% GST</div>
        </div>
      </div>
      <div class="card">
        <img src="${lB.img}" alt="${lB.title}" onerror="this.style.display='none'">
        <div class="card-body">
          <span style="font-size:9px;padding:2px 7px;border-radius:9px;background:rgba(255,255,255,.2);color:#fff">B</span>
          <a class="card-link" href="${BASE}/listings/${lB.id}" target="_blank">View ↗</a>
          <div class="card-title" style="margin-top:5px">${lB.title}</div>
          <div class="card-loc">${lB.city || ''}, ${lB.country || ''}</div>
          <div class="card-desc">${lB.desc || ''}</div>
          <div class="card-price">₹${lB.price.toLocaleString()}<span style="font-size:10px;font-weight:400;color:rgba(255,255,255,.6)">/night</span></div>
          <div class="card-price-sub">+18% GST</div>
        </div>
      </div>
    </div>
    ${diffHtml}
    ${winnerHtml}`;
}

// ── Boot ──────────────────────────────────────────────────────────
(async () => {
  // Sync runs silently in the background — no dot, status text only
  setSyncStatus('Syncing…');
  const live = await fetchListings();
  if (live && live.length > 0) {
    setSyncStatus(`Live · ${live.length} listings`);
    initDashboard(live);
  } else {
    setSyncStatus('Cached data');
    initDashboard(fallbackListings());
  }
})();
