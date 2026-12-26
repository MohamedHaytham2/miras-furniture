/* Miras — interactions */
(() => {
  "use strict";

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const egp = (n) => "EGP " + n.toLocaleString("en-US");

  /* ---------------- theme colour in the browser chrome ---------------- */
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) {
    const brand = getComputedStyle(document.documentElement).getPropertyValue("--forest").trim();
    if (brand) themeMeta.setAttribute("content", brand);
  }

  /* ---------------- catalogue ---------------- */
  const PRODUCTS = [
    { id: "aurelia", name: "Aurelia sofa", cat: "sofas", label: "Sofas", price: 24900, img: "sofa", tag: "Best seller" },
    { id: "sena",    name: "Sena bouclé chair", cat: "chairs", label: "Chairs", price: 6450, img: "chair" },
    { id: "ora",     name: "Ora dining table", cat: "tables", label: "Tables", price: 12800, img: "table" },
    { id: "layla",   name: "Layla bed frame", cat: "beds", label: "Beds", price: 18500, img: "bed", tag: "New" },
    { id: "nuha",    name: "Nuha bookshelf", cat: "storage", label: "Storage", price: 7900, img: "shelf" },
    { id: "halo",    name: "Halo arc lamp", cat: "decor", label: "Decor", price: 3250, img: "lamp" },
    { id: "tala",    name: "Tala side table", cat: "tables", label: "Tables", price: 2950, img: "side" },
    { id: "rania",   name: "Rania round mirror", cat: "decor", label: "Decor", price: 4100, img: "mirror" },
    { id: "sahara",  name: "Sahara wool rug", cat: "decor", label: "Decor", price: 4480, was: 5600, img: "rug", tag: "Sale" }
  ];

  const grid = $("[data-grid]");
  const empty = $("[data-empty]");
  let filter = "all";
  let query = "";

  const heartSVG = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 20s-7-4.3-7-9a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 4.7-7 9-7 9Z"/></svg>';

  function card(p) {
    const el = document.createElement("article");
    el.className = "card";
    el.dataset.cat = p.cat;
    el.dataset.name = p.name.toLowerCase();
    el.innerHTML = `
      <div class="card__media">
        <img src="assets/img/${p.img}.webp" alt="${p.name}" width="760" height="760" loading="lazy">
        ${p.tag ? `<span class="card__tag">${p.tag}</span>` : ""}
        <button class="card__fav" type="button" aria-label="Save ${p.name}" aria-pressed="false" data-fav>${heartSVG}</button>
      </div>
      <div class="card__body">
        <span class="card__cat">${p.label}</span>
        <h3 class="card__name">${p.name}</h3>
        <p class="card__price">${egp(p.price)}${p.was ? ` <s>${egp(p.was)}</s>` : ""}</p>
        <button class="card__add" type="button" data-add="${p.id}">Add to bag</button>
      </div>`;
    return el;
  }

  function render() {
    const list = PRODUCTS.filter((p) =>
      (filter === "all" || p.cat === filter) &&
      (!query || p.name.toLowerCase().includes(query) || p.label.toLowerCase().includes(query))
    );
    grid.innerHTML = "";
    list.forEach((p, i) => {
      const el = card(p);
      el.style.animationDelay = `${Math.min(i * 40, 240)}ms`;
      grid.appendChild(el);
    });
    empty.hidden = list.length > 0;
  }

  /* ---------------- cart + wishlist ---------------- */
  let cart = 0;
  let saved = 0;
  const cartCount = $("[data-cart-count]");
  const wishCount = $("[data-wishlist-count]");
  const toastEl = $("[data-toast]");
  let toastTimer;

  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-on"), 2600);
  }
  function bump(el, n) {
    if (n > 0) { el.hidden = false; el.textContent = n; }
    else { el.hidden = true; }
  }

  grid.addEventListener("click", (e) => {
    const add = e.target.closest("[data-add]");
    if (add) {
      const p = PRODUCTS.find((x) => x.id === add.dataset.add);
      cart += 1;
      bump(cartCount, cart);
      toast(`${p.name} added to your bag`);
      add.textContent = "Added";
      setTimeout(() => (add.textContent = "Add to bag"), 1400);
      return;
    }
    const fav = e.target.closest("[data-fav]");
    if (fav) {
      const on = fav.classList.toggle("is-on");
      fav.setAttribute("aria-pressed", String(on));
      saved += on ? 1 : -1;
      bump(wishCount, saved);
      toast(on ? "Saved to your wishlist" : "Removed from your wishlist");
    }
  });

  /* ---------------- filters + search ---------------- */
  $$(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      $$(".chip").forEach((c) => { c.classList.remove("is-active"); c.setAttribute("aria-selected", "false"); });
      chip.classList.add("is-active");
      chip.setAttribute("aria-selected", "true");
      filter = chip.dataset.filter;
      render();
    });
  });

  const searchbar = $("[data-searchbar]");
  const searchInput = $("[data-search-input]");
  $("[data-search-toggle]").addEventListener("click", () => {
    searchbar.hidden = !searchbar.hidden;
    if (!searchbar.hidden) searchInput.focus();
  });
  $("[data-search-close]").addEventListener("click", () => {
    searchbar.hidden = true;
    searchInput.value = "";
    query = "";
    render();
  });
  searchInput.addEventListener("input", () => {
    query = searchInput.value.trim().toLowerCase();
    render();
    if (query) document.getElementById("shop").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  /* ---------------- nav ---------------- */
  const nav = $("#nav");
  const onScroll = () => nav.classList.toggle("is-stuck", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const burger = $("[data-burger]");
  const drawer = $("[data-drawer]");
  burger.addEventListener("click", () => {
    const open = burger.getAttribute("aria-expanded") === "true";
    burger.setAttribute("aria-expanded", String(!open));
    drawer.hidden = open;
  });
  drawer.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      drawer.hidden = true;
      burger.setAttribute("aria-expanded", "false");
    }
  });

  /* active link on scroll */
  const sections = ["top", "shop", "craft", "reviews", "contact"].map((id) => document.getElementById(id));
  const navLinks = $$(".nav__links a");
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + en.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach((s) => s && spy.observe(s));

  /* ---------------- countdown ---------------- */
  function nextSundayMidnight() {
    const now = new Date();
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59);
    const days = (7 - d.getDay()) % 7;          // 0 = today is Sunday
    d.setDate(d.getDate() + days);
    if (d <= now) d.setDate(d.getDate() + 7);
    return d;
  }
  const deadline = nextSundayMidnight();
  const pad = (n) => String(n).padStart(2, "0");
  const cd = {
    d: $("[data-d]"), h: $("[data-h]"), m: $("[data-m]"), s: $("[data-s]")
  };
  function tick() {
    const left = Math.max(0, deadline - Date.now());
    const sec = Math.floor(left / 1000);
    cd.d.textContent = pad(Math.floor(sec / 86400));
    cd.h.textContent = pad(Math.floor((sec % 86400) / 3600));
    cd.m.textContent = pad(Math.floor((sec % 3600) / 60));
    cd.s.textContent = pad(sec % 60);
  }
  if (cd.d) { tick(); setInterval(tick, 1000); }

  /* ---------------- carousel ---------------- */
  const carousel = $("[data-carousel]");
  if (carousel) {
    const track = $("[data-track]");
    const slides = $$(".review", track);
    const dots = $("[data-dots]");
    let i = 0;
    let timer;

    slides.forEach((_, n) => {
      const b = document.createElement("button");
      b.type = "button";
      b.setAttribute("aria-label", `Review ${n + 1}`);
      b.addEventListener("click", () => go(n));
      dots.appendChild(b);
    });

    function go(n) {
      i = (n + slides.length) % slides.length;
      track.style.transform = `translateX(-${i * 100}%)`;
      $$("button", dots).forEach((d, k) => d.classList.toggle("is-on", k === i));
    }
    function play() {
      clearInterval(timer);
      timer = setInterval(() => go(i + 1), 6500);
    }
    $("[data-next]").addEventListener("click", () => { go(i + 1); play(); });
    $("[data-prev]").addEventListener("click", () => { go(i - 1); play(); });
    carousel.addEventListener("mouseenter", () => clearInterval(timer));
    carousel.addEventListener("mouseleave", play);

    let x0 = null;
    carousel.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    carousel.addEventListener("touchend", (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) { go(dx < 0 ? i + 1 : i - 1); play(); }
      x0 = null;
    });

    go(0);
    play();
  }

  /* ---------------- forms ---------------- */
  const valid = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

  $$("[data-subform]").forEach((form) => {
    const input = $("input", form);
    const note = form.parentElement.querySelector("[data-subnote]") || form.querySelector("[data-subnote]");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!valid(input.value.trim())) {
        note.textContent = "Please enter a valid email address.";
        note.classList.add("is-err");
        input.focus();
        return;
      }
      note.classList.remove("is-err");
      note.textContent = "You're on the list — a welcome note is on its way.";
      input.value = "";
      toast("Subscribed. Welcome to Miras.");
    });
  });

  const cform = $("[data-cform]");
  if (cform) {
    const note = $("[data-cnote]");
    cform.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#c-name").value.trim();
      const email = $("#c-email").value.trim();
      const msg = $("#c-msg").value.trim();
      if (!name || !valid(email) || !msg) {
        note.textContent = "Please add your name, a valid email and a short message.";
        note.classList.add("is-err");
        return;
      }
      note.classList.remove("is-err");
      note.textContent = `Thanks ${name.split(" ")[0]} — your message is with the studio. We reply within one working day.`;
      cform.reset();
      toast("Message sent");
    });
  }

  /* ---------------- reveal ---------------- */
  const revealables = $$(".sec-head, .hero__copy > *, .hero__media, .craft__media, .craft__copy, .offer__copy, .offer__card, .contact__card, .visit");
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    revealables.forEach((el) => el.classList.add("reveal"));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealables.forEach((el) => io.observe(el));
    /* safety: never leave content hidden if the observer misses */
    setTimeout(() => revealables.forEach((el) => el.classList.add("is-in")), 2500);
  }

  render();
})();
