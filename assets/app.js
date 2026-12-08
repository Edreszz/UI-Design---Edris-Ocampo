/* PRIMELENS — shared UI, state and interactions */
(function () {
  "use strict";

  /* ---------- icons ---------- */
  const P = {
    aperture: '<circle cx="12" cy="12" r="9"/><path d="M12 3v18M3.6 7.5l16.8 9M20.4 7.5 3.6 16.5"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/>',
    heart: '<path d="M12 20S4.5 15.4 4.5 10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 7.5 3.2C19.5 15.4 12 20 12 20Z"/>',
    bag: '<path d="M6 8h12l-1.1 12H7.1L6 8Z"/><path d="M9 8V6.2a3 3 0 0 1 6 0V8"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    right: '<path d="m9 5 7 7-7 7"/>',
    down: '<path d="m5 9 7 7 7-7"/>',
    arrow: '<path d="M4 12h15M13 6l6 6-6 6"/>',
    up: '<path d="M12 20V5M6 11l6-6 6 6"/>',
    truck: '<path d="M3 7h10v9H3zM13 10h4l3.5 3.5V16H13z"/><circle cx="7" cy="18" r="1.6"/><circle cx="17.2" cy="18" r="1.6"/>',
    lock: '<rect x="5" y="10" width="14" height="10" rx="2.5"/><path d="M8.5 10V7a3.5 3.5 0 0 1 7 0v3"/>',
    rotate: '<path d="M20 12a8 8 0 1 1-2.4-5.7"/><path d="M20.5 4.5V8h-3.5"/>',
    check: '<path d="m5 13 4 4L19 7"/>',
    star: '<path d="M12 3.5l2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-3-5.3 3 1.1-6L3.4 9.8l6-.8L12 3.5Z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.2 5.2l1.4 1.4M17.4 17.4l1.4 1.4M18.8 5.2l-1.4 1.4M6.6 17.4l-1.4 1.4"/>',
    moon: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"/>',
    sliders: '<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4.5 7 7.5 5.5L19.5 7"/>',
    badge: '<path d="m12 3 2.2 1.6 2.7-.2.9 2.6 2.3 1.5-1 2.5 1 2.5-2.3 1.5-.9 2.6-2.7-.2L12 21l-2.2-1.6-2.7.2-.9-2.6L3.9 15.5l1-2.5-1-2.5 2.3-1.5.9-2.6 2.7.2L12 3Z"/><path d="m9 12 2 2 4-4"/>',
    thumb: '<path d="M7 21H4.5V10H7m0 11h8.8a2 2 0 0 0 2-1.6l1.2-6A2 2 0 0 0 17.2 9H13V6.2A2.7 2.7 0 0 0 10.3 3.5L7 11"/>',
    chat: '<path d="M21 11.6a8 8 0 0 1-8 8H7.4L4 22l1-4.4A8 8 0 1 1 21 11.6Z"/>',
    send: '<path d="m4 12 16-8-6.2 16-2.4-6.4L4 12Z"/>',
    zoom: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6M11 8.5v5M8.5 11h5"/>',
    ig: '<rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3.4"/><circle cx="16.6" cy="7.4" r=".9"/>',
    fb: '<path d="M14.5 21v-7.2h2.6l.5-3h-3.1V9c0-.9.3-1.5 1.6-1.5h1.6V4.8c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4v2H9v3h2.3V21h3.2Z"/>',
    yt: '<rect x="3" y="6" width="18" height="12" rx="4"/><path d="m11 9.6 4.4 2.4-4.4 2.4V9.6Z"/>',
    tt: '<path d="M9.5 18a3 3 0 1 0 3-3V4c.9 2.6 2.6 4.1 5 4.4"/>',
    xx: '<path d="M17.5 3h3.4l-7.4 8.5L22 21h-6.8l-5.3-6.9L3.8 21H.4l7.9-9.1L.8 3h7l4.8 6.3L17.5 3Zm-1.2 16h1.9L6.9 4.9H4.8L16.3 19Z"/>',
    shield: '<path d="M12 3l7 3v6c0 4.6-3 7.6-7 9-4-1.4-7-4.4-7-9V6l7-3Z"/><path d="m9 12 2 2 4-4"/>',
    headphones: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="13" width="4" height="6.5" rx="2"/><rect x="17" y="13" width="4" height="6.5" rx="2"/>',
    cpu: '<rect x="7" y="7" width="10" height="10" rx="2.5"/><path d="M10 2.5v3M14 2.5v3M10 18.5v3M14 18.5v3M2.5 10h3M2.5 14h3M18.5 10h3M18.5 14h3"/>',
    video: '<rect x="2" y="6" width="13" height="12" rx="3"/><path d="m15 12 7-4.2v8.4L15 12Z"/>',
    face: '<path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2"/><path d="M9 10v1M15 10v1M9.6 14.4c1.4 1.2 3.4 1.2 4.8 0"/>',
    monitor: '<rect x="3" y="4" width="18" height="12" rx="2.5"/><path d="M9 20h6M12 16v4"/>',
    wifi: '<path d="M4 9.2a13 13 0 0 1 16 0M7 12.7a8 8 0 0 1 10 0M10 16.2a3.5 3.5 0 0 1 4 0"/><circle cx="12" cy="19.2" r=".9"/>',
    activity: '<path d="M3 12h4l2.5-7 4 14L16 12h5"/>',
    card: '<rect x="2.5" y="5.5" width="19" height="13" rx="3"/><path d="M2.5 10.5h19"/>',
    pen: '<path d="M4 20h4L20 8l-4-4L4 16v4Z"/>',
    spark: '<path d="M12 3l1.9 5.3L19 10l-5.1 1.7L12 17l-1.9-5.3L5 10l5.1-1.7L12 3Z"/>',
    pin: '<path d="M12 21s6-5.4 6-10a6 6 0 1 0-12 0c0 4.6 6 10 6 10Z"/><circle cx="12" cy="11" r="2.2"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    filter: '<path d="M3 5h18l-7 8v6l-4-2.2V13L3 5Z"/>',
    tag: '<path d="M20 12.5 12.5 20 4 11.5V4h7.5L20 12.5Z"/><circle cx="8.5" cy="8.5" r="1.1"/>',
    globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c4.5 4.6 4.5 12.4 0 17-4.5-4.6-4.5-12.4 0-17Z"/>',
  };
  const FILLED = new Set(["star", "xx"]);
  function ic(name, cls) {
    const body = P[name] || "";
    const fill = FILLED.has(name) ? "currentColor" : "none";
    const stroke = FILLED.has(name) ? "none" : "currentColor";
    return `<svg viewBox="0 0 24 24" fill="${fill}" stroke="${stroke}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${cls ? ` class="${cls}"` : ""}>${body}</svg>`;
  }

  /* ---------- data ---------- */
  const PRODUCTS = [
    {
      id: "sony-a7-iv",
      name: "Sony Alpha 7 IV",
      cat: "cameras",
      catLabel: "Full-Frame Mirrorless Camera",
      price: 2499,
      old: 2699,
      rating: 4.9,
      reviews: 128,
      tag: "NEW ARRIVAL",
      image: "images/Image_04.png",
      images: ["images/Image_04.png", "images/Image_03.png", "images/Image_01.png", "images/Image_02.png"],
      tagline: "33MP full-frame sensor, real-time autofocus and 4K60 video — built for creators who never compromise.",
      desc: "Capture every moment with exceptional clarity using the Sony Alpha 7 IV, a powerful full-frame mirrorless camera designed for professional creators and photography enthusiasts. Featuring advanced autofocus, impressive image quality, and stunning 4K video capabilities, it delivers outstanding performance for portraits, landscapes, events, and cinematic content. Experience creative freedom with technology built to bring every vision to life, frame after frame.",
      highlights: ["BIONZ XR processor for 33MP stills at 10fps", "S-Cinetone and 4K 60p 10-bit 4:2:2 recording", "Dual card slots with USB-C tethering and live streaming"],
      specs: [
        ["cpu", "Sensor", "33MP Full-Frame CMOS"],
        ["video", "Video", "4K 60p · 10-bit 4:2:2"],
        ["face", "Autofocus", "759-pt Real-time Tracking"],
        ["monitor", "Display", "3” Vari-angle Touchscreen"],
        ["wifi", "Connectivity", "Wi-Fi & Bluetooth 5.0"],
        ["activity", "Stabilization", "5-axis In-body IBIS"],
      ],
      finishes: ["#171717", "#c4c7cb"],
      kits: [{ name: "Body Only", price: 2499 }, { name: "+ 28–70mm Kit", price: 2999 }],
    },
    {
      id: "alpha-7c-ii",
      name: "Sony Alpha 7C II",
      cat: "cameras",
      catLabel: "Compact Full-Frame Camera",
      price: 1899,
      old: 2099,
      rating: 4.8,
      reviews: 86,
      tag: "COMPACT",
      image: "images/Image_02.png",
      images: ["images/Image_02.png", "images/Image_04.png"],
      tagline: "Full-frame image quality in the smallest Alpha body we have ever shipped.",
      desc: "The Alpha 7C II packs a 33MP full-frame sensor, AI-driven subject recognition and 4K 60p video into a body that slips into a jacket pocket. It is the camera you carry every day, so the photographs you would otherwise miss still happen: quiet streets at dusk, a friend mid-laugh, the first light on a rooftop before the city wakes.",
      highlights: ["33MP full-frame in a 514g body", "AI-based subject recognition autofocus", "4K 60p 10-bit with S-Log3"],
      specs: [
        ["cpu", "Sensor", "33MP Full-Frame CMOS"],
        ["video", "Video", "4K 60p · 10-bit"],
        ["face", "Autofocus", "AI Subject Recognition"],
        ["monitor", "Display", "3” Vari-angle Touchscreen"],
        ["wifi", "Connectivity", "Wi-Fi & Bluetooth 5.0"],
        ["activity", "Stabilization", "7-stop In-body IBIS"],
      ],
      finishes: ["#171717", "#c4c7cb"],
      kits: [{ name: "Body Only", price: 1899 }, { name: "+ 28–60mm Kit", price: 2199 }],
    },
    {
      id: "fe-24-70",
      name: "Sony FE 24-70mm f/2.8 GM II",
      cat: "lenses",
      catLabel: "G Master Standard Zoom",
      price: 1899,
      old: 2199,
      rating: 4.8,
      reviews: 86,
      tag: "BESTSELLER",
      image: "images/Image_08.png",
      images: ["images/Image_08.png"],
      tagline: "The one lens that covers a whole wedding day without changing glass.",
      desc: "A constant f/2.8 standard zoom with four XD linear motors, a 22% lighter build and edge-to-edge sharpness wide open. Weather sealed, quick to focus and balanced enough for a full day on the shoulder, it covers reports, weddings and portraits without a second lens in the bag. The one lens that stays on the camera while everything else stays home.",
      highlights: ["Constant f/2.8 aperture across the range", "Four XD linear motors for silent focus", "Dust and moisture resistant construction"],
      specs: [
        ["filter", "Mount", "Sony E-Mount"],
        ["activity", "Aperture", "f/2.8 – f/22"],
        ["zoom", "Range", "24–70mm"],
        ["badge", "Elements", "20 in 15 groups"],
        ["pin", "Minimum focus", "0.21 m wide"],
        ["tag", "Weight", "695 g"],
      ],
      finishes: ["#171717"],
      kits: [{ name: "Lens Only", price: 1899 }],
    },
    {
      id: "explorer-backpack",
      name: "Explorer Camera Backpack 22L",
      cat: "bags",
      catLabel: "Weatherproof Carry",
      price: 189,
      old: 229,
      rating: 4.7,
      reviews: 312,
      tag: "TRAVEL PICK",
      image: "images/Image_11.png",
      images: ["images/Image_11.png"],
      tagline: "Cabin-ready, fully padded and quiet enough for a cathedral.",
      desc: "A 22-litre backpack with a removable camera insert, side access, a 16-inch laptop sleeve and a weatherproof waxed shell. Built for long days walking cities where the light keeps changing, with a padded harness, a tripod strap and a rain cover tucked into the base. Two-thirds of the bag opens flat when you need to pack fast at the airport.",
      highlights: ["Removable padded insert for 1 body + 4 lenses", "Side access without setting the bag down", "16-inch laptop sleeve and tripod straps"],
      specs: [
        ["bag", "Capacity", "22 litres"],
        ["shield", "Weather", "Waxed, rain cover included"],
        ["monitor", "Laptop", "Up to 16 inch"],
        ["pin", "Side access", "Yes, either side"],
        ["tag", "Weight", "1.4 kg"],
        ["badge", "Warranty", "Lifetime on hardware"],
      ],
      finishes: ["#2c2f33", "#4a4a42"],
      kits: [{ name: "22L Graphite", price: 189 }],
    },
    {
      id: "carbon-tripod",
      name: "Carbon Travel Tripod CT-5",
      cat: "tripods",
      catLabel: "Travel Support",
      price: 429,
      old: 0,
      rating: 4.9,
      reviews: 154,
      tag: "STAFF FAVOURITE",
      image: "images/Image_09.png",
      images: ["images/Image_09.png"],
      tagline: "1.1 kg of carbon that holds a full-frame body steady in wind.",
      desc: "Five carbon-fibre leg sections fold to 34cm and support 12kg, with a machined ball head, a spirit level and a hook for ballast. It disappears into a day bag and still holds a 70-200mm steady at blue hour, when every other photographer has given up. Carbon legs damp vibration better than aluminium, so long exposures stay sharp even in a breeze.",
      highlights: ["12kg payload at a 1.1kg carry weight", "Folds to 34cm for cabin luggage", "Machined ball head with independent pan lock"],
      specs: [
        ["activity", "Payload", "12 kg"],
        ["tag", "Weight", "1.1 kg"],
        ["pin", "Max height", "156 cm"],
        ["down", "Folded", "34 cm"],
        ["badge", "Head", "Ball head, Arca-Swiss"],
        ["shield", "Warranty", "5 years"],
      ],
      finishes: ["#1b1b1b"],
      kits: [{ name: "CT-5 Carbon", price: 429 }],
    },
    {
      id: "nd-filter-kit",
      name: "82mm ND Filter Kit — 3 Pack",
      cat: "accessories",
      catLabel: "Filters",
      price: 149,
      old: 199,
      rating: 4.6,
      reviews: 98,
      tag: "3 PACK",
      image: "images/Image_10.png",
      images: ["images/Image_10.png"],
      tagline: "Long exposures without colour casts or guesswork.",
      desc: "ND8, ND64 and ND1000 filters in 82mm with a 16-layer coating, brass threading and a slim magnetic frame. Stack them for waterfalls at midday, or open up to f/1.4 in bright sun without clipping highlights, and keep colour faithful across all three densities. A leather case holds all three, with a cleaning cloth and a step-up ring for smaller lenses.",
      highlights: ["ND8, ND64 and ND1000 in one case", "16-layer multi-coating, no colour cast", "Slim brass frame, no vignetting"],
      specs: [
        ["filter", "Thread", "82 mm"],
        ["spark", "Stops", "3, 6 and 10 stops"],
        ["shield", "Coating", "16-layer nano"],
        ["tag", "Frame", "Slim brass"],
        ["badge", "Case", "Magnetic, leather"],
        ["check", "In the box", "3 filters + case + cloth"],
      ],
      finishes: ["#171717"],
      kits: [{ name: "82mm 3-Pack", price: 149 }],
    },
  ];
  const byId = (id) => PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];

  const REVIEWS = [
    { name: "Edris Ocampo", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Cras mattis consectetur purus sit amet fermentum.", helpful: 34 },
    { name: "Edris Ocampo", text: "Nullam quis risus eget urna mollis ornare vel eu leo. Aenean lacinia bibendum nulla sed consectetur. Vestibulum id ligula porta felis euismod semper.", helpful: 21 },
    { name: "Edris Ocampo", text: "Donec ullamcorper nulla non metus auctor fringilla. Maecenas faucibus mollis interdum. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.", helpful: 18 },
    { name: "Edris Ocampo", text: "Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Curabitur blandit tempus porttitor. Etiam porta sem malesuada magna mollis euismod.", helpful: 12 },
    { name: "Edris Ocampo", text: "Sed posuere consectetur est at lobortis. Aenean eu leo quam. Pellentesque ornare sem lacinia quam venenatis vestibulum. Donec id elit non mi porta gravida at eget metus.", helpful: 9 },
  ];
  const REVIEW_DATE = "December 05, 2026";

  const money = (n) => "$" + Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  /* ---------- state ---------- */
  const store = {
    read(k, f) {
      try {
        const v = JSON.parse(localStorage.getItem(k));
        return v == null ? f : v;
      } catch (e) {
        return f;
      }
    },
    write(k, v) {
      try {
        localStorage.setItem(k, JSON.stringify(v));
      } catch (e) {}
    },
  };
  const state = {
    cart: store.read("primelens.cart", []),
    wish: store.read("primelens.wish", []),
    theme: store.read("primelens.theme", null),
    accent: store.read("primelens.accent", "ember"),
  };
  const saveCart = () => store.write("primelens.cart", state.cart);
  const saveWish = () => store.write("primelens.wish", state.wish);
  const cartQty = () => state.cart.reduce((n, l) => n + l.qty, 0);
  const cartTotal = () => state.cart.reduce((n, l) => n + l.qty * l.price, 0);

  /* ---------- theme + accent ---------- */
  function applyTheme() {
    const t = state.theme || "light";
    document.documentElement.dataset.theme = t;
    document.documentElement.dataset.accent = state.accent;
    document.querySelectorAll("[data-theme-icon]").forEach((el) => {
      el.innerHTML = t === "dark" ? ic("sun") : ic("moon");
      el.setAttribute("aria-label", t === "dark" ? "Switch to light mode" : "Switch to dark mode");
      el.setAttribute("title", t === "dark" ? "Light mode" : "Dark mode");
    });
    document.querySelectorAll("[data-theme-switch]").forEach((b) => b.setAttribute("aria-checked", String(t === "dark")));
    document.querySelectorAll("[data-accent-choice]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.accentChoice === state.accent)));
  }
  function toggleTheme() {
    state.theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    store.write("primelens.theme", state.theme);
    applyTheme();
  }
  function setAccent(a) {
    state.accent = a;
    store.write("primelens.accent", a);
    applyTheme();
  }

  /* ---------- toast ---------- */
  function toast(msg, icon) {
    let host = document.querySelector(".toasts");
    if (!host) {
      host = document.createElement("div");
      host.className = "toasts";
      host.setAttribute("role", "status");
      host.setAttribute("aria-live", "polite");
      document.body.appendChild(host);
    }
    const el = document.createElement("div");
    el.className = "toast";
    el.innerHTML = ic(icon || "check") + "<span>" + msg + "</span>";
    host.appendChild(el);
    setTimeout(() => {
      el.style.transition = "opacity .3s, transform .3s";
      el.style.opacity = "0";
      el.style.transform = "translateY(8px)";
      setTimeout(() => el.remove(), 320);
    }, 2600);
  }

  /* ---------- wishlist + cart ---------- */
  function isSaved(id) {
    return state.wish.includes(id);
  }
  function toggleWish(id, btn) {
    const i = state.wish.indexOf(id);
    if (i > -1) {
      state.wish.splice(i, 1);
      toast("Removed from your wishlist", "heart");
    } else {
      state.wish.push(id);
      toast(byId(id).name + " saved to wishlist", "heart");
    }
    saveWish();
    syncWishButtons();
    renderWishPanel();
  }
  function syncWishButtons() {
    document.querySelectorAll("[data-wish]").forEach((b) => {
      const on = isSaved(b.dataset.wish);
      b.classList.toggle("saved", on);
      b.setAttribute("aria-pressed", String(on));
      const label = (on ? "Remove " : "Save ") + byId(b.dataset.wish).name;
      b.setAttribute("aria-label", label);
      b.title = label;
    });
    document.querySelectorAll("[data-wish-count]").forEach((el) => {
      el.textContent = state.wish.length;
      el.hidden = state.wish.length === 0;
    });
  }
  function addToCart(id, qty, variant) {
    qty = qty || 1;
    const p = byId(id);
    const key = variant || "";
    const line = state.cart.find((l) => l.id === id && (l.variant || "") === key);
    if (line) line.qty += qty;
    else state.cart.push({ id: id, qty: qty, variant: key, price: variant === "+ 28–70mm Kit" || variant === "+ 28–60mm Kit" ? p.kits[1].price : p.kits[0].price, image: p.image, name: p.name });
    saveCart();
    syncCartBadges();
    renderCartPanel();
    renderCartPage();
    toast(p.name + " added to cart", "bag");
    const btn = document.querySelector("[data-add]");
    if (btn && btn.dataset.add === id) {
      const original = btn.innerHTML;
      btn.classList.add("btn--ok");
      btn.innerHTML = ic("check") + "<span>Added to Cart</span>";
      setTimeout(() => {
        btn.classList.remove("btn--ok");
        btn.innerHTML = original;
      }, 1600);
    }
  }
  function syncCartBadges() {
    document.querySelectorAll("[data-cart-count]").forEach((el) => {
      el.textContent = cartQty();
      el.hidden = cartQty() === 0;
    });
  }

  /* ---------- product card ---------- */
  function productCard(p) {
    const saved = isSaved(p.id);
    return `<article class="card" data-reveal>
      <a class="media" href="index.html?id=${p.id}" aria-label="${p.name}">
        <img src="${p.image}" alt="${p.name}" loading="lazy" width="640" height="512">
        ${p.tag ? `<span class="tag">${p.tag}</span>` : ""}
      </a>
      <button class="wish${saved ? " saved" : ""}" data-wish="${p.id}" type="button" aria-pressed="${saved}">${ic("heart")}</button>
      <div>
        <p class="cat">${p.catLabel}</p>
        <h3><a href="index.html?id=${p.id}">${p.name}</a></h3>
        <div class="meta"><span class="stars">${ic("star").repeat(5)}</span><b>${p.rating}</b><span class="muted">(${p.reviews})</span></div>
        <div class="price-row-sm">
          <span class="price-sm">${money(p.price)}</span>
          <button class="quick-add" type="button" data-quick="${p.id}">${ic("plus")}Add</button>
        </div>
      </div>
    </article>`;
  }

  /* ---------- shared chrome ---------- */
  const NAV = [
    ["Home", "index.html", "home"],
    ["Shop", "shop.html", "shop"],
    ["Lenses", "shop.html?cat=lenses", "lenses"],
    ["Support", "support.html", "support"],
    ["About Us", "about.html", "about"],
    ["Cart", "cart.html", "cart"],
  ];
  const page = document.body.dataset.page || "";

  function headerHTML() {
    return `<div class="announce">${ic("truck")}<span>Complimentary express shipping on orders over $500</span><span class="long">· 30-day returns</span></div>
  <div class="wrap"><div class="nav">
    <a class="logo" href="index.html" aria-label="PRIMELENS home">${ic("aperture")}<span>PRIMELENS</span></a>
    <nav class="nav-links" aria-label="Primary">${NAV.map((n) => `<a href="${n[1]}"${page === n[2] || (page === "product" && n[2] === "cameras") ? ' aria-current="page"' : ""}>${n[0]}</a>`).join("")}</nav>
    <div class="nav-actions">
      <button class="icon-btn" type="button" data-open="search" aria-label="Search products" title="Search">${ic("search")}</button>
      <button class="icon-btn" type="button" data-theme-icon aria-label="Toggle dark mode" title="Dark mode"></button>
      <button class="icon-btn" type="button" data-appearance aria-label="Appearance settings" title="Appearance">${ic("sliders")}</button>
      <button class="icon-btn" type="button" data-open="wish" aria-label="Wishlist" title="Wishlist">${ic("heart")}<span class="count" data-wish-count>0</span></button>
      <a class="icon-btn" href="account.html" aria-label="Account" title="Account">${ic("user")}</a>
      <button class="icon-btn" type="button" data-open="cart" aria-label="Shopping cart" title="Cart">${ic("bag")}<span class="count" data-cart-count hidden>0</span></button>
      <button class="icon-btn burger" type="button" data-open="menu" aria-label="Open menu" title="Menu">${ic("menu")}</button>
    </div>
  </div></div>`;
  }

  function footerHTML() {
    return `<div class="wrap">
    <div class="foot-cols">
      <div class="foot-brand">
        <a class="logo" href="index.html" aria-label="PRIMELENS home">${ic("aperture")}<span>PRIMELENS</span></a>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Cras mattis consectetur purus sit amet fermentum.</p>
        <div class="socials">
          <a href="https://www.facebook.com" target="_blank" rel="noopener" aria-label="Facebook" title="Facebook">${ic("fb")}</a>
          <a href="https://www.instagram.com" target="_blank" rel="noopener" aria-label="Instagram" title="Instagram">${ic("ig")}</a>
          <a href="https://x.com" target="_blank" rel="noopener" aria-label="X" title="X">${ic("xx")}</a>
          <a href="https://www.youtube.com" target="_blank" rel="noopener" aria-label="YouTube" title="YouTube">${ic("yt")}</a>
          <a href="https://www.tiktok.com" target="_blank" rel="noopener" aria-label="TikTok" title="TikTok">${ic("tt")}</a>
        </div>
      </div>
      <div class="foot-col"><h4>SHOP</h4><ul>
        <li><a href="shop.html?cat=cameras">Cameras</a></li>
        <li><a href="shop.html?cat=lenses">Lenses</a></li>
        <li><a href="shop.html?cat=bags">Bags</a></li>
        <li><a href="shop.html?cat=tripods">Tripods</a></li>
        <li><a href="shop.html?sort=new">New Arrivals</a></li>
      </ul></div>
      <div class="foot-col"><h4>SUPPORT</h4><ul>
        <li><a href="contact.html">Contact Us</a></li>
        <li><a href="support.html#shipping">Shipping Information</a></li>
        <li><a href="support.html#returns">Returns &amp; Refunds</a></li>
        <li><a href="support.html#warranty">Warranty</a></li>
        <li><a href="support.html#faq">FAQs</a></li>
      </ul></div>
      <div class="foot-col"><h4>COMPANY</h4><ul>
        <li><a href="about.html">About Us</a></li>
        <li><a href="photography.html">Photography</a></li>
        <li><a href="contact.html">Careers</a></li>
        <li><a href="contact.html">Trade accounts</a></li>
        <li><a href="tokens.html">Design tokens</a></li>
      </ul></div>
      <div class="foot-col"><h4>LEGAL</h4><ul>
        <li><a href="legal.html#privacy">Privacy Policy</a></li>
        <li><a href="legal.html#terms">Terms &amp; Conditions</a></li>
        <li><button class="foot-link" type="button" data-cookie-settings>Cookies</button></li>
        <li><a href="legal.html#accessibility">Accessibility</a></li>
        <li><a href="support.html">Help centre</a></li>
      </ul></div>
    </div>
    <div class="foot-bottom">
      <p>© 2026 PRIMELENS. All rights reserved.</p>
      <div class="foot-actions">
        <button class="to-top" type="button" data-to-top>${ic("up")}Back to top</button>
        <div class="legal"><a href="legal.html#privacy">Privacy Policy</a><a href="legal.html#terms">Terms &amp; Conditions</a><button class="legal-btn" type="button" data-cookie-settings>Cookies</button><a href="legal.html#accessibility">Accessibility</a><a href="tokens.html">Design tokens</a></div>
        <div class="pay"><span>VISA</span><span>MC</span><span>AMEX</span><span>PayPal</span><span>Pay</span></div>
      </div>
    </div>
  </div>`;
  }

  /* ---------- overlays ---------- */
  function overlaysHTML() {
    return `<div class="scrim" data-scrim></div>

  <aside class="panel left" id="menu-panel" aria-hidden="true" aria-label="Menu">
    <div class="panel-head"><h3>Menu</h3><button class="icon-btn" type="button" data-close aria-label="Close menu">${ic("x")}</button></div>
    <div class="panel-body">
      <div class="menu-search">${ic("search")}<input type="search" placeholder="Search cameras, lenses, accessories" data-open-search-input aria-label="Search"></div>
      <nav class="menu-list" aria-label="Mobile">${NAV.map((n) => `<a href="${n[1]}"${page === n[2] ? ' aria-current="page"' : ""}>${n[0]}${ic("right")}</a>`).join("")}</nav>
      <div class="menu-list">
        <a href="account.html">My account${ic("right")}</a>
        <a href="cart.html">Cart · <span data-cart-count>0</span> items${ic("right")}</a>
        <a href="contact.html">Talk to a specialist${ic("right")}</a>
      </div>
      <a class="btn btn--accent" href="shop.html?sort=new">Shop new arrivals ${ic("arrow")}</a>
      <div style="display:grid;gap:10px;padding-top:4px">
        <p style="font-size:11px;letter-spacing:.1em;color:var(--muted);font-weight:700">APPEARANCE</p>
        <div class="row" style="display:flex;align-items:center;justify-content:space-between;gap:12px">
          <div class="palette">
            ${[["ember", "#d97735"], ["cobalt", "#2f5fd0"], ["forest", "#2f7d53"], ["plum", "#8a4276"], ["slate", "#4c5a6b"]]
              .map((a) => `<button type="button" data-accent-choice="${a[0]}" aria-pressed="false" aria-label="${a[0]} accent" style="--c:${a[1]}"><i></i></button>`)
              .join("")}
          </div>
          <button class="switch" type="button" data-theme-switch data-toggle-theme role="switch" aria-checked="false" aria-label="Dark mode"></button>
        </div>
      </div>
    </div>
  </aside>

  <aside class="panel" id="cart-panel" aria-hidden="true" aria-label="Shopping cart">
    <div class="panel-head"><h3>Your cart</h3><button class="icon-btn" type="button" data-close aria-label="Close cart">${ic("x")}</button></div>
    <div class="panel-body" id="cart-panel-body"></div>
    <div class="panel-foot" id="cart-panel-foot"></div>
  </aside>

  <aside class="panel" id="wish-panel" aria-hidden="true" aria-label="Wishlist">
    <div class="panel-head"><h3>Wishlist</h3><button class="icon-btn" type="button" data-close aria-label="Close wishlist">${ic("x")}</button></div>
    <div class="panel-body" id="wish-panel-body"></div>
  </aside>

  <aside class="panel" id="search-panel" aria-hidden="true" aria-label="Search">
    <div class="search-bar">${ic("search")}<input type="search" placeholder="Search cameras, lenses, accessories…" id="search-input" aria-label="Search products"><button class="icon-btn" type="button" data-close aria-label="Close search">${ic("x")}</button></div>
    <div class="panel-body" id="search-results"></div>
  </aside>

  <div class="pop" id="appearance" role="dialog" aria-label="Appearance">
    <div class="row"><h4>APPEARANCE</h4><button class="switch" type="button" data-theme-switch data-toggle-theme role="switch" aria-checked="false" aria-label="Dark mode"></button></div>
    <div><h4>ACCENT</h4><div class="palette">
      ${[["ember", "#d97735"], ["cobalt", "#2f5fd0"], ["forest", "#2f7d53"], ["plum", "#8a4276"], ["slate", "#4c5a6b"]]
        .map((a) => `<button type="button" data-accent-choice="${a[0]}" aria-pressed="false" aria-label="${a[0]} accent" style="--c:${a[1]}"><i></i></button>`)
        .join("")}
    </div></div>
    <p class="note-sm" style="color:var(--muted);margin:0;font-size:11px">Saved on this device. Dark mode follows your system setting until you pick one.</p>
  </div>

  <button class="top-btn" type="button" data-top aria-label="Back to top" title="Back to top">${ic("up")}</button>

  <section class="cookies" id="cookies" role="dialog" aria-label="Cookie preferences" hidden>
    <h4>${ic("spark")}We use cookies</h4>
    <p>Essential cookies keep your cart, wishlist, theme and accent working. With your permission we also use analytics cookies to see which gear people look at most. Read the <a href="legal.html#cookies">cookie policy</a>.</p>
    <div class="row">
      <button class="btn btn--accent" type="button" data-cookie-accept>Accept all</button>
      <button class="btn btn--ghost" type="button" data-cookie-necessary>Necessary only</button>
    </div>
  </section>

  <button class="chat-fab" type="button" data-chat-open aria-expanded="false" aria-controls="chat">${ic("chat")}Chat with us</button>
  <section class="chat" id="chat" aria-hidden="true" aria-label="Chat with a PRIMELENS specialist">
    <div class="chat-head">
      <span class="dot">${ic("chat")}</span>
      <div><b>PRIMELENS Studio</b><em>Specialists online</em></div>
      <button type="button" data-chat-close aria-label="Close chat">${ic("x")}</button>
    </div>
    <div class="chat-log" id="chat-log">
      <div class="msg bot">Hi! I am Edris from the PRIMELENS studio. Looking for a body, a lens, or advice on a trip? Ask me anything.</div>
    </div>
    <form class="chat-form" data-chat-form>
      <input type="text" placeholder="Ask about gear, shipping…" aria-label="Message" autocomplete="off">
      <button type="submit" aria-label="Send message">${ic("send")}</button>
    </form>
  </section>
  <div class="toasts" role="status" aria-live="polite"></div>`;
  }

  /* ---------- cookies ---------- */
  const COOKIE_KEY = "primelens.cookies";
  function showCookies(on) {
    const c = document.getElementById("cookies");
    if (!c) return;
    c.hidden = !on;
    document.documentElement.dataset.cookies = on ? "open" : "";
    const h = on ? c.getBoundingClientRect().height + 12 : 0;
    document.documentElement.style.setProperty("--cookie-h", h + "px");
  }
  function initCookies() {
    showCookies(!store.read(COOKIE_KEY, null));
    window.addEventListener("resize", () => {
      const c = document.getElementById("cookies");
      if (c && !c.hidden) showCookies(true);
    }, { passive: true });
  }
  function saveCookies(choice) {
    store.write(COOKIE_KEY, { choice: choice, at: Date.now() });
    showCookies(false);
    toast(choice === "all" ? "Preferences saved — analytics cookies allowed" : "Preferences saved — essential cookies only", "check");
  }

  /* ---------- panels ---------- */
  function openPanel(id) {
    const el = document.getElementById(id + "-panel");
    if (!el) return;
    closePanels();
    el.classList.add("open");
    el.setAttribute("aria-hidden", "false");
    document.querySelector("[data-scrim]").classList.add("open");
    document.body.style.overflow = "hidden";
    if (id === "search") setTimeout(() => document.getElementById("search-input").focus(), 120);
    if (id === "cart") renderCartPanel();
    if (id === "wish") renderWishPanel();
    const first = el.querySelector("button, a, input");
    if (first) setTimeout(() => first.focus({ preventScroll: true }), 200);
  }
  function closePanels() {
    document.querySelectorAll(".panel.open").forEach((p) => {
      p.classList.remove("open");
      p.setAttribute("aria-hidden", "true");
    });
    const scrim = document.querySelector("[data-scrim]");
    if (scrim) scrim.classList.remove("open");
    document.body.style.overflow = "";
  }

  function renderCartPanel() {
    const body = document.getElementById("cart-panel-body");
    const foot = document.getElementById("cart-panel-foot");
    if (!body) return;
    if (!state.cart.length) {
      body.innerHTML = `<div class="empty">Your cart is empty.<br><a href="shop.html" style="color:var(--accent);font-weight:600">Browse the collection</a></div>`;
      foot.innerHTML = "";
      return;
    }
    body.innerHTML =
      state.cart
        .map(
          (l, i) => `<div class="line">
        <img src="${l.image}" alt="" width="64" height="64">
        <div style="width:100%">
          <b>${l.name}</b>
          <em>${l.variant || "Standard"} · ${money(l.price)}</em>
          <div class="line-actions">
            <div class="qty-sm">
              <button type="button" data-line-dec="${i}" aria-label="Decrease quantity">${ic("minus")}</button>
              <output>${l.qty}</output>
              <button type="button" data-line-inc="${i}" aria-label="Increase quantity">${ic("plus")}</button>
            </div>
            <button class="del" type="button" data-line-del="${i}">Remove</button>
          </div>
        </div>
      </div>`
        )
        .join("") +
      `<div class="progress"><p>${cartTotal() >= 500 ? "Free express shipping unlocked" : "Spend " + money(500 - cartTotal()) + " more for free express shipping"}${ic("truck")}</p><div class="track"><div class="fill" style="width:${Math.min(100, (cartTotal() / 500) * 100)}%"></div></div></div>`;
    foot.innerHTML = `<div class="subtotal"><span style="font-size:13px;color:var(--muted)">Subtotal</span><b>${money(cartTotal())}</b></div>
      <a class="btn btn--accent btn--full" href="cart.html">${ic("lock")}Secure checkout</a>
      <a class="btn btn--ghost btn--full" href="cart.html">View cart</a>`;
  }

  function renderWishPanel() {
    const body = document.getElementById("wish-panel-body");
    if (!body) return;
    if (!state.wish.length) {
      body.innerHTML = `<div class="empty">Nothing saved yet.<br><span style="font-size:12px">Tap the heart on any product.</span></div>`;
      return;
    }
    body.innerHTML = state.wish
      .map((id) => {
        const p = byId(id);
        return `<div class="line">
        <img src="${p.image}" alt="" width="64" height="64">
        <div style="width:100%">
          <b>${p.name}</b>
          <em>${money(p.price)}</em>
          <div class="line-actions">
            <button class="quick-add" type="button" data-quick="${p.id}">${ic("plus")}Add to cart</button>
            <button class="del" type="button" data-wish-remove="${p.id}">Remove</button>
          </div>
        </div>
      </div>`;
      })
      .join("");
  }

  /* ---------- search ---------- */
  function renderSearch(q) {
    const host = document.getElementById("search-results");
    if (!host) return;
    const term = (q || "").trim().toLowerCase();
    const list = term ? PRODUCTS.filter((p) => (p.name + " " + p.catLabel + " " + p.cat + " " + p.tagline).toLowerCase().includes(term)) : PRODUCTS;
    if (!list.length) {
      host.innerHTML = `<div class="empty">No matches for “${term}”.<br><span style="font-size:12px">Try “camera”, “lens”, “tripod” or “filter”.</span></div>`;
      return;
    }
    host.innerHTML = `<p class="note-sm" style="color:var(--muted)">${term ? list.length + " result" + (list.length > 1 ? "s" : "") : "Popular right now"}</p>` +
      list
        .map(
          (p) => `<a class="result" href="index.html?id=${p.id}">
        <img src="${p.image}" alt="" width="52" height="52">
        <span><b>${p.name}</b><em>${p.catLabel} · ${money(p.price)}</em></span>
      </a>`
        )
        .join("");
  }

  /* ---------- cart page ---------- */
  function renderCartPage() {
    const host = document.getElementById("cart-lines");
    if (!host) return;
    if (!state.cart.length) {
      host.innerHTML = `<div class="empty">Your cart is empty.<br><a href="shop.html" style="color:var(--accent);font-weight:600">Browse cameras, lenses and accessories</a></div>`;
      document.getElementById("cart-summary-body").innerHTML = "";
      return;
    }
    host.innerHTML = state.cart
      .map(
        (l, i) => `<div class="cart-line">
      <img src="${l.image}" alt="" width="96" height="96">
      <div>
        <p class="cat" style="font-size:10px;letter-spacing:.12em;color:var(--muted);font-weight:700">${byId(l.id).catLabel.toUpperCase()}</p>
        <h3 style="font-family:var(--font);font-size:16px;margin:6px 0"><a href="index.html?id=${l.id}">${l.name}</a></h3>
        <p style="font-size:12px;color:var(--muted)">${l.variant || "Standard"}</p>
        <div class="qty" style="height:40px;margin-top:10px;width:max-content">
          <button type="button" data-line-dec="${i}" aria-label="Decrease quantity">${ic("minus")}</button>
          <output>${l.qty}</output>
          <button type="button" data-line-inc="${i}" aria-label="Increase quantity">${ic("plus")}</button>
        </div>
      </div>
      <div class="line-price" style="text-align:right">
        <p style="font-weight:700">${money(l.price * l.qty)}</p>
        <button class="del" type="button" data-line-del="${i}" style="margin-top:8px">Remove</button>
      </div>
    </div>`
      )
      .join("");
    const ship = cartTotal() >= 500 ? 0 : 12;
    const summary = document.getElementById("cart-summary-body");
    summary.innerHTML = `<div><span>Subtotal</span><b>${money(cartTotal())}</b></div>
      <div><span>Shipping</span><b>${ship ? money(ship) : "Free"}</b></div>
      <div><span>Estimated tax</span><b>${money(cartTotal() * 0.08)}</b></div>
      <div class="total"><span>Total</span><b>${money(cartTotal() + ship + cartTotal() * 0.08)}</b></div>
      <button class="btn btn--accent btn--full" type="button" data-checkout>${ic("lock")}Place order</button>
      <p class="note-sm" style="color:var(--muted);text-align:center;margin:0">Demo checkout — no payment is taken.</p>`;
  }

  /* ---------- product detail ---------- */
  function initProduct() {
    const params = new URLSearchParams(location.search);
    const p = byId(params.get("id") || "sony-a7-iv");
    document.title = p.name + " — PRIMELENS";

    const set = (sel, val, prop) => {
      document.querySelectorAll(sel).forEach((el) => (prop === "html" ? (el.innerHTML = val) : (el.textContent = val)));
    };
    set("[data-p-name]", p.name);
    set("[data-p-cat]", p.catLabel);
    set("[data-p-tagline]", p.tagline);
    set("[data-p-rating]", p.rating);
    set("[data-p-reviews]", p.reviews + " customer reviews");
    set("[data-p-reviews-2]", p.reviews + " customer reviews");
    set("[data-p-desc]", p.desc);
    set("[data-p-price]", money(p.price));
    set("[data-p-score]", p.rating);
    document.querySelectorAll("[data-p-old]").forEach((el) => {
      el.textContent = p.old ? money(p.old) : "";
      el.hidden = !p.old;
    });
    document.querySelectorAll("[data-p-save]").forEach((el) => {
      el.textContent = p.old ? "Save " + money(p.old - p.price) : "";
      el.hidden = !p.old;
    });
    const stars = document.querySelectorAll("[data-p-stars]");
    stars.forEach((el) => (el.innerHTML = ic("star").repeat(5)));
    document.querySelectorAll('a[href="#reviews"]').forEach((a) => (a.textContent = p.reviews + " customer reviews"));

    // gallery
    const shot = document.querySelector(".shot");
    if (shot) {
      shot.innerHTML =
        p.images.map((src, i) => `<img src="${src}" alt="${p.name} — view ${i + 1}" class="${i === 0 ? "on" : ""}" data-shot="${i}" width="900" height="900">`).join("") +
        `<span class="shot-grid" aria-hidden="true"></span><span class="shot-meta" aria-hidden="true"><b>f/2.8</b><i>·</i>1/250s<i>·</i>ISO 400<i>·</i>28mm</span><span class="badge"><i></i>${p.tag || "IN STOCK"}</span>
         <button class="float wish${isSaved(p.id) ? " saved" : ""}" type="button" data-wish="${p.id}" aria-pressed="${isSaved(p.id)}" aria-label="Save to wishlist">${ic("heart")}</button>
         <button class="float zoom" type="button" data-lightbox aria-label="Zoom image">${ic("zoom")}</button>
         <button class="float pan" type="button" data-tour aria-label="360 degree view">${ic("rotate")}360° View</button>`;
    }
    const thumbs = document.querySelector(".thumbs");
    if (thumbs) {
      thumbs.innerHTML = p.images
        .map(
          (src, i) =>
            `<button class="thumb" type="button" role="tab" aria-selected="${i === 0}" data-thumb="${i}" aria-label="View ${i + 1}"><img src="${src}" alt="" width="200" height="160"></button>`
        )
        .join("");
      thumbs.hidden = p.images.length < 2;
    }

    // kits
    const kits = document.querySelector("[data-kits]");
    if (kits) {
      kits.innerHTML = p.kits
        .map(
          (k, i) =>
            `<button class="kit" type="button" role="radio" aria-checked="${i === 0}" data-kit="${k.name}" data-kit-price="${k.price}">
          <span><b>${k.name}</b><em>${money(k.price)}</em></span><span class="radio"></span>
        </button>`
        )
        .join("");
    }
    // finishes
    const fin = document.querySelector("[data-finishes]");
    if (fin) {
      const names = ["Black", "Silver"];
      fin.innerHTML = p.finishes
        .map(
          (c, i) =>
            `<button class="swatch" type="button" aria-pressed="${i === 0}" data-finish="${names[i] || "Finish " + (i + 1)}" style="color:${c}" aria-label="${names[i] || "finish"} finish"><i></i></button>`
        )
        .join("");
      const label = document.querySelector("[data-finish-name]");
      if (label) label.textContent = names[0];
    }
    // specs
    const specs = document.querySelector("[data-specs]");
    if (specs) {
      specs.innerHTML = p.specs
        .map(
          (s) => `<div class="spec" data-reveal><span class="tile">${ic(s[0])}</span><div><p class="k">${s[1].toUpperCase()}</p><p class="v">${s[2]}</p></div></div>`
        )
        .join("");
    }
    document.querySelectorAll("[data-add]").forEach((b) => (b.dataset.add = p.id));
    document.querySelectorAll("[data-buy]").forEach((b) => (b.dataset.buy = p.id));
    const high = document.querySelector("[data-highlights]");
    if (high) high.innerHTML = p.highlights.map((h) => `<li>${ic("check")}${h}</li>`).join("");

    // reviews
    const list = document.querySelector("[data-reviews]");
    if (list) {
      list.innerHTML = REVIEWS.map(
        (r, i) => `<article class="review${i > 2 ? " extra" : ""}"${i > 2 ? ' hidden data-extra="1"' : ""} data-reveal>
        <div class="review-top">
          <div class="reviewer">
            <img class="avatar" src="images/owner.jpg" alt="${r.name}" width="44" height="44">
            <div><b>${r.name}</b><span class="verified">${ic("badge")}Verified purchase</span></div>
          </div>
          <time datetime="2026-12-05">${REVIEW_DATE}</time>
        </div>
        <span class="stars">${ic("star").repeat(5)}</span>
        <p>${r.text}</p>
        <div class="review-foot">
          <span>Was this helpful?</span>
          <button class="helpful" type="button" data-helpful>${ic("thumb")}Yes · <span>${r.helpful}</span></button>
        </div>
      </article>`
      ).join("");
    }
    const dist = document.querySelector("[data-dist]");
    if (dist) {
      const rows = [[5, 86], [4, 9], [3, 3], [2, 1], [1, 1]];
      dist.innerHTML = rows
        .map(
          (r) => `<div class="dist-row"><span>${r[0]}</span>${ic("star")}<div class="track"><div class="fill" data-w="${r[1]}"></div></div><span class="pct">${r[1]}%</span></div>`
        )
        .join("");
    }
    document.querySelectorAll("[data-p-reviews]").forEach((el) => (el.textContent = p.reviews + " customer reviews"));

    // related: accessories that are not the current product
    const rel = document.querySelector("[data-related]");
    if (rel) {
      const items = PRODUCTS.filter((x) => x.id !== p.id).slice(0, 4);
      rel.innerHTML = items.map(productCard).join("");
    }
  }

  /* ---------- shop ---------- */
  function initShop() {
    const params = new URLSearchParams(location.search);
    const cat = params.get("cat") || "all";
    const sort = params.get("sort") || "featured";
    const grid = document.getElementById("shop-grid");
    const tabs = document.querySelectorAll("[data-cat]");
    tabs.forEach((t) => t.setAttribute("aria-selected", String(t.dataset.cat === cat)));
    const select = document.getElementById("sort");
    if (select) select.value = sort;
    const cats = { cameras: "Cameras", lenses: "Lenses", accessories: "Accessories", bags: "Bags", tripods: "Tripods" };
    const title = document.querySelector("[data-shop-title]");
    const sub = document.querySelector("[data-shop-sub]");
    if (title) title.textContent = cat === "all" ? "The full collection" : cats[cat] || "Collection";
    if (sub)
      sub.textContent =
        cat === "all"
          ? "Every body, lens and tool we stock — hand-picked, tested in the field, and supported by specialists."
          : "Hand-picked " + (cats[cat] || "").toLowerCase() + " tested by our studio team. Free 30-day returns on everything.";

    let list = cat === "all" ? PRODUCTS.slice() : PRODUCTS.filter((p) => p.cat === cat);
    if (sort === "low") list.sort((a, b) => a.price - b.price);
    if (sort === "high") list.sort((a, b) => b.price - a.price);
    if (sort === "rating") list.sort((a, b) => b.rating - a.rating);
    if (sort === "new") list.sort((a, b) => (b.tag === "NEW ARRIVAL") - (a.tag === "NEW ARRIVAL"));
    if (grid) {
      grid.innerHTML = list.length
        ? list.map(productCard).join("")
        : `<p class="empty">Nothing in this category yet. <a href="shop.html" style="color:var(--accent)">See everything</a></p>`;
    }
    const count = document.querySelector("[data-shop-count]");
    if (count) count.textContent = list.length + " product" + (list.length === 1 ? "" : "s");
    document.title = (cat === "all" ? "Shop" : cats[cat]) + " — PRIMELENS";
  }

  /* ---------- lightbox ---------- */
  function initLightbox() {
    const box = document.createElement("div");
    box.className = "scrim";
    box.id = "lightbox";
    box.style.zIndex = "110";
    box.innerHTML = `<button class="float" style="position:fixed;top:24px;right:24px" aria-label="Close image">${ic("x")}</button><img alt="" style="max-width:min(92vw,1100px);max-height:88vh;border-radius:16px;box-shadow:0 40px 120px rgba(0,0,0,.5)">`;
    box.style.display = "flex";
    box.style.alignItems = "center";
    box.style.justifyContent = "center";
    document.body.appendChild(box);
    const img = box.querySelector("img");
    box.addEventListener("click", (e) => {
      if (e.target === box || e.target.closest("button")) box.classList.remove("open");
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") box.classList.remove("open");
    });
    return function openLightbox(src, alt) {
      img.src = src;
      img.alt = alt || "";
      box.classList.add("open");
    };
  }

  /* ---------- global wiring ---------- */
  function wire(openLightbox) {
    document.addEventListener("click", (e) => {
      const t = e.target;
      const open = t.closest("[data-open]");
      if (open) {
        e.preventDefault();
        openPanel(open.dataset.open);
        return;
      }
      if (t.closest("[data-close]") || t.closest("[data-scrim]")) {
        closePanels();
        return;
      }
      if (t.closest("[data-theme-icon]") || t.closest("[data-toggle-theme]")) {
        toggleTheme();
        return;
      }
      const acc = t.closest("[data-accent-choice]");
      if (acc) {
        setAccent(acc.dataset.accentChoice);
        toast("Accent set to " + acc.dataset.accentChoice, "sliders");
        return;
      }
      const ap = t.closest("[data-appearance]");
      if (ap) {
        const pop = document.getElementById("appearance");
        const r = ap.getBoundingClientRect();
        const isOpen = pop.classList.toggle("open");
        pop.style.top = Math.min(r.bottom + 10, window.innerHeight - pop.offsetHeight - 16) + "px";
        pop.style.left = Math.max(12, Math.min(r.left - 200, window.innerWidth - pop.offsetWidth - 12)) + "px";
        ap.setAttribute("aria-expanded", String(isOpen));
        return;
      }
      if (!t.closest("#appearance") && !t.closest("[data-appearance]")) {
        const pop = document.getElementById("appearance");
        if (pop) pop.classList.remove("open");
      }
      const wish = t.closest("[data-wish]");
      if (wish && !wish.closest("a")) {
        e.preventDefault();
        toggleWish(wish.dataset.wish, wish);
        return;
      }
      if (t.closest("[data-wish-remove]")) {
        toggleWish(t.closest("[data-wish-remove]").dataset.wishRemove);
        return;
      }
      const quick = t.closest("[data-quick]");
      if (quick) {
        addToCart(quick.dataset.quick, 1);
        return;
      }
      const add = t.closest("[data-add]");
      if (add) {
        const q = document.querySelector("[data-qty-out]");
        const kit = document.querySelector(".kit[aria-checked='true']");
        addToCart(add.dataset.add, q ? Number(q.textContent) : 1, kit ? kit.dataset.kit : "");
        return;
      }
      const buy = t.closest("[data-buy]");
      if (buy) {
        addToCart(buy.dataset.buy, 1, (document.querySelector(".kit[aria-checked='true']") || {}).dataset?.kit || "");
        setTimeout(() => (location.href = "cart.html"), 450);
        return;
      }
      const feat = t.closest("[data-feature]");
      if (feat) {
        toast("Review form opens in the full store — this is a design demo", "pen");
        return;
      }
      if (t.closest("[data-open-search-input]")) {
        openPanel("search");
        return;
      }
      const thumb = t.closest("[data-thumb]");
      if (thumb) {
        const i = thumb.dataset.thumb;
        document.querySelectorAll("[data-thumb]").forEach((b) => b.setAttribute("aria-selected", String(b === thumb)));
        document.querySelectorAll("[data-shot]").forEach((im) => im.classList.toggle("on", im.dataset.shot === i));
        return;
      }
      if (t.closest("[data-lightbox]")) {
        const on = document.querySelector("[data-shot].on");
        if (on) openLightbox(on.src, on.alt);
        return;
      }
      if (t.closest("[data-tour]")) {
        const shots = document.querySelectorAll("[data-shot]");
        const cur = [...shots].findIndex((s) => s.classList.contains("on"));
        const next = (cur + 1) % shots.length;
        const shot = document.querySelector(".shot");
        shot.style.cursor = "grabbing";
        setTimeout(() => shot.style.removeProperty("cursor"), 600);
        document.querySelectorAll("[data-shot]").forEach((im) => im.classList.toggle("on", Number(im.dataset.shot) === next));
        document.querySelectorAll("[data-thumb]").forEach((b) => b.setAttribute("aria-selected", String(Number(b.dataset.thumb) === next)));
        return;
      }
      const kit = t.closest("[data-kit]");
      if (kit) {
        document.querySelectorAll("[data-kit]").forEach((k) => k.setAttribute("aria-checked", String(k === kit)));
        const price = document.querySelector("[data-p-price]");
        if (price) price.textContent = money(kit.dataset.kitPrice);
        return;
      }
      const fin = t.closest("[data-finish]");
      if (fin) {
        document.querySelectorAll("[data-finish]").forEach((f) => f.setAttribute("aria-pressed", String(f === fin)));
        const label = document.querySelector("[data-finish-name]");
        if (label) label.textContent = fin.dataset.finish;
        return;
      }
      const qtyBtn = t.closest("[data-qty]");
      if (qtyBtn) {
        const out = document.querySelector("[data-qty-out]");
        const next = Math.min(10, Math.max(1, Number(out.textContent) + Number(qtyBtn.dataset.qty)));
        out.textContent = next;
        return;
      }
      const inc = t.closest("[data-line-inc]");
      if (inc) {
        state.cart[Number(inc.dataset.lineInc)].qty++;
        saveCart();
        syncCartBadges();
        renderCartPanel();
        renderCartPage();
        return;
      }
      const dec = t.closest("[data-line-dec]");
      if (dec) {
        const i = Number(dec.dataset.lineDec);
        state.cart[i].qty--;
        if (state.cart[i].qty < 1) state.cart.splice(i, 1);
        saveCart();
        syncCartBadges();
        renderCartPanel();
        renderCartPage();
        return;
      }
      const del = t.closest("[data-line-del]");
      if (del) {
        state.cart.splice(Number(del.dataset.lineDel), 1);
        saveCart();
        syncCartBadges();
        renderCartPanel();
        renderCartPage();
        toast("Item removed", "bag");
        return;
      }
      if (t.closest("[data-helpful]")) {
        const b = t.closest("[data-helpful]");
        if (!b.classList.contains("done")) {
          b.classList.add("done");
          const n = b.querySelector("span");
          n.textContent = Number(n.textContent) + 1;
          toast("Thanks — your feedback helps other photographers", "thumb");
        }
        return;
      }
      if (t.closest("[data-reviews-more]")) {
        document.querySelectorAll("[data-extra]").forEach((r) => (r.hidden = false));
        t.closest("[data-reviews-more]").remove();
        return;
      }
      if (t.closest("[data-checkout]")) {
        toast("This is a demo checkout — no payment is taken", "lock");
        return;
      }
      if (t.closest("[data-cookie-accept]")) { saveCookies("all"); return; }
      if (t.closest("[data-cookie-necessary]")) { saveCookies("necessary"); return; }
      if (t.closest("[data-cookie-settings]")) { showCookies(true); return; }
      if (t.closest("[data-to-top]")) { window.scrollTo({ top: 0, behavior: "smooth" }); return; }
      if (t.closest("[data-top]")) {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      if (t.closest("[data-chat-open]")) {
        toggleChat(true);
        return;
      }
      if (t.closest("[data-chat-close]")) {
        toggleChat(false);
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closePanels();
        toggleChat(false);
        const pop = document.getElementById("appearance");
        if (pop) pop.classList.remove("open");
      }
      if (e.key === "/" && !/input|textarea/i.test(document.activeElement.tagName)) {
        e.preventDefault();
        openPanel("search");
      }
    });

    // search input
    document.addEventListener("input", (e) => {
      if (e.target.id === "search-input") renderSearch(e.target.value);
    });

    // back to top + scroll progress + sticky header state
    const top = document.querySelector(".top-btn");
    const progress = document.createElement("div");
    progress.className = "scroll-progress";
    progress.setAttribute("aria-hidden", "true");
    document.body.appendChild(progress);
    const siteHeader = document.querySelector("header.site");
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const el = document.documentElement;
        const max = el.scrollHeight - window.innerHeight;
        const y = el.scrollTop || window.scrollY;
        progress.style.transform = "scaleX(" + (max > 0 ? Math.min(1, y / max) : 0) + ")";
        if (top) top.classList.toggle("show", y > 600);
        if (siteHeader) siteHeader.classList.toggle("scrolled", y > 6);
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // footer newsletter + contact forms + chat
    document.addEventListener("submit", (e) => {
      const form = e.target;
      if (form.matches("[data-newsletter]")) {
        e.preventDefault();
        const input = form.querySelector("input");
        if (!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(input.value)) {
          toast("Please enter a valid email address", "mail");
          input.focus();
          return;
        }
        toast("You are subscribed — check your inbox for a welcome guide", "mail");
        form.reset();
      }
      if (form.matches("[data-contact]")) {
        e.preventDefault();
        toast("Message sent — we reply within one business day", "send");
        form.reset();
      }
      if (form.matches("[data-chat-form]")) {
        e.preventDefault();
        const input = form.querySelector("input");
        const text = input.value.trim();
        if (!text) return;
        const log = document.getElementById("chat-log");
        log.insertAdjacentHTML("beforeend", `<div class="msg me">${text.replace(/[<>&]/g, "")}</div>`);
        input.value = "";
        log.scrollTop = log.scrollHeight;
        setTimeout(() => {
          log.insertAdjacentHTML(
            "beforeend",
            `<div class="msg bot">${pickReply(text)}</div>`
          );
          log.scrollTop = log.scrollHeight;
        }, 700);
      }
      if (form.matches("[data-promo]")) {
        e.preventDefault();
        const code = form.querySelector("input").value.trim().toUpperCase();
        toast(code === "PRIMELENS10" ? "Code applied — 10% off your order" : "That code is not valid in this demo", "tag");
      }
      if (form.matches("[data-account]")) {
        e.preventDefault();
        toast("Signed in as demo@primelens.studio", "user");
      }
    });

    // reveal on scroll — both directions, staggered
    const io = "IntersectionObserver" in window ? new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        en.target.classList.toggle("in", en.isIntersecting);
      });
    }, { rootMargin: "-2% 0px -8% 0px", threshold: 0.06 }) : null;
    const observe = () => {
      document.querySelectorAll(".section-head, .page-head, .newsletter > *, .tile-card, .photo, .service, .acc").forEach((el) => {
        if (!el.hasAttribute("data-reveal")) el.setAttribute("data-reveal", "");
      });
      const items = [...document.querySelectorAll("[data-reveal], .reveal")];
      items.forEach((el, i) => {
        if (!el.style.transitionDelay) el.style.transitionDelay = (i % 6) * 55 + "ms";
        if (io) io.observe(el);
        else el.classList.add("in");
      });
      document.querySelectorAll("[data-dist] .fill").forEach((f) => {
        f.style.width = "0";
        requestAnimationFrame(() => setTimeout(() => (f.style.width = f.dataset.w + "%"), 250));
      });
    };
    observe();
    setTimeout(observe, 80);
  }

  const REPLIES = [
    "Great question. The Alpha 7 IV and the 7C II share the same 33MP sensor — the 7C is smaller and lighter, the 7 IV has dual cards and a full-size HDMI.",
    "Shipping is complimentary over $500. Orders placed before 15:00 ship the same day from our Rotterdam studio, with tracking by email.",
    "Every body and lens we sell includes the official manufacturer warranty. Our own accessories carry a lifetime hardware warranty.",
    "If you tell me what you shoot most — weddings, travel, or video — I can suggest a body and one lens that covers 90% of it.",
    "You can return anything within 30 days, unused and boxed. We email a prepaid label and refund within three business days.",
  ];
  let replyIndex = 0;
  function pickReply(text) {
    const t = text.toLowerCase();
    if (t.includes("ship") || t.includes("deliver")) return REPLIES[1];
    if (t.includes("warrant") || t.includes("return") || t.includes("refund")) return REPLIES[2];
    if (t.includes("lens") || t.includes("recommend") || t.includes("suggest")) return REPLIES[3];
    const r = REPLIES[replyIndex % REPLIES.length];
    replyIndex++;
    return r;
  }
  function toggleChat(open) {
    const c = document.getElementById("chat");
    if (!c) return;
    c.classList.toggle("open", open);
    c.setAttribute("aria-hidden", String(!open));
    const fab = document.querySelector("[data-chat-open]");
    if (fab) fab.setAttribute("aria-expanded", String(open));
    if (open) c.querySelector("input").focus({ preventScroll: true });
  }

  /* ---------- boot ---------- */
  function boot() {
    const head = document.getElementById("site-header");
    const foot = document.getElementById("site-footer");
    if (head) head.innerHTML = headerHTML();
    if (foot) foot.innerHTML = footerHTML();
    document.body.insertAdjacentHTML("beforeend", overlaysHTML());

    applyTheme();
    syncCartBadges();
    syncWishButtons();
    renderCartPanel();
    renderWishPanel();
    renderSearch("");

    const openLightbox = initLightbox();
    initCookies();
    if (document.body.dataset.page === "product") initProduct();
    if (document.body.dataset.page === "shop") initShop();
    renderCartPage();
    syncWishButtons();
    wire(openLightbox);

    // keyboard support for gallery thumbs
    document.querySelectorAll(".thumbs").forEach((thumbs) => {
      thumbs.addEventListener("keydown", (e) => {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
        const items = [...thumbs.querySelectorAll("[data-thumb]")];
        const i = items.findIndex((b) => b.getAttribute("aria-selected") === "true");
        const next = items[(i + (e.key === "ArrowRight" ? 1 : items.length - 1)) % items.length];
        next.click();
        next.focus();
      });
    });

    // theme icon slot in header is provided by icon-btn; add one for quick toggle
    document.querySelectorAll("[data-theme-slot]").forEach((el) => {
      el.innerHTML = `<button class="icon-btn" type="button" data-theme-icon aria-label="Toggle theme">${ic("moon")}</button>`;
    });
    applyTheme();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
