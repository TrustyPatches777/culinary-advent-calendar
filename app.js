(() => {
  const CFG = window.CALENDAR_CONFIG;
  const RECIPES = Object.fromEntries(window.RECIPES.map(r => [r.day, r]));

  // ── Time & test modes ───────────────────────────────────────
  // ?preview            → every window unlocked (separate save slot)
  // ?today=2026-12-05   → pretend it is that date (separate save slot)
  const params = new URLSearchParams(location.search);
  const preview = params.has("preview");
  const todayParam = params.get("today");
  const testMode = preview || !!todayParam;

  function now() {
    if (todayParam) {
      const [y, m, d] = todayParam.split("-").map(Number);
      if (y && m && d) return new Date(y, m - 1, d, 12);
    }
    return new Date();
  }
  const unlockDate = day => new Date(CFG.year, 11, day); // local midnight, Dec <day>
  const isUnlocked = day => preview || now() >= unlockDate(day);

  // ── Saved state ─────────────────────────────────────────────
  // Her real progress lives in the plain key; the test modes each get their own slot.
  // Add &reset to a test URL to wipe that test slot (never touches her real progress).
  const KEY = `advent-kitchen-${CFG.year}${preview ? "-preview" : todayParam ? "-test" : ""}`;
  if (testMode && params.has("reset")) localStorage.removeItem(KEY);
  const load = () => {
    try { return { opened: {}, ratings: {}, ...JSON.parse(localStorage.getItem(KEY)) }; }
    catch { return { opened: {}, ratings: {} }; }
  };
  let state = load();
  const save = () => {
    try { localStorage.setItem(KEY, JSON.stringify(state)); }
    catch { toast("Hmm, this browser won't let me save. Try a normal (non-private) window."); }
  };
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});

  // ── Helpers ─────────────────────────────────────────────────
  const $ = s => document.querySelector(s);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const heartsText = n => "♥".repeat(n);
  const HEART_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>';
  const RATING_LABELS = ["", "Hmm, not really for me", "It's okay, I guess", "Sounds tasty!", "Yes please!", "Cook this for me ASAP!!"];

  let toastTimer;
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 3200);
  }

  // ── Header ──────────────────────────────────────────────────
  $("#title").textContent = CFG.title;
  document.title = CFG.title;

  // ── Scene decoration ────────────────────────────────────────
  const stars = $("#stars");
  for (let i = 0; i < 110; i++) {
    const s = document.createElement("span");
    s.className = "star";
    s.style.left = Math.random() * 100 + "%";
    s.style.top = Math.random() * 70 + "%";
    const size = Math.random() < .15 ? 3 : 2;
    s.style.width = s.style.height = size + "px";
    s.style.setProperty("--d", 2 + Math.random() * 4 + "s");
    s.style.setProperty("--delay", -Math.random() * 5 + "s");
    stars.appendChild(s);
  }
  const lights = $("#lights");
  const bulbColors = ["#ff6b6b", "#ffd166", "#6ee7b7", "#7cc4ff", "#f9a8d4"];
  for (let i = 0; i < 24; i++) {
    const li = document.createElement("li");
    li.style.setProperty("--c", bulbColors[i % bulbColors.length]);
    li.style.setProperty("--delay", (i % 3) * .8 + "s");
    lights.appendChild(li);
  }

  // ── Windows ─────────────────────────────────────────────────
  // Classic advent calendars scatter the numbers.
  const ORDER = [7, 15, 2, 21, 11, 4, 18, 1, 23, 9, 14, 6, 20, 3, 12, 24, 8, 17, 5, 22, 10, 16, 13, 19];
  const grid = $("#windows");
  const windowEls = {};

  ORDER.forEach(day => {
    const r = RECIPES[day] || {};
    const b = document.createElement("button");
    b.type = "button";
    b.className = "window";
    b.dataset.day = day;
    b.innerHTML = `
      <div class="frame">
        <div class="interior"><span class="dish-emoji">${esc(r.emoji || "🍽️")}</span><img class="dish-photo" alt="" hidden><span class="mini-hearts"></span></div>
        <div class="shutter left"></div>
        <div class="shutter right"></div>
      </div>
      <span class="num">${day}</span>`;
    b.addEventListener("click", () => onWindowClick(day, b));
    grid.appendChild(b);
    windowEls[day] = b;
  });

  function refreshWindow(day) {
    const b = windowEls[day];
    const unlocked = isUnlocked(day);
    const opened = !!state.opened[day];
    b.classList.toggle("locked", !unlocked);
    b.classList.toggle("ready", unlocked && !opened);
    b.classList.toggle("open", opened);
    const rating = state.ratings[day]?.hearts || 0;
    b.querySelector(".mini-hearts").textContent = heartsText(rating);
    const r = RECIPES[day];
    // Only load the photo once the window is opened (no spoilers).
    const photo = b.querySelector(".dish-photo");
    if (opened && r?.img && !photo.src) {
      photo.onload = () => { photo.hidden = false; b.classList.add("has-photo"); };
      photo.onerror = () => photo.remove();
      photo.src = r.img;
    }
    b.setAttribute("aria-label",
      !unlocked ? `Window ${day}, opens December ${day}` :
      opened ? `Window ${day}: ${r?.title || "recipe"}` : `Window ${day}, ready to open`);
  }
  function refreshAll() {
    ORDER.forEach(refreshWindow);
    const openedCount = Object.keys(state.opened).length;
    const ratedCount = Object.values(state.ratings).filter(x => x.hearts).length;
    $("#progressFill").style.width = (openedCount / 24 * 100) + "%";
    $("#progressText").textContent = `${openedCount} of 24 windows lit · ${ratedCount} dishes rated`;
  }

  function onWindowClick(day, b) {
    if (!isUnlocked(day)) {
      b.classList.remove("shake"); void b.offsetWidth; b.classList.add("shake");
      toast(`Patience ✨ Window ${day} opens on December ${day}.`);
      return;
    }
    if (state.opened[day]) { openRecipe(day); return; }

    state.opened[day] = new Date().toISOString();
    save();
    b.classList.remove("ready");
    b.classList.add("open");
    burst(b);
    setTimeout(() => { refreshAll(); openRecipe(day); }, 1000);
  }

  function burst(el) {
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2, cy = rect.top + rect.height / 2;
    const glyphs = ["✦", "❄", "♥", "★", "✧"];
    const colors = ["#ffcf7a", "#ffffff", "#ff8fa3", "#ffe8a3"];
    for (let i = 0; i < 16; i++) {
      const s = document.createElement("span");
      s.className = "burst";
      s.textContent = glyphs[i % glyphs.length];
      const angle = (i / 16) * Math.PI * 2 + Math.random() * .4;
      const dist = 50 + Math.random() * 60;
      s.style.left = cx + "px"; s.style.top = cy + "px";
      s.style.color = colors[i % colors.length];
      s.style.fontSize = 12 + Math.random() * 12 + "px";
      s.style.setProperty("--x", Math.cos(angle) * dist + "px");
      s.style.setProperty("--y", Math.sin(angle) * dist + "px");
      s.style.setProperty("--r", (Math.random() * 180 - 90) + "deg");
      document.body.appendChild(s);
      setTimeout(() => s.remove(), 1100);
    }
  }

  // ── Recipe card ─────────────────────────────────────────────
  const recipeDialog = $("#recipeDialog");

  function openRecipe(day) {
    const r = RECIPES[day] || { title: "A surprise", emoji: "🎁" };
    const rating = state.ratings[day] || { hearts: 0, note: "" };
    const chips = r.flag || r.country
      ? `<span class="chip">${esc(`${r.flag || ""} ${r.country || ""}`)}</span>` : "";

    const photo = r.img ? `
      <figure class="recipe-photo">
        <img src="${esc(r.img)}" alt="${esc(r.title)}" onerror="this.parentElement.remove()">
        ${r.file ? `<figcaption><a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(r.file)}" target="_blank" rel="noopener">Photo: Wikimedia Commons</a></figcaption>` : ""}
      </figure>` : "";

    $("#recipeContent").innerHTML = `
      ${photo}
      <div class="recipe-head ${r.img ? "with-photo" : ""}">
        <span class="big-emoji">${esc(r.emoji || "🍽️")}</span>
        <div class="day-label">December ${day}</div>
        <h2>${esc(r.title)}</h2>
        ${r.ko ? `<p class="ko" lang="ko">${esc(r.ko)}</p>` : ""}
        <div class="chips">${chips}</div>
      </div>
      <div class="recipe-body">
        ${r.note ? `<p class="love-note">${esc(r.note)}</p>` : ""}
        <div class="rating-box">
          <h3>💕 How much do you want this?</h3>
          <div class="hearts" role="radiogroup" aria-label="Rating">
            ${[1, 2, 3, 4, 5].map(n => `<button type="button" class="heart-btn" data-n="${n}" role="radio" aria-label="${n} heart${n > 1 ? "s" : ""}">${HEART_SVG}</button>`).join("")}
          </div>
          <p class="rating-label"></p>
          <textarea class="note-input" placeholder="A little note… (e.g. 'with extra cheese!' or 'for my birthday!')" maxlength="400"></textarea>
          <div class="saved">saved ♥</div>
        </div>
      </div>`;

    const heartsEl = recipeDialog.querySelector(".hearts");
    const btns = [...heartsEl.querySelectorAll(".heart-btn")];
    const label = recipeDialog.querySelector(".rating-label");
    const note = recipeDialog.querySelector(".note-input");
    const saved = recipeDialog.querySelector(".saved");
    note.value = rating.note || "";

    const paint = n => {
      btns.forEach(b => {
        const on = +b.dataset.n <= n;
        b.classList.toggle("on", on);
        b.setAttribute("aria-checked", String(+b.dataset.n === n));
      });
      label.textContent = RATING_LABELS[n] || "";
    };
    paint(rating.hearts || 0);

    let savedTimer;
    const flashSaved = () => {
      saved.classList.add("show");
      clearTimeout(savedTimer);
      savedTimer = setTimeout(() => saved.classList.remove("show"), 1400);
    };
    const store = patch => {
      state.ratings[day] = { ...(state.ratings[day] || { hearts: 0, note: "" }), ...patch, updated: new Date().toISOString() };
      save();
      refreshAll();
      flashSaved();
    };

    btns.forEach(b => {
      const n = +b.dataset.n;
      b.addEventListener("mouseenter", () => {
        heartsEl.classList.add("preview");
        btns.forEach(x => x.classList.toggle("hover", +x.dataset.n <= n));
        label.textContent = RATING_LABELS[n];
      });
      b.addEventListener("click", () => {
        store({ hearts: n });
        paint(n);
        btns.slice(0, n).forEach((x, i) => {
          x.classList.remove("pop"); void x.offsetWidth;
          setTimeout(() => x.classList.add("pop"), i * 60);
        });
      });
    });
    heartsEl.addEventListener("mouseleave", () => {
      heartsEl.classList.remove("preview");
      paint(state.ratings[day]?.hearts || 0);
    });

    let noteTimer;
    note.addEventListener("input", () => {
      clearTimeout(noteTimer);
      noteTimer = setTimeout(() => store({ note: note.value.trim() }), 400);
    });
    note.addEventListener("blur", () => { clearTimeout(noteTimer); if ((state.ratings[day]?.note || "") !== note.value.trim()) store({ note: note.value.trim() }); });

    recipeDialog.scrollTop = 0;
    if (!recipeDialog.open) recipeDialog.showModal();
  }

  // ── Favourites ──────────────────────────────────────────────
  const favDialog = $("#favDialog");

  function ratingsSummary() {
    return Object.entries(state.ratings)
      .filter(([, v]) => v.hearts || v.note)
      .map(([day, v]) => ({ day: +day, ...v, r: RECIPES[day] || {} }))
      .sort((a, b) => (b.hearts || 0) - (a.hearts || 0) || a.day - b.day);
  }

  function openFavourites() {
    const list = ratingsSummary();
    $("#favContent").innerHTML = `
      <div class="fav-head">
        <h2>♥ My favourites</h2>
        <p>The dishes you'd like first are at the top.</p>
      </div>
      ${list.length ? `<ul class="fav-list">${list.map(x => `
        <li data-day="${x.day}">
          <span class="e">${esc(x.r.emoji || "🍽️")}</span>
          <span class="t"><strong>${esc(x.r.title)}</strong>${x.r.ko ? `<span class="ko-small" lang="ko">${esc(x.r.ko)}</span>` : ""}${x.note ? `<small>“${esc(x.note)}”</small>` : ""}</span>
          <span class="h">${heartsText(x.hearts || 0)}</span>
        </li>`).join("")}</ul>`
      : `<p class="fav-empty">No ratings yet. Open a window and give a dish some hearts 💕</p>`}
      <div class="fav-actions">
        ${list.length ? `<button class="pill-btn" id="shareBtn" type="button">💌 Share my ratings</button>` : ""}
        <button class="pill-btn secondary" type="button" data-close>Close</button>
      </div>`;
    favDialog.querySelectorAll(".fav-list li").forEach(li =>
      li.addEventListener("click", () => { favDialog.close(); openRecipe(+li.dataset.day); }));
    favDialog.querySelectorAll("[data-close]").forEach(b => b.addEventListener("click", () => favDialog.close()));
    $("#shareBtn")?.addEventListener("click", shareRatings);
    favDialog.showModal();
  }

  async function shareRatings() {
    const lines = ratingsSummary().map(x =>
      `${x.hearts ? heartsText(x.hearts) + "♡".repeat(5 - x.hearts) : "♡♡♡♡♡"}  ${x.r.title}${x.r.ko ? ` · ${x.r.ko}` : ""}${x.note ? ` (“${x.note}”)` : ""}`);
    const text = `My ${CFG.title} wish list 💕\n\n${lines.join("\n")}`;
    try {
      if (navigator.share) { await navigator.share({ text }); return; }
    } catch (e) { if (e.name === "AbortError") return; }
    try {
      await navigator.clipboard.writeText(text);
      toast("Copied! Paste it into a message 💌");
    } catch {
      prompt("Copy this and send it:", text);
    }
  }

  $("#favBtn").addEventListener("click", openFavourites);

  // Close dialogs on × and backdrop click
  document.querySelectorAll("dialog").forEach(d => {
    d.addEventListener("click", e => {
      if (e.target === d || e.target.closest("[data-close]")) d.close();
    });
  });

  // ── Snow ────────────────────────────────────────────────────
  const canvas = $("#snow");
  const ctx = canvas.getContext("2d");
  let flakes = [], W = 0, H = 0;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.round(Math.min(160, W * H / 9000));
    flakes = Array.from({ length: count }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      r: .8 + Math.random() * 2.4, s: .3 + Math.random() * .9,
      w: Math.random() * Math.PI * 2, o: .4 + Math.random() * .55,
    }));
  }
  function tick() {
    ctx.clearRect(0, 0, W, H);
    for (const f of flakes) {
      f.y += f.s; f.w += .01; f.x += Math.sin(f.w) * .35;
      if (f.y > H + 4) { f.y = -4; f.x = Math.random() * W; }
      ctx.globalAlpha = f.o;
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = "#fff"; ctx.fill();
    }
    requestAnimationFrame(tick);
  }
  addEventListener("resize", resize);
  resize();
  if (!reduceMotion) tick();

  // Re-check unlocks at midnight / when she returns to the tab
  document.addEventListener("visibilitychange", () => { if (!document.hidden) refreshAll(); });
  setInterval(refreshAll, 60000);

  refreshAll();
})();
