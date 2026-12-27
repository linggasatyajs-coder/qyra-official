/**
 * Konfigurasi Toko Resmi — Corner Co. × QYRA Auto Official
 * Ganti nomor WhatsApp (format 628xxx tanpa +) serta URL Shopee & TikTok Shop asli Anda di sini.
 */
const STORE_CONFIG = {
  storeName: "Corner Co.",
  brandLine: "QYRA Auto Official",
  whatsappNumber: "6285113276137", // Nomor WhatsApp resmi Corner Co. (085113276137)
  shopeeUrl: "https://shopee.co.id/qyra.auto", // URL resmi Shopee QYRA Auto Official
  tokopediaUrl: "https://www.tokopedia.com/corner-co", // URL resmi Tokopedia Corner Co.
  tiktokUrl: /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)
    ? "https://vt.tiktok.com/ZStRQKLxG/?page=Mall"
    : "https://www.tiktok.com/@corner_c0",
  tiktokProfileUrl: "https://www.tiktok.com/@corner_c0",
  tiktokAppShopUrl: "https://vt.tiktok.com/ZStRQKLxG/?page=Mall",
  location: "Jawa Timur, Indonesia",
  // Opsional: isi endpoint backend AI (mis. Gemini API proxy) jika nanti ingin jawaban LLM dinamis
  aiEndpoint: "",
};

const CATEGORY_LABELS = {
  semua: "Semua",
  pengkilap: "Pengkilap & Semir",
  shampoo: "Shampoo Wax",
  oil: "Silicon Oil",
  paket: "Paket Hemat",
  detergent: "Detergent Cair",
  aplikator: "Aplikator",
};

/**
 * Katalog resmi lengkap — 23 produk dari folder "Desktop/web produk" (CORNER · PT. Cahya Kriya Group).
 */
const PRODUCTS = [
  {
    sku: "A01",
    name: "QYRA Silicon Ekonomis Emulsion Eco 1000ml",
    category: "pengkilap",
    price: 10043,
    sales: 36454,
    size: "1000ml",
    badge: "Best Seller #1",
    img: "assets/produk-23/p10.jpg",
    desc: "Kilap instan harian! Emulsi silikon ekonomis ukuran 1 liter untuk body motor/mobil, dashboard, dan karet ban. Aman untuk cat serta melindungi body & plastik.",
  },
  {
    sku: "A01.5L",
    name: "Corner Co. Silicon Ekonomis Emulsion Eco 5 Liter",
    category: "pengkilap",
    price: 52000,
    sales: 417,
    size: "5000ml",
    badge: "Jerigen 5L",
    img: "assets/produk-23/p20.jpg",
    desc: "Kemasan jerigen 5L yang sangat ekonomis untuk pemilik cuci motor/mobil steam, bengkel, showroom, atau pemakaian jangka panjang.",
  },
  {
    sku: "A01.5L+1L",
    name: "Corner Co. Paket Silicon Ekonomis (5L + 1L)",
    category: "paket",
    price: 62000,
    sales: 0,
    size: "5L + 1L",
    badge: "Paket Usaha",
    img: "assets/produk-23/p05.jpg",
    desc: "Paket bundling resmi Corner Co. × QYRA: Jerigen Silicon Ekonomis 5 Liter + Botol 1000ml untuk stok usaha cuci steam maupun pemakaian rutin.",
  },
  {
    sku: "A01.5L+1L+PAD",
    name: "Corner Co. Paket Silicon Ekonomis (5L + 1L + Foam Pad)",
    category: "paket",
    price: 66000,
    sales: 0,
    size: "5L + 1L + Spon",
    badge: "Komplit",
    img: "assets/produk-23/p17.jpg",
    desc: "Paket lengkap Silicon Ekonomis Emulsion Eco: Jerigen 5L + Botol 1000ml + Foam Pad Aplikator hitam siap pakai.",
  },
  {
    sku: "A04.KONSENTRAT",
    name: "Corner Co. Konsentrat Semir Premium 1000ml",
    category: "pengkilap",
    price: 35000,
    sales: 0,
    size: "1000ml",
    badge: "Anti Debu",
    img: "assets/produk-23/p02.jpg",
    desc: "Formula konsentrat semir premium untuk kilap instan dan anti debu. Aman untuk ban, dashboard, doortrim, serta body doff.",
  },
  {
    sku: "A02.GUM",
    name: "QYRA Shampo Wax Car Wash & Wax 1000ml",
    category: "shampoo",
    price: 10200,
    sales: 2146,
    size: "1000ml",
    badge: "Top Shampoo",
    img: "assets/produk-23/p09.jpg",
    desc: "Sabun cuci motor & mobil aroma bubblegum segar dengan busa melimpah dan pH netral yang aman untuk cat kendaraan serta dilengkapi wax.",
  },
  {
    sku: "A02.5L",
    name: "Corner Co. Shampoo Wax Mesin & Manual 5 Liter",
    category: "shampoo",
    price: 57000,
    sales: 0,
    size: "5000ml",
    badge: "Jerigen 5L",
    img: "assets/produk-23/p12.jpg",
    desc: "Shampoo & Wax kemasan besar 5 liter untuk cuci mesin maupun manual, busa melimpah dan aman untuk body & cat.",
  },
  {
    sku: "A02.5L+1L",
    name: "Corner Co. Paket Shampoo Wax (5L + 1L)",
    category: "paket",
    price: 67000,
    sales: 0,
    size: "5L + 1L",
    badge: "Cuci & Wax",
    img: "assets/produk-23/p04.jpg",
    desc: "Paket hemat Shampoo Wax Mesin & Manual: Jerigen 5000ml + Botol 1000ml berbusa melimpah dan aman untuk cat.",
  },
  {
    sku: "A02.5L+1L+PAD",
    name: "Corner Co. Paket Shampoo Wax (5L + 1L + Foam Pad)",
    category: "paket",
    price: 71000,
    sales: 0,
    size: "5L + 1L + Spon",
    badge: "Paket Steam",
    img: "assets/produk-23/p22.jpg",
    desc: "Solusi siap pakai usaha cuci motor/mobil: Shampoo Wax 5 Liter + 1 Liter + Foam Pad Aplikator.",
  },
  {
    sku: "A00.OIL",
    name: "Super Premium Silicon 100ml",
    category: "oil",
    price: 15000,
    sales: 814,
    size: "100ml",
    badge: "Premium",
    img: "assets/produk-23/p21.jpg",
    desc: "Silikon oil konsentrasi tinggi untuk kilap instan harian yang lebih pekat, melindungi kelenturan karet ban, aman untuk cat, dan tahan lama.",
  },
  {
    sku: "A00.1L",
    name: "QYRA Silicon Super Premium 1000ml",
    category: "oil",
    price: 135000,
    sales: 0,
    size: "1000ml",
    badge: "Pro Grade",
    img: "assets/produk-23/p14.jpg",
    desc: "Silicon Super Premium kemasan 1 liter untuk kebutuhan detailing profesional, perawatan body & ban, aman untuk cat, dan hasil kilap pekat.",
  },
  {
    sku: "A00.1L+100ML",
    name: "Corner Co. Paket Silicon Super Premium (1L + 100ml)",
    category: "paket",
    price: 148000,
    sales: 0,
    size: "1L + 100ml",
    badge: "Premium Duo",
    img: "assets/produk-23/p07.jpg",
    desc: "Duo Silicon Super Premium resmi Corner Co. × QYRA: ukuran 1000ml untuk stok utama + ukuran praktis 100ml mudah dibawa.",
  },
  {
    sku: "A00.1L+100ML+PAD",
    name: "Corner Co. Paket Silicon Super Premium (1L + 100ml + Pad)",
    category: "paket",
    price: 152000,
    sales: 0,
    size: "1L + 100ml + Spon",
    badge: "Premium Komplit",
    img: "assets/produk-23/p19.jpg",
    desc: "Paket detailing premium: Silicon Super Premium 1000ml + 100ml lengkap dengan Foam Pad Aplikator halus.",
  },
  {
    sku: "A03.PAD",
    name: "QYRA Foam Pad Aplikator Spon Pengkilap",
    category: "aplikator",
    price: 4000,
    sales: 6461,
    size: "1 Pcs",
    badge: "Aksesoris",
    img: "assets/produk-23/p03.jpg",
    desc: "Spon aplikator berpori halus untuk meratakan emulsi silikon, semir ban, dan wax secara presisi tanpa menggores permukaan cat kendaraan.",
  },
  {
    sku: "DC-1L-TF",
    name: "CORNER Detergent Cair 1 Liter — Biru (Tuti Fruty)",
    category: "detergent",
    price: 12000,
    sales: 0,
    size: "1000ml",
    badge: "Detergent 1L",
    img: "assets/produk-23/p01.jpg",
    desc: "Detergent cair bersih, wangi & lembut kemasan 1000ml aroma Tuti Fruty segar produksi CORNER (PT. Cahya Kriya Group).",
  },
  {
    sku: "DC-1L-MB",
    name: "CORNER Detergent Cair 1 Liter — Hijau (Melon Bacarat)",
    category: "detergent",
    price: 12000,
    sales: 0,
    size: "1000ml",
    badge: "Detergent 1L",
    img: "assets/produk-23/p16.jpg",
    desc: "Detergent cair bersih, wangi & lembut kemasan 1000ml aroma Melon Bacarat segar produksi CORNER (PT. Cahya Kriya Group).",
  },
  {
    sku: "DC-5L-TF",
    name: "CORNER Detergent Cair 5 Liter — Aroma Tuti Fruty",
    category: "detergent",
    price: 45000,
    sales: 0,
    size: "5000ml",
    badge: "Detergent 5L",
    img: "assets/produk-23/p11.jpg",
    desc: "Detergent cair 5L aroma Tuti Fruty: wangi tahan lama, kuat mengangkat noda membandel, lembut di kain, dan aman di tangan.",
  },
  {
    sku: "DC-5L-MB",
    name: "CORNER Detergent Cair 5 Liter — Aroma Melon Bacarat",
    category: "detergent",
    price: 45000,
    sales: 0,
    size: "5000ml",
    badge: "Detergent 5L",
    img: "assets/produk-23/p18.jpg",
    desc: "Detergent cair 5L aroma Melon Bacarat: wangi tahan lama, kuat mengangkat noda membandel, lembut di kain, dan aman di tangan.",
  },
  {
    sku: "DC-5L-SB",
    name: "CORNER Detergent Cair 5 Liter — Aroma Sakura Blossom",
    category: "detergent",
    price: 45000,
    sales: 0,
    size: "5000ml",
    badge: "Detergent 5L",
    img: "assets/produk-23/p23.jpg",
    desc: "Detergent cair 5L aroma Sakura Blossom: wangi tahan lama, kuat mengangkat noda membandel, lembut di kain, dan aman di tangan.",
  },
  {
    sku: "DC-5L+1L-TF",
    name: "Paket Detergent Cair Tuti Fruty (5L + 1L)",
    category: "detergent",
    price: 55000,
    sales: 0,
    size: "5L + 1L",
    badge: "Paket Laundry",
    img: "assets/produk-23/p15.jpg",
    desc: "Paket hemat Detergent Cair aroma Tuti Fruty: Jerigen 5 Liter + Botol 1000ml untuk kebutuhan rumah tangga maupun usaha laundry.",
  },
  {
    sku: "DC-5L+1L-MB",
    name: "Paket Detergent Cair Melon Bacarat (5L + 1L)",
    category: "detergent",
    price: 55000,
    sales: 0,
    size: "5L + 1L",
    badge: "Paket Laundry",
    img: "assets/produk-23/p08.jpg",
    desc: "Paket hemat Detergent Cair aroma Melon Bacarat: Jerigen 5 Liter + Botol 1000ml untuk kebutuhan rumah tangga maupun usaha laundry.",
  },
  {
    sku: "DC-5L+1L-SB",
    name: "Paket Detergent Cair Sakura Blossom (5L + 1L)",
    category: "detergent",
    price: 55000,
    sales: 0,
    size: "5L + 1L",
    badge: "Paket Laundry",
    img: "assets/produk-23/p06.jpg",
    desc: "Paket hemat Detergent Cair aroma Sakura Blossom: Jerigen 5 Liter + Botol 1000ml untuk kebutuhan rumah tangga maupun usaha laundry.",
  },
];

const FALLBACK_SVG =
  "data:image/svg+xml;charset=UTF-8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#191f2c"/><stop offset="100%" stop-color="#0b0e14"/></linearGradient></defs><rect width="400" height="400" fill="url(#g)"/><circle cx="200" cy="175" r="56" fill="#f5a623" fill-opacity="0.16" stroke="#f5a623" stroke-opacity="0.5" stroke-width="2"/><text x="200" y="191" font-family="sans-serif" font-size="48" font-weight="700" text-anchor="middle" fill="#f5a623">Q</text><text x="200" y="272" font-family="sans-serif" font-size="20" font-weight="700" text-anchor="middle" fill="#f3f5f8">QYRA AUTO CARE</text><text x="200" y="298" font-family="sans-serif" font-size="13" text-anchor="middle" fill="#98a2b3">Official by Corner Co.</text></svg>`
  );

const CART_KEY = "corner_co_qyra_cart_v1";

let state = {
  category: "semua",
  search: "",
  sort: "terlaris",
  cart: loadCart(),
};

function loadCart() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((i) => i && PRODUCTS.some((p) => p.sku === i.sku)) : [];
  } catch {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(state.cart));
  } catch {
    // ignore storage errors
  }
}

function formatRupiah(num) {
  return "Rp " + Number(num || 0).toLocaleString("id-ID");
}

function formatSold(num) {
  if (!num || num <= 0) return "Ready Stock";
  return Number(num).toLocaleString("id-ID") + " terjual";
}

function getHiResUrl(url) {
  return typeof url === "string" ? url.replace(/_tn$/, "") : FALLBACK_SVG;
}

function getProduct(sku) {
  return PRODUCTS.find((p) => p.sku === sku);
}

function imgAttrs(src, alt) {
  return `src="${getHiResUrl(src)}" data-fallback="${src}" alt="${alt.replace(/"/g, "&quot;")}" loading="lazy"`;
}

// Keep the photo and its brand mark in one square at every display size.
function catalogPhoto(p, className = "") {
  return `<span class="catalog-photo ${className}"><img ${imgAttrs(p.img, p.name)} /></span>`;
}

function attachImageFallbacks(root = document) {
  root.querySelectorAll("img[data-fallback]").forEach((img) => {
    img.addEventListener("error", function handleErr() {
      const fb = img.getAttribute("data-fallback");
      if (fb && img.src !== fb) {
        img.src = fb;
        img.removeAttribute("data-fallback");
      } else {
        img.removeEventListener("error", handleErr);
        img.src = FALLBACK_SVG;
      }
    });
  });
}

function showToast(message) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => el.classList.remove("show"), 2300);
}

function buildWaLink(customText) {
  const text = encodeURIComponent(customText);
  return `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${text}`;
}

function wireStoreLinks() {
  const defaultWaMsg = `Halo admin ${STORE_CONFIG.storeName}, saya ingin bertanya / pesan produk ${STORE_CONFIG.brandLine}.`;
  const waHref = buildWaLink(defaultWaMsg);

  ["mobile-wa-link", "cta-wa-link", "footer-wa-link"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.href = waHref;
  });
  const customWa = document.getElementById("custom-wa-link");
  if (customWa) {
    customWa.href = buildWaLink(
      `Halo admin ${STORE_CONFIG.storeName}, saya tertarik konsultasi pesanan kualitas custom untuk produk ${STORE_CONFIG.brandLine}.`
    );
  }
  ["hero-shopee-link", "cta-shopee-link", "footer-shopee-link", "drawer-shopee-link"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.href = STORE_CONFIG.shopeeUrl;
  });
  ["hero-tiktok-link", "cta-tiktok-link", "footer-tiktok-link", "drawer-tiktok-link"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.href = STORE_CONFIG.tiktokUrl;
  });
  const tokpedFooter = document.getElementById("footer-tokopedia-link");
  if (tokpedFooter && STORE_CONFIG.tokopediaUrl) {
    tokpedFooter.href = STORE_CONFIG.tokopediaUrl;
  }
}

function getFilteredProducts() {
  const q = state.search.trim().toLowerCase();
  let list = PRODUCTS.filter((p) => {
    const matchCat = state.category === "semua" || p.category === state.category;
    const matchQuery =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.sku.toLowerCase().includes(q) ||
      p.size.toLowerCase().includes(q) ||
      p.desc.toLowerCase().includes(q);
    return matchCat && matchQuery;
  });

  if (state.sort === "harga-asc") list.sort((a, b) => a.price - b.price);
  else if (state.sort === "harga-desc") list.sort((a, b) => b.price - a.price);
  else if (state.sort === "nama") list.sort((a, b) => a.name.localeCompare(b.name, "id"));
  else list.sort((a, b) => b.sales - a.sales || a.price - b.price);

  return list;
}

const ICON_SHOPEE_SVG = `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 6h-2c0-2.76-2.24-5-5-5S7 3.24 7 6H5c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-7-3c1.66 0 3 1.34 3 3H9c0-1.66 1.34-3 3-3zm0 14.5c-1.93 0-3.3-.91-3.38-2.25h1.52c.06.59.79 1.03 1.86 1.03 1.02 0 1.66-.42 1.66-1.06 0-.55-.39-.88-1.35-1.1l-1.02-.23c-1.49-.34-2.29-1.01-2.29-2.16 0-1.34 1.17-2.23 2.97-2.23 1.75 0 2.98.87 3.06 2.13h-1.5c-.07-.56-.69-.92-1.59-.92-.92 0-1.46.37-1.46.96 0 .52.38.82 1.29 1.03l1.03.24c1.63.37 2.38 1.01 2.38 2.22 0 1.43-1.19 2.34-3.18 2.34z"/></svg>`;

const ICON_TIKTOK_SVG = `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.2a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.73a8.19 8.19 0 0 0 4.76 1.52v-3.4a4.85 4.85 0 0 1-1-.16z"/></svg>`;

function renderProductCard(p, animIdx = 0) {
  const isDet = p.category === "detergent";
  const delay = Math.min(animIdx, 7) * 35;
  return `
    <article class="product-card anim-in ${isDet ? "is-detergent" : "is-auto"}" style="animation-delay:${delay}ms">
      <button type="button" class="product-thumb" data-quickview="${p.sku}" aria-label="Detail ${p.name}" aria-haspopup="dialog">
        ${catalogPhoto(p)}
        <span class="product-badge">${p.badge}</span>
        <span class="product-sku-tag">${p.sku}</span>
      </button>
      <div class="product-body">
        <div class="product-cat ${isDet ? "is-detergent" : ""}">${CATEGORY_LABELS[p.category] || p.category}</div>
        <h3 class="product-title"><button type="button" data-quickview="${p.sku}" aria-haspopup="dialog">${p.name}</button></h3>
        <div class="product-meta">
          <span class="product-price">${formatRupiah(p.price)}</span>
          <span class="product-sold">${formatSold(p.sales)}</span>
        </div>
        <div class="product-actions">
          <button class="btn btn-primary btn-sm" data-add="${p.sku}" type="button" aria-label="Tambah ${p.name} ke keranjang" title="Tambah ke keranjang">${ICON_CART_PLUS_SVG}<span>+ Keranjang</span></button>
          <a class="btn btn-icon-shopee" href="${STORE_CONFIG.shopeeUrl}" target="_blank" rel="noopener" title="Beli di Shopee QYRA Auto Official" aria-label="Beli ${p.name} di Shopee">${ICON_SHOPEE_SVG}</a>
          <a class="btn btn-icon-tiktok" href="${STORE_CONFIG.tiktokUrl}" target="_blank" rel="noopener" title="Beli di TikTok Shop Corner Co." aria-label="Beli ${p.name} di TikTok Shop">${ICON_TIKTOK_SVG}</a>
        </div>
      </div>
    </article>`;
}

function renderProducts() {
  document.querySelectorAll("#filter-pills .pill").forEach((pill) => {
    pill.setAttribute("aria-pressed", String(pill.dataset.category === state.category));
  });
  const grid = document.getElementById("product-grid");
  const empty = document.getElementById("empty-state");
  const items = getFilteredProducts();

  if (!items.length) {
    grid.innerHTML = "";
    empty.classList.remove("hidden");
    return;
  }

  empty.classList.add("hidden");

  if (state.category === "semua") {
    const autoItems = items.filter((p) => p.category !== "detergent");
    const detItems = items.filter((p) => p.category === "detergent");
    let html = "";

    if (autoItems.length) {
      html += `
        <div class="catalog-group-header auto">
          <div>
            <div class="catalog-group-title">Perawatan Kendaraan — QYRA Auto Care</div>
            <div class="catalog-group-sub">Semir ban, pengkilap body, shampoo wax, silicon oil premium, paket usaha &amp; aplikator</div>
          </div>
          <span class="catalog-group-count">${autoItems.length} Produk</span>
        </div>
        ${autoItems.map(renderProductCard).join("")}`;
    }

    if (detItems.length) {
      html += `
        <div class="catalog-group-header detergent">
          <div>
            <div class="catalog-group-title">Detergent Cair — Home &amp; Laundry Care</div>
            <div class="catalog-group-sub">Varian aroma Tuti Fruty, Melon Bacarat, dan Sakura Blossom (1L, 5L &amp; Paket 5L + 1L)</div>
          </div>
          <span class="catalog-group-count">${detItems.length} Produk</span>
        </div>
        ${detItems.map(renderProductCard).join("")}`;
    }

    grid.innerHTML = html;
  } else {
    grid.innerHTML = items.map(renderProductCard).join("");
  }

  attachImageFallbacks(grid);

  grid.querySelectorAll("[data-add]").forEach((btn) => {
    btn.addEventListener("click", () => addToCart(btn.getAttribute("data-add")));
  });
  grid.querySelectorAll("[data-quickview]").forEach((el) => {
    el.addEventListener("click", () => openProductModal(el.getAttribute("data-quickview"), el));
  });
}

function addToCart(sku, qty = 1) {
  const product = getProduct(sku);
  if (!product) return;
  const existing = state.cart.find((item) => item.sku === sku);
  if (existing) existing.qty += qty;
  else state.cart.push({ sku, qty });
  saveCart();
  renderCart();
  showToast(`"${product.sku}" ditambahkan ke keranjang`);
}

function updateCartQty(sku, delta) {
  const idx = state.cart.findIndex((i) => i.sku === sku);
  if (idx === -1) return;
  state.cart[idx].qty += delta;
  if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
  saveCart();
  renderCart();
}

function removeFromCart(sku) {
  state.cart = state.cart.filter((i) => i.sku !== sku);
  saveCart();
  renderCart();
}

function renderCart() {
  const badge = document.getElementById("cart-badge");
  const container = document.getElementById("cart-items");
  const subtotalEl = document.getElementById("cart-subtotal");

  const totalQty = state.cart.reduce((sum, i) => sum + i.qty, 0);
  badge.textContent = totalQty;
  const stickyBadge = document.getElementById("sticky-cart-badge");
  if (stickyBadge) stickyBadge.textContent = totalQty;

  if (!state.cart.length) {
    container.innerHTML = `<div class="cart-empty"><p>Keranjang belanja Anda masih kosong.</p><p>Pilih produk QYRA favorit dari katalog untuk mulai memesan.</p></div>`;
    subtotalEl.textContent = "Rp 0";
    return;
  }

  let subtotal = 0;
  container.innerHTML = state.cart
    .map((entry) => {
      const p = getProduct(entry.sku);
      if (!p) return "";
      const lineTotal = p.price * entry.qty;
      subtotal += lineTotal;
      return `
        <div class="cart-item">
          ${catalogPhoto(p)}
          <div>
            <div class="cart-item-title">${p.name}</div>
            <div class="cart-item-price">${formatRupiah(p.price)} × ${entry.qty} = ${formatRupiah(lineTotal)}</div>
            <div class="cart-item-controls">
              <div class="qty-box">
                <button type="button" data-qty-dec="${p.sku}" aria-label="Kurangi">−</button>
                <span>${entry.qty}</span>
                <button type="button" data-qty-inc="${p.sku}" aria-label="Tambah">+</button>
              </div>
              <button type="button" class="remove-item" data-remove="${p.sku}">Hapus</button>
            </div>
          </div>
        </div>`;
    })
    .join("");

  subtotalEl.textContent = formatRupiah(subtotal);
  attachImageFallbacks(container);

  container.querySelectorAll("[data-qty-dec]").forEach((b) =>
    b.addEventListener("click", () => updateCartQty(b.getAttribute("data-qty-dec"), -1))
  );
  container.querySelectorAll("[data-qty-inc]").forEach((b) =>
    b.addEventListener("click", () => updateCartQty(b.getAttribute("data-qty-inc"), 1))
  );
  container.querySelectorAll("[data-remove]").forEach((b) =>
    b.addEventListener("click", () => removeFromCart(b.getAttribute("data-remove")))
  );
}

function openCart() {
  document.getElementById("cart-backdrop").classList.remove("hidden");
  document.getElementById("cart-drawer").classList.remove("hidden");
}

function closeCart() {
  document.getElementById("cart-backdrop").classList.add("hidden");
  document.getElementById("cart-drawer").classList.add("hidden");
}

let lastReceiptBlob = null;
let lastReceiptFilename = "nota-corner-co.png";
let lastReceiptWaUrl = "";
let lastReceiptText = "";

function loadImageEl(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function roundRectPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function wrapCanvasText(ctx, text, maxWidth) {
  const words = String(text || "").split(" ");
  const lines = [];
  let line = "";
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = w;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines.slice(0, 2);
}

async function generateOrderReceiptCanvas(cartItems, buyerName, buyerCity, orderCode) {
  const canvas = document.getElementById("wa-receipt-canvas");
  const ctx = canvas.getContext("2d");

  const W = 760;
  const pad = 40;
  const rowH = 112;
  const headerH = 165;
  const buyerH = buyerName || buyerCity ? 78 : 22;
  const totalH = 185;
  const H = headerH + buyerH + cartItems.length * rowH + totalH;

  canvas.width = W;
  canvas.height = H;

  // Clean white background
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, W, H);

  // Bold Corner Blue top accent bar
  ctx.fillStyle = "#0066cc";
  ctx.fillRect(0, 0, W, 12);

  // Official Logo
  const logoImg = await loadImageEl("assets/logo-corner.png");
  if (logoImg) {
    const lh = 56;
    const lw = (logoImg.naturalWidth / logoImg.naturalHeight) * lh;
    ctx.drawImage(logoImg, pad, 36, lw, lh);
  } else {
    ctx.fillStyle = "#0066cc";
    ctx.font = "800 32px Inter, sans-serif";
    ctx.fillText("CORNER CO.", pad, 76);
  }

  // Order badge on top-right
  const nowStr = new Date().toLocaleString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
  ctx.textAlign = "right";
  ctx.fillStyle = "#0066cc";
  ctx.font = "800 16px Inter, sans-serif";
  ctx.fillText("NOTA PESANAN RESMI", W - pad, 56);
  ctx.fillStyle = "#111318";
  ctx.font = "700 18px Inter, sans-serif";
  ctx.fillText(orderCode, W - pad, 82);
  ctx.fillStyle = "#64748b";
  ctx.font = "500 14px Inter, sans-serif";
  ctx.fillText(`${nowStr} WIB`, W - pad, 104);
  ctx.textAlign = "left";

  // Divider line
  ctx.fillStyle = "#e5e9f0";
  ctx.fillRect(pad, 134, W - pad * 2, 1.5);

  let y = 160;

  // Buyer info box
  if (buyerName || buyerCity) {
    roundRectPath(ctx, pad, y - 6, W - pad * 2, 62, 12);
    ctx.fillStyle = "#f5f7fa";
    ctx.fill();
    ctx.fillStyle = "#64748b";
    ctx.font = "700 12px Inter, sans-serif";
    ctx.fillText("DATA PEMESAN", pad + 18, y + 16);
    ctx.fillStyle = "#111318";
    ctx.font = "700 16px Inter, sans-serif";
    const infoParts = [];
    if (buyerName) infoParts.push(buyerName);
    if (buyerCity) infoParts.push(buyerCity);
    ctx.fillText(infoParts.join("  ·  "), pad + 18, y + 40);
    y += 78;
  }

  // Product rows with REAL product thumbnails
  let subtotal = 0;
  for (let i = 0; i < cartItems.length; i++) {
    const entry = cartItems[i];
    const p = entry.product;
    const lineTotal = p.price * entry.qty;
    subtotal += lineTotal;

    // Subtle card background
    roundRectPath(ctx, pad, y, W - pad * 2, rowH - 14, 14);
    ctx.fillStyle = "#f8fafc";
    ctx.fill();
    ctx.strokeStyle = "#e5e9f0";
    ctx.lineWidth = 1;
    ctx.stroke();

    // Product image thumbnail box
    roundRectPath(ctx, pad + 12, y + 11, 76, 76, 10);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.strokeStyle = "#e2e8f0";
    ctx.stroke();

    const pImg = await loadImageEl(p.img);
    if (pImg) {
      ctx.save();
      roundRectPath(ctx, pad + 14, y + 13, 72, 72, 8);
      ctx.clip();
      const ratio = Math.min(72 / pImg.naturalWidth, 72 / pImg.naturalHeight);
      const dw = pImg.naturalWidth * ratio;
      const dh = pImg.naturalHeight * ratio;
      ctx.drawImage(pImg, pad + 14 + (72 - dw) / 2, y + 13 + (72 - dh) / 2, dw, dh);
      ctx.restore();
    }

    // SKU tag
    ctx.fillStyle = p.category === "detergent" ? "#0d9488" : "#0066cc";
    ctx.font = "800 12px Inter, sans-serif";
    ctx.fillText(`${p.sku} · ${p.size}`, pad + 104, y + 28);

    // Product title
    ctx.fillStyle = "#111318";
    ctx.font = "700 16px Inter, sans-serif";
    const lines = wrapCanvasText(ctx, p.name, 385);
    lines.forEach((ln, li) => ctx.fillText(ln, pad + 104, y + 50 + li * 20));

    // Qty & line total (right aligned)
    ctx.textAlign = "right";
    ctx.fillStyle = "#64748b";
    ctx.font = "600 14px Inter, sans-serif";
    ctx.fillText(`${entry.qty} × ${formatRupiah(p.price)}`, W - pad - 16, y + 40);
    ctx.fillStyle = "#0066cc";
    ctx.font = "800 19px Inter, sans-serif";
    ctx.fillText(formatRupiah(lineTotal), W - pad - 16, y + 66);
    ctx.textAlign = "left";

    y += rowH;
  }

  // Subtotal banner
  y += 10;
  roundRectPath(ctx, pad, y, W - pad * 2, 72, 14);
  ctx.fillStyle = "#0066cc";
  ctx.fill();
  ctx.fillStyle = "#dbeafe";
  ctx.font = "600 15px Inter, sans-serif";
  ctx.fillText("ESTIMASI SUBTOTAL PESANAN", pad + 22, y + 42);
  ctx.textAlign = "right";
  ctx.fillStyle = "#ffffff";
  ctx.font = "800 28px Inter, sans-serif";
  ctx.fillText(formatRupiah(subtotal), W - pad - 22, y + 45);
  ctx.textAlign = "left";

  // Footer note
  y += 106;
  ctx.fillStyle = "#64748b";
  ctx.font = "500 13px Inter, sans-serif";
  ctx.fillText("* Harga belum termasuk ongkir. Admin akan mengonfirmasi stok & ongkir via WhatsApp.", pad, y);
  ctx.fillStyle = "#111318";
  ctx.font = "700 13px Inter, sans-serif";
  ctx.fillText("WhatsApp Resmi: 0851-1327-6137  ·  PT. Cahya Kriya Group  ·  Jawa Timur, Indonesia", pad, y + 26);

  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve({ blob, dataUrl: canvas.toDataURL("image/png"), subtotal }), "image/png");
  });
}

async function checkoutViaWhatsApp() {
  if (!state.cart.length) {
    showToast("Keranjang masih kosong, pilih produk dulu ya.");
    return;
  }
  const name = document.getElementById("buyer-name").value.trim();
  const city = document.getElementById("buyer-city").value.trim();

  const cartItems = state.cart
    .map((entry) => ({ qty: entry.qty, product: getProduct(entry.sku) }))
    .filter((x) => x.product);

  if (!cartItems.length) return;

  const orderNum = String(Math.floor(1000 + Math.random() * 9000));
  const now = new Date();
  const dTag = `${String(now.getDate()).padStart(2, "0")}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getFullYear()).slice(-2)}`;
  const orderCode = `CRN-${dTag}-${orderNum}`;

  let subtotal = 0;
  const lines = cartItems.map((entry, idx) => {
    const p = entry.product;
    const lineTotal = p.price * entry.qty;
    subtotal += lineTotal;
    return `${idx + 1}. *[${p.sku}]* ${p.name}\n   ${entry.qty} × ${formatRupiah(p.price)} = *${formatRupiah(lineTotal)}*`;
  });

  const msgParts = [
    `Halo admin *${STORE_CONFIG.storeName} (${STORE_CONFIG.brandLine})*,`,
    `Saya ingin memesan (Kode: *${orderCode}*):`,
    "",
    lines.join("\n"),
    "",
    `*Estimasi Subtotal:* ${formatRupiah(subtotal)}`,
  ];
  if (name) msgParts.push(`*Nama:* ${name}`);
  if (city) msgParts.push(`*Kota Tujuan:* ${city}`);
  msgParts.push("", "*(Lampiran gambar nota pesanan menyusul / terlampir)*", "Mohon info ongkir & ketersediaan stok. Terima kasih!");

  lastReceiptText = msgParts.join("\n");
  lastReceiptWaUrl = buildWaLink(lastReceiptText);
  lastReceiptFilename = `nota-${orderCode}.png`;

  showToast("Menyiapkan template gambar nota pesanan...");
  const { blob, dataUrl } = await generateOrderReceiptCanvas(cartItems, name, city, orderCode);
  lastReceiptBlob = blob;

  document.getElementById("wa-receipt-img").src = dataUrl;
  document.getElementById("wa-text-only-link").href = lastReceiptWaUrl;

  const shareBtn = document.getElementById("wa-share-btn");
  const canShareFiles =
    blob &&
    navigator.canShare &&
    navigator.canShare({ files: [new File([blob], lastReceiptFilename, { type: "image/png" })] });
  shareBtn.classList.toggle("hidden", !canShareFiles);

  closeCart();
  document.getElementById("wa-receipt-backdrop").classList.remove("hidden");
}

function initWaReceiptModal() {
  const backdrop = document.getElementById("wa-receipt-backdrop");
  const closeBtn = document.getElementById("close-wa-receipt-btn");
  const shareBtn = document.getElementById("wa-share-btn");
  const copyOpenBtn = document.getElementById("wa-copy-open-btn");
  const downloadBtn = document.getElementById("wa-download-btn");

  const closeModal = () => backdrop.classList.add("hidden");
  closeBtn.addEventListener("click", closeModal);
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closeModal();
  });

  shareBtn.addEventListener("click", async () => {
    if (!lastReceiptBlob) return;
    try {
      const file = new File([lastReceiptBlob], lastReceiptFilename, { type: "image/png" });
      await navigator.share({ files: [file], text: lastReceiptText, title: "Nota Pesanan Corner Co." });
    } catch {
      // user cancelled share
    }
  });

  copyOpenBtn.addEventListener("click", async () => {
    let copied = false;
    if (lastReceiptBlob && navigator.clipboard && window.ClipboardItem) {
      try {
        await navigator.clipboard.write([new ClipboardItem({ "image/png": lastReceiptBlob })]);
        copied = true;
      } catch {
        copied = false;
      }
    }
    if (copied) {
      showToast("Gambar nota disalin! Tekan Tempel/Paste di WhatsApp.");
    } else {
      showToast("Membuka WhatsApp — klik Download Gambar untuk melampirkan.");
    }
    window.open(lastReceiptWaUrl, "_blank", "noopener");
  });

  downloadBtn.addEventListener("click", () => {
    if (!lastReceiptBlob) return;
    const a = document.createElement("a");
    a.href = URL.createObjectURL(lastReceiptBlob);
    a.download = lastReceiptFilename;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    showToast(`Gambar ${lastReceiptFilename} tersimpan!`);
  });
}

const ICON_CART_PLUS_SVG = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path><line x1="12" y1="8" x2="12" y2="14"></line><line x1="9" y1="11" x2="15" y2="11"></line></svg>`;

let productTrigger = null;
function openProductModal(sku, trigger = document.activeElement) {
  const p = getProduct(sku);
  if (!p) return;
  const body = document.getElementById("modal-body");
  body.innerHTML = `
    ${catalogPhoto(p, "modal-img")}
    <div class="modal-info">
      <div class="product-cat ${p.category === "detergent" ? "is-detergent" : ""}">${CATEGORY_LABELS[p.category] || p.category} · ${p.badge}</div>
      <h3 id="modal-title">${p.name}</h3>
      <div class="modal-price">${formatRupiah(p.price)}</div>
      <div class="modal-meta-row">
        <span class="modal-chip">SKU: ${p.sku}</span>
        <span class="modal-chip">Ukuran: ${p.size}</span>
        <span class="modal-chip">${formatSold(p.sales)}</span>
      </div>
      <p class="modal-desc">${p.desc}</p>
      <div class="modal-actions-primary">
        <button class="btn btn-blue btn-lg modal-order-btn" id="modal-order-btn" type="button">Pesan</button>
        <button class="btn btn-icon-cart" id="modal-add-btn" type="button" title="Tambah ke Keranjang" aria-label="Tambah ${p.name} ke Keranjang">${ICON_CART_PLUS_SVG}</button>
      </div>
      <div class="modal-actions-mp">
        <a class="btn btn-shopee btn-sm" href="${STORE_CONFIG.shopeeUrl}" target="_blank" rel="noopener">${ICON_SHOPEE_SVG} Shopee</a>
        <a class="btn btn-dark btn-sm" href="${STORE_CONFIG.tiktokUrl}" target="_blank" rel="noopener">${ICON_TIKTOK_SVG} TikTok Shop</a>
      </div>
    </div>`;

  attachImageFallbacks(body);
  document.getElementById("modal-order-btn").addEventListener("click", () => {
    const existing = state.cart.find((item) => item.sku === p.sku);
    if (!existing) {
      state.cart.push({ sku: p.sku, qty: 1 });
      saveCart();
      renderCart();
    }
    closeProductModal();
    checkoutViaWhatsApp();
  });
  document.getElementById("modal-add-btn").addEventListener("click", () => {
    addToCart(p.sku, 1);
  });

  productTrigger = trigger;
  document.getElementById("modal-backdrop").classList.remove("hidden");
  body.scrollTop = 0;
  document.getElementById("close-modal-btn").focus({ preventScroll: true });
}

function closeProductModal() {
  document.getElementById("modal-backdrop").classList.add("hidden");
  if (productTrigger?.isConnected) productTrigger.focus({ preventScroll: true });
  productTrigger = null;
}

function initEvents() {
  // Filters
  document.querySelectorAll("#filter-pills .pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#filter-pills .pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.category = btn.getAttribute("data-category");
      renderProducts();
    });
  });

  document.getElementById("search-input").addEventListener("input", (e) => {
    state.search = e.target.value;
    document.getElementById("hero-search-input").value = state.search;
    renderProducts();
  });

  document.getElementById("sort-select").addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderProducts();
  });

  document.getElementById("reset-filter-btn").addEventListener("click", () => {
    state.category = "semua";
    state.search = "";
    state.sort = "terlaris";
    document.getElementById("search-input").value = "";
    document.getElementById("hero-search-input").value = "";
    document.getElementById("sort-select").value = "terlaris";
    document.querySelectorAll("#filter-pills .pill").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-category") === "semua");
    });
    renderProducts();
  });

  // Bundle quick-add
  document.querySelectorAll(".add-bundle-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      addToCart(btn.getAttribute("data-sku"), 1);
      openCart();
    });
  });

  // Cart drawer
  document.getElementById("open-cart-btn").addEventListener("click", openCart);
  document.getElementById("close-cart-btn").addEventListener("click", closeCart);
  document.getElementById("cart-backdrop").addEventListener("click", closeCart);
  document.getElementById("checkout-wa-btn").addEventListener("click", checkoutViaWhatsApp);

  // Modal
  document.getElementById("close-modal-btn").addEventListener("click", closeProductModal);
  document.getElementById("modal-backdrop").addEventListener("click", (e) => {
    if (e.target.id === "modal-backdrop") closeProductModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeCart();
      closeProductModal();
    }
  });

  // Mobile nav
  const mobileBtn = document.getElementById("mobile-menu-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");
  mobileBtn.addEventListener("click", () => mobileDrawer.classList.toggle("open"));
  mobileDrawer.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => mobileDrawer.classList.remove("open"))
  );

  // FAQ accordion
  document.querySelectorAll("#faq-list .faq-q").forEach((qBtn) => {
    qBtn.addEventListener("click", () => {
      const item = qBtn.closest(".faq-item");
      const isOpen = item.classList.toggle("open");
      qBtn.setAttribute("aria-expanded", String(isOpen));
    });
  });
}

/* =========================
   CS AI Widget (QYRA AI)
   ========================= */
function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function generateAiReply(rawText) {
  const q = rawText.toLowerCase();
  const waHref = buildWaLink(`Halo admin ${STORE_CONFIG.storeName}, saya dari web resmi ingin konsultasi tentang: ${rawText}`);

  // Cek isi keranjang
  if (/(keranjang|cart|pesanan saya|total belanja|cek order)/.test(q)) {
    if (!state.cart.length) {
      return {
        html: `<p>Keranjang Anda masih kosong saat ini. Mau saya rekomendasikan paket terlaris dari <strong>Corner Co.</strong>?</p>`,
        skus: ["A01", "A02.GUM"],
        handoff: false,
      };
    }
    let subtotal = 0;
    const summary = state.cart
      .map((i) => {
        const p = getProduct(i.sku);
        if (!p) return "";
        const line = p.price * i.qty;
        subtotal += line;
        return `• <strong>${escapeHtml(p.sku)}</strong> × ${i.qty} = ${formatRupiah(line)}`;
      })
      .filter(Boolean)
      .join("<br>");
    return {
      html: `<p>Berikut isi keranjang Anda saat ini:</p><p>${summary}</p><p><strong>Estimasi Subtotal: ${formatRupiah(subtotal)}</strong></p><p>Klik tombol <em>Keranjang</em> di atas untuk checkout via WhatsApp, Shopee, atau TikTok Shop.</p>`,
      skus: [],
      handoff: true,
    };
  }

  // Sapaan
  if (/^(halo|hai|hi|p|assalam|selamat (pagi|siang|sore|malam)|permisi)/.test(q)) {
    return {
      html: `<p>Halo! Saya <strong>QYRA AI</strong>, asisten CS resmi <strong>Corner Co. (PT. Cahya Kriya Group)</strong>. Ada yang bisa saya bantu hari ini — rekomendasi produk, info paket hemat, cara pakai, atau grosir 5L?</p>`,
      skus: ["A01", "A01+A02"],
      handoff: false,
    };
  }

  // Perbedaan A01 vs A00
  if (/(beda|perbedaan|banding).*(a01|a00)|a01.*a00|a00.*a01|silicon oil/.test(q)) {
    return {
      html: `<p><strong>Perbedaan A01 Eco vs A00 Silicon Oil:</strong></p><p>• <strong>A01 Eco (1000ml)</strong> — emulsi silikon ekonomis serbaguna, ideal untuk pemakaian rutin harian di body &amp; ban.<br>• <strong>A00 Silicon Oil (100ml / 1L)</strong> — silikon oil konsentrasi tinggi (1000cps), kilap lebih pekat &amp; perlindungan karet lebih tahan lama.</p>`,
      skus: ["A01", "A00.OIL", "A00.1L"],
      handoff: false,
    };
  }

  // Kualitas custom / maklon / formulasi khusus
  if (/(custom|kustom|maklon|oem|private label|formula|request|aroma|kekentalan|viskositas|grade khusus)/.test(q)) {
    const customWa = buildWaLink(
      `Halo admin ${STORE_CONFIG.storeName}, saya ingin konsultasi pesanan kualitas custom (formulasi/aroma/kemasan) untuk produk ${STORE_CONFIG.brandLine}.`
    );
    return {
      html: `<p><strong>Bisa banget!</strong> Jika Anda menginginkan <strong>kualitas custom</strong> (penyesuaian tingkat kilap, kekentalan, aroma, atau kemasan khusus), tim <strong>Corner Co. (PT. Cahya Kriya Group)</strong> siap membantu.</p><p>Silakan klik tombol di bawah untuk langsung berdiskusi kebutuhan spesifikasi &amp; penawarannya dengan admin kami:</p>`,
      skus: [],
      handoff: true,
      waHref: customWa,
    };
  }

  // Grosir / Reseller / 5L / Usaha cuci steam
  if (/(grosir|reseller|partai|bengkel|steam|cuci mobil|cuci motor|jerigen|5l|5 liter|usaha)/.test(q)) {
    return {
      html: `<p>Untuk kebutuhan <strong>usaha cuci steam, bengkel, komunitas, atau reseller</strong>, kami menyediakan kemasan <strong>jerigen 5 Liter</strong> yang jauh lebih hemat per kendaraan.</p><p>Silakan pilih produk di bawah atau chat admin WA untuk penawaran harga grosir khusus:</p>`,
      skus: ["A01.5L", "DC-5L-MB", "DC-5L-SB"],
      handoff: true,
    };
  }

  // Paket hemat / bundling
  if (/(paket|hemat|bundl|promo|combo|laris|best seller)/.test(q)) {
    return {
      html: `<p>Ini <strong>paket bundling paling laris</strong> dari Corner Co. × QYRA Auto Official:</p><p>• <strong>QYRA HEMAT 2 (A01+A02)</strong> — 6.461+ terjual, sudah dapat Pengkilap 1L + Shampoo Wax 1L.<br>• <strong>QYRA HEMAT 1 (A01+A03.PAD)</strong> — 3.677+ terjual, Pengkilap 1L + Foam Pad siap pakai.</p>`,
      skus: ["A01", "A02.GUM", "A03.PAD"],
      handoff: false,
    };
  }

  // Cara pakai
  if (/(cara pakai|aturan pakai|penggunaan|pakai|oles|campur)/.test(q)) {
    return {
      html: `<p><strong>3 Langkah Pakai Produk QYRA:</strong></p><p>1. Cuci bersih kendaraan dengan <strong>Shampoo Wax A02</strong> (pH Netral, busa melimpah).<br>2. Bilas &amp; keringkan.<br>3. Oleskan <strong>Pengkilap A01 / A00</strong> tipis merata memakai <strong>Foam Pad A03</strong>, lalu biarkan meresap atau lap microfiber.</p>`,
      skus: ["A02.GUM", "A03.PAD"],
      handoff: false,
    };
  }

  // Doff / Aman cat / dashboard
  if (/(doff|matte|cat|aman|dashboard|doortrim|trim|jamur|karet|hitam)/.test(q)) {
    return {
      html: `<p>Ya, <strong>aman</strong> untuk pemakaian rutin! Shampoo Wax <strong>A02</strong> memiliki pH Netral aman bagi cat. Untuk <strong>body doff, dashboard, doortrim, &amp; karet ban</strong>, aplikasikan tipis &amp; merata memakai <strong>A01</strong> atau <strong>A04 Konsentrat</strong> dengan spons aplikator.</p>`,
      skus: ["A04.KONSENTRAT", "A01", "A03.PAD"],
      handoff: false,
    };
  }

  // Rekomendasi motor / mobil / pemula
  if (/(motor|mobil|rekomendasi|saran|pemula|cocok|bagus|terbaik)/.test(q)) {
    return {
      html: `<p>Untuk perawatan motor maupun mobil harian, paling pas mulai dari <strong>A01 (36.454+ terjual)</strong> atau langsung ambil <strong>QYRA HEMAT 2 (A01+A02)</strong> supaya dapat sabun cuci + pengkilap sekaligus.</p>`,
      skus: ["A01", "A02.GUM", "A00.OIL"],
      handoff: false,
    };
  }

  // Detergent Cair 5L
  if (/(detergen|deterjen|sabun cuci baju|laundry|melon|bacarat|sakura|tuty|tuti|fruty|fruity)/.test(q)) {
    return {
      html: `<p>Kami menyediakan <strong>CORNER Detergent Cair 5 Liter</strong> dalam 3 pilihan aroma segar (wangi tahan lama, kuat angkat noda, lembut di kain &amp; aman di tangan):</p>`,
      skus: ["DC-5L-MB", "DC-5L-SB", "DC-5L-TF"],
      handoff: false,
    };
  }

  // Shampoo
  if (/(shampoo|sampo|sabun|cuci|bubblegum|busa|wax|a02)/.test(q)) {
    return {
      html: `<p>Untuk cuci kendaraan berbusa melimpah &amp; wangi bubblegum, kami punya <strong>A02 Shampoo Wax pH Balance</strong> ukuran 1 Liter dan 5 Liter:</p>`,
      skus: ["A02.GUM"],
      handoff: false,
    };
  }

  // Pengiriman / COD / ongkir / lacak / komplain / WA
  if (/(kirim|ongkir|ekspedisi|cod|shopee|tiktok|resi|lacak|retu?r|komplain|batal|bayar|wa|admin|kontak|lokasi|alamat)/.test(q)) {
    return {
      html: `<p>Pengiriman setiap hari kerja dari gudang resmi <strong>Corner Co. (PT. Cahya Kriya Group)</strong> via <strong>J&amp;T Express, J&amp;T Cargo, SPX Hemat, &amp; SPX Standard</strong>.</p><p>Untuk <strong>COD &amp; gratis ongkir</strong> silakan checkout di marketplace resmi kami, atau hubungi admin WhatsApp untuk cek ongkir grosir/kendala pesanan:</p>`,
      skus: [],
      handoff: true,
    };
  }

  // Cek pencarian SKU / harga
  const directMatch = PRODUCTS.filter(
    (p) =>
      q.includes(p.sku.toLowerCase()) ||
      (q.includes("harga") && p.name.toLowerCase().includes(q.replace(/harga|berapa|nya/g, "").trim()))
  );
  if (directMatch.length) {
    return {
      html: `<p>Ini produk yang cocok dengan pertanyaan Anda:</p>`,
      skus: directMatch.slice(0, 3).map((p) => p.sku),
      handoff: false,
    };
  }

  // Fallback
  return {
    html: `<p>Terima kasih atas pertanyaannya! Saya belum menemukan jawaban pasti untuk itu di katalog cepat. Anda bisa coba tanya tentang <strong>A01, A00, Shampoo A02, Paket Hemat, Jerigen 5L, atau Cara Pakai</strong> — atau langsung hubungi admin kami:</p>`,
    skus: [],
    handoff: true,
    waHref,
  };
}

function appendAiMessage(role, html, skus = [], handoff = false, customWaHref = "") {
  const wrap = document.getElementById("ai-messages");
  const bubble = document.createElement("div");
  bubble.className = `ai-msg ${role}`;
  bubble.innerHTML = html;

  if (role === "bot" && skus.length) {
    const list = document.createElement("div");
    list.className = "ai-reco-list";
    skus.forEach((sku) => {
      const p = getProduct(sku);
      if (!p) return;
      const card = document.createElement("div");
      card.className = "ai-reco-card";
      card.innerHTML = `
        <div class="ai-reco-meta">
          <div class="ai-reco-name" title="${escapeHtml(p.name)}">${escapeHtml(p.sku)} · ${escapeHtml(p.size)}</div>
          <div class="ai-reco-price">${formatRupiah(p.price)}</div>
        </div>
        <button type="button" class="ai-reco-add" data-ai-add="${escapeHtml(p.sku)}">+ Keranjang</button>`;
      list.appendChild(card);
    });
    list.querySelectorAll("[data-ai-add]").forEach((btn) =>
      btn.addEventListener("click", () => addToCart(btn.getAttribute("data-ai-add"), 1))
    );
    bubble.appendChild(list);
  }

  if (role === "bot" && handoff) {
    const waHref = customWaHref || buildWaLink(`Halo admin ${STORE_CONFIG.storeName}, saya ingin dibantu terkait produk ${STORE_CONFIG.brandLine}.`);
    const actions = document.createElement("div");
    actions.className = "ai-handoff";
    actions.innerHTML = `
      <a href="${waHref}" target="_blank" rel="noopener">Chat Admin WA</a>
      <a class="shopee" href="${STORE_CONFIG.shopeeUrl}" target="_blank" rel="noopener">Shopee Official</a>`;
    bubble.appendChild(actions);
  }

  wrap.appendChild(bubble);
  wrap.scrollTop = wrap.scrollHeight;
}

function resetAiChat() {
  const wrap = document.getElementById("ai-messages");
  wrap.innerHTML = "";
  appendAiMessage(
    "bot",
    `<p>Halo! Saya <strong>QYRA AI</strong>, CS resmi <strong>Corner Co. (PT. Cahya Kriya Group)</strong>. Saya siap bantu pilih produk perawatan motor &amp; mobil, cek paket hemat, atau hitung keranjang Anda.</p>`,
    ["A01", "A02.GUM"],
    false
  );
}

async function handleAiUserMessage(text) {
  const msg = (text || "").trim();
  if (!msg) return;
  appendAiMessage("user", `<p>${escapeHtml(msg)}</p>`);

  const wrap = document.getElementById("ai-messages");
  const typing = document.createElement("div");
  typing.className = "ai-typing";
  typing.textContent = "QYRA AI sedang mengetik...";
  wrap.appendChild(typing);
  wrap.scrollTop = wrap.scrollHeight;

  let reply = null;
  if (STORE_CONFIG.aiEndpoint) {
    try {
      const res = await fetch(STORE_CONFIG.aiEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: msg, cart: state.cart }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data && data.reply) {
          reply = { html: `<p>${escapeHtml(data.reply)}</p>`, skus: data.skus || [], handoff: Boolean(data.handoff) };
        }
      }
    } catch {
      // Fallback ke knowledge base lokal jika endpoint belum aktif
    }
  }

  setTimeout(() => {
    typing.remove();
    const out = reply || generateAiReply(msg);
    appendAiMessage("bot", out.html, out.skus || [], Boolean(out.handoff), out.waHref || "");
  }, 380);
}

function initAiWidget() {
  const fab = document.getElementById("ai-fab");
  const panel = document.getElementById("ai-panel");
  const closeBtn = document.getElementById("ai-close-btn");
  const resetBtn = document.getElementById("ai-reset-btn");
  const form = document.getElementById("ai-form");
  const input = document.getElementById("ai-input");

  resetAiChat();

  fab.addEventListener("click", () => {
    panel.classList.toggle("hidden");
    if (!panel.classList.contains("hidden")) input.focus();
  });

  closeBtn.addEventListener("click", () => panel.classList.add("hidden"));
  resetBtn.addEventListener("click", resetAiChat);

  document.querySelectorAll("#ai-quick-replies .ai-chip").forEach((chip) => {
    chip.addEventListener("click", () => handleAiUserMessage(chip.getAttribute("data-prompt")));
  });

  const customAiBtn = document.getElementById("custom-ai-btn");
  if (customAiBtn) {
    customAiBtn.addEventListener("click", () => {
      panel.classList.remove("hidden");
      handleAiUserMessage("Apakah bisa pesan kualitas custom?");
    });
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = input.value;
    input.value = "";
    handleAiUserMessage(val);
  });
}

/* =========================
   Split-Hero Showcase Carousel (Hanya Paket + Pad & Paket Detergent)
   ========================= */
const HERO_SLIDES = [
  { sku: "A01.5L+1L+PAD", shortName: "Paket Silicon Eco + Pad", desc: "5L + 1L + Foam Pad siap pakai" },
  { sku: "A02.5L+1L+PAD", shortName: "Paket Shampoo Wax + Pad", desc: "5L + 1L + Foam Pad lengkap" },
  { sku: "A00.1L+100ML+PAD", shortName: "Paket Super Premium + Pad", desc: "1L + 100ml + Foam Pad halus" },
  { sku: "DC-5L+1L-TF", shortName: "Paket Detergent Tuti Fruty", desc: "5L + 1L wangi segar tahan lama" },
  { sku: "DC-5L+1L-MB", shortName: "Paket Detergent Melon Bacarat", desc: "5L + 1L lembut & angkat noda" },
  { sku: "DC-5L+1L-SB", shortName: "Paket Detergent Sakura", desc: "5L + 1L aroma bunga lembut" },
];
const HERO_CUTOUTS = {
  "A01.5L+1L+PAD": "assets/cutouts/pkg-eco-pad.png",
  "A02.5L+1L+PAD": "assets/cutouts/pkg-shampoo-pad.png",
  "A00.1L+100ML+PAD": "assets/cutouts/pkg-premium-pad.png",
  "DC-5L+1L-TF": "assets/cutouts/pkg-dc-tuty.png",
  "DC-5L+1L-MB": "assets/cutouts/pkg-dc-melon.png",
  "DC-5L+1L-SB": "assets/cutouts/pkg-dc-sakura.png"
};
let heroIdx = 0;
let heroAutoTimer = null;

// Two pages with three packages each, in the requested order.
function getHeroPages() {
  return [
    { name: "Perawatan kendaraan", products: HERO_SLIDES.slice(0, 3).map(slide => getProduct(slide.sku)).filter(Boolean) },
    { name: "Detergen", products: HERO_SLIDES.slice(3, 6).map(slide => getProduct(slide.sku)).filter(Boolean) }
  ];
}

function stepHeroPage(direction) {
  const count = getHeroPages().length;
  if (!count) return;
  heroIdx = (heroIdx + direction + count) % count;
  renderHeroShowcase();
}

function startHeroAutoScroll() {
  stopHeroAutoScroll();
  heroAutoTimer = setInterval(() => {
    stepHeroPage(1);
  }, 6000);
}

function stopHeroAutoScroll() {
  if (heroAutoTimer) {
    clearInterval(heroAutoTimer);
    heroAutoTimer = null;
  }
}

function getHeroVisibleCount() {
  return 3;
}

function syncHeroCutoutToLogoCenter() {
  const logo = document.querySelector(".hero-logo-img");
  const nav = document.querySelector(".hero-nav");
  const hero = document.querySelector(".split-hero");
  const panel = document.querySelector(".hero-right");
  const row = document.querySelector(".pedestal-row");
  const counter = document.querySelector(".giant-counter");
  const cards = Array.from(document.querySelectorAll(".pedestal-card"));
  if (!hero || !panel || !row || !logo || !cards.length) return;

  // The navigation is overlaid on the hero. Reserve its actual height at every size.
  if (nav) {
    const navHeight = nav.offsetHeight;
    const value = navHeight + "px";
    if (hero.style.getPropertyValue("--hero-nav-height") !== value)
      hero.style.setProperty("--hero-nav-height", value);
  }
  const panelRect = panel.getBoundingClientRect();
  if (!panelRect.width) return;
  const compact = window.innerWidth <= 640;
  const gap = Math.max(5, Math.min(20, panelRect.width * (compact ? 0.025 : 0.016)));
  const panelStyle = getComputedStyle(panel);
  row.style.gap = gap + "px";
  row.style.paddingLeft = "0px";
  row.style.paddingRight = "0px";
  // Use the actual row width, which already excludes the panel's side padding.
  const innerWidth = row.clientWidth;
  if (!innerWidth) return;
  const logoRect = logo.getBoundingClientRect();
  const panelTop = panelRect.top;
  const topLimit = Math.max(logoRect.top, nav ? nav.getBoundingClientRect().bottom + 4 : panelTop);
  const bottomLimit = panelRect.bottom - parseFloat(panelStyle.paddingBottom) - parseFloat(getComputedStyle(row).paddingBottom);
  const counterRect = counter ? counter.getBoundingClientRect() : null;
  const edgeGap = Math.max(4, Math.min(16, panelRect.width * .012));
  const largest = Math.max(0, bottomLimit - topLimit);
  const smallest = Math.max(0, Math.min(largest * .95,
    bottomLimit - (counterRect ? Math.max(topLimit, counterRect.bottom + edgeGap) : topLimit)));
  const count = cards.length;
  // A constant percentage change between adjacent cards gives a smooth staircase.
  const ratio = count > 1 && largest > 0 && smallest > 0
    ? Math.pow(smallest / largest, 1 / (count - 1)) : .88;
  const factors = cards.map((_, i) => Math.pow(ratio, i));
  const totalWidth = Math.max(count, innerWidth - gap * (count - 1));
  // Keep the rightmost card's previous width while expanding the left side.
  const priorTop = Math.max(logoRect.top + logoRect.height / 2, nav ? nav.getBoundingClientRect().bottom + 4 : 0);
  const priorLargest = Math.max(1, bottomLimit - priorTop - edgeGap);
  const priorSmallest = Math.max(0, Math.min(priorLargest * .95,
    bottomLimit - (counterRect ? Math.max(priorTop, counterRect.bottom + edgeGap) : priorTop)));
  const priorRatio = count > 1 && priorSmallest > 0 ? Math.pow(priorSmallest / priorLargest, 1 / (count - 1)) : .88;
  const priorFactors = cards.map((_, i) => Math.pow(priorRatio, i));
  const rightWidth = totalWidth * priorFactors[count - 1] / priorFactors.reduce((sum, f) => sum + f, 0);
  const otherFactors = factors.slice(0, -1).reduce((sum, f) => sum + f, 0);
  let previousHeight = Infinity;
  cards.forEach((card, i) => {
    const width = count === 1 ? totalWidth : i === count - 1 ? rightWidth
      : (totalWidth - rightWidth) * factors[i] / otherFactors;
    card.style.flex = "0 0 " + width + "px";
    card.style.width = width + "px";
    card.style.maxWidth = width + "px";
    const rect = card.getBoundingClientRect();
    const overlapsCounter = counterRect && i > 0 && rect.right > counterRect.left - edgeGap;
    const top = overlapsCounter ? Math.max(topLimit, counterRect.bottom + edgeGap) : topLimit;
    const image = card.querySelector(".pedestal-cutout");
    const aspect = image && image.naturalWidth && image.naturalHeight
      ? image.naturalWidth / image.naturalHeight : 1;
    const fitHeight = width * 0.96 / aspect;
    const height = Math.max(0, Math.min(largest * factors[i], bottomLimit - top, previousHeight, fitHeight));
    previousHeight = height;
    card.style.height = height + "px";
    card.style.aspectRatio = "auto";
    card.style.top = "0px";
  });
}

function renderHeroShowcase() {
  const container = document.getElementById("hero-pedestals");
  const numEl = document.getElementById("hero-num");
  const progressEl = document.getElementById("hero-progress");
  if (!container || !numEl || !progressEl) return;

  const pages = getHeroPages();
  const total = pages.length;
  if (!total) return;
  heroIdx %= total;
  const page = pages[heroIdx];
  numEl.textContent = String(heroIdx + 1).padStart(2, "0");
  document.getElementById("hero-counter")?.setAttribute("aria-label", page.name + ", halaman " + (heroIdx + 1));
  numEl.classList.remove("is-rolling");
  void numEl.offsetWidth;
  numEl.classList.add("is-rolling");
  progressEl.style.width = `${((heroIdx + 1) / total) * 100}%`;
  const visible = page.products.map(p => ({
    sku: p.sku, shortName: HERO_SLIDES.find(slide => slide.sku === p.sku)?.shortName || p.name
  }));
  const showCount = visible.length;
  container.innerHTML = visible
    .map((slide, idx) => {
      const p = getProduct(slide.sku);
      if (!p) return "";
      const isActive = idx === 0;
      const isPeek = showCount >= 3 && idx === showCount - 1;
      return `
        <div class="pedestal-card is-entering ${isActive ? "active" : ""} ${isPeek ? "peek" : ""}" role="button" tabindex="0" aria-label="${slide.shortName}" data-hero-offset="${idx}" data-hero-sku="${slide.sku}">
          <div class="pedestal-cutout-wrap">
            <img src="${HERO_CUTOUTS[p.sku] || p.img}" alt="${slide.shortName}" class="pedestal-cutout" />
          </div>

        </div>`;
    })
    .join("");

  container.querySelectorAll(".pedestal-card").forEach((card) => {
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        card.click();
      }
    });
    card.addEventListener("click", () => {
      const sku = card.getAttribute("data-hero-sku");
      openProductModal(sku);
    });
  });

  container.querySelectorAll(".pedestal-cutout").forEach((image) => {
    if (!image.complete) image.addEventListener("load", scheduleHeroSync, { once: true });
  });
  requestAnimationFrame(syncHeroCutoutToLogoCenter);
}

let lastHeroVisibleCount = 0;
let heroSyncRaf = null;
function scheduleHeroSync() {
  if (heroSyncRaf) cancelAnimationFrame(heroSyncRaf);
  heroSyncRaf = requestAnimationFrame(() => {
    heroSyncRaf = null;
    const count = getHeroVisibleCount();
    if (count !== lastHeroVisibleCount) {
      lastHeroVisibleCount = count;
      renderHeroShowcase();
    } else {
      syncHeroCutoutToLogoCenter();
    }
  });
}

window.addEventListener("resize", scheduleHeroSync, { passive: true });
window.addEventListener("load", scheduleHeroSync);
// A restored scroll position can leave the showcase measured while offscreen.
// Recalculate once it becomes visible again, including back/forward restoration.
window.addEventListener("pageshow", scheduleHeroSync);
const heroVisibilityTarget = document.querySelector(".split-hero");
if (heroVisibilityTarget && "IntersectionObserver" in window) {
  const heroVisibilityObserver = new IntersectionObserver((entries) => {
    if (entries.some(entry => entry.isIntersecting)) scheduleHeroSync();
  }, { threshold: 0 });
  heroVisibilityObserver.observe(heroVisibilityTarget);
}
let wasNearHero = false;
window.addEventListener("scroll", () => {
  const nearHero = window.scrollY < window.innerHeight;
  if (nearHero && !wasNearHero) scheduleHeroSync();
  wasNearHero = nearHero;
}, { passive: true });

if (typeof ResizeObserver !== "undefined") {
  const heroObserver = new ResizeObserver(scheduleHeroSync);
  [".hero-nav", ".hero-right", ".hero-logo-img"].forEach(selector => {
    const element = document.querySelector(selector);
    if (element) heroObserver.observe(element);
  });
}

/* =========================
   Best Seller Shopee & TikTok Shop
   ========================= */
const BEST_SELLERS_SHOPEE = [
  { sku: "A01", origPrice: 13000, price: 10043, discount: "-23%", soldLabel: "36.454 terjual" },
  { sku: "A03.PAD", origPrice: 5000, price: 4000, discount: "-20%", soldLabel: "6.461 terjual" },
  { sku: "A02.GUM", origPrice: 12500, price: 10200, discount: "-18%", soldLabel: "2.146 terjual" },
  { sku: "A00.OIL", origPrice: 18000, price: 15000, discount: "-17%", soldLabel: "814 terjual" },
];

const BEST_SELLERS_TIKTOK = [
  { sku: "A01", origPrice: 15000, price: 13000, discount: "Promo Live", soldLabel: "2.647 terjual" },
  { sku: "A01.5L+1L+PAD", origPrice: 75000, price: 66000, discount: "-12%", soldLabel: "875 terjual (7 hari)" },
  { sku: "A02.GUM", origPrice: 14000, price: 12000, discount: "-14%", soldLabel: "430 terjual" },
  { sku: "A01.5L", origPrice: 60000, price: 52000, discount: "-13%", soldLabel: "Favorit usaha cuci" },
];

function renderBestSellerList(elId, entries, mp) {
  const el = document.getElementById(elId);
  if (!el) return;
  const href = mp === "shopee" ? STORE_CONFIG.shopeeUrl : STORE_CONFIG.tiktokUrl;
  el.innerHTML = entries
    .map((item, idx) => {
      const p = getProduct(item.sku);
      if (!p) return "";
      return `
        <a class="bs-item bs-link-only ${mp}" href="${href}" target="_blank" rel="noopener">
          <div class="bs-rank">#${idx + 1}</div>
          ${catalogPhoto(p)}
          <div class="bs-info">
            <div class="bs-name">${p.name}</div>
            <div class="bs-price-row">
              <strong class="bs-promo-price">${formatRupiah(item.price)}</strong>
              <span class="bs-orig-price">${formatRupiah(item.origPrice)}</span>
              <span class="bs-disc-badge ${mp}">${item.discount}</span>
            </div>
            <div class="bs-sold">${item.soldLabel}</div>
          </div>
        </a>`;
    })
    .join("");
}

function initHeroExtras() {
  renderHeroShowcase();
  startHeroAutoScroll();

  // Adapt visible hero card count smoothly when resizing window
  let lastHeroCount = getHeroVisibleCount();
  window.addEventListener("resize", () => {
    const next = getHeroVisibleCount();
    if (next !== lastHeroCount) {
      lastHeroCount = next;
      renderHeroShowcase();
    }
  });

  const heroRight = document.querySelector(".hero-right");
  if (heroRight) {
    heroRight.addEventListener("mouseenter", stopHeroAutoScroll);
    heroRight.addEventListener("mouseleave", startHeroAutoScroll);

    // Interactive left-right swipe/drag for BOTH mouse (desktop) and touch (mobile)
    let dragStartX = 0;
    let isPointerDown = false;
    let wheelLock = false;

    const slideBy = (dir) => {
      stepHeroPage(dir);
      startHeroAutoScroll();
    };

    heroRight.addEventListener("pointerdown", (e) => {
      if (e.target.closest("button")) return;
      isPointerDown = true;
      dragStartX = e.clientX;
      heroRight.classList.add("is-dragging");
      stopHeroAutoScroll();
    });

    const endDrag = (e) => {
      if (!isPointerDown) return;
      isPointerDown = false;
      heroRight.classList.remove("is-dragging");
      const dx = (e.clientX ?? dragStartX) - dragStartX;
      if (Math.abs(dx) > 42) {
        slideBy(dx < 0 ? 1 : -1);
      } else {
        startHeroAutoScroll();
      }
    };

    heroRight.addEventListener("pointerup", endDrag);
    heroRight.addEventListener("pointercancel", endDrag);
    heroRight.addEventListener("pointerleave", () => {
      isPointerDown = false;
      heroRight.classList.remove("is-dragging");
    });

    // Horizontal trackpad / mouse-wheel swipe support
    heroRight.addEventListener(
      "wheel",
      (e) => {
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 22 && !wheelLock) {
          e.preventDefault();
          wheelLock = true;
          slideBy(e.deltaX > 0 ? 1 : -1);
          setTimeout(() => { wheelLock = false; }, 420);
        }
      },
      { passive: false }
    );
  }

  const prevBtn = document.getElementById("hero-prev");
  const nextBtn = document.getElementById("hero-next");
  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      stepHeroPage(-1);
      startHeroAutoScroll();
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      stepHeroPage(1);
      startHeroAutoScroll();
    });
  }

  // Hero mini search syncs into catalog search
  const heroSearch = document.getElementById("hero-search-input");
  const catSearch = document.getElementById("search-input");
  if (heroSearch && catSearch) {
    heroSearch.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        heroSearch.blur();
        catSearch.value = heroSearch.value;
        state.search = heroSearch.value;
        renderProducts();
        document.getElementById("katalog").scrollIntoView({ behavior: "smooth" });
      }
    });
  }

  // Wire Best Seller store links
  const bsSh = document.getElementById("bs-shopee-link");
  const bsTt = document.getElementById("bs-tiktok-link");
  if (bsSh) bsSh.href = STORE_CONFIG.shopeeUrl;
  if (bsTt) bsTt.href = STORE_CONFIG.tiktokUrl;

  renderBestSellerList("bs-shopee-list", BEST_SELLERS_SHOPEE, "shopee");
  renderBestSellerList("bs-tiktok-list", BEST_SELLERS_TIKTOK, "tiktok");
}

function initScrollEffects() {
  // Subtle top reading progress bar
  const bar = document.createElement("div");
  bar.className = "scroll-progress-bar";
  bar.setAttribute("aria-hidden", "true");
  document.body.appendChild(bar);

  // Subtle floating Back-to-Top button
  const topBtn = document.createElement("button");
  topBtn.type = "button";
  topBtn.className = "scroll-top-btn";
  topBtn.setAttribute("aria-label", "Kembali ke atas");
  topBtn.innerHTML = "↑";
  topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  document.body.appendChild(topBtn);

  // Sticky navigation visibility & active section highlight
  const stickyNav = document.getElementById("sticky-nav");
  const stickyCartBtn = document.getElementById("sticky-open-cart-btn");
  if (stickyCartBtn) stickyCartBtn.addEventListener("click", openCart);

  const navLinksAll = document.querySelectorAll('#sticky-links a[href^="#"], .hero-nav-links a[href^="#"]');
  navLinksAll.forEach((link) => {
    link.addEventListener("click", (e) => {
      const id = link.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id === "#tentang" ? "#tentang .story-grid" : id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  const sectionIds = ["beranda", "tentang", "katalog", "bestseller", "custom", "faq"];
  const stickyLinks = Array.from(document.querySelectorAll("#sticky-links a[data-section]"));
  const updateActiveSection = (scrollY) => {
    if (stickyNav) stickyNav.classList.toggle("visible", scrollY > 360);
    let current = "beranda";
    const probe = scrollY + 140;
    for (const id of sectionIds) {
      const sec = id === "tentang" ? document.querySelector(".story-grid") : document.getElementById(id);
      if (sec && sec.getBoundingClientRect().top + scrollY <= probe) current = id;
    }
    stickyLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("data-section") === current));
  };

  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(100, (y / max) * 100) : 0;
      bar.style.width = `${pct}%`;

      topBtn.classList.toggle("show", y > 420);
      updateActiveSection(y);

      ticking = false;
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  onScroll();

  // Smooth scroll reveal observer + animated metric counters (reversible DOWN & UP)
  const animateCounter = (el) => {
    const raw = el.textContent.trim();
    const match = raw.match(/^(\d+)(.*)$/);
    if (!match) return;
    const target = Number(match[1]);
    const suffix = match[2] || "";
    const duration = 850;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = raw;
    };
    requestAnimationFrame(tick);
  };

  const targets = document.querySelectorAll(
    ".metric-box, .catalog-top, .custom-copy, .custom-visual, .faq-item"
  );
  targets.forEach((el) => el.classList.add("reveal"));

  if (!("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("in-view"));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          if (entry.target.classList.contains("metric-box")) {
            const num = entry.target.querySelector(".metric-num");
            if (num && !num.dataset.counted) {
              num.dataset.counted = "1";
              animateCounter(num);
            }
          }
        } else {
          // Reversible reveal so scrolling back UP & DOWN both stay alive
          entry.target.classList.remove("in-view");
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
  );

  targets.forEach((el) => io.observe(el));
}

// Derive the header effect directly from the current scroll position.
function initHeaderScrollBlur() {
  const hero = document.querySelector(".split-hero");
  if (!hero) return;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let frame = 0;
  const update = () => {
    frame = 0;
    const height = hero.offsetHeight;
    const distance = window.scrollY - hero.offsetTop;
    const progress = height > 0 ? distance / height : 0;
    if (reducedMotion.matches || progress <= 0 || progress >= 1) {
      hero.classList.remove("is-scroll-blurring");
      hero.style.removeProperty("--hero-scroll-blur");
      hero.style.removeProperty("--hero-scroll-opacity");
      hero.style.removeProperty("--hero-scroll-scale");
      return;
    }
    hero.style.setProperty("--hero-scroll-blur", (progress * 10).toFixed(2) + "px");
    hero.style.setProperty("--hero-scroll-opacity", String(1 - progress * 0.48));
    hero.style.setProperty("--hero-scroll-scale", String(1 + progress * 0.04));
    hero.classList.add("is-scroll-blurring");
  };
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule, { passive: true });
  window.addEventListener("pageshow", schedule);
  window.addEventListener("load", schedule);
  reducedMotion.addEventListener("change", schedule);
  update();
}

document.addEventListener("DOMContentLoaded", () => {
  initHeaderScrollBlur();
  wireStoreLinks();
  initEvents();
  initHeroExtras();
  renderProducts();
  renderCart();
  initAiWidget();
  initWaReceiptModal();
  initScrollEffects();
});
