(() => {
  "use strict";

  const data = structuredClone(window.CV_DATA);
  const el = (id) => document.getElementById(id);

  const reelState = {
    playing: false,
    progress: 0,
    durationMs: (data.video.durationSeconds || 30) * 1000,
    lastTs: 0,
    rafId: null,
    recording: false,
    localObjectUrl: null
  };

  function escapeHtml(str) {
    return String(str ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  function safeUrl(url) {
    try {
      const parsed = new URL(url, window.location.href);
      if (parsed.protocol === "https:" || parsed.protocol === "http:" || parsed.protocol === "mailto:") {
        return parsed.href;
      }
    } catch (_) {
      /* ignore invalid URL */
    }
    return "#";
  }

  function deriveInitials(name) {
    return (name || "CV")
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase() || "")
      .join("");
  }

  function formatTime(seconds) {
    const s = Math.max(0, Math.floor(seconds));
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  }

  /* ------------------------------------------------------------
   *  DOM RENDERING
   * ------------------------------------------------------------ */
  function renderProfile() {
    document.title = `${data.name} — Video CV & Resume`;
    el("brandInitials").textContent = data.initials || deriveInitials(data.name);
    el("brandName").textContent = data.name;
    el("availabilityText").textContent = data.availability;
    el("heroName").textContent = data.name;
    el("heroRole").textContent = data.role;
    el("heroTagline").textContent = data.tagline;
    el("heroLocation").textContent = data.location;
    el("resumeBtnLabel").textContent = data.resumeLabel || "Download CV";
    el("summaryText").textContent = data.summary;
    el("contactEmailText").textContent = data.email;
    el("emailLink").href = `mailto:${encodeURIComponent(data.email)}`;
    el("posterLabel").textContent = `Play Video CV · ${formatTime(reelState.durationMs / 1000)}`;
    el("footerCopy").textContent = `© ${new Date().getFullYear()} ${data.name}`;

    const socials = [
      data.linkedin ? { label: "LinkedIn", url: data.linkedin } : null,
      data.github ? { label: "GitHub", url: data.github } : null,
      data.website ? { label: "Website", url: data.website } : null,
      data.phone ? { label: data.phone, url: `tel:${data.phone.replace(/\s+/g, "")}`, isTel: true } : null
    ].filter(Boolean);

    el("socialLinks").innerHTML = socials
      .map((s) =>
        s.isTel
          ? `<a class="social-link" href="${escapeHtml(s.url)}">${escapeHtml(s.label)}</a>`
          : `<a class="social-link" href="${escapeHtml(safeUrl(s.url))}" target="_blank" rel="noopener noreferrer">${escapeHtml(s.label)} ↗</a>`
      )
      .join("");

    el("footerLinks").innerHTML = [
      ...socials.map((s) =>
        s.isTel
          ? `<a href="${escapeHtml(s.url)}">${escapeHtml(s.label)}</a>`
          : `<a href="${escapeHtml(safeUrl(s.url))}" target="_blank" rel="noopener noreferrer">${escapeHtml(s.label)}</a>`
      ),
      `<a href="#top">Back to top ↑</a>`
    ].join("");

    if (data.reelChapters?.length) {
      data.reelChapters[0].headline = data.name;
      data.reelChapters[0].subline = data.role;
      data.reelChapters[0].detail = data.location;
      const last = data.reelChapters[data.reelChapters.length - 1];
      if (last && /contact|talk|touch/i.test(last.kicker + " " + last.label)) {
        last.subline = data.email;
      }
    }

    el("statsGrid").innerHTML = (data.stats || [])
      .map(
        (stat) => `
        <div class="stat-item">
          <p class="stat-value">${escapeHtml(stat.value)}</p>
          <p class="stat-label">${escapeHtml(stat.label)}</p>
        </div>`
      )
      .join("");

    el("experienceList").innerHTML = (data.experience || [])
      .map(
        (item) => `
        <li class="timeline-item reveal-item">
          <div>
            <div class="timeline-period">${escapeHtml(item.period)}</div>
            <p class="timeline-location">${escapeHtml(item.location)}</p>
          </div>
          <div>
            <h3 class="timeline-role">${escapeHtml(item.role)}</h3>
            <p class="timeline-company">${escapeHtml(item.company)}</p>
            <ul class="timeline-bullets">
              ${(item.highlights || []).map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
            </ul>
          </div>
        </li>`
      )
      .join("");

    el("projectsGrid").innerHTML = (data.projects || [])
      .map(
        (project) => `
        <article class="project-card reveal-item">
          <div class="project-top">
            <h3 class="project-title">${escapeHtml(project.title)}</h3>
            <span class="project-year">${escapeHtml(project.year)}</span>
          </div>
          <p class="project-desc">${escapeHtml(project.description)}</p>
          <div class="tag-list">
            ${(project.tags || []).map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("")}
          </div>
          ${project.liveUrl || project.codeUrl ? `<div class="project-links">
            ${project.liveUrl ? `<a href="${escapeHtml(safeUrl(project.liveUrl))}" target="_blank" rel="noopener noreferrer">Live ↗</a>` : ""}
            ${project.codeUrl ? `<a href="${escapeHtml(safeUrl(project.codeUrl))}" target="_blank" rel="noopener noreferrer">Code ↗</a>` : ""}
          </div>` : ""}
        </article>`
      )
      .join("");

    el("skillsGrid").innerHTML = (data.skills || [])
      .map(
        (group) => `
        <div class="skill-group reveal-item">
          <h3 class="skill-category">${escapeHtml(group.category)}</h3>
          <div class="skill-chips">
            ${(group.items || []).map((skill) => `<span class="skill-chip">${escapeHtml(skill)}</span>`).join("")}
          </div>
        </div>`
      )
      .join("");

    el("educationList").innerHTML = (data.education || [])
      .map(
        (edu) => `
        <div class="edu-row reveal-item">
          <div>
            <h3 class="edu-degree">${escapeHtml(edu.degree)}</h3>
            <p class="edu-school">${escapeHtml(edu.institution)}${edu.detail ? ` · ${escapeHtml(edu.detail)}` : ""}</p>
          </div>
          <span class="edu-period">${escapeHtml(edu.period)}</span>
        </div>`
      )
      .join("");

    renderChapterTabs();
    applyVideoMode();
    drawCurrentFrame();
  }

  function renderChapterTabs() {
    const chapters = data.reelChapters || [];
    el("chapterPills").innerHTML = chapters
      .map(
        (ch, idx) =>
          `<button type="button" class="chapter-tab" data-chapter="${idx}"><span class="chapter-num">0${idx + 1}</span>${escapeHtml(ch.label)}</button>`
      )
      .join("");

    el("chapterPills").querySelectorAll(".chapter-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.chapter);
        reelState.progress = idx / Math.max(1, chapters.length);
        updateScrubberUI();
        drawCurrentFrame();
        if (!reelState.playing) playReel();
      });
    });
    updateActiveChapterTab();
  }

  /* ------------------------------------------------------------
   *  VIDEO MODE (Reel / MP4 / YouTube / Vimeo)
   * ------------------------------------------------------------ */
  function toEmbedUrl(raw) {
    if (!raw) return "";
    if (raw.includes("youtube.com/embed/") || raw.includes("player.vimeo.com/video/")) return raw;
    try {
      const u = new URL(raw);
      if (u.hostname.includes("youtu.be")) return `https://www.youtube.com/embed/${u.pathname.replace("/", "")}`;
      if (u.hostname.includes("youtube.com")) {
        const id = u.searchParams.get("v");
        if (id) return `https://www.youtube.com/embed/${id}`;
      }
      if (u.hostname.includes("vimeo.com")) {
        const id = u.pathname.split("/").filter(Boolean).pop();
        if (id) return `https://player.vimeo.com/video/${id}`;
      }
    } catch (_) {
      return "";
    }
    return raw;
  }

  function applyVideoMode() {
    const mode = data.video.type || "reel";
    el("reelCanvas").hidden = mode !== "reel";
    el("centerPlayBtn").hidden = mode !== "reel";
    el("reelControls").hidden = mode !== "reel";
    el("nativeVideo").hidden = mode !== "mp4";
    el("embedVideo").hidden = !(mode === "youtube" || mode === "vimeo");

    el("cinemaCanvas").hidden = mode !== "reel";
    el("cinemaControls").hidden = mode !== "reel";
    el("cinemaVideo").hidden = mode !== "mp4";
    el("cinemaEmbed").hidden = !(mode === "youtube" || mode === "vimeo");

    pauseReel();

    if (mode === "mp4" && data.video.src) {
      el("nativeVideo").src = data.video.src;
      el("cinemaVideo").src = data.video.src;
      el("embedVideo").src = "";
      el("cinemaEmbed").src = "";
    } else if ((mode === "youtube" || mode === "vimeo") && data.video.src) {
      const embed = toEmbedUrl(data.video.src);
      el("embedVideo").src = embed;
      el("cinemaEmbed").src = embed;
      el("nativeVideo").removeAttribute("src");
      el("cinemaVideo").removeAttribute("src");
    } else {
      el("embedVideo").src = "";
      el("cinemaEmbed").src = "";
    }
  }

  /* ------------------------------------------------------------
   *  CLEAN EDITORIAL CANVAS SHOWREEL
   * ------------------------------------------------------------ */
  const mainCanvas = el("reelCanvas");
  const mainCtx = mainCanvas.getContext("2d");
  const cinemaCanvas = el("cinemaCanvas");
  const cinemaCtx = cinemaCanvas.getContext("2d");

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3);
  }

  function easeInOutQuad(t) {
    return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  }

  function wrapCanvasText(ctx, text, maxWidth) {
    const words = String(text || "").split(" ");
    const lines = [];
    let current = "";
    for (const word of words) {
      const test = current ? `${current} ${word}` : word;
      if (ctx.measureText(test).width > maxWidth && current) {
        lines.push(current);
        current = word;
      } else {
        current = test;
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  function renderReelFrame(ctx, w, h, progress) {
    const chapters = data.reelChapters || [];
    if (!chapters.length) return;

    const total = chapters.length;
    const rawPos = Math.min(total - 0.0001, Math.max(0, progress * total));
    const idx = Math.floor(rawPos);
    const localT = rawPos - idx;
    const ch = chapters[idx];
    const accent = ch.accent || "#3b82f6";

    // Crisp poster state on initial paused load
    const isPosterRest = !reelState.playing && !reelState.recording && progress === 0;
    const effectiveT = isPosterRest ? 0.4 : localT;
    const enter = easeOutCubic(effectiveT / 0.16);
    const exit = effectiveT > 0.87 ? 1 - easeInOutQuad((effectiveT - 0.87) / 0.13) : 1;
    const alpha = Math.min(enter, exit);
    const slideY = (1 - enter) * 20 - (1 - exit) * 14;

    // Clean deep slate backdrop
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, "#0b0f17");
    bg.addColorStop(1, "#111827");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Subtle single accent radial tint
    const glow = ctx.createRadialGradient(w * 0.85, h * 0.2, 20, w * 0.85, h * 0.2, w * 0.55);
    glow.addColorStop(0, `${accent}24`);
    glow.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    // Minimalist hairline frame lines
    ctx.strokeStyle = "rgba(255,255,255,0.06)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(64, 118);
    ctx.lineTo(w - 64, 118);
    ctx.stroke();

    // Header bar
    ctx.save();
    ctx.fillStyle = "#f4f4f5";
    ctx.beginPath();
    ctx.roundRect(64, 48, 44, 44, 10);
    ctx.fill();
    ctx.fillStyle = "#090b10";
    ctx.font = '800 16px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(data.initials || deriveInitials(data.name), 86, 71);

    ctx.textAlign = "left";
    ctx.fillStyle = "#f4f4f5";
    ctx.font = '700 17px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText(data.name, 124, 62);
    ctx.fillStyle = "#94a3b8";
    ctx.font = '500 13px "JetBrains Mono", monospace';
    ctx.fillText(`${String(idx + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}  —  ${ch.label.toUpperCase()}`, 124, 84);

    ctx.textAlign = "right";
    ctx.fillStyle = "#94a3b8";
    ctx.font = '500 13px "JetBrains Mono", monospace';
    ctx.fillText("VIDEO CV", w - 64, 72);
    ctx.restore();

    // Main typography block
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(0, slideY);

    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillStyle = accent;
    ctx.font = '500 15px "JetBrains Mono", monospace';
    ctx.fillText(ch.kicker || "HIGHLIGHT", 64, 240);

    ctx.fillStyle = "#f8fafc";
    ctx.font = '800 72px "Plus Jakarta Sans", system-ui, sans-serif';
    const hLines = wrapCanvasText(ctx, ch.headline, w - 140).slice(0, 2);
    let yCursor = 326;
    for (const line of hLines) {
      ctx.fillText(line, 64, yCursor);
      yCursor += 84;
    }

    ctx.fillStyle = accent;
    ctx.fillRect(64, yCursor - 24, 72 * enter, 4);

    ctx.fillStyle = "#cbd5e1";
    ctx.font = '500 28px "Plus Jakarta Sans", system-ui, sans-serif';
    const subLines = wrapCanvasText(ctx, ch.subline, w - 160).slice(0, 2);
    let subY = yCursor + 24;
    for (const line of subLines) {
      ctx.fillText(line, 64, subY);
      subY += 38;
    }

    ctx.fillStyle = "#94a3b8";
    ctx.font = '400 18px "JetBrains Mono", monospace';
    ctx.fillText(ch.detail || "", 64, h - 108);
    ctx.restore();

    // Progress line
    ctx.fillStyle = "rgba(255,255,255,0.12)";
    ctx.fillRect(64, h - 54, w - 128, 3);
    ctx.fillStyle = accent;
    ctx.fillRect(64, h - 54, (w - 128) * progress, 3);
  }

  function drawCurrentFrame() {
    renderReelFrame(mainCtx, mainCanvas.width, mainCanvas.height, reelState.progress);
    if (el("cinemaDialog").open) {
      renderReelFrame(cinemaCtx, cinemaCanvas.width, cinemaCanvas.height, reelState.progress);
    }
  }

  function updateActiveChapterTab() {
    const total = (data.reelChapters || []).length;
    const activeIdx = Math.min(total - 1, Math.floor(reelState.progress * total));
    el("chapterPills").querySelectorAll(".chapter-tab").forEach((tab, i) => {
      tab.classList.toggle("is-active", i === activeIdx);
    });
  }

  function updateScrubberUI() {
    const totalSec = reelState.durationMs / 1000;
    const curSec = reelState.progress * totalSec;
    el("reelScrubber").value = String(Math.round(reelState.progress * 1000));
    const tc = `${formatTime(curSec)} / ${formatTime(totalSec)}`;
    el("timecode").textContent = tc;
    el("cinemaTimecode").textContent = tc;
    updateActiveChapterTab();
  }

  function setTransportIcons(isPlaying) {
    const playIcon = el("togglePlayBtn").querySelector(".icon-play");
    const pauseIcon = el("togglePlayBtn").querySelector(".icon-pause");
    playIcon.toggleAttribute("hidden", isPlaying);
    playIcon.classList.toggle("is-hidden", isPlaying);
    pauseIcon.toggleAttribute("hidden", !isPlaying);
    pauseIcon.classList.toggle("is-hidden", !isPlaying);
  }

  function tick(ts) {
    if (!reelState.playing) return;
    if (!reelState.lastTs) reelState.lastTs = ts;
    const delta = ts - reelState.lastTs;
    reelState.lastTs = ts;

    reelState.progress += delta / reelState.durationMs;
    if (reelState.progress >= 1) {
      if (reelState.recording) {
        reelState.progress = 1;
        pauseReel();
        updateScrubberUI();
        return;
      }
      reelState.progress = 0;
    }

    drawCurrentFrame();
    updateScrubberUI();
    reelState.rafId = requestAnimationFrame(tick);
  }

  function playReel() {
    if (data.video.type !== "reel") return;
    reelState.playing = true;
    reelState.lastTs = 0;
    el("centerPlayBtn").classList.add("is-hidden");
    el("togglePlayBtn").setAttribute("aria-label", "Pause video CV");
    setTransportIcons(true);
    el("cinemaPlayBtn").textContent = "Pause";
    reelState.rafId = requestAnimationFrame(tick);
  }

  function pauseReel() {
    reelState.playing = false;
    if (reelState.rafId) cancelAnimationFrame(reelState.rafId);
    reelState.rafId = null;
    el("togglePlayBtn").setAttribute("aria-label", "Play video CV");
    setTransportIcons(false);
    el("cinemaPlayBtn").textContent = "Play";
    if (reelState.progress === 0) {
      el("centerPlayBtn").classList.remove("is-hidden");
    }
    drawCurrentFrame();
  }

  async function exportWebmVideo() {
    if (typeof MediaRecorder === "undefined" || !mainCanvas.captureStream) {
      showToast("Video export requires Chrome, Edge, or Firefox.");
      return;
    }
    if (reelState.recording) return;

    const btn = el("exportWebmBtn");
    const label = el("exportLabel");
    reelState.recording = true;
    btn.disabled = true;
    label.textContent = "Recording…";
    showToast("Recording Video CV (.webm) — please wait 30 seconds…");

    const stream = mainCanvas.captureStream(30);
    const mimeCandidates = ["video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"];
    const mimeType = mimeCandidates.find((m) => MediaRecorder.isTypeSupported(m)) || "video/webm";
    const recorder = new MediaRecorder(stream, { mimeType, videoBitsPerSecond: 4_000_000 });
    const chunks = [];

    recorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) chunks.push(e.data);
    };
    const done = new Promise((resolve) => { recorder.onstop = () => resolve(); });

    reelState.progress = 0;
    drawCurrentFrame();
    updateScrubberUI();
    recorder.start();
    playReel();

    const checkTimer = setInterval(() => {
      if (reelState.progress >= 1 || !reelState.playing) {
        clearInterval(checkTimer);
        if (recorder.state !== "inactive") recorder.stop();
      }
    }, 150);

    await done;
    reelState.recording = false;
    btn.disabled = false;
    label.textContent = "Save Video";

    const blob = new Blob(chunks, { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const slug = (data.name || "video-cv").toLowerCase().replace(/[^a-z0-9]+/g, "-");
    a.href = url;
    a.download = `${slug}-video-cv.webm`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
    showToast("Video CV downloaded as .webm!");
  }

  /* ------------------------------------------------------------
   *  TWO-STATE LIGHT / DARK TOGGLE
   * ------------------------------------------------------------ */
  const metaScheme = document.querySelector('meta[name="color-scheme"]');
  const systemDarkQuery = window.matchMedia("(prefers-color-scheme: dark)");

  function getSystemScheme() {
    return systemDarkQuery.matches ? "dark" : "light";
  }

  function getRenderedScheme() {
    if (metaScheme.content === "dark" || metaScheme.content === "light") {
      return metaScheme.content;
    }
    return getSystemScheme();
  }

  function updateThemeAriaLabel() {
    const target = getRenderedScheme() === "dark" ? "light" : "dark";
    el("themeToggleBtn").setAttribute("aria-label", `Switch to ${target} theme`);
  }

  function toggleColorScheme() {
    const target = getRenderedScheme() === "dark" ? "light" : "dark";
    if (target !== getSystemScheme()) {
      metaScheme.content = target;
      try { localStorage.setItem("color-scheme", target); } catch (_) {}
    } else {
      metaScheme.content = "light dark";
      try { localStorage.removeItem("color-scheme"); } catch (_) {}
    }
    updateThemeAriaLabel();
  }

  window.addEventListener("storage", (e) => {
    if (e.key === "color-scheme") {
      metaScheme.content = e.newValue ?? "light dark";
      updateThemeAriaLabel();
    }
  });
  systemDarkQuery.addEventListener("change", updateThemeAriaLabel);

  if (!("closedBy" in HTMLDialogElement.prototype)) {
    const outside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    document.querySelectorAll('dialog[closedby="any"]').forEach((dialog) => {
      let pressedOutside = false;
      dialog.addEventListener("pointerdown", (e) => { pressedOutside = outside(e, dialog); });
      dialog.addEventListener("pointerup", (e) => { if (pressedOutside && outside(e, dialog)) dialog.close(); });
    });
  }

  /* ------------------------------------------------------------
   *  DIRECT PDF CV DOWNLOAD (with print-to-PDF fallback)
   * ------------------------------------------------------------ */
  let hasUploadedPdf = false;

  async function detectUploadedPdf() {
    if (!data.resumePdf) return;
    try {
      const res = await fetch(data.resumePdf, { method: "HEAD", cache: "no-store" });
      hasUploadedPdf = res.ok && (res.headers.get("content-type") || "").toLowerCase().includes("pdf");
    } catch (_) {
      hasUploadedPdf = false;
    }
  }

  function handleDownloadCv() {
    if (hasUploadedPdf && data.resumePdf) {
      const link = document.createElement("a");
      link.href = data.resumePdf;
      const filename = data.resumePdf.split("/").pop() || "CV.pdf";
      link.download = filename;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      document.body.appendChild(link);
      link.click();
      link.remove();
      return;
    }
    window.print();
  }

  /* ------------------------------------------------------------
   *  PROFILE PHOTO (MK badge + popup modal)
   * ------------------------------------------------------------ */
  function loadProfilePhoto() {
    const brandImg = el("brandPhotoImg");
    const brandInit = el("brandInitials");
    const modalImg = el("modalPhotoImg");
    const modalFallback = el("modalPhotoFallback");
    const hint = el("photoModalHint");
    const initials = data.initials || deriveInitials(data.name);

    el("photoDialogTitle").textContent = data.name;
    el("modalPhotoInitials").textContent = initials;
    el("photoModalName").textContent = data.name;
    el("photoModalRole").textContent = `${data.role} · ${data.location.split(" · ")[0]}`;

    if (!data.photo) {
      brandImg.hidden = true;
      brandInit.hidden = false;
      modalImg.hidden = true;
      modalFallback.hidden = false;
      hint.hidden = false;
      return;
    }

    const probe = new Image();
    probe.onload = () => {
      brandImg.src = data.photo;
      brandImg.alt = data.name;
      brandImg.hidden = false;
      brandInit.hidden = true;
      modalImg.src = data.photo;
      modalImg.alt = `${data.name} profile photo`;
      modalImg.hidden = false;
      modalFallback.hidden = true;
      hint.hidden = true;
    };
    probe.onerror = () => {
      brandImg.hidden = true;
      brandInit.hidden = false;
      modalImg.hidden = true;
      modalFallback.hidden = false;
      hint.hidden = false;
    };
    probe.src = data.photo;
  }

  /* ------------------------------------------------------------
   *  EVENTS
   * ------------------------------------------------------------ */
  let toastTimer = null;
  function showToast(msg) {
    const toast = el("toast");
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.hidden = true; }, 3200);
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(data.email);
      showToast(`Copied: ${data.email}`);
    } catch (_) {
      showToast(data.email);
    }
  }

  el("openPhotoBtn").addEventListener("click", () => el("photoDialog").showModal());
  el("themeToggleBtn").addEventListener("click", toggleColorScheme);
  el("centerPlayBtn").addEventListener("click", playReel);
  el("togglePlayBtn").addEventListener("click", () => (reelState.playing ? pauseReel() : playReel()));
  el("heroWatchBtn").addEventListener("click", () => {
    el("reel").scrollIntoView({ behavior: "smooth", block: "center" });
    if (data.video.type === "reel") setTimeout(playReel, 200);
    else el("cinemaDialog").showModal();
  });
  el("reelScrubber").addEventListener("input", (e) => {
    reelState.progress = Number(e.target.value) / 1000;
    updateScrubberUI();
    drawCurrentFrame();
  });
  el("exportWebmBtn").addEventListener("click", exportWebmVideo);
  el("copyEmailBtn").addEventListener("click", copyEmail);
  el("contactCopyBtn").addEventListener("click", copyEmail);
  el("printBtn").addEventListener("click", handleDownloadCv);

  const cinemaDialog = el("cinemaDialog");
  el("openCinemaBtn").addEventListener("click", () => {
    cinemaDialog.showModal();
    drawCurrentFrame();
    if (data.video.type === "reel" && !reelState.playing) playReel();
  });
  el("cinemaPlayBtn").addEventListener("click", () => (reelState.playing ? pauseReel() : playReel()));
  el("cinemaRestartBtn").addEventListener("click", () => {
    reelState.progress = 0;
    drawCurrentFrame();
    updateScrubberUI();
    playReel();
  });
  cinemaDialog.addEventListener("close", () => el("cinemaVideo").pause());

  function initScrollRevealFallback() {
    if (
      !CSS.supports("(animation-timeline: view()) and (animation-range: entry)") &&
      window.matchMedia("(prefers-reduced-motion: no-preference)").matches
    ) {
      const items = document.querySelectorAll(".reveal-item");
      items.forEach((node) => node.classList.add("io-pending"));
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add("io-visible");
              observer.unobserve(entry.target);
            }
          }
        },
        { threshold: 0.1 }
      );
      items.forEach((node) => observer.observe(node));
    }
  }

  renderProfile();
  loadProfilePhoto();
  updateScrubberUI();
  updateThemeAriaLabel();
  detectUploadedPdf();
  initScrollRevealFallback();
})();
