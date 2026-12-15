/* =========================================================
   RAJLAKSHMI'S BIRTHDAY DASHBOARD — INTERACTIVE LOGIC
   ========================================================= */

(() => {
  "use strict";

  const STORAGE_KEY = "priyo_23_birthday_dashboard_v3";
  const LEGACY_STORAGE_KEY = "priyo_23_birthday_dashboard_v2";
  const MEDIA_DB_NAME = "priyo_birthday_media_db";
  const MEDIA_STORE_NAME = "memory_photos";
  const DOB = new Date(2003, 11, 18); // 18 Dec 2003
  const BIRTHDAY_2026 = new Date(2026, 11, 18, 0, 0, 0); // 18 Dec 2026

  const DEFAULT_WISHES = [
    {
      id: "w1",
      author: "Tarun Roy (Your Sakha)",
      category: "heartfelt",
      accent: "rose",
      message:
        "Dearest Priyo, from 18 December 2003 to turning 23 today—your gentle heart, quiet strength, and radiant smile make every ordinary day feel brighter. May life always be as kind to you as you are to everyone around you.",
      secret: "P.S. No matter where life takes us, you’ll always have a loyal friend cheering loudest for your peace and happiness — Your Sakha, Tarun Roy.",
      reactions: 23,
      isCustom: false,
    },
    {
      id: "w2",
      author: "Sakha’s Little Prayer",
      category: "blessings",
      accent: "gold",
      message:
        "May your 23rd year wrap you in calm mornings, honest laughter, courage when things feel heavy, and small unexpected joys that remind you how deeply cared for you are, Rajlakshmi.",
      secret: "P.S. Whenever you feel tired, remember how effortlessly you bring warmth into other people’s lives.",
      reactions: 19,
      isCustom: false,
    },
    {
      id: "w3",
      author: "A Smile for Priyo",
      category: "fun",
      accent: "teal",
      message:
        "Official Sakha Decree for 18 Dec 2026: Today you are strictly banned from worrying about anything. Extra cake, warm chai, good music, and gentle peace only!",
      secret: "P.S. You look brightest when you’re laughing carefree—never lose that spark!",
      reactions: 14,
      isCustom: false,
    },
    {
      id: "w4",
      author: "Always Proud of You",
      category: "heartfelt",
      accent: "plum",
      message:
        "Every milestone you’ve crossed with grace—even the quiet battles nobody saw—deserves to be celebrated today. Twenty-three is lucky to have someone as genuine and caring as you, Priyo.",
      secret: "P.S. Keep trusting your pace and your heart; you’re doing wonderfully.",
      reactions: 16,
      isCustom: false,
    },
    {
      id: "w5",
      author: "Endless Good Days",
      category: "blessings",
      accent: "rose",
      message:
        "Wishing you steady health, safe journeys, people who listen with care, and evenings where your heart feels completely at ease. Happy 23rd Birthday, Rajlakshmi Saha!",
      secret: "P.S. Here’s to 365 days of soft sunlight and zero regrets.",
      reactions: 21,
      isCustom: false,
    },
    {
      id: "w6",
      author: "From Your Sakha, Always",
      category: "heartfelt",
      accent: "gold",
      message:
        "Thank you for every warm conversation, every thoughtful word, and simply being the wonderful person you are. May every dream you hold close blossom right on time this year.",
      secret: "P.S. Happy 23rd Birthday, Priyo — with endless care, Tarun Roy (Sakha).",
      reactions: 24,
      isCustom: false,
    },
  ];

  const MEMORIES = [
    {
      kicker: "Chapter 01 · Your Gentle Warmth",
      title: "Your Gentle Warmth",
      text: "There is a rare, gentle warmth in the way you care for people, Priyo. Whether it’s remembering small details or checking in with genuine concern, your presence turns ordinary moments into places of comfort.",
      quote: "“The kindest souls don’t just enter a room—they make it feel like home.”",
    },
    {
      kicker: "Chapter 02 · Priyo & Sakha",
      title: "Chai, Laughter & Honest Talks",
      text: "Some friendships need no script—just a cup of chai, unhurried time, and two people who understand each other’s silences as easily as their laughter. Thank you for every conversation we’ve shared.",
      quote: "“A true Sakha bond is knowing someone is always gently in your corner.”",
    },
    {
      kicker: "Chapter 03 · 23 Years of Grace",
      title: "Grace Through Every Season",
      text: "Growing into 23 isn’t just about counting years—it’s honoring every quiet step of resilience, every tear turned into wisdom, and every moment you chose kindness even when things weren’t easy.",
      quote: "“You have grown with so much grace—never forget how far you’ve come.”",
    },
    {
      kicker: "Chapter 04 · 18 December 2026",
      title: "A Year Made to Bloom",
      text: "As 18 December 2026 arrives, my dearest wish for you, Priyo, is a year that loves you back—full of gentle mornings, fulfilled prayers, steady health, and reasons to smile every single week.",
      quote: "“Happy 23rd Birthday, Priyo — always wishing you the brightest days, Sakha (Tarun Roy).”",
    },
  ];

  /* -------------------- STATE -------------------- */
  let state = loadState();
  let activeFilter = "all";

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          recipientName: parsed.recipientName || "Rajlakshmi Saha",
          theme: parsed.theme || "daylight",
          cheers: typeof parsed.cheers === "number" ? parsed.cheers : 23,
          wishes: Array.isArray(parsed.wishes) && parsed.wishes.length ? parsed.wishes : [...DEFAULT_WISHES],
          candlesLit: Array.isArray(parsed.candlesLit) && parsed.candlesLit.length === 5
            ? parsed.candlesLit
            : [true, true, true, true, true],
          memoryPhotos: parsed.memoryPhotos || {},
          quests: parsed.quests || { candles: false, wishFlipped: false, calendarTapped: false },
        };
      }
      // Migrate any previously saved photos from v2
      const legacyRaw = localStorage.getItem(LEGACY_STORAGE_KEY);
      if (legacyRaw) {
        const legacy = JSON.parse(legacyRaw);
        if (legacy && legacy.memoryPhotos) {
          return {
            recipientName: legacy.recipientName || "Rajlakshmi Saha",
            theme: legacy.theme || "daylight",
            cheers: typeof legacy.cheers === "number" ? legacy.cheers : 23,
            wishes: [...DEFAULT_WISHES],
            candlesLit: [true, true, true, true, true],
            memoryPhotos: legacy.memoryPhotos,
            quests: { candles: false, wishFlipped: false, calendarTapped: false },
          };
        }
      }
    } catch {
      // Fallback to default state
    }
    return {
      recipientName: "Rajlakshmi Saha",
      theme: "daylight",
      cheers: 23,
      wishes: [...DEFAULT_WISHES],
      candlesLit: [true, true, true, true, true],
      memoryPhotos: {},
      quests: { candles: false, wishFlipped: false, calendarTapped: false },
    };
  }

  function vibrateTap(ms = 14) {
    if (navigator.vibrate) navigator.vibrate(ms);
  }

  function completeQuest(key) {
    if (!state.quests) state.quests = {};
    if (!state.quests[key]) {
      state.quests[key] = true;
      saveState();
      updateQuestProgress();
    }
  }

  function updateQuestProgress() {
    const q = state.quests || {};
    const keys = ["candles", "wishFlipped", "calendarTapped"];
    const done = keys.filter((k) => Boolean(q[k])).length;
    const pct = Math.round((done / keys.length) * 100);
    const fill = $("#quest-fill");
    const pctEl = $("#quest-pct");
    const hintEl = $("#quest-hint");
    if (fill) fill.style.width = `${pct}%`;
    if (pctEl) pctEl.textContent = `${pct}%`;
    if (hintEl) {
      if (done === keys.length) {
        hintEl.textContent = "👑 100% Complete! Happy 23rd Birthday, Priyo — with love from Sakha (Tarun Roy)!";
      } else {
        hintEl.textContent = `${done} of ${keys.length} celebratory moments unlocked — blow candles, flip a note & tap 18 Dec!`;
      }
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors (e.g., very large custom photo)
    }
  }

  /* -------------------- DOM HELPERS -------------------- */
  const $ = (sel, parent = document) => parent.querySelector(sel);
  const $$ = (sel, parent = document) => Array.from(parent.querySelectorAll(sel));

  function showToast(text) {
    const region = $("#toast-region");
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = text;
    region.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(10px)";
      toast.style.transition = "all 0.25s ease";
      setTimeout(() => toast.remove(), 260);
    }, 2800);
  }

  /* -------------------- THEME & RECIPIENT -------------------- */
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const btn = $("#theme-toggle");
    const icon = $("#theme-icon");
    const label = $("#theme-label");
    const isCandle = theme === "candlelight";
    btn.setAttribute("aria-pressed", String(isCandle));
    icon.textContent = isCandle ? "☀️" : "🕯️";
    label.textContent = isCandle ? "Daylight" : "Candlelight";
  }

  function applyRecipientName() {
    const el = $("#recipient-name");
    if (el) el.textContent = state.recipientName;
    const entryEl = $("#entry-recipient-name");
    if (entryEl) entryEl.textContent = state.recipientName;
  }

  function initHeaderControls() {
    applyTheme(state.theme);
    applyRecipientName();

    $("#theme-toggle").addEventListener("click", () => {
      state.theme = state.theme === "daylight" ? "candlelight" : "daylight";
      applyTheme(state.theme);
      saveState();
      showToast(state.theme === "candlelight" ? "🕯️ Candlelight mode enabled" : "☀️ Daylight mode enabled");
    });

    $("#recipient-name").addEventListener("click", () => {
      const next = window.prompt("Customize the birthday star's name:", state.recipientName);
      if (next && next.trim()) {
        state.recipientName = next.trim().slice(0, 32);
        applyRecipientName();
        saveState();
        showToast(`✨ Updated name to ${state.recipientName}!`);
      }
    });

    $("#hero-confetti-btn").addEventListener("click", () => {
      launchConfetti(140);
      playCelebrationChord();
      showToast(`🎉 Celebrating ${state.recipientName}!`);
    });

    const cheerHandler = () => {
      state.cheers += 1;
      saveState();
      updateKPIs();
      launchConfetti(75);
      showToast(`🥂 Cheers to ${state.recipientName}! (${state.cheers})`);
    };

    $("#send-cheer-btn").addEventListener("click", cheerHandler);
    $("#stat-cheers-card").addEventListener("click", cheerHandler);
  }

  /* -------------------- KPI STATS -------------------- */
  function updateKPIs() {
    const wishesEl = $("#stat-wishes");
    if (wishesEl) wishesEl.textContent = String(state.wishes.length);
    const litCount = state.candlesLit.filter(Boolean).length;
    const candlesEl = $("#stat-candles");
    if (candlesEl) candlesEl.textContent = `${litCount} / 5`;
    const cheersEl = $("#stat-cheers");
    if (cheersEl) cheersEl.textContent = String(state.cheers);
  }

  /* -------------------- INTERACTIVE CAKE -------------------- */
  function renderCandles() {
    const buttons = $$("#candles-row .candle");
    buttons.forEach((btn, idx) => {
      const isLit = state.candlesLit[idx];
      btn.classList.toggle("is-out", !isLit);
      btn.setAttribute("aria-label", `Candle ${idx + 1}, ${isLit ? "lit" : "blown out"}`);
    });

    const litCount = state.candlesLit.filter(Boolean).length;
    const status = $("#cake-status");
    if (litCount === 5) {
      status.textContent = "5 glowing candles ready for your birthday wish!";
    } else if (litCount > 0) {
      status.textContent = `${litCount} candle${litCount > 1 ? "s" : ""} still glowing — click to blow them out!`;
    } else {
      status.textContent = `✨ All candles blown out! May all of ${state.recipientName}'s wishes come true!`;
    }
    updateKPIs();
  }

  function blowCandle(idx, btn) {
    if (!state.candlesLit[idx]) {
      // Relight individual candle on second click
      state.candlesLit[idx] = true;
      btn.classList.remove("just-blown");
    } else {
      state.candlesLit[idx] = false;
      btn.classList.remove("just-blown");
      void btn.offsetWidth;
      btn.classList.add("just-blown");
    }
    saveState();
    renderCandles();

    if (state.candlesLit.every((v) => !v)) {
      vibrateTap(25);
      completeQuest("candles");
      launchConfetti(160);
      playCelebrationChord();
      showToast("🎂 Make a wish, Priyo! All candles blown out!");
    }
  }

  function initCake() {
    renderCandles();

    $$("#candles-row .candle").forEach((btn, idx) => {
      btn.addEventListener("click", () => blowCandle(idx, btn));
    });

    $("#blow-all-btn").addEventListener("click", () => {
      const anyLit = state.candlesLit.some(Boolean);
      $$("#candles-row .candle").forEach((btn, idx) => {
        if (state.candlesLit[idx]) {
          btn.classList.remove("just-blown");
          void btn.offsetWidth;
          btn.classList.add("just-blown");
        }
        state.candlesLit[idx] = false;
      });
      saveState();
      renderCandles();
      if (anyLit) {
        vibrateTap(25);
        completeQuest("candles");
        launchConfetti(170);
        playCelebrationChord();
        showToast("💨 Woosh! Wishing Priyo the brightest 23rd year!");
      }
    });

    $("#relight-btn").addEventListener("click", () => {
      state.candlesLit = [true, true, true, true, true];
      $$("#candles-row .candle").forEach((btn) => btn.classList.remove("just-blown"));
      saveState();
      renderCandles();
      showToast("🕯️ Candles relit!");
    });

    $("#sky-wish-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const input = $("#sky-wish-input");
      const text = input.value.trim();
      if (!text) return;

      const star = document.createElement("div");
      star.className = "sky-wish-star";
      star.style.left = `${22 + Math.random() * 56}%`;
      star.textContent = `✨ ${text}`;
      $("#wish-sky-stars").appendChild(star);
      setTimeout(() => star.remove(), 3500);

      input.value = "";
      launchConfetti(60);
      showToast("🌠 Wish launched into the birthday sky!");
    });
  }

  /* -------------------- WISH WALL -------------------- */
  function escapeHTML(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  function renderWishes() {
    const grid = $("#wish-grid");
    grid.innerHTML = "";

    const filtered = state.wishes.filter((w) => {
      if (activeFilter === "all") return true;
      if (activeFilter === "custom") return w.isCustom;
      return w.category === activeFilter;
    });

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="cake-status" style="grid-column: 1 / -1;">No wishes in this filter yet—click <strong>+ Pin a New Wish</strong> to add the first one!</div>`;
      updateKPIs();
      return;
    }

    filtered.forEach((wish) => {
      const wrap = document.createElement("div");
      wrap.className = "wish-card-wrap";
      wrap.dataset.accent = wish.accent || "rose";

      wrap.innerHTML = `
        <div class="wish-card" tabindex="0" role="button" aria-label="Birthday wish from ${escapeHTML(wish.author)}. Click to flip for secret note.">
          <div class="wish-face wish-face--front">
            <div class="wish-card__head">
              <span class="wish-tag">${escapeHTML(wish.category)}</span>
              <span class="wish-flip-hint">Click to flip ↻</span>
            </div>
            <p class="wish-quote">“${escapeHTML(wish.message)}”</p>
            <div class="wish-foot">
              <span class="wish-author">— ${escapeHTML(wish.author)}</span>
              <button class="wish-react-btn" type="button" aria-label="Send love reaction">❤️ <span>${wish.reactions}</span></button>
            </div>
          </div>
          <div class="wish-face wish-face--back">
            <div class="wish-card__head">
              <span class="wish-secret-label">Secret Postscript</span>
              <span class="wish-flip-hint">Click to return ↺</span>
            </div>
            <p class="wish-secret-text">${escapeHTML(wish.secret || "P.S. Wishing you endless joy today!")}</p>
            <div class="wish-foot">
              <span class="wish-author">— ${escapeHTML(wish.author)}</span>
              <span class="wish-tag">✨ For ${escapeHTML(state.recipientName)}</span>
            </div>
          </div>
        </div>
      `;

      const card = $(".wish-card", wrap);
      const reactBtn = $(".wish-react-btn", wrap);

      reactBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        wish.reactions += 1;
        $("span", reactBtn).textContent = String(wish.reactions);
        saveState();
        launchConfetti(28);
      });

      const toggleFlip = () => {
        card.classList.toggle("is-flipped");
        vibrateTap(12);
        completeQuest("wishFlipped");
      };
      card.addEventListener("click", toggleFlip);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggleFlip();
        }
      });

      grid.appendChild(wrap);
    });

    updateKPIs();
  }

  function initWishes() {
    renderWishes();

    $$(".filter-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        $$(".filter-tab").forEach((t) => {
          t.classList.remove("active");
          t.setAttribute("aria-selected", "false");
        });
        tab.classList.add("active");
        tab.setAttribute("aria-selected", "true");
        activeFilter = tab.dataset.filter;
        renderWishes();
      });
    });

    const composer = $("#wish-composer");
    $("#open-wish-composer-btn").addEventListener("click", () => {
      composer.hidden = !composer.hidden;
      if (!composer.hidden) $("#wish-author").focus();
    });

    $("#cancel-wish-btn").addEventListener("click", () => {
      composer.hidden = true;
    });

    composer.addEventListener("submit", (e) => {
      e.preventDefault();
      const author = $("#wish-author").value.trim();
      const category = $("#wish-category").value;
      const accent = $("#wish-color").value;
      const message = $("#wish-message").value.trim();
      const secret = $("#wish-secret").value.trim();
      if (!author || !message) return;

      const newWish = {
        id: `w_${Date.now()}`,
        author,
        category,
        accent,
        message,
        secret: secret || `P.S. Sent with big birthday smiles for ${state.recipientName}!`,
        reactions: 1,
        isCustom: true,
      };

      state.wishes.unshift(newWish);
      saveState();
      composer.reset();
      composer.hidden = true;
      renderWishes();
      launchConfetti(90);
      showToast(`📌 Wish from ${author} pinned to the wall!`);
    });
  }

  /* -------------------- MEMORY LANE, PERMANENT INDEXEDDB PHOTOS & MODAL -------------------- */
  function openMediaDB() {
    return new Promise((resolve, reject) => {
      if (!window.indexedDB) {
        reject(new Error("IndexedDB unavailable"));
        return;
      }
      const req = indexedDB.open(MEDIA_DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(MEDIA_STORE_NAME)) {
          db.createObjectStore(MEDIA_STORE_NAME);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function saveMemoryPhoto(idx, dataUrl) {
    try {
      const db = await openMediaDB();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(MEDIA_STORE_NAME, "readwrite");
        tx.objectStore(MEDIA_STORE_NAME).put(dataUrl, String(idx));
        tx.oncomplete = resolve;
        tx.onerror = () => reject(tx.error);
      });
      db.close();
    } catch {
      // Fallback to localStorage below
    }
    state.memoryPhotos[idx] = dataUrl;
    saveState();
  }

  async function deleteMemoryPhoto(idx) {
    try {
      const db = await openMediaDB();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(MEDIA_STORE_NAME, "readwrite");
        tx.objectStore(MEDIA_STORE_NAME).delete(String(idx));
        tx.oncomplete = resolve;
        tx.onerror = () => reject(tx.error);
      });
      db.close();
    } catch {
      // Ignore
    }
    delete state.memoryPhotos[idx];
    saveState();
  }

  async function getAllMemoryPhotos() {
    const photos = { ...(state.memoryPhotos || {}) };
    try {
      const db = await openMediaDB();
      await new Promise((resolve) => {
        const tx = db.transaction(MEDIA_STORE_NAME, "readonly");
        const store = tx.objectStore(MEDIA_STORE_NAME);
        const req = store.openCursor();
        req.onsuccess = (e) => {
          const cursor = e.target.result;
          if (cursor) {
            photos[cursor.key] = cursor.value;
            cursor.continue();
          } else {
            resolve();
          }
        };
        req.onerror = () => resolve();
      });
      db.close();
    } catch {
      // Return localStorage fallback
    }
    return photos;
  }

  async function clearAllMemoryPhotos() {
    try {
      const db = await openMediaDB();
      await new Promise((resolve) => {
        const tx = db.transaction(MEDIA_STORE_NAME, "readwrite");
        tx.objectStore(MEDIA_STORE_NAME).clear();
        tx.oncomplete = resolve;
        tx.onerror = resolve;
      });
      db.close();
    } catch {
      // Ignore
    }
  }

  function compressImageFile(file, maxDim = 1200, quality = 0.86) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("Read failed"));
      reader.onload = () => {
        const rawUrl = String(reader.result);
        const img = new Image();
        img.onerror = () => resolve(rawUrl);
        img.onload = () => {
          let { width, height } = img;
          if (width > maxDim || height > maxDim) {
            if (width >= height) {
              height = Math.round((height * maxDim) / width);
              width = maxDim;
            } else {
              width = Math.round((width * maxDim) / height);
              height = maxDim;
            }
          }
          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          if (!ctx) {
            resolve(rawUrl);
            return;
          }
          ctx.drawImage(img, 0, 0, width, height);
          try {
            resolve(canvas.toDataURL("image/jpeg", quality));
          } catch {
            resolve(rawUrl);
          }
        };
        img.src = rawUrl;
      };
      reader.readAsDataURL(file);
    });
  }

  function applyCardPhotoUI(card, dataUrl) {
    const img = $(".polaroid-custom-img", card);
    const svg = $(".polaroid-art", card);
    const labelText = $(".upload-label-text", card);
    const removeBtn = $(".remove-photo-btn", card);
    if (!img) return;

    if (dataUrl) {
      img.src = dataUrl;
      img.hidden = false;
      if (svg) svg.style.display = "none";
      if (labelText) labelText.textContent = "📷 Change Photo";
      if (removeBtn) removeBtn.hidden = false;
    } else {
      img.removeAttribute("src");
      img.hidden = true;
      if (svg) svg.style.display = "block";
      if (labelText) labelText.textContent = "📷 Add Photo";
      if (removeBtn) removeBtn.hidden = true;
    }
  }

  function initMemories() {
    const track = $("#memory-track");

    // Load permanently saved photos from IndexedDB (and migrate any legacy localStorage photos)
    getAllMemoryPhotos().then((photos) => {
      $$(".polaroid-card").forEach((card) => {
        const idx = card.dataset.memory;
        const savedImg = photos[idx];
        if (savedImg) {
          applyCardPhotoUI(card, savedImg);
          // Ensure IndexedDB has it if it came only from legacy localStorage
          saveMemoryPhoto(idx, savedImg);
        }
      });
    });

    $$(".polaroid-card").forEach((card) => {
      const idx = card.dataset.memory;

      const openBtn = $(".open-memory-btn", card);
      openBtn.addEventListener("click", () => {
        const data = MEMORIES[Number(idx)];
        if (!data) return;
        $("#modal-kicker").textContent = data.kicker;
        $("#modal-title").textContent = data.title;
        $("#modal-text").textContent = data.text;
        $("#modal-quote").textContent = data.quote;
        $("#memory-modal").hidden = false;
      });

      const fileInput = $(".memory-upload-input", card);
      fileInput.addEventListener("change", async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        try {
          const compressedUrl = await compressImageFile(file);
          applyCardPhotoUI(card, compressedUrl);
          await saveMemoryPhoto(idx, compressedUrl);
          launchConfetti(45);
          showToast("📷 Photo saved permanently!");
        } catch {
          showToast("⚠️ Could not read that image file.");
        }
        fileInput.value = "";
      });

      const removeBtn = $(".remove-photo-btn", card);
      removeBtn?.addEventListener("click", async () => {
        await deleteMemoryPhoto(idx);
        applyCardPhotoUI(card, null);
        showToast("🗑️ Photo removed");
      });
    });

    $("#mem-prev").addEventListener("click", () => {
      track.scrollBy({ left: -340, behavior: "smooth" });
    });

    $("#mem-next").addEventListener("click", () => {
      track.scrollBy({ left: 340, behavior: "smooth" });
    });

    const modal = $("#memory-modal");
    $("#modal-close").addEventListener("click", () => {
      modal.hidden = true;
    });
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.hidden = true;
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.hidden) modal.hidden = true;
    });
    $("#modal-cheer-btn").addEventListener("click", () => {
      state.cheers += 1;
      saveState();
      updateKPIs();
      launchConfetti(80);
      showToast("🥂 Memory toasted!");
      modal.hidden = true;
    });
  }

  /* -------------------- SCROLL PROGRESS, SPY & REVEAL -------------------- */
  function revealVisibleElements() {
    const vh = window.innerHeight || document.documentElement.clientHeight;
    $$(".reveal:not(.is-visible)").forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= vh + 40) {
        el.classList.add("is-visible");
      }
    });
  }

  function initScrollAndNav() {
    const progressBar = $("#scroll-progress-bar");
    const sections = $$("main .section");
    const navPills = $$(".nav-pill");

    const updateScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      if (progressBar) progressBar.style.width = `${pct}%`;

      let currentId = sections[0]?.id;
      for (const sec of sections) {
        if (sec.getBoundingClientRect().top <= 185) {
          currentId = sec.id;
        }
      }
      navPills.forEach((pill) => {
        pill.classList.toggle("active", pill.dataset.section === currentId);
      });
      revealVisibleElements();
    };

    window.addEventListener("scroll", updateScroll, { passive: true });
    updateScroll();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px 40px 0px" }
    );

    $$(".reveal").forEach((el) => observer.observe(el));
    revealVisibleElements();
  }

  /* -------------------- RESET ALL -------------------- */
  function initFooterReset() {
    $("#reset-all-btn").addEventListener("click", async () => {
      if (!window.confirm("Reset all added wishes, saved photos, and cheers to defaults?")) return;
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(LEGACY_STORAGE_KEY);
      await clearAllMemoryPhotos();
      window.location.reload();
    });
  }

  /* -------------------- WEB AUDIO MUSIC BOX -------------------- */
  let audioCtx = null;
  let musicPlaying = true;
  let musicTimer = null;
  let melodyRunning = false;

  const MELODY = [
    [261.63, 0.25], [261.63, 0.25], [293.66, 0.5], [261.63, 0.5], [349.23, 0.5], [329.63, 0.9],
    [261.63, 0.25], [261.63, 0.25], [293.66, 0.5], [261.63, 0.5], [392.0, 0.5], [349.23, 0.9],
    [261.63, 0.25], [261.63, 0.25], [523.25, 0.5], [440.0, 0.5], [349.23, 0.5], [329.63, 0.5], [293.66, 0.8],
    [466.16, 0.25], [466.16, 0.25], [440.0, 0.5], [349.23, 0.5], [392.0, 0.5], [349.23, 1.0],
  ];

  function ensureAudio() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      return audioCtx.resume().then(() => audioCtx).catch(() => audioCtx);
    }
    return Promise.resolve(audioCtx);
  }

  function playTone(freq, duration = 0.35, gainLevel = 0.08) {
    if (!audioCtx || audioCtx.state !== "running") return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(gainLevel, audioCtx.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration + 0.03);
  }

  function playCelebrationChord() {
    ensureAudio().then(() => {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
        setTimeout(() => playTone(f, 0.55, 0.055), idx * 70);
      });
    });
  }

  function playSparkleNote() {
    ensureAudio().then(() => {
      [587.33, 880].forEach((f, idx) => {
        setTimeout(() => playTone(f, 0.3, 0.05), idx * 85);
      });
    });
  }

  function updateMusicButtonUI() {
    const btn = $("#music-toggle");
    const icon = $("#music-icon");
    const label = $("#music-label");
    if (!btn) return;
    btn.setAttribute("aria-pressed", String(musicPlaying));
    if (icon) icon.textContent = musicPlaying ? "🎵" : "🔇";
    if (label) label.textContent = musicPlaying ? "Chime On" : "Chime Off";
  }

  function initMusicToggle() {
    const btn = $("#music-toggle");
    let step = 0;

    const scheduleNext = () => {
      if (!musicPlaying) {
        melodyRunning = false;
        return;
      }
      melodyRunning = true;
      const [freq, dur] = MELODY[step];
      playTone(freq, dur * 0.92, 0.075);
      step = (step + 1) % MELODY.length;
      musicTimer = setTimeout(scheduleNext, dur * 620);
    };

    const startMelodyIfAllowed = () => {
      if (!musicPlaying) return;
      ensureAudio().then((ctx) => {
        if (!musicPlaying || !ctx) return;
        if (ctx.state === "running" && !melodyRunning) {
          scheduleNext();
        }
      });
    };

    // Auto-start immediately if browser allows, and unlock on first mobile touch/tap
    updateMusicButtonUI();
    startMelodyIfAllowed();

    const unlockOnFirstGesture = (e) => {
      if (btn.contains(e.target)) return;
      if (musicPlaying) {
        startMelodyIfAllowed();
      }
      if (audioCtx && audioCtx.state === "running") {
        ["pointerdown", "touchstart", "keydown"].forEach((evt) =>
          document.removeEventListener(evt, unlockOnFirstGesture)
        );
      }
    };

    ["pointerdown", "touchstart", "keydown"].forEach((evt) =>
      document.addEventListener(evt, unlockOnFirstGesture, { passive: true })
    );

    btn.addEventListener("click", () => {
      musicPlaying = !musicPlaying;
      updateMusicButtonUI();
      if (musicPlaying) {
        step = 0;
        clearTimeout(musicTimer);
        melodyRunning = false;
        startMelodyIfAllowed();
        showToast("🎵 Birthday chime enabled");
      } else {
        clearTimeout(musicTimer);
        melodyRunning = false;
        showToast("🔇 Birthday chime muted");
      }
    });
  }

  /* -------------------- CANVAS AMBIENT & CONFETTI -------------------- */
  let confettiPieces = [];
  let confettiAnimId = null;

  function resizeCanvases() {
    const amb = $("#ambient-canvas");
    const conf = $("#confetti-canvas");
    amb.width = conf.width = window.innerWidth;
    amb.height = conf.height = window.innerHeight;
  }

  function initAmbientParticles() {
    const canvas = $("#ambient-canvas");
    const ctx = canvas.getContext("2d");
    const particles = Array.from({ length: 34 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: 2 + Math.random() * 4,
      vy: 0.25 + Math.random() * 0.55,
      vx: (Math.random() - 0.5) * 0.35,
      alpha: 0.15 + Math.random() * 0.35,
      hue: [355, 38, 175, 295][Math.floor(Math.random() * 4)],
    }));

    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        p.y -= p.vy;
        p.x += p.vx;
        if (p.y < -10) {
          p.y = canvas.height + 10;
          p.x = Math.random() * canvas.width;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 78%, 68%, ${p.alpha})`;
        ctx.fill();
      }
      requestAnimationFrame(tick);
    }
    tick();
  }

  function launchConfetti(count = 100) {
    const canvas = $("#confetti-canvas");
    const ctx = canvas.getContext("2d");
    const colors = ["#d46a6a", "#e6a832", "#2b7a78", "#6d3b6e", "#ffcad4", "#ffd166"];

    for (let i = 0; i < count; i++) {
      confettiPieces.push({
        x: window.innerWidth * (0.2 + Math.random() * 0.6),
        y: window.innerHeight * 0.25,
        w: 6 + Math.random() * 7,
        h: 8 + Math.random() * 9,
        vx: (Math.random() - 0.5) * 14,
        vy: -6 - Math.random() * 10,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.25,
        color: colors[i % colors.length],
        life: 1,
      });
    }

    if (confettiAnimId) return;

    function renderConfetti() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      confettiPieces = confettiPieces.filter((p) => p.life > 0.02 && p.y < canvas.height + 30);

      for (const p of confettiPieces) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.32;
        p.vx *= 0.99;
        p.rot += p.vRot;
        p.life -= 0.008;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }

      if (confettiPieces.length > 0) {
        confettiAnimId = requestAnimationFrame(renderConfetti);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        confettiAnimId = null;
      }
    }

    confettiAnimId = requestAnimationFrame(renderConfetti);
  }

  /* -------------------- DECEMBER 2026 CALENDAR & AGE -------------------- */
  function computeExactAge(birthDate, now) {
    let years = now.getFullYear() - birthDate.getFullYear();
    let months = now.getMonth() - birthDate.getMonth();
    let days = now.getDate() - birthDate.getDate();

    if (days < 0) {
      months -= 1;
      const prevMonthDays = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
      days += prevMonthDays;
    }
    if (months < 0) {
      years -= 1;
      months += 12;
    }
    return { years, months, days };
  }

  function selectCalendarDay(day, grid) {
    $$(".cal-day", grid).forEach((el) => el.classList.remove("cal-day--selected"));
    const target = $(`.cal-day[data-day="${day}"]`, grid);
    if (target) target.classList.add("cal-day--selected");

    const noteBox = $("#calendar-note-box");
    const now = new Date();
    const isTodayInDec2026 = now.getFullYear() === 2026 && now.getMonth() === 11 && now.getDate() === day;

    if (day === 18) {
      noteBox.innerHTML = `
        <strong>🎂 18 December 2026 · Happy 23rd Birthday, Priyo!</strong>
        <p>Born 18 Dec 2003 — today marks 23 luminous years of Rajlakshmi Saha. May joy follow you everywhere, from your Sakha (Tarun Roy).</p>
      `;
      vibrateTap(24);
      completeQuest("calendarTapped");
      launchConfetti(135);
      playCelebrationChord();
      showToast("🎂 18 Dec 2026 — Priyo turns 23!");
    } else if (day < 18) {
      const left = 18 - day;
      noteBox.innerHTML = `
        <strong>${day} December 2026 ${isTodayInDec2026 ? "(Today)" : ""} · ${left} day${left > 1 ? "s" : ""} until 23!</strong>
        <p>Counting down to 18 December with warm wishes from Tarun Roy (Sakha) for Rajlakshmi Saha (Priyo).</p>
      `;
      vibrateTap(10);
    } else {
      noteBox.innerHTML = `
        <strong>${day} December 2026 · Year 23 Glow ✨</strong>
        <p>${day - 18} day${day - 18 > 1 ? "s" : ""} into Priyo’s 23rd year—may every remaining day of December feel magical!</p>
      `;
      vibrateTap(10);
    }
  }

  function updateAgeAndCountdown() {
    const now = new Date();
    const age = computeExactAge(DOB, now);
    const exactAgeEl = $("#exact-age-text");
    if (exactAgeEl) {
      exactAgeEl.textContent = `${age.years} yrs, ${age.months} mos, ${age.days} days`;
    }

    const totalDaysAt23 = Math.round((BIRTHDAY_2026 - DOB) / 86400000);
    const daysLivedEl = $("#days-lived-text");
    if (daysLivedEl) {
      daysLivedEl.textContent = `${totalDaysAt23.toLocaleString()} days`;
    }

    const diffMs = BIRTHDAY_2026.getTime() - now.getTime();
    const cdTitle = $("#countdown-title");
    const entryPill = $("#entry-age-badge");

    if (now.getFullYear() === 2026 && now.getMonth() === 11 && now.getDate() === 18) {
      if (cdTitle) cdTitle.textContent = "🎉 Today is Priyo’s 23rd Birthday!";
      if (entryPill) entryPill.textContent = "23 Today!";
      $("#cd-days").textContent = "00";
      $("#cd-hours").textContent = "00";
      $("#cd-mins").textContent = "00";
      $("#cd-secs").textContent = "00";
    } else if (diffMs > 0) {
      const totalSecs = Math.floor(diffMs / 1000);
      const days = Math.floor(totalSecs / 86400);
      const hrs = Math.floor((totalSecs % 86400) / 3600);
      const mins = Math.floor((totalSecs % 3600) / 60);
      const secs = totalSecs % 60;
      if (cdTitle) cdTitle.textContent = "Countdown to 18 Dec 2026 (Age 23)";
      if (entryPill) entryPill.textContent = `Turning 23 · ${days}d left`;
      $("#cd-days").textContent = String(days).padStart(2, "0");
      $("#cd-hours").textContent = String(hrs).padStart(2, "0");
      $("#cd-mins").textContent = String(mins).padStart(2, "0");
      $("#cd-secs").textContent = String(secs).padStart(2, "0");
    } else {
      const daysSince = Math.floor(Math.abs(diffMs) / 86400000);
      if (cdTitle) cdTitle.textContent = `✨ Celebrating ${daysSince} days into Year 23`;
      if (entryPill) entryPill.textContent = "Age 23";
      $("#cd-days").textContent = String(daysSince).padStart(2, "0");
      $("#cd-hours").textContent = "23";
      $("#cd-mins").textContent = "18";
      $("#cd-secs").textContent = "12";
    }
  }

  function initCalendarAndAge() {
    const grid = $("#calendar-grid");
    if (!grid) return;

    const firstWeekday = new Date(2026, 11, 1).getDay(); // 0=Sun ... 6=Sat
    const daysInDec = 31;
    const now = new Date();
    const todayDay = now.getFullYear() === 2026 && now.getMonth() === 11 ? now.getDate() : null;

    grid.innerHTML = "";
    for (let i = 0; i < firstWeekday; i++) {
      const empty = document.createElement("div");
      empty.className = "cal-day cal-day--empty";
      empty.setAttribute("aria-hidden", "true");
      grid.appendChild(empty);
    }

    for (let day = 1; day <= daysInDec; day++) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cal-day";
      btn.dataset.day = String(day);

      if (day === todayDay) btn.classList.add("cal-day--today");
      if (day === 18) btn.classList.add("cal-day--bday");

      const badge = day === 18 ? "🎂" : day === todayDay ? "Today" : "";
      btn.innerHTML = `<span>${day}</span>${badge ? `<span class="cal-day__badge">${badge}</span>` : ""}`;
      btn.setAttribute("aria-label", `${day} December 2026${day === 18 ? ", Priyo's 23rd Birthday" : ""}`);

      btn.addEventListener("click", () => selectCalendarDay(day, grid));
      grid.appendChild(btn);
    }

    $("#jump-bday-btn")?.addEventListener("click", () => selectCalendarDay(18, grid));

    // Show today's note initially without confetti burst
    if (todayDay && todayDay !== 18) {
      const noteBox = $("#calendar-note-box");
      const left = 18 - todayDay;
      if (left > 0 && noteBox) {
        noteBox.innerHTML = `
          <strong>Today is ${todayDay} December 2026 · ${left} day${left > 1 ? "s" : ""} to Priyo’s 23rd Birthday!</strong>
          <p>Tap <strong>🎂 18</strong> on the calendar for a birthday celebration burst from Sakha (Tarun Roy).</p>
        `;
      }
    }

    updateAgeAndCountdown();
    setInterval(updateAgeAndCountdown, 1000);
  }

  /* -------------------- 3-STAGE CINEMATIC INTRO -------------------- */
  let treeAnimFrame = null;
  let stage2Timer = null;
  let introBusy = false;
  let currentAimAngleDeg = -90;

  function getBowToHeartMetrics() {
    const bowRig = $("#bow-rig");
    const heart = $("#intro-heart-target");
    if (!bowRig || !heart) return null;

    const b = bowRig.getBoundingClientRect();
    const h = heart.getBoundingClientRect();
    const startX = b.left + b.width * 0.5;
    const startY = b.top + b.height * 0.5;
    const endX = h.left + h.width * 0.5;
    const endY = h.top + h.height * 0.5;
    const angleDeg = (Math.atan2(endY - startY, endX - startX) * 180) / Math.PI;
    return { startX, startY, endX, endY, angleDeg };
  }

  function updateBowAimGeometry(pull = 0) {
    const metrics = getBowToHeartMetrics();
    const bowRig = $("#bow-rig");
    const aimLine = $("#intro-aim-line");
    if (!metrics || !bowRig) return;

    currentAimAngleDeg = metrics.angleDeg;
    bowRig.style.transform = `rotate(${currentAimAngleDeg}deg) scale(${1 + pull * 0.0028})`;

    if (aimLine) {
      aimLine.setAttribute("x1", String(metrics.startX));
      aimLine.setAttribute("y1", String(metrics.startY));
      aimLine.setAttribute("x2", String(metrics.endX));
      aimLine.setAttribute("y2", String(metrics.endY));
      aimLine.setAttribute("stroke-opacity", pull > 4 ? "0.65" : "0.32");
    }
  }

  function setIntroStage(stageName) {
    const bow = $("#intro-stage-bow");
    const crimson = $("#intro-stage-crimson");
    const tree = $("#intro-stage-tree");
    const skipBtn = $("#intro-skip-btn");

    [bow, crimson, tree].forEach((el) => el?.classList.remove("is-active"));
    skipBtn?.classList.toggle("on-crimson", stageName === "crimson");

    if (stageName === "bow") {
      bow?.classList.add("is-active");
      requestAnimationFrame(() => updateBowAimGeometry(0));
    }
    if (stageName === "crimson") crimson?.classList.add("is-active");
    if (stageName === "tree") tree?.classList.add("is-active");
  }

  function closeIntro() {
    const overlay = $("#intro-overlay");
    if (!overlay) return;
    clearTimeout(stage2Timer);
    cancelAnimationFrame(treeAnimFrame);
    setIntroStage(null);
    overlay.classList.add("is-hidden");
    document.body.classList.remove("intro-locked");
    introBusy = false;
    setTimeout(() => {
      if (overlay.classList.contains("is-hidden")) {
        overlay.hidden = true;
      }
    }, 720);
    requestAnimationFrame(revealVisibleElements);
    launchConfetti(90);
  }

  function startBlossomTreeAnimation() {
    const canvas = $("#blossom-tree-canvas");
    if (!canvas) return;
    cancelAnimationFrame(treeAnimFrame);

    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(260, rect.width);
    const h = Math.max(240, rect.height);
    canvas.width = w * dpr;
    canvas.height = h * dpr;

    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cx = w * 0.5;
    const baseY = h * 0.92;
    const crownY = h * 0.4;
    const scale = Math.min(w, h) / 42;

    const palette = ["#e84a7f", "#f48fb1", "#ffcad4", "#f8c957", "#d6336c", "#fff0f5"];
    const blossoms = [];
    for (let i = 0; i < 300; i++) {
      const t = Math.random() * Math.PI * 2;
      const fillR = Math.pow(Math.random(), 0.48);
      const hx = 16 * Math.pow(Math.sin(t), 3);
      const hy = -(
        13 * Math.cos(t) -
        5 * Math.cos(2 * t) -
        2 * Math.cos(3 * t) -
        Math.cos(4 * t)
      );
      blossoms.push({
        x: cx + hx * scale * fillR + (Math.random() - 0.5) * 8,
        y: crownY + hy * scale * fillR + (Math.random() - 0.5) * 8,
        r: 3.8 + Math.random() * 6.8,
        color: palette[i % palette.length],
        delay: 0.25 + (1 - fillR) * 0.35 + Math.random() * 0.6,
        rot: Math.random() * Math.PI * 2,
        phase: Math.random() * Math.PI * 2,
      });
    }

    const fallingPetals = Array.from({ length: 28 }, () => ({
      x: cx + (Math.random() - 0.5) * w * 0.72,
      y: crownY + (Math.random() - 0.5) * h * 0.3,
      vx: -0.35 - Math.random() * 0.65,
      vy: 0.65 + Math.random() * 0.95,
      size: 3 + Math.random() * 3.8,
      rot: Math.random() * Math.PI * 2,
      color: palette[Math.floor(Math.random() * 4)],
    }));

    const fireflies = Array.from({ length: 14 }, () => ({
      x: cx + (Math.random() - 0.5) * w * 0.8,
      y: crownY + (Math.random() - 0.3) * h * 0.6,
      r: 1.5 + Math.random() * 2.2,
      phase: Math.random() * Math.PI * 2,
    }));

    // Tap canvas to release an extra burst of blossoms
    canvas.onclick = (e) => {
      const cRect = canvas.getBoundingClientRect();
      const tx = e.clientX - cRect.left;
      const ty = e.clientY - cRect.top;
      for (let i = 0; i < 12; i++) {
        fallingPetals.push({
          x: tx + (Math.random() - 0.5) * 24,
          y: ty + (Math.random() - 0.5) * 24,
          vx: (Math.random() - 0.5) * 1.8,
          vy: 0.7 + Math.random() * 1.2,
          size: 3.5 + Math.random() * 3.5,
          rot: Math.random() * Math.PI * 2,
          color: palette[i % palette.length],
        });
      }
      if (fallingPetals.length > 75) fallingPetals.splice(0, fallingPetals.length - 75);
      vibrateTap(10);
      playSparkleNote();
    };

    const startTime = performance.now();

    function drawPetal(px, py, size, rot, color, alpha = 1) {
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(rot);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.ellipse(0, 0, size, size * 0.65, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function render(now) {
      const elapsed = (now - startTime) / 1000;
      ctx.clearRect(0, 0, w, h);

      // Ground shadow
      ctx.fillStyle = "rgba(92, 49, 64, 0.14)";
      ctx.beginPath();
      ctx.ellipse(cx, baseY + 2, w * 0.18, 6.5, 0, 0, Math.PI * 2);
      ctx.fill();

      // Trunk growth progress (0 -> 1 over first 0.75s)
      const trunkP = Math.min(1, elapsed / 0.75);
      const topY = baseY - (baseY - crownY - 12) * trunkP;

      ctx.strokeStyle = "#4e2e24";
      ctx.lineCap = "round";
      ctx.lineWidth = Math.max(8, scale * 1.45);
      ctx.beginPath();
      ctx.moveTo(cx, baseY);
      ctx.quadraticCurveTo(cx - 10, (baseY + topY) / 2, cx, topY);
      ctx.stroke();

      // Organic branches
      if (trunkP > 0.5) {
        const bp = (trunkP - 0.5) / 0.5;
        ctx.lineWidth = Math.max(4, scale * 0.62);
        ctx.beginPath();
        ctx.moveTo(cx - 2, crownY + scale * 5);
        ctx.quadraticCurveTo(cx - scale * 3 * bp, crownY + scale * 1.5, cx - scale * 6 * bp, crownY - scale * 1.5 * bp);
        ctx.moveTo(cx + 2, crownY + scale * 4);
        ctx.quadraticCurveTo(cx + scale * 3.5 * bp, crownY + scale * 1.2, cx + scale * 6.2 * bp, crownY - scale * 1.8 * bp);
        ctx.moveTo(cx, crownY + scale * 2);
        ctx.lineTo(cx - scale * 1.5 * bp, crownY - scale * 5.2 * bp);
        ctx.stroke();
      }

      // Hanging golden "23" charm swaying gently from the right branch
      if (elapsed > 0.85) {
        const charmAlpha = Math.min(1, (elapsed - 0.85) / 0.5);
        const anchorX = cx + scale * 6.8;
        const anchorY = crownY + scale * 3.2;
        const sway = Math.sin(elapsed * 2.1) * 4;
        ctx.save();
        ctx.globalAlpha = charmAlpha;
        ctx.strokeStyle = "rgba(212, 136, 23, 0.75)";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(anchorX, anchorY);
        ctx.lineTo(anchorX + sway, anchorY + scale * 3.4);
        ctx.stroke();

        ctx.fillStyle = "#e83179";
        ctx.beginPath();
        ctx.arc(anchorX + sway, anchorY + scale * 4.2, Math.max(11, scale * 1.3), 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#f5b945";
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = "#fff8ef";
        ctx.font = `700 ${Math.max(10, Math.round(scale * 1.15))}px Fraunces, Georgia, serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("23", anchorX + sway, anchorY + scale * 4.25);
        ctx.restore();
      }

      // Blossoms pop in with gentle breathing sway
      for (const b of blossoms) {
        if (elapsed < b.delay) continue;
        const p = Math.min(1, (elapsed - b.delay) / 0.45);
        const s = 1 - Math.pow(1 - p, 3);
        const swayX = Math.sin(elapsed * 1.6 + b.phase) * 1.1;
        drawPetal(b.x + swayX, b.y, b.r * s, b.rot, b.color, 0.92);
      }

      // Golden fireflies
      if (elapsed > 0.9) {
        for (const f of fireflies) {
          const glow = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(elapsed * 2.4 + f.phase));
          ctx.fillStyle = `rgba(245, 185, 69, ${glow})`;
          ctx.beginPath();
          ctx.arc(f.x + Math.sin(elapsed + f.phase) * 8, f.y + Math.cos(elapsed * 0.9 + f.phase) * 6, f.r, 0, Math.PI * 2);
          ctx.fill();
        }

        // Falling gentle petals
        for (const p of fallingPetals) {
          p.x += p.vx + Math.sin(elapsed * 2 + p.rot) * 0.35;
          p.y += p.vy;
          p.rot += 0.03;
          if (p.y > baseY + 12 || p.x < -20) {
            p.x = cx + (Math.random() - 0.5) * scale * 22;
            p.y = crownY + (Math.random() - 0.5) * scale * 8;
          }
          drawPetal(p.x, p.y, p.size, p.rot, p.color, 0.8);
        }
      }

      treeAnimFrame = requestAnimationFrame(render);
    }

    treeAnimFrame = requestAnimationFrame(render);
  }

  function spawnArrowTrailDot(x, y) {
    const dot = document.createElement("span");
    dot.className = "arrow-trail-dot";
    dot.style.left = `${x - 4}px`;
    dot.style.top = `${y - 4}px`;
    document.body.appendChild(dot);
    setTimeout(() => dot.remove(), 460);
  }

  function fireArrowAtHeart() {
    if (introBusy) return;
    introBusy = true;
    vibrateTap(18);

    if (musicPlaying) {
      ensureAudio().then(() => {
        playTone(220, 0.14, 0.06);
        setTimeout(() => playSparkleNote(), 90);
      });
    }

    const metrics = getBowToHeartMetrics();
    const heart = $("#intro-heart-target");
    const arrowEl = $("#flying-arrow");
    if (!metrics || !heart || !arrowEl) {
      closeIntro();
      return;
    }

    const { startX, startY, endX, endY, angleDeg } = metrics;
    arrowEl.hidden = false;
    $("#bow-arrow-group").style.opacity = "0";

    const duration = 420;
    const t0 = performance.now();
    let lastTrail = 0;

    function fly(now) {
      const p = Math.min(1, (now - t0) / duration);
      const ease = 1 - Math.pow(1 - p, 2.2);
      const x = startX + (endX - startX) * ease;
      const y = startY + (endY - startY) * ease;

      arrowEl.style.left = `${x - 62}px`;
      arrowEl.style.top = `${y - 15}px`;
      arrowEl.style.transform = `rotate(${angleDeg}deg)`;

      if (now - lastTrail > 28) {
        spawnArrowTrailDot(x, y);
        lastTrail = now;
      }

      if (p < 1) {
        requestAnimationFrame(fly);
      } else {
        arrowEl.hidden = true;
        heart.classList.add("is-hit");
        vibrateTap([20, 40, 30]);
        playCelebrationChord();
        launchConfetti(165);

        setTimeout(() => {
          setIntroStage("crimson");
          stage2Timer = setTimeout(() => {
            setIntroStage("tree");
            startBlossomTreeAnimation();
            launchConfetti(80);
          }, 2700);
        }, 420);
      }
    }

    requestAnimationFrame(fly);
  }

  function resetBowVisual(pull = 0) {
    const arrowGroup = $("#bow-arrow-group");
    const bowString = $("#bow-string");
    const tensionRing = $("#bow-tension-ring");
    const pullLabel = $("#intro-pull-label");
    if (!arrowGroup || !bowString) return;

    const shift = Math.min(38, Math.max(0, pull));
    arrowGroup.setAttribute("transform", `translate(${-shift}, 0)`);
    bowString.setAttribute("d", `M52 28 Q${52 - shift * 1.25} 90 52 152`);
    updateBowAimGeometry(shift);

    if (tensionRing) {
      tensionRing.style.opacity = shift > 2 ? String(Math.min(1, shift / 28)) : "0";
      tensionRing.style.transform = `scale(${0.75 + shift * 0.015})`;
    }

    if (pullLabel) {
      if (shift > 14) {
        pullLabel.innerHTML = `READY! RELEASE TO SEND LOVE ✨`;
      } else {
        pullLabel.innerHTML = `PULL BACK &amp; RELEASE <span class="intro-tap-sub">(or tap bow to shoot)</span>`;
      }
    }
  }

  function openIntro() {
    const overlay = $("#intro-overlay");
    if (!overlay) return;
    clearTimeout(stage2Timer);
    cancelAnimationFrame(treeAnimFrame);
    introBusy = false;
    $("#bow-arrow-group").style.opacity = "1";
    $("#intro-heart-target")?.classList.remove("is-hit");
    resetBowVisual(0);
    overlay.hidden = false;
    setIntroStage("bow");
    requestAnimationFrame(() => {
      overlay.classList.remove("is-hidden");
      updateBowAimGeometry(0);
    });
    document.body.classList.add("intro-locked");
  }

  function initIntro() {
    const overlay = $("#intro-overlay");
    const bowRig = $("#bow-rig");
    if (!overlay || !bowRig) return;

    document.body.classList.add("intro-locked");
    requestAnimationFrame(() => updateBowAimGeometry(0));
    window.addEventListener("resize", () => updateBowAimGeometry(0));

    let dragging = false;
    let startX = 0;
    let startY = 0;
    let currentPull = 0;

    bowRig.addEventListener("pointerdown", (e) => {
      if (introBusy) return;
      dragging = true;
      startX = e.clientX;
      startY = e.clientY;
      currentPull = 10;
      resetBowVisual(currentPull);
      bowRig.setPointerCapture?.(e.pointerId);
    });

    bowRig.addEventListener("pointermove", (e) => {
      if (!dragging || introBusy) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      const dist = Math.hypot(dx, dy);
      currentPull = Math.min(38, 10 + dist * 0.38);
      resetBowVisual(currentPull);
    });

    const releaseBow = () => {
      if (!dragging || introBusy) return;
      dragging = false;
      resetBowVisual(0);
      fireArrowAtHeart();
    };

    bowRig.addEventListener("pointerup", releaseBow);
    bowRig.addEventListener("pointercancel", () => {
      dragging = false;
      resetBowVisual(0);
    });
    bowRig.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        fireArrowAtHeart();
      }
    });

    $("#intro-skip-btn")?.addEventListener("click", closeIntro);
    $("#intro-enter-btn")?.addEventListener("click", closeIntro);
    $("#replay-intro-btn")?.addEventListener("click", openIntro);
  }

  /* -------------------- BOOT -------------------- */
  function init() {
    resizeCanvases();
    window.addEventListener("resize", resizeCanvases);
    initAmbientParticles();
    initHeaderControls();
    initIntro();
    initCake();
    initWishes();
    initCalendarAndAge();
    initMemories();
    initScrollAndNav();
    initMusicToggle();
    initFooterReset();
    updateKPIs();
    updateQuestProgress();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
