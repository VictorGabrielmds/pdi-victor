/* ==========================================================================
   app.js — Engine interativa do PDI Baseado em Evidências (90 Dias)
   Depende de window.PDI_DATA (data.js) e window.PDI_DIAGRAMS (diagrams.js).
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.PDI_DATA;
  const DIAGRAMS = window.PDI_DIAGRAMS;
  const EXERCISES = window.PDI_EXERCISES;
  const SYNC = window.PDI_SYNC;
  const STORAGE_KEY = "pdi_victor_v2_state";

  function todayIso() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + day;
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function defaultState() {
    return {
      theme: "dark",
      speechRate: 1,
      activeDiag: "ciclo",
      selectedNode: { ciclo: "gatilho", urge: "pico", memoria: "gargalo", ia: "ativa", exposicao: "degrau1", crise: "tunel", psicanalise: "repeticao", humanismo: "condicoes", existencial: "liberdade" },
      horizon: 1,
      consistency: 5,
      phase: 1,
      focusMode: false,
      focusIdx: 0,
      ifThen: [
        {
          id: "seed-1",
          trigger: "eu travar no mesmo parágrafo por mais de 3 minutos",
          action: "marco '?' na margem, anoto a dúvida em 1 linha e avanço."
        },
        {
          id: "seed-2",
          trigger: "surgir fissura sexual ou tédio intenso à noite",
          action: "aciono o timer de Urge Surfing (3 min) e deixo o celular fora do quarto."
        }
      ],
      activeTest: "phq9",
      draftAnswers: {
        phq9: new Array(9).fill(null),
        gad7: new Array(7).fill(null),
        asrs: new Array(6).fill(null),
        csbd: new Array(10).fill(null)
      },
      testHistory: [],
      tracker: {},
      safety: { signals: "", coping: "", contacts: "" },
      sciType: "all",
      sciTopic: "all",
      activeExercise: "abc",
      exercises: {}
    };
  }

  function loadState() {
    const base = defaultState();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return base;
      const parsed = JSON.parse(raw);
      return Object.assign(base, parsed, {
        selectedNode: Object.assign(base.selectedNode, parsed.selectedNode || {}),
        draftAnswers: Object.assign(base.draftAnswers, parsed.draftAnswers || {}),
        safety: Object.assign(base.safety, parsed.safety || {}),
        exercises: Object.assign({}, base.exercises, parsed.exercises || {})
      });
    } catch (e) {
      return base;
    }
  }

  let state = loadState();
  let selectedDate = todayIso();

  function saveState(opts) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      /* ignore quota errors */
    }
    if (SYNC && !(opts && opts.skipSync)) {
      SYNC.schedulePush(state);
    }
  }

  function applySyncedState(remoteState) {
    if (!remoteState || typeof remoteState !== "object" || Array.isArray(remoteState)) return;
    const base = defaultState();
    state = Object.assign(base, remoteState, {
      selectedNode: Object.assign(base.selectedNode, remoteState.selectedNode || {}),
      draftAnswers: Object.assign(base.draftAnswers, remoteState.draftAnswers || {}),
      safety: Object.assign(base.safety, remoteState.safety || {}),
      exercises: Object.assign({}, base.exercises, remoteState.exercises || {})
    });
    saveState({ skipSync: true });
    initRender();
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  /* ==================== TEMA & NAVEGAÇÃO ==================== */
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const btn = document.getElementById("btnTheme");
    if (btn) btn.textContent = state.theme === "dark" ? "☀️" : "🌙";
  }

  function closeMobileDrawer() {
    const d = document.getElementById("mobileDrawer");
    const b = document.getElementById("mobileDrawerBackdrop");
    const btn = document.getElementById("btnMobileMore");
    if (d) d.classList.remove("open");
    if (b) b.classList.remove("open");
    if (btn) btn.setAttribute("aria-expanded", "false");
  }

  function switchTab(tabId) {
    stopDiagramPlayer();
    closeMobileDrawer();
    let step = tabId;
    let sub = null;
    if (typeof LEGACY_TABS !== "undefined" && LEGACY_TABS[tabId]) {
      step = LEGACY_TABS[tabId][0];
      sub = LEGACY_TABS[tabId][1];
    }
    if (typeof STEPS !== "undefined" && !STEPS[step]) step = "entender";
    document.querySelectorAll(".nav-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.tab === step);
    });
    document.querySelectorAll(".mob-nav-btn[data-mobtab]").forEach((b) => {
      b.classList.toggle("active", b.dataset.mobtab === step);
    });
    document.querySelectorAll(".tab-panel").forEach((p) => {
      p.classList.toggle("active", p.id === "tab-" + step);
    });
    if (sub && typeof showSubview === "function") showSubview(step, sub);
    const mt = document.getElementById("mobileStepTitle");
    if (mt && typeof STEPS !== "undefined") mt.textContent = STEPS[step] || "";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ==================== HERO KPIs ==================== */
  function countCompletedForDay(dayObj) {
    if (!dayObj || !dayObj.habits) return 0;
    let c = 0;
    for (const h of DATA.TRACKER_HABITS) {
      const v = dayObj.habits[h.id];
      if (v === "min" || v === "target" || v === "pausa") c++;
    }
    return c;
  }

  function renderHeroKpis() {
    const wrap = document.getElementById("heroKpis");
    if (!wrap) return;
    const todayRec = state.tracker[todayIso()];
    const todayDone = countCompletedForDay(todayRec);
    const lastPhq = [...state.testHistory].reverse().find((x) => x.testId === "phq9");
    const lastGad = [...state.testHistory].reverse().find((x) => x.testId === "gad7");
    const totalSources = DATA.ARTICLES.length + DATA.BOOKS.length;

    wrap.innerHTML = `
      <div class="kpi-card">
        <div class="kpi-label">Hoje (Protocolo)</div>
        <div class="kpi-value">${todayDone}/6</div>
        <div class="kpi-hint">Mínimo ou Alvo cumprido</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Último PHQ-9 / GAD-7</div>
        <div class="kpi-value">${lastPhq ? lastPhq.total : "—"} / ${lastGad ? lastGad.total : "—"}</div>
        <div class="kpi-hint">Medição quinzenal</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Planos Se → Então</div>
        <div class="kpi-value">${state.ifThen.length}</div>
        <div class="kpi-hint">Gatilhos automatizados</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Base Científica</div>
        <div class="kpi-value">${totalSources}</div>
        <div class="kpi-hint">${DATA.ARTICLES.length} artigos · ${DATA.BOOKS.length} livros</div>
      </div>
    `;
  }

  /* ==================== ABA 1: 5 DIAGRAMAS + TIMERS ==================== */
  let activeTimer = {
    interval: null,
    breathInterval: null,
    remaining: 180,
    total: 180,
    running: false,
    diagId: null,
    breathPhase: "inhale"
  };

  function stopEmbeddedTimer() {
    if (activeTimer.interval) clearInterval(activeTimer.interval);
    if (activeTimer.breathInterval) clearInterval(activeTimer.breathInterval);
    activeTimer.interval = null;
    activeTimer.breathInterval = null;
    activeTimer.running = false;
  }

  function formatMMSS(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = String(Math.floor(s / 60)).padStart(2, "0");
    const r = String(s % 60).padStart(2, "0");
    return m + ":" + r;
  }

  function updateTimerDom() {
    const disp = document.getElementById("embTimerDisplay");
    if (disp) disp.textContent = formatMMSS(activeTimer.remaining);
    const btn = document.getElementById("embTimerToggle");
    if (btn) btn.textContent = activeTimer.running ? "Pausar" : "Iniciar";
  }

  function startBreathCycle() {
    const circle = document.getElementById("breathCircle");
    const label = document.getElementById("breathLabel");
    if (!circle || !label) return;
    let secInCycle = 0;
    const tickBreath = () => {
      const mod = secInCycle % 10;
      if (mod < 4) {
        circle.classList.add("inhale");
        circle.classList.remove("exhale");
        label.textContent = "Inspire lentamente pelo nariz (" + (4 - mod) + "s)";
      } else {
        circle.classList.remove("inhale");
        circle.classList.add("exhale");
        label.textContent = "Expire devagar pela boca (" + (10 - mod) + "s)";
      }
      secInCycle++;
    };
    tickBreath();
    activeTimer.breathInterval = setInterval(tickBreath, 1000);
  }


  /* ==================== MINI-PLAYER ANIMADO DOS 5 DIAGRAMAS ==================== */
  let diagPlayer = {
    playing: false,
    paused: false,
    stepIdx: 0,
    timeout: null,
    audioOn: false,
    diagId: null,
    visualRemaining: 0,
    visualStartedAt: 0,
    gapPending: false
  };

  /* ---- Narração com voz masculina calma pré-gerada (Kokoro-82M pm_alex, pt-BR, arquivos audio/<diag>-<passo>.mp3) ---- */
  const TTS_RATE_KEY = "pdi_tts_rate";
  const AUDIO_GAP_MS = 500;
  let narrationAudio = null;     // um único elemento <audio> reutilizado (compatível com iPhone)
  let preloadAudio = null;
  let audioSessionId = 0;        // invalida callbacks de áudios antigos
  let fallbackUtterance = null;  // referência viva do fallback speechSynthesis
  let fallbackSessionId = 0;

  function synth() {
    return (typeof window !== "undefined" && window.speechSynthesis) ? window.speechSynthesis : null;
  }

  function getSpeechRate() {
    const r = Number(state.speechRate);
    if (r === 0.9 || r === 1 || r === 1.15) return r;
    try {
      const saved = parseFloat(localStorage.getItem(TTS_RATE_KEY) || "");
      if (saved === 0.9 || saved === 1.15) return saved;
    } catch (e) { /* ignore */ }
    return 1;
  }

  function narrationSrc(diagId, idx) {
    return "audio/" + encodeURIComponent(diagId) + "-" + idx + ".mp3?v=11";
  }

  function getNarrationAudio() {
    if (!narrationAudio && typeof Audio !== "undefined") {
      narrationAudio = new Audio();
      narrationAudio.preload = "auto";
    }
    return narrationAudio;
  }

  function stopFallbackSpeech() {
    fallbackSessionId++;
    fallbackUtterance = null;
    try { const sy = synth(); if (sy) sy.cancel(); } catch (e) { /* ignore */ }
  }

  function releaseNarrationAudio() {
    audioSessionId++;
    const au = narrationAudio;
    if (au) {
      au.onended = null;
      au.onerror = null;
      try { au.pause(); } catch (e) { /* ignore */ }
    }
    stopFallbackSpeech();
  }

  function cancelSpeech() { releaseNarrationAudio(); }

  function preloadNextStep(diag, tl, idx) {
    if (idx + 1 >= tl.length || typeof Audio === "undefined") return;
    try {
      preloadAudio = new Audio();
      preloadAudio.preload = "auto";
      preloadAudio.src = narrationSrc(diag.id, idx + 1);
      preloadAudio.load();
    } catch (e) { /* ignore */ }
  }

  function clearPlayerTimeout() {
    if (diagPlayer.timeout) { clearTimeout(diagPlayer.timeout); diagPlayer.timeout = null; }
  }

  /* Chamado quando a narração da etapa termina de verdade (evento ended) */
  function onNarrationFinished(session) {
    if (session !== audioSessionId) return;
    if (!diagPlayer.playing || !diagPlayer.audioOn) return;
    diagPlayer.gapPending = true;
    clearPlayerTimeout();
    diagPlayer.timeout = setTimeout(() => {
      diagPlayer.timeout = null;
      diagPlayer.gapPending = false;
      advancePlayerStep();
    }, AUDIO_GAP_MS);
  }

  /* Fallback: só usado se o .mp3 falhar (ex.: erro de rede) */
  function fallbackSpeak(text, session) {
    const sy = synth();
    if (!sy || !text || typeof SpeechSynthesisUtterance === "undefined") {
      onNarrationFinished(session);
      return;
    }
    const fs = ++fallbackSessionId;
    try {
      sy.cancel();
      const u = new SpeechSynthesisUtterance(String(text).replace(/\bIA\b/g, "inteligência artificial"));
      u.lang = "pt-BR";
      u.rate = getSpeechRate();
      u.pitch = 0.95;
      const voices = sy.getVoices ? sy.getVoices() : [];
      const male = voices.find((v) => /pt/i.test(v.lang || "") && /antonio|daniel|felipe|humberto|male/i.test(v.name || ""));
      const pt = male || voices.find((v) => /pt-br/i.test((v.lang || "").replace("_", "-")));
      if (pt) u.voice = pt;
      const done = () => { if (fs === fallbackSessionId) onNarrationFinished(session); };
      u.onend = done;
      u.onerror = (ev) => {
        const err = ev && ev.error;
        if (err === "interrupted" || err === "canceled") return;
        done();
      };
      fallbackUtterance = u;
      sy.speak(u);
    } catch (e) {
      onNarrationFinished(session);
    }
  }

  function playStepNarration(diag, tl, idx, step, resume) {
    const au = getNarrationAudio();
    if (!au) { fallbackSpeak(step.speech || step.caption, audioSessionId); return; }
    if (resume && narrationAudio && au.src && !au.ended && au.currentTime > 0) {
      au.playbackRate = getSpeechRate();
      const p = au.play();
      if (p && p.catch) p.catch(() => { /* gesto necessário ou erro; usuário pode tocar de novo */ });
      return;
    }
    releaseNarrationAudio();
    const session = audioSessionId;
    let failed = false;
    const fail = () => {
      if (failed || session !== audioSessionId) return;
      failed = true;
      fallbackSpeak(step.speech || step.caption, session);
    };
    au.onended = () => onNarrationFinished(session);
    au.onerror = fail;
    au.src = narrationSrc(diag.id, idx);
    au.playbackRate = getSpeechRate();
    try { au.currentTime = 0; } catch (e) { /* ignore */ }
    const p = au.play();
    if (p && p.catch) {
      p.catch((err) => {
        if (session !== audioSessionId) return;
        if (err && err.name === "AbortError") return;
        if (err && err.name === "NotAllowedError") {
          showToast("Toque em Reproduzir para ouvir a narração.");
          return;
        }
        fail();
      });
    }
    preloadNextStep(diag, tl, idx);
  }

  function stopDiagramPlayer() {
    clearPlayerTimeout();
    diagPlayer.playing = false;
    diagPlayer.paused = false;
    diagPlayer.gapPending = false;
    releaseNarrationAudio();
  }

  function pauseDiagramPlayer() {
    if (!diagPlayer.playing) return;
    clearPlayerTimeout();
    if (!diagPlayer.audioOn) {
      const elapsed = Date.now() - diagPlayer.visualStartedAt;
      diagPlayer.visualRemaining = Math.max(300, diagPlayer.visualRemaining - elapsed);
    }
    if (narrationAudio) { try { narrationAudio.pause(); } catch (e) { /* ignore */ } }
    try { const sy = synth(); if (sy && sy.speaking) sy.pause(); } catch (e) { /* ignore */ }
    diagPlayer.playing = false;
    diagPlayer.paused = true;
  }

  function resumeDiagramPlayer() {
    if (!diagPlayer.paused) return;
    diagPlayer.paused = false;
    diagPlayer.playing = true;
    if (diagPlayer.audioOn) {
      if (diagPlayer.gapPending) {
        diagPlayer.gapPending = false;
        advancePlayerStep();
        return;
      }
      const sy = synth();
      if (sy && sy.paused && fallbackUtterance) { try { sy.resume(); } catch (e) { /* ignore */ } renderDiagram(); return; }
      const diag = DIAGRAMS[state.activeDiag] || DIAGRAMS.ciclo;
      const tl = diag.timeline || [];
      playStepNarration(diag, tl, diagPlayer.stepIdx, tl[diagPlayer.stepIdx] || {}, true);
      renderPovStudio();
    renderDiagram();
    } else {
      scheduleVisualTimer(diagPlayer.visualRemaining || 4200);
      renderDiagram();
    }
  }

  function advancePlayerStep() {
    const diag = DIAGRAMS[state.activeDiag] || DIAGRAMS.ciclo;
    const tl = diag.timeline || [];
    if (!diagPlayer.playing) return;
    if (diagPlayer.stepIdx + 1 < tl.length) {
      diagPlayer.stepIdx++;
      schedulePlayerStep();
    } else {
      stopDiagramPlayer();
      renderDiagram();
      showToast("Explicação concluída!");
    }
  }

  function scheduleVisualTimer(ms) {
    clearPlayerTimeout();
    diagPlayer.visualRemaining = ms;
    diagPlayer.visualStartedAt = Date.now();
    diagPlayer.timeout = setTimeout(() => {
      diagPlayer.timeout = null;
      advancePlayerStep();
    }, ms);
  }

  function schedulePlayerStep() {
    const diag = DIAGRAMS[state.activeDiag] || DIAGRAMS.ciclo;
    const tl = diag.timeline || [];
    if (!tl.length || !diagPlayer.playing) return;
    clearPlayerTimeout();
    diagPlayer.gapPending = false;
    const idx = Math.max(0, Math.min(diagPlayer.stepIdx, tl.length - 1));
    const step = tl[idx] || tl[0];
    state.selectedNode[diag.id] = step.nodeId;
    renderDiagram();
    if (diagPlayer.audioOn) {
      // avança somente no evento ended do .mp3 (+ pausa natural de 500 ms)
      playStepNarration(diag, tl, idx, step, false);
    } else {
      releaseNarrationAudio();
      scheduleVisualTimer(step.durationMs || 4200);
    }
  }

  function renderDiagramPlayer(diag) {
    const bar = document.getElementById("diagramPlayer");
    if (!bar) return;
    const tl = diag.timeline || [];
    if (!tl.length) { bar.innerHTML = ""; return; }
    if (diagPlayer.diagId !== diag.id) {
      stopDiagramPlayer();
      diagPlayer.diagId = diag.id;
      diagPlayer.stepIdx = 0;
    }
    const selNode = state.selectedNode[diag.id] || diag.defaultNode;
    const matchedIdx = tl.findIndex((s) => s.nodeId === selNode);
    if (!diagPlayer.playing && !diagPlayer.paused && matchedIdx >= 0) {
      diagPlayer.stepIdx = matchedIdx;
    }
    const idx = Math.max(0, Math.min(diagPlayer.stepIdx, tl.length - 1));
    const cur = tl[idx];
    const pct = Math.round(((idx + 1) / tl.length) * 100);
    const rate = getSpeechRate();
    const playLabel = diagPlayer.playing ? "⏸ Pausar" : (diagPlayer.paused ? "▶ Retomar" : "▶ Reproduzir");

    let html = '<div class="player-controls">';
    html += '<button class="btn btn-primary" id="btnPlayerPlay">' + playLabel + '</button>';
    html += '<button class="btn" id="btnPlayerPrev" title="Passo anterior"' + (idx === 0 ? " disabled" : "") + '>⏮</button>';
    html += '<button class="btn" id="btnPlayerNext" title="Próximo passo"' + (idx >= tl.length - 1 ? " disabled" : "") + '>⏭</button>';
    html += '<button class="btn btn-ghost" id="btnPlayerRestart" title="Reiniciar">↺</button>';
    html += '<button class="btn ' + (diagPlayer.audioOn ? "btn-emerald" : "btn-ghost") + '" id="btnPlayerAudio" title="Narração com voz neural masculina em português">' + (diagPlayer.audioOn ? "🔊 Voz IA (Professor) ON" : "🔇 Voz IA OFF") + '</button>';
    html += '<span class="badge badge-voice-prof" title="Narração gerada por IA com voz masculina calma em português do Brasil">Voz IA · Professor</span>';
    html += '<select class="player-select" id="playerTtsRate" aria-label="Velocidade da narração" title="Velocidade da narração">';
    html += '<option value="0.9"' + (rate === 0.9 ? " selected" : "") + '>0.9x</option>';
    html += '<option value="1"' + (rate === 1 ? " selected" : "") + '>1.0x</option>';
    html += '<option value="1.15"' + (rate === 1.15 ? " selected" : "") + '>1.15x</option>';
    html += '</select>';
    html += '<span class="badge badge-sky" style="margin-left:auto;">' + (idx + 1) + ' / ' + tl.length + '</span>';
    html += '</div>';
    html += '<div class="player-progress"><div class="player-progress-fill" style="width:' + pct + '%;"></div></div>';
    html += '<div class="player-caption">' + escapeHtml(cur.caption) + '</div>';
    bar.innerHTML = html;

    const playBtn = document.getElementById("btnPlayerPlay");
    const prevBtn = document.getElementById("btnPlayerPrev");
    const nextBtn = document.getElementById("btnPlayerNext");
    const restBtn = document.getElementById("btnPlayerRestart");
    const audBtn = document.getElementById("btnPlayerAudio");
    const rateSel = document.getElementById("playerTtsRate");

    if (playBtn) {
      playBtn.addEventListener("click", () => {
        if (diagPlayer.playing) {
          pauseDiagramPlayer();
          renderDiagram();
        } else if (diagPlayer.paused) {
          resumeDiagramPlayer();
        } else {
          if (diagPlayer.stepIdx >= tl.length - 1) diagPlayer.stepIdx = 0;
          diagPlayer.playing = true;
          schedulePlayerStep();
        }
      });
    }
    const jumpTo = (newIdx) => {
      const wasPlaying = diagPlayer.playing;
      const wasPaused = diagPlayer.paused;
      stopDiagramPlayer();
      diagPlayer.stepIdx = newIdx;
      state.selectedNode[diag.id] = tl[newIdx].nodeId;
      if (wasPlaying) {
        diagPlayer.playing = true;
        schedulePlayerStep();
      } else if (wasPaused) {
        diagPlayer.paused = true;
        renderDiagram();
      } else {
        renderDiagram();
        if (diagPlayer.audioOn) playStepNarration(diag, tl, newIdx, tl[newIdx], false);
      }
    };
    if (prevBtn) prevBtn.addEventListener("click", () => jumpTo(Math.max(0, idx - 1)));
    if (nextBtn) nextBtn.addEventListener("click", () => jumpTo(Math.min(tl.length - 1, idx + 1)));
    if (restBtn) {
      restBtn.addEventListener("click", () => {
        stopDiagramPlayer();
        diagPlayer.stepIdx = 0;
        state.selectedNode[diag.id] = tl[0].nodeId;
        renderDiagram();
      });
    }
    if (audBtn) {
      audBtn.addEventListener("click", () => {
        const wasPlaying = diagPlayer.playing;
        diagPlayer.audioOn = !diagPlayer.audioOn;
        if (diagPlayer.paused) {
          stopDiagramPlayer();
          renderDiagram();
          return;
        }
        if (wasPlaying) {
          clearPlayerTimeout();
          releaseNarrationAudio();
          schedulePlayerStep();
        } else {
          if (!diagPlayer.audioOn) releaseNarrationAudio();
          else playStepNarration(diag, tl, idx, cur, false);
          renderDiagramPlayer(diag);
        }
      });
    }
    if (rateSel) {
      rateSel.addEventListener("change", () => {
        const r = parseFloat(rateSel.value);
        state.speechRate = (r === 0.9 || r === 1.15) ? r : 1;
        try { localStorage.setItem(TTS_RATE_KEY, String(state.speechRate)); } catch (e) { /* ignore */ }
        saveState();
        if (narrationAudio) narrationAudio.playbackRate = state.speechRate;
      });
    }
  }

  function renderDiagram() {
    const diag = DIAGRAMS[state.activeDiag] || DIAGRAMS.ciclo;
    const sel = state.selectedNode[diag.id] || diag.defaultNode;
    const node = diag.nodes[sel] || diag.nodes[diag.defaultNode];

    document.querySelectorAll(".diag-tab").forEach((b) => {
      b.classList.toggle("active", b.dataset.diag === diag.id);
    });

    const stage = document.getElementById("diagramStage");
    if (stage) {
      stage.innerHTML = `
        <div style="margin-bottom:0.65rem;">
          <div style="display:flex;align-items:center;gap:0.45rem;flex-wrap:wrap;">
            <strong style="font-size:0.96rem;">${escapeHtml(diag.title)}</strong>
            ${diag.epistemicTag ? `<span class="badge badge-amber">${escapeHtml(diag.epistemicTag)}</span>` : ""}
          </div>
          <div style="font-size:0.82rem;color:var(--text-muted);margin-top:0.15rem;">${escapeHtml(diag.subtitle)}</div>
          ${diag.epistemicNote ? `<div style="margin-top:0.45rem;padding:0.45rem 0.65rem;border-radius:8px;background:var(--accent-soft);border:1px solid var(--border-strong);font-size:0.78rem;color:var(--text);">${escapeHtml(diag.epistemicNote)}</div>` : ""}
        </div>
        ${diag.renderSvg(sel, diagPlayer.playing)}
      `;
      stage.querySelectorAll(".svg-node").forEach((el) => {
        el.addEventListener("click", () => {
          stopDiagramPlayer();
          state.selectedNode[diag.id] = el.dataset.node;
          saveState();
          renderDiagram();
        });
      });
    }
    renderDiagramPlayer(diag);

    const insp = document.getElementById("diagramInspector");
    if (!insp) return;

    if (activeTimer.diagId !== diag.id) {
      stopEmbeddedTimer();
      activeTimer.diagId = diag.id;
      if (diag.timer) {
        activeTimer.total = diag.timer.presets[0].seconds;
        activeTimer.remaining = activeTimer.total;
      }
    }

    let timerHtml = "";
    if (diag.timer) {
      const presetBtns = diag.timer.presets
        .map(
          (p) =>
            `<button class="btn btn-ghost" data-tpreset="${p.seconds}">${escapeHtml(p.label)}</button>`
        )
        .join("");
      timerHtml = `
        <div class="timer-box">
          <div style="font-size:0.78rem;font-family:var(--font-mono);color:var(--sky);font-weight:700;text-transform:uppercase;">${escapeHtml(diag.timer.label)}</div>
          <div class="timer-display" id="embTimerDisplay">${formatMMSS(activeTimer.remaining)}</div>
          ${
            diag.timer.withBreath
              ? `<div class="breath-ring-wrap">
                   <div class="breath-circle" id="breathCircle"></div>
                   <div style="font-size:0.84rem;color:var(--text-muted);" id="breathLabel">Clique em Iniciar para guiar respiração 4s inspirar · 6s expirar.</div>
                 </div>`
              : ""
          }
          <div style="display:flex;gap:0.45rem;flex-wrap:wrap;margin-top:0.5rem;">
            <button class="btn btn-primary" id="embTimerToggle">${activeTimer.running ? "Pausar" : "Iniciar"}</button>
            <button class="btn" id="embTimerReset">Zerar</button>
            ${presetBtns}
          </div>
        </div>
      `;
    }

    insp.innerHTML = `
      <span class="badge ${node.badgeClass || "badge-sky"}">${escapeHtml(node.badge)}</span>
      <h3 style="margin:0.5rem 0 0.45rem;">${escapeHtml(node.title)}</h3>
      <p style="font-size:0.89rem;margin:0 0 0.65rem;"><strong>Mecanismo:</strong> ${escapeHtml(node.mechanism)}</p>
      <p style="font-size:0.84rem;color:var(--text-muted);margin:0 0 0.7rem;"><strong>${escapeHtml(node.evidenceLabel || "Evidência")}:</strong> ${escapeHtml(node.evidence)}</p>
      <div style="font-size:0.76rem;font-family:var(--font-mono);color:var(--emerald);font-weight:700;text-transform:uppercase;">Como aplicar agora</div>
      <ol class="inspector-step-list">
        ${node.steps.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}
      </ol>
      ${timerHtml}
    `;

    if (diag.timer) {
      const toggleBtn = document.getElementById("embTimerToggle");
      const resetBtn = document.getElementById("embTimerReset");
      if (toggleBtn) {
        toggleBtn.addEventListener("click", () => {
          if (activeTimer.running) {
            stopEmbeddedTimer();
            updateTimerDom();
          } else {
            if (activeTimer.remaining <= 0) activeTimer.remaining = activeTimer.total;
            activeTimer.running = true;
            if (diag.timer.withBreath) startBreathCycle();
            activeTimer.interval = setInterval(() => {
              activeTimer.remaining--;
              if (activeTimer.remaining <= 0) {
                activeTimer.remaining = 0;
                stopEmbeddedTimer();
                showToast("Bloco concluído! Registre no Rastreador.");
              }
              updateTimerDom();
            }, 1000);
            updateTimerDom();
          }
        });
      }
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          stopEmbeddedTimer();
          activeTimer.remaining = activeTimer.total;
          updateTimerDom();
        });
      }
      insp.querySelectorAll("[data-tpreset]").forEach((pb) => {
        pb.addEventListener("click", () => {
          stopEmbeddedTimer();
          activeTimer.total = Number(pb.dataset.tpreset);
          activeTimer.remaining = activeTimer.total;
          updateTimerDom();
        });
      });
    }
    renderSceneStageBar();
  }

  /* ==================== ABA 2: VISÃO 1–5 ANOS & SIMULAÇÃO ==================== */
  function renderDomains() {
    document.querySelectorAll("[data-horizon]").forEach((b) => {
      b.classList.toggle("active", Number(b.dataset.horizon) === state.horizon);
    });
    const grid = document.getElementById("domainsGrid");
    if (!grid) return;

    grid.innerHTML = DATA.DOMAINS.map((d) => {
      const h = d.horizons[state.horizon] || d.horizons[1];
      return `
        <div class="domain-card">
          <div class="domain-header">
            <div class="domain-title">${escapeHtml(d.title)}</div>
            <span class="badge badge-indigo">${escapeHtml(d.badge)}</span>
          </div>
          <div class="split-compare">
            <div class="col-inertia">
              <span class="col-label">Sem intervenção (${state.horizon}a)</span>
              <ul class="compact-list">
                ${h.inertia.map((x) => `<li>${escapeHtml(x)}</li>`).join("")}
              </ul>
            </div>
            <div class="col-build">
              <span class="col-label">Com protocolo (${state.horizon}a)</span>
              <ul class="compact-list">
                ${h.build.map((x) => `<li>${escapeHtml(x)}</li>`).join("")}
              </ul>
            </div>
          </div>
        </div>
      `;
    }).join("");
  }

  function renderCompoundChart() {
    const daysPerWeek = state.consistency;
    const valEl = document.getElementById("consistencyVal");
    const sumEl = document.getElementById("compoundSummary");
    const wrap = document.getElementById("compoundChartWrap");
    if (valEl) valEl.textContent = String(daysPerWeek);
    if (!wrap) return;

    const weeks = 13; // ~90 dias
    const steadyPts = [];
    const boomBustPts = [];
    let steady = 0;
    let boom = 0;

    for (let w = 0; w <= weeks; w++) {
      if (w > 0) {
        steady += daysPerWeek * 1.15;
        // Tudo-ou-nada: tenta 7 dias na semana 1, quebra na 2-3, tenta de novo na 5...
        const activeWeek = w % 4 === 1;
        boom += activeWeek ? 4.5 : 0.4;
      }
      steadyPts.push(steady);
      boomBustPts.push(boom);
    }

    const maxY = Math.max(105, steadyPts[weeks] * 1.1);
    const W = 680, H = 220, padL = 46, padR = 20, padT = 20, padB = 34;
    const xPos = (i) => padL + (i / weeks) * (W - padL - padR);
    const yPos = (v) => H - padB - (v / maxY) * (H - padT - padB);

    const pathFor = (arr) =>
      arr.map((v, i) => (i === 0 ? "M " : "L ") + xPos(i).toFixed(1) + " " + yPos(v).toFixed(1)).join(" ");

    const pctDiff = Math.round(((steadyPts[weeks] - boomBustPts[weeks]) / Math.max(1, boomBustPts[weeks])) * 100);
    if (sumEl) {
      sumEl.textContent = (pctDiff >= 0 ? "+" : "") + pctDiff + "% de acúmulo em 90 dias";
    }

    wrap.innerHTML = `
      <svg class="chart-svg" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Simulação de 90 dias">
        <line x1="${padL}" y1="${H - padB}" x2="${W - padR}" y2="${H - padB}" stroke="var(--border-strong)" stroke-width="1.5"/>
        <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${H - padB}" stroke="var(--border-strong)" stroke-width="1.5"/>
        <path d="${pathFor(boomBustPts)}" stroke="var(--rose)" stroke-width="2.5" stroke-dasharray="6 4" fill="none"/>
        <path d="${pathFor(steadyPts)}" stroke="var(--emerald)" stroke-width="3.2" fill="none"/>
        <circle cx="${xPos(weeks)}" cy="${yPos(steadyPts[weeks])}" r="5" fill="var(--emerald)"/>
        <circle cx="${xPos(weeks)}" cy="${yPos(boomBustPts[weeks])}" r="4.5" fill="var(--rose)"/>
        <text x="${padL}" y="${H - 10}" fill="var(--text-soft)" font-size="11" font-family="var(--font-mono)">Dia 1</text>
        <text x="${xPos(6)}" y="${H - 10}" text-anchor="middle" fill="var(--text-soft)" font-size="11" font-family="var(--font-mono)">Dia 45</text>
        <text x="${W - padR}" y="${H - 10}" text-anchor="end" fill="var(--text-soft)" font-size="11" font-family="var(--font-mono)">Dia 90</text>
        <text x="${padL + 10}" y="${padT + 14}" fill="var(--emerald)" font-size="11" font-family="var(--font-mono)" font-weight="700">● Protocolo Mínimo (${daysPerWeek}d/sem): ${Math.round(steadyPts[weeks])} u.</text>
        <text x="${padL + 10}" y="${padT + 31}" fill="var(--rose)" font-size="11" font-family="var(--font-mono)" font-weight="700">--- Ciclo Tudo-ou-Nada: ${Math.round(boomBustPts[weeks])} u.</text>
      </svg>
    `;
  }

  /* ==================== ABA 3: PROTOCOLOS 90 DIAS & SE→ENTÃO ==================== */
  function renderPhase() {
    const p = DATA.PHASES[state.phase] || DATA.PHASES[1];
    document.querySelectorAll("[data-phase]").forEach((b) => {
      b.classList.toggle("active", Number(b.dataset.phase) === state.phase);
    });
    const focusBtn = document.getElementById("btnToggleFocus");
    if (focusBtn) {
      focusBtn.textContent = state.focusMode ? "Ver Tabela Completa" : "Modo Foco: 1 passo por vez";
    }

    const box = document.getElementById("phaseContent");
    if (!box) return;

    if (state.focusMode) {
      const idx = Math.max(0, Math.min(state.focusIdx, p.steps.length - 1));
      const st = p.steps[idx];
      box.innerHTML = `
        <h3>${escapeHtml(p.title)}</h3>
        <p style="font-size:0.88rem;color:var(--text-muted);margin:0 0 1rem;">${escapeHtml(p.goal)}</p>
        <div class="focus-card">
          <div class="focus-progress">PASSO ${idx + 1} DE ${p.steps.length} · ${escapeHtml(st.area)}</div>
          <div class="grid-2" style="margin:0.75rem 0;">
            <div class="sci-block">
              <span class="sci-block-label" style="color:var(--accent-text);">Protocolo Mínimo (Dia Difícil)</span>
              ${escapeHtml(st.minimo)}
            </div>
            <div class="sci-block">
              <span class="sci-block-label" style="color:var(--emerald);">Protocolo Alvo (Dia Estável)</span>
              ${escapeHtml(st.alvo)}
            </div>
          </div>
          <p style="font-size:0.84rem;color:var(--text-muted);margin:0.4rem 0 0.9rem;"><strong>Mecanismo:</strong> ${escapeHtml(st.mecanismo)}</p>
          <div style="display:flex;gap:0.5rem;justify-content:space-between;">
            <button class="btn" id="btnFocusPrev" ${idx === 0 ? "disabled" : ""}>← Anterior</button>
            <button class="btn btn-primary" id="btnFocusNext" ${idx === p.steps.length - 1 ? "disabled" : ""}>Próximo →</button>
          </div>
        </div>
      `;
      const prev = document.getElementById("btnFocusPrev");
      const next = document.getElementById("btnFocusNext");
      if (prev) prev.addEventListener("click", () => { state.focusIdx = Math.max(0, idx - 1); renderPhase(); });
      if (next) next.addEventListener("click", () => { state.focusIdx = Math.min(p.steps.length - 1, idx + 1); renderPhase(); });
      return;
    }

    box.innerHTML = `
      <h3>${escapeHtml(p.title)}</h3>
      <p style="font-size:0.89rem;color:var(--text-muted);margin:0 0 0.6rem;">${escapeHtml(p.goal)}</p>
      <div class="callout callout-indigo" style="margin-bottom:0.9rem;">
        <p style="margin:0;font-size:0.84rem;"><strong>Critério objetivo:</strong> ${escapeHtml(p.criteria)}</p>
      </div>
      <div class="table-scroll">
        <table class="data-table">
          <thead>
            <tr>
              <th>Domínio</th>
              <th>Protocolo Mínimo (Dia Difícil)</th>
              <th>Protocolo Alvo (Dia Estável)</th>
              <th>Mecanismo</th>
            </tr>
          </thead>
          <tbody>
            ${p.steps
              .map(
                (st) => `
              <tr>
                <td><strong>${escapeHtml(st.area)}</strong></td>
                <td>${escapeHtml(st.minimo)}</td>
                <td>${escapeHtml(st.alvo)}</td>
                <td style="color:var(--text-muted);font-size:0.82rem;">${escapeHtml(st.mecanismo)}</td>
              </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderIfThenList() {
    const list = document.getElementById("ifThenList");
    if (!list) return;
    if (!state.ifThen.length) {
      list.innerHTML = `<p style="font-size:0.86rem;color:var(--text-muted);">Nenhum plano salvo ainda. Escolha um modelo ao lado ou escreva o seu.</p>`;
      return;
    }
    list.innerHTML = state.ifThen
      .map(
        (item) => `
      <div class="if-then-item">
        <div>
          <div><span class="badge badge-sky">SE</span> ${escapeHtml(item.trigger)}</div>
          <div style="margin-top:0.35rem;"><span class="badge badge-emerald">ENTÃO</span> ${escapeHtml(item.action)}</div>
        </div>
        <button class="btn btn-ghost" data-del-if="${escapeHtml(item.id)}" aria-label="Remover plano">✕</button>
      </div>`
      )
      .join("");
    list.querySelectorAll("[data-del-if]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.ifThen = state.ifThen.filter((x) => x.id !== btn.dataset.delIf);
        saveState();
        renderIfThenList();
        renderHeroKpis();
      });
    });
  }

  /* ==================== ABA 4: 4 TESTES PSICOMÉTRICOS ==================== */
  function renderTests() {
    const t = DATA.TESTS[state.activeTest] || DATA.TESTS.phq9;
    const answers = state.draftAnswers[t.id] || new Array(t.questions.length).fill(null);

    document.querySelectorAll(".test-pill").forEach((p) => {
      p.classList.toggle("active", p.dataset.test === t.id);
    });

    const form = document.getElementById("testFormContainer");
    if (form) {
      form.innerHTML = `
        <h3>${escapeHtml(t.name)}</h3>
        <p style="font-size:0.82rem;color:var(--text-muted);margin:0 0 0.4rem;">${escapeHtml(t.citation)}</p>
        <div class="callout callout-indigo" style="margin-bottom:0.9rem;">
          <p style="margin:0;font-size:0.82rem;">${escapeHtml(t.disclaimer)}</p>
        </div>
        ${t.questions
          .map(
            (q, qi) => `
          <div class="question-item">
            <div class="question-text">${qi + 1}. ${escapeHtml(q)}</div>
            <div class="options-row">
              ${t.options
                .map(
                  (opt) => `
                <button class="opt-btn ${answers[qi] === opt.value ? "selected" : ""}" data-q="${qi}" data-v="${opt.value}">
                  ${escapeHtml(opt.label)}
                </button>`
                )
                .join("")}
            </div>
          </div>`
          )
          .join("")}
        <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-top:0.9rem;">
          <button class="btn btn-primary" id="btnSaveTestResult">Salvar no Histórico (Linha de Base)</button>
          <button class="btn btn-ghost" id="btnClearTestDraft">Limpar Respostas</button>
        </div>
      `;

      form.querySelectorAll(".opt-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const qi = Number(btn.dataset.q);
          const v = Number(btn.dataset.v);
          state.draftAnswers[t.id][qi] = v;
          saveState();
          renderExercises();
    renderTests();
        });
      });

      const saveBtn = document.getElementById("btnSaveTestResult");
      if (saveBtn) {
        saveBtn.addEventListener("click", () => {
          const unanswered = state.draftAnswers[t.id].filter((x) => x === null).length;
          if (unanswered > 0) {
            showToast("Responda todos os " + t.questions.length + " itens antes de salvar (" + unanswered + " pendente(s)).");
            return;
          }
          const res = t.interpret(state.draftAnswers[t.id]);
          state.testHistory.push({
            id: String(Date.now()),
            date: todayIso(),
            testId: t.id,
            testName: t.name,
            total: res.total,
            band: res.band,
            extra: t.id === "csbd" ? { compulsao: res.compulsao, aprovacao: res.aprovacao } : t.id === "phq9" ? { item9: res.item9Value } : null
          });
          saveState();
          renderTestHistory();
          renderHeroKpis();
          showToast("Resultado salvo no histórico clínico!");
        });
      }

      const clearBtn = document.getElementById("btnClearTestDraft");
      if (clearBtn) {
        clearBtn.addEventListener("click", () => {
          state.draftAnswers[t.id] = new Array(t.questions.length).fill(null);
          saveState();
          renderTests();
        });
      }
    }

    const scoreCard = document.getElementById("testScoreCard");
    if (scoreCard) {
      const answeredCount = answers.filter((x) => x !== null).length;
      const numeric = answers.map((x) => (x === null ? 0 : x));
      const res = t.interpret(numeric);
      const pct = Math.min(100, Math.round((res.total / t.maxScore) * 100));
      const fillColor =
        res.color === "rose"
          ? "var(--rose)"
          : res.color === "amber"
          ? "var(--accent)"
          : res.color === "sky"
          ? "var(--sky)"
          : "var(--emerald)";

      const item9Banner =
        t.id === "phq9" && res.item9Alert
          ? `<div class="callout callout-rose" style="margin-top:0.8rem;">
               <h4>Atenção Prioritária — Item 9 &ge; 1</h4>
               <p>Você marcou presença de pensamentos de morte ou autolesão. Não carregue isso sozinho: ligue <strong>CVV 188</strong> (24h, gratuito) ou, se houver risco imediato, <strong>SAMU 192</strong>.</p>
               <button class="btn btn-amber" id="btnOpenSafetyFromPhq" style="margin-top:0.4rem;">Abrir Plano de Segurança</button>
             </div>`
          : "";

      const extraSub =
        t.id === "csbd"
          ? `<div style="font-size:0.82rem;color:var(--text-muted);margin-top:0.35rem;">Subescala Compulsão (itens 1–8): <strong>${res.compulsao}/32</strong> · Busca de Aprovação (itens 9–10): <strong>${res.aprovacao}/8</strong></div>`
          : t.id === "asrs"
          ? `<div style="font-size:0.82rem;color:var(--text-muted);margin-top:0.35rem;">Itens no corte oficial OMS: <strong>${res.total}/6</strong> (soma bruta: ${res.rawSum}/24)</div>`
          : "";

      scoreCard.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
          <span class="kpi-label">Pontuação Atual</span>
          <span class="badge badge-${res.color}">${answeredCount}/${t.questions.length} respondidos</span>
        </div>
        <div class="score-big" style="margin-top:0.35rem;">${res.total} <span style="font-size:1rem;color:var(--text-muted);font-weight:600;">/ ${t.maxScore}</span></div>
        <div style="font-weight:700;font-size:0.92rem;margin-top:0.2rem;">${escapeHtml(res.band)}</div>
        ${extraSub}
        <div class="meter-bar"><div class="meter-fill" style="width:${pct}%;background:${fillColor};"></div></div>
        <p style="font-size:0.85rem;color:var(--text-muted);margin:0;">${escapeHtml(res.advice)}</p>
        ${item9Banner}
      `;

      const goSafety = document.getElementById("btnOpenSafetyFromPhq");
      if (goSafety) {
        goSafety.addEventListener("click", () => {
          switchTab("chao");
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
      }
    }

    renderTestHistory();
    appendTestNext();
  }

  function renderTestHistory() {
    const list = document.getElementById("testHistoryList");
    const chart = document.getElementById("testHistoryChart");
    if (!list || !chart) return;

    if (!state.testHistory.length) {
      chart.innerHTML = "";
      list.innerHTML = `<p style="color:var(--text-muted);margin:0;">Nenhuma linha de base salva ainda.</p>`;
      return;
    }

    const recent = state.testHistory.slice(-8).reverse();
    list.innerHTML = recent
      .map(
        (h) => `
      <div style="display:flex;justify-content:space-between;gap:0.5rem;padding:0.45rem 0;border-bottom:1px solid var(--border);">
        <div><strong>${escapeHtml(h.testId.toUpperCase())}</strong> · ${escapeHtml(h.date)}</div>
        <div style="color:var(--text-muted);">${escapeHtml(String(h.total))} (${escapeHtml(h.band)})</div>
      </div>`
      )
      .join("");

    const activeEntries = state.testHistory.filter((h) => h.testId === state.activeTest).slice(-6);
    if (activeEntries.length < 2) {
      chart.innerHTML = "";
      return;
    }
    const maxS = DATA.TESTS[state.activeTest].maxScore;
    const W = 320, H = 90, pad = 16;
    const pts = activeEntries
      .map((e, i) => {
        const x = pad + (i / (activeEntries.length - 1)) * (W - pad * 2);
        const y = H - pad - (e.total / maxS) * (H - pad * 2);
        return x.toFixed(1) + "," + y.toFixed(1);
      })
      .join(" ");
    chart.innerHTML = `
      <svg class="chart-svg" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
        <polyline points="${pts}" fill="none" stroke="var(--sky)" stroke-width="2.5"/>
      </svg>
    `;
  }

  function buildClinicalSummary() {
    const lines = [
      "RESUMO DE AUTORRASTREIO CLÍNICO — PDI 90 DIAS (VICTOR)",
      "Gerado em: " + todayIso(),
      "Observação: autorrastreio estruturado para apoio à consulta psiquiátrica (não constitui diagnóstico).",
      ""
    ];
    if (!state.testHistory.length) {
      lines.push("Nenhum teste salvo no histórico ainda.");
    } else {
      lines.push("HISTÓRICO DE ESCALAS:");
      for (const h of state.testHistory.slice(-12)) {
        let extra = "";
        if (h.extra && typeof h.extra.item9 === "number") extra = " | Item 9: " + h.extra.item9;
        if (h.extra && typeof h.extra.compulsao === "number") {
          extra = " | Compulsão: " + h.extra.compulsao + "/32, Aprovação: " + h.extra.aprovacao + "/8";
        }
        lines.push("- " + h.date + " | " + h.testId.toUpperCase() + ": " + h.total + " (" + h.band + ")" + extra);
      }
    }
    const daysTracked = Object.keys(state.tracker).length;
    lines.push("", "RASTREADOR DIÁRIO: " + daysTracked + " dia(s) registrado(s).");
    return lines.join("\n");
  }

  /* ==================== ABA 5: RASTREADOR DIÁRIO ==================== */
  function getDayRecord(iso) {
    if (!state.tracker[iso]) {
      state.tracker[iso] = { habits: {}, note: "" };
    }
    return state.tracker[iso];
  }

  function offsetIso(baseIso, deltaDays) {
    const parts = baseIso.split("-").map(Number);
    const d = new Date(parts[0], parts[1] - 1, parts[2]);
    d.setDate(d.getDate() + deltaDays);
    return (
      d.getFullYear() +
      "-" +
      String(d.getMonth() + 1).padStart(2, "0") +
      "-" +
      String(d.getDate()).padStart(2, "0")
    );
  }

  function renderTracker() {
    const dateInput = document.getElementById("trackerDate");
    const dateLabel = document.getElementById("trackerDateLabel");
    if (dateInput) dateInput.value = selectedDate;
    if (dateLabel) dateLabel.textContent = selectedDate;

    const rec = getDayRecord(selectedDate);

    const banner = document.getElementById("neverMissBanner");
    if (banner) {
      const y1 = offsetIso(todayIso(), -1);
      const y2 = offsetIso(todayIso(), -2);
      const c1 = countCompletedForDay(state.tracker[y1]);
      const c2 = countCompletedForDay(state.tracker[y2]);
      if (state.tracker[y1] && c1 === 0 && state.tracker[y2] && c2 === 0) {
        banner.innerHTML = `
          <div class="callout callout-amber">
            <h4>Alerta de Continuidade (2 dias sem registro cumprido)</h4>
            <p>A retomada hoje pelo <strong>Protocolo Mínimo</strong> (mesmo 1 único item, como medicação ou 5 min de leitura) já quebra a inércia.</p>
          </div>`;
      } else {
        banner.innerHTML = "";
      }
    }

    let sum14 = 0;
    let meds14 = 0;
    let activeDays14 = 0;
    for (let i = 0; i < 14; i++) {
      const dIso = offsetIso(todayIso(), -i);
      const r = state.tracker[dIso];
      const cnt = countCompletedForDay(r);
      sum14 += cnt;
      if (cnt > 0) activeDays14++;
      if (r && r.habits && (r.habits.meds_sono === "min" || r.habits.meds_sono === "target" || r.habits.meds_sono === "pausa")) {
        meds14++;
      }
    }

    const kpis = document.getElementById("trackerKpis");
    if (kpis) {
      kpis.innerHTML = `
        <div class="kpi-card">
          <div class="kpi-label">Dia Selecionado</div>
          <div class="kpi-value">${countCompletedForDay(rec)}/6</div>
          <div class="kpi-hint">Protocolos cumpridos</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Dias Ativos (14d)</div>
          <div class="kpi-value">${activeDays14}/14</div>
          <div class="kpi-hint">Meta: ≥ 10 dias</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Adesão Medicação (14d)</div>
          <div class="kpi-value">${meds14}/14</div>
          <div class="kpi-hint">Infraestrutura fixa</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Média Diária (14d)</div>
          <div class="kpi-value">${(sum14 / 14).toFixed(1)}</div>
          <div class="kpi-hint">Escala 0 a 6</div>
        </div>
      `;
    }

    const list = document.getElementById("habitsList");
    if (list) {
      const states = [
        { id: "none", label: "Não", cls: "active-none" },
        { id: "min", label: "Mínimo", cls: "active-min" },
        { id: "target", label: "Alvo", cls: "active-target" },
        { id: "pausa", label: "Pausa Clínica", cls: "active-pausa" }
      ];
      list.innerHTML = DATA.TRACKER_HABITS.map((h) => {
        const cur = rec.habits[h.id] || "none";
        return `
          <div class="habit-row">
            <div class="habit-info">
              <div class="habit-name">${escapeHtml(h.name)}</div>
              <div class="habit-desc">${escapeHtml(h.minDesc)} · ${escapeHtml(h.targetDesc)}</div>
            </div>
            <div class="habit-states">
              ${states
                .map(
                  (st) => `
                <button class="state-btn ${cur === st.id ? st.cls : ""}" data-hid="${h.id}" data-hstate="${st.id}">
                  ${st.label}
                </button>`
                )
                .join("")}
            </div>
          </div>`;
      }).join("");

      list.querySelectorAll(".state-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const r = getDayRecord(selectedDate);
          r.habits[btn.dataset.hid] = btn.dataset.hstate;
          saveState();
          renderTracker();
          renderHeroKpis();
        });
      });
    }

    const noteEl = document.getElementById("dailyNote");
    if (noteEl) noteEl.value = rec.note || "";

    const chartWrap = document.getElementById("weeklyChartWrap");
    if (chartWrap) {
      const W = 460, H = 175, padL = 26, padB = 26, padT = 16;
      const days = [];
      for (let i = 13; i >= 0; i--) {
        const iso = offsetIso(todayIso(), -i);
        days.push({ iso, label: iso.slice(8), count: countCompletedForDay(state.tracker[iso]) });
      }
      const slotW = (W - padL - 10) / 14;
      const bars = days
        .map((d, idx) => {
          const h = (d.count / 6) * (H - padT - padB);
          const x = padL + idx * slotW + 3;
          const y = H - padB - h;
          const fill = d.count >= 4 ? "var(--emerald)" : d.count >= 1 ? "var(--accent)" : "var(--border-strong)";
          return `
            <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(slotW - 6).toFixed(1)}" height="${Math.max(3, h).toFixed(1)}" rx="4" fill="${fill}"/>
            <text x="${(x + (slotW - 6) / 2).toFixed(1)}" y="${H - 8}" text-anchor="middle" fill="var(--text-soft)" font-size="9.5" font-family="var(--font-mono)">${d.label}</text>
          `;
        })
        .join("");

      chartWrap.innerHTML = `
        <svg class="chart-svg" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Gráfico dos últimos 14 dias">
          <line x1="${padL}" y1="${H - padB}" x2="${W - 6}" y2="${H - padB}" stroke="var(--border-strong)" stroke-width="1.2"/>
          <text x="6" y="${padT + 8}" fill="var(--text-soft)" font-size="10" font-family="var(--font-mono)">6</text>
          <text x="6" y="${H - padB}" fill="var(--text-soft)" font-size="10" font-family="var(--font-mono)">0</text>
          ${bars}
        </svg>
      `;
    }
  }

  /* ==================== ABA 6: BIBLIOTECA CIENTÍFICA ==================== */
  function renderScienceLibrary() {
    const allItems = [...DATA.ARTICLES, ...DATA.BOOKS];
    const cAll = document.getElementById("countAll");
    const cArt = document.getElementById("countArt");
    const cBook = document.getElementById("countBook");
    if (cAll) cAll.textContent = String(allItems.length);
    if (cArt) cArt.textContent = String(DATA.ARTICLES.length);
    if (cBook) cBook.textContent = String(DATA.BOOKS.length);

    document.querySelectorAll("[data-scitype]").forEach((b) => {
      b.classList.toggle("active", b.dataset.scitype === state.sciType);
    });

    const topicBar = document.getElementById("sciTopicBar");
    if (topicBar) {
      topicBar.innerHTML = DATA.SCI_TOPICS.map(
        (tp) =>
          `<button class="chip ${state.sciTopic === tp.id ? "active" : ""}" data-scitopic="${tp.id}">${escapeHtml(tp.label)}</button>`
      ).join("");
      topicBar.querySelectorAll("[data-scitopic]").forEach((b) => {
        b.addEventListener("click", () => {
          state.sciTopic = b.dataset.scitopic;
          renderScienceLibrary();
        });
      });
    }

    const filtered = allItems.filter((item) => {
      const okType = state.sciType === "all" || item.type === state.sciType;
      const okTopic = state.sciTopic === "all" || item.topic === state.sciTopic;
      return okType && okTopic;
    });

    const list = document.getElementById("sciList");
    if (!list) return;
    if (!filtered.length) {
      list.innerHTML = `<div class="card"><p style="margin:0;color:var(--text-muted);">Nenhum item neste filtro.</p></div>`;
      return;
    }

    list.innerHTML = filtered
      .map(
        (item) => `
      <details class="sci-card">
        <summary>
          <div>
            <div class="sci-title">${escapeHtml(item.title)}</div>
            <div class="sci-sub">${escapeHtml(item.authors)} (${item.year}) · ${escapeHtml(item.venue)}</div>
          </div>
          <div style="display:flex;gap:0.35rem;flex-wrap:wrap;justify-content:flex-end;flex-shrink:0;">
            ${item.epistemicTag ? `<span class="badge badge-amber">${escapeHtml(item.epistemicTag)}</span>` : ""}
            <span class="badge ${item.type === "article" ? "badge-sky" : "badge-indigo"}">
              ${item.type === "article" ? "Artigo" : "Livro"}
            </span>
          </div>
        </summary>
        <div class="sci-grid">
          <div class="sci-block">
            <span class="sci-block-label">Conceito</span>
            ${escapeHtml(item.conceito)}
          </div>
          <div class="sci-block">
            <span class="sci-block-label">${item.epistemicTag ? "Estatuto Epistêmico" : "Evidência"}</span>
            ${escapeHtml(item.evidencia)}
          </div>
          <div class="sci-block">
            <span class="sci-block-label">O que fazer</span>
            ${escapeHtml(item.oQueFazer)}
          </div>
          <div class="sci-block">
            <span class="sci-block-label">Como fazer</span>
            <ol class="compact-list" style="margin-top:0.2rem;">
              ${item.comoFazer.map((st) => `<li>${escapeHtml(st)}</li>`).join("")}
            </ol>
          </div>
        </div>
        <div style="margin-top:0.65rem;font-size:0.82rem;">
          <a href="${escapeHtml(item.url)}" target="_blank" rel="noopener">Abrir fonte original verificada ↗</a>
        </div>
      </details>`
      )
      .join("");
  }

  /* ==================== ABA 7: PLANO DE SEGURANÇA ==================== */
  function loadSafetyFields() {
    const s1 = document.getElementById("sbSignals");
    const s2 = document.getElementById("sbCoping");
    const s3 = document.getElementById("sbContacts");
    if (s1) s1.value = state.safety.signals || "";
    if (s2) s2.value = state.safety.coping || "";
    if (s3) s3.value = state.safety.contacts || "";
  }

  /* ==================== ABA EXERCÍCIOS PREENCHÍVEIS & DOSSIÊ ==================== */
  let editingExerciseId = null;

  function downloadDossierFile() {
    const md = EXERCISES.buildFullDossier(state, DATA, todayIso());
    const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "dossie-pdi-victor-" + todayIso() + ".md";
    a.click();
    URL.revokeObjectURL(url);
    showToast("Dossiê completo (.md) baixado!");
  }

  async function copyDossierText() {
    const md = EXERCISES.buildFullDossier(state, DATA, todayIso());
    try {
      await navigator.clipboard.writeText(md);
      showToast("Dossiê completo copiado para a área de transferência!");
    } catch (e) {
      downloadDossierFile();
    }
  }

  function renderExercises() {
    if (!EXERCISES) return;
    const def = EXERCISES.getById(state.activeExercise);
    const pillsWrap = document.getElementById("exercisePills");
    if (pillsWrap) {
      const cntOf = (id) => (Array.isArray(state.exercises[id]) ? state.exercises[id].length : 0);
      const optOf = (id) => `<option value="${id}" ${id === def.id ? "selected" : ""}>${escapeHtml(exLabel(id))} (${cntOf(id)})</option>`;
      const grouped = new Set();
      let selHtml = STAGES.map((st) => {
        const ids = st.exercises.filter((id) => !grouped.has(id));
        ids.forEach((id) => grouped.add(id));
        return `<optgroup label="Etapa ${st.n} · ${escapeHtml(st.title)}">${ids.map(optOf).join("")}</optgroup>`;
      }).join("");
      const rest = EXERCISES.DEFINITIONS.filter((d) => !grouped.has(d.id));
      if (rest.length) selHtml += `<optgroup label="Outros">${rest.map((d) => optOf(d.id)).join("")}</optgroup>`;
      pillsWrap.innerHTML = `<label class="field-label" for="exerciseSelect" style="margin:0 0 0.3rem;">Escolha o exercício (agrupado pelas 4 etapas):</label><select id="exerciseSelect" class="scene-select">${selHtml}</select>`;
      const exSel = document.getElementById("exerciseSelect");
      if (exSel) {
        exSel.addEventListener("change", () => {
          state.activeExercise = exSel.value;
          editingExerciseId = null;
          saveState();
          renderExercises();
        });
      }
      pillsWrap.querySelectorAll("[data-exid]").forEach((b) => {
        b.addEventListener("click", () => {
          state.activeExercise = b.dataset.exid;
          editingExerciseId = null;
          saveState();
          renderExercises();
        });
      });
    }

    const entries = Array.isArray(state.exercises[def.id]) ? state.exercises[def.id] : [];
    const editingEntry = editingExerciseId ? entries.find((e) => e.id === editingExerciseId) : null;

    const formCard = document.getElementById("exerciseFormCard");
    if (formCard) {
      const fieldsHtml = def.fields
        .map((f) => {
          const val = editingEntry && editingEntry.values ? (editingEntry.values[f.key] ?? "") : "";
          const fid = "exf_" + f.key;
          if (f.type === "textarea") {
            return `
              <label class="field-label" for="${fid}">${escapeHtml(f.label)}</label>
              <textarea id="${fid}" data-exkey="${f.key}" placeholder="${escapeHtml(f.placeholder || "")}">${escapeHtml(val)}</textarea>
            `;
          }
          if (f.type === "select") {
            return `
              <label class="field-label" for="${fid}">${escapeHtml(f.label)}</label>
              <select id="${fid}" data-exkey="${f.key}">
                ${f.options.map((o) => `<option value="${escapeHtml(o)}" ${val === o ? "selected" : ""}>${escapeHtml(o)}</option>`).join("")}
              </select>
            `;
          }
          if (f.type === "number") {
            return `
              <label class="field-label" for="${fid}">${escapeHtml(f.label)}</label>
              <input type="number" id="${fid}" data-exkey="${f.key}" min="${f.min ?? 0}" max="${f.max ?? 999}" value="${escapeHtml(val)}" placeholder="${escapeHtml(f.placeholder || "")}" />
            `;
          }
          return `
            <label class="field-label" for="${fid}">${escapeHtml(f.label)}</label>
            <input type="text" id="${fid}" data-exkey="${f.key}" value="${escapeHtml(val)}" placeholder="${escapeHtml(f.placeholder || "")}" />
          `;
        })
        .join("");

      formCard.innerHTML = `
        <h3>${escapeHtml(def.title)}</h3>
        <p style="font-size:0.8rem;color:var(--sky);margin:0 0 0.35rem;font-family:var(--font-mono);">${escapeHtml(def.citation)}</p>
        <p style="font-size:0.86rem;color:var(--text-muted);margin:0 0 0.75rem;">${escapeHtml(def.intro)}</p>
        ${fieldsHtml}
        <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-top:0.9rem;">
          <button class="btn btn-primary" id="btnSaveExercise">${editingEntry ? "Atualizar Registro" : "Salvar Exercício"}</button>
          ${editingEntry ? '<button class="btn btn-ghost" id="btnCancelEditEx">Cancelar Edição</button>' : ""}
        </div>
      `;

      const saveBtn = document.getElementById("btnSaveExercise");
      if (saveBtn) {
        saveBtn.addEventListener("click", () => {
          const values = {};
          let hasAny = false;
          formCard.querySelectorAll("[data-exkey]").forEach((el) => {
            const v = (el.value || "").trim();
            values[el.dataset.exkey] = v;
            if (v) hasAny = true;
          });
          if (!hasAny) {
            showToast("Preencha pelo menos um campo antes de salvar.");
            return;
          }
          if (!Array.isArray(state.exercises[def.id])) state.exercises[def.id] = [];
          if (editingEntry) {
            editingEntry.values = values;
            editingEntry.updatedAt = todayIso();
            editingExerciseId = null;
            showToast("Registro atualizado!");
          } else {
            state.exercises[def.id].unshift({
              id: String(Date.now()),
              date: todayIso(),
              values
            });
            showToast("Exercício salvo localmente!");
          }
          saveState();
          renderExercises();
          renderHeroKpis();
        });
      }

      const cancelBtn = document.getElementById("btnCancelEditEx");
      if (cancelBtn) {
        cancelBtn.addEventListener("click", () => {
          editingExerciseId = null;
          renderExercises();
        });
      }
    }

    const histCard = document.getElementById("exerciseHistoryCard");
    if (histCard) {
      const totalAll = EXERCISES.countAllEntries(state.exercises);
      if (!entries.length) {
        histCard.innerHTML = `
          <h3>Registros Salvos (${entries.length})</h3>
          <p style="font-size:0.84rem;color:var(--text-muted);margin:0;">Nenhum registro neste exercício ainda. Total geral em todos os 6 exercícios: <strong>${totalAll}</strong>.</p>
        `;
      } else {
        histCard.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;margin-bottom:0.75rem;flex-wrap:wrap;">
            <h3 style="margin:0;">Registros Salvos (${entries.length})</h3>
            <span class="badge badge-indigo">Total geral: ${totalAll}</span>
          </div>
          ${entries
            .map((ent) => {
              const stockWarn =
                def.id === "domingo" && ent.values.estoqueDias !== "" && Number(ent.values.estoqueDias) < 14
                  ? '<span class="badge badge-rose">Estoque &lt; 14 dias</span>'
                  : "";
              return `
                <div class="ex-entry">
                  <div class="ex-entry-head">
                    <span class="badge badge-sky">${escapeHtml(ent.date)}</span>
                    ${stockWarn}
                    <div style="display:flex;gap:0.35rem;margin-left:auto;">
                      <button class="btn btn-ghost" style="padding:0.3rem 0.6rem;font-size:0.76rem;min-height:34px;" data-edit-ex="${escapeHtml(ent.id)}">Editar</button>
                      <button class="btn btn-ghost" style="padding:0.3rem 0.6rem;font-size:0.76rem;min-height:34px;" data-del-ex="${escapeHtml(ent.id)}">Excluir</button>
                    </div>
                  </div>
                  ${def.fields
                    .map((f) => {
                      const v = ent.values && ent.values[f.key];
                      if (!v) return "";
                      return `<div class="ex-entry-field"><strong>${escapeHtml(f.label)}</strong> ${escapeHtml(v)}</div>`;
                    })
                    .join("")}
                </div>`;
            })
            .join("")}
        `;

        histCard.querySelectorAll("[data-edit-ex]").forEach((btn) => {
          btn.addEventListener("click", () => {
            editingExerciseId = btn.dataset.editEx;
            renderExercises();
            window.scrollTo({ top: 0, behavior: "smooth" });
          });
        });
        histCard.querySelectorAll("[data-del-ex]").forEach((btn) => {
          btn.addEventListener("click", () => {
            state.exercises[def.id] = state.exercises[def.id].filter((e) => e.id !== btn.dataset.delEx);
            if (editingExerciseId === btn.dataset.delEx) editingExerciseId = null;
            saveState();
            renderExercises();
            renderHeroKpis();
            showToast("Registro excluído.");
          });
        });
      }
    }
    renderExerciseStageLinks();
  }

  /* ==================== EVENTOS GERAIS ==================== */

  function bindEvents() {
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    document.querySelectorAll(".mob-nav-btn[data-mobtab]").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.mobtab));
    });

    const moreBtn = document.getElementById("btnMobileMore");
    const closeDrawerBtn = document.getElementById("btnCloseDrawer");
    const drawerBackdrop = document.getElementById("mobileDrawerBackdrop");
    if (moreBtn) {
      moreBtn.addEventListener("click", () => {
        const d = document.getElementById("mobileDrawer");
        const b = document.getElementById("mobileDrawerBackdrop");
        const isOpen = d && d.classList.contains("open");
        if (isOpen) {
          closeMobileDrawer();
        } else {
          if (d) d.classList.add("open");
          if (b) b.classList.add("open");
          moreBtn.setAttribute("aria-expanded", "true");
        }
      });
    }
    if (closeDrawerBtn) closeDrawerBtn.addEventListener("click", closeMobileDrawer);
    if (drawerBackdrop) drawerBackdrop.addEventListener("click", closeMobileDrawer);

    document.querySelectorAll("[data-drawertab]").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.drawertab));
    });

    const quickExBtn = document.getElementById("btnQuickExercises");
    if (quickExBtn) quickExBtn.addEventListener("click", () => switchTab("exercicios"));

    const dlDossierBtn = document.getElementById("btnDownloadDossier");
    if (dlDossierBtn) dlDossierBtn.addEventListener("click", downloadDossierFile);

    const cpDossierBtn = document.getElementById("btnCopyDossier");
    if (cpDossierBtn) cpDossierBtn.addEventListener("click", copyDossierText);

    const prDossierBtn = document.getElementById("btnPrintDossier");
    if (prDossierBtn) prDossierBtn.addEventListener("click", () => window.print());

    const trDossierBtn = document.getElementById("btnTrackerDossier");
    if (trDossierBtn) trDossierBtn.addEventListener("click", downloadDossierFile);

    const drDossierBtn = document.getElementById("btnDrawerDossier");
    if (drDossierBtn) {
      drDossierBtn.addEventListener("click", () => {
        closeMobileDrawer();
        downloadDossierFile();
      });
    }

    const crisisBtn = document.getElementById("btnJumpCrisis");
    if (crisisBtn) {
      crisisBtn.addEventListener("click", () => {
        switchTab("chao");
      });
    }

    const themeBtn2 = document.getElementById("btnThemeInCloud");
    if (themeBtn2) themeBtn2.addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      saveState();
      applyTheme();
    });
    const themeBtn = document.getElementById("btnTheme");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        state.theme = state.theme === "dark" ? "light" : "dark";
        saveState();
        applyTheme();
      });
    }

    document.querySelectorAll(".diag-tab").forEach((b) => {
      b.addEventListener("click", () => {
        stopDiagramPlayer();
        state.activeDiag = b.dataset.diag;
        saveState();
        renderDiagram();
      });
    });

    document.querySelectorAll("[data-horizon]").forEach((b) => {
      b.addEventListener("click", () => {
        state.horizon = Number(b.dataset.horizon);
        saveState();
        renderDomains();
      });
    });

    const slider = document.getElementById("consistencySlider");
    if (slider) {
      slider.value = String(state.consistency);
      slider.addEventListener("input", () => {
        state.consistency = Number(slider.value);
        saveState();
        renderCompoundChart();
      });
    }

    document.querySelectorAll("[data-phase]").forEach((b) => {
      b.addEventListener("click", () => {
        state.phase = Number(b.dataset.phase);
        state.focusIdx = 0;
        saveState();
        renderPhase();
      });
    });

    const focusBtn = document.getElementById("btnToggleFocus");
    if (focusBtn) {
      focusBtn.addEventListener("click", () => {
        state.focusMode = !state.focusMode;
        state.focusIdx = 0;
        saveState();
        renderPhase();
      });
    }

    const presetSel = document.getElementById("ifPreset");
    if (presetSel) {
      presetSel.addEventListener("change", () => {
        const pr = DATA.IF_THEN_PRESETS[presetSel.value];
        if (!pr) return;
        const tEl = document.getElementById("ifTrigger");
        const aEl = document.getElementById("ifAction");
        if (tEl) tEl.value = pr.trigger;
        if (aEl) aEl.value = pr.action;
      });
    }

    const addIfBtn = document.getElementById("btnAddIfThen");
    if (addIfBtn) {
      addIfBtn.addEventListener("click", () => {
        const tEl = document.getElementById("ifTrigger");
        const aEl = document.getElementById("ifAction");
        const trigger = (tEl ? tEl.value : "").trim();
        const action = (aEl ? aEl.value : "").trim();
        if (!trigger || !action) {
          showToast("Preencha os campos SE e ENTÃO.");
          return;
        }
        state.ifThen.unshift({ id: String(Date.now()), trigger, action });
        if (tEl) tEl.value = "";
        if (aEl) aEl.value = "";
        if (presetSel) presetSel.value = "";
        saveState();
        renderIfThenList();
        renderHeroKpis();
        showToast("Plano Se → Então salvo!");
      });
    }

    document.querySelectorAll(".test-pill").forEach((p) => {
      p.addEventListener("click", () => {
        state.activeTest = p.dataset.test;
        saveState();
        renderTests();
      });
    });

    const copyBtn = document.getElementById("btnCopyClinical");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const txt = buildClinicalSummary();
        try {
          await navigator.clipboard.writeText(txt);
          showToast("Resumo clínico copiado para a área de transferência!");
        } catch (e) {
          showToast("Use Imprimir para gerar PDF do resumo clínico.");
        }
      });
    }

    const printBtn = document.getElementById("btnPrintClinical");
    if (printBtn) {
      printBtn.addEventListener("click", () => window.print());
    }

    const dateInput = document.getElementById("trackerDate");
    if (dateInput) {
      dateInput.addEventListener("change", () => {
        if (dateInput.value) {
          selectedDate = dateInput.value;
          renderTracker();
        }
      });
    }

    const saveNoteBtn = document.getElementById("btnSaveNote");
    if (saveNoteBtn) {
      saveNoteBtn.addEventListener("click", () => {
        const noteEl = document.getElementById("dailyNote");
        getDayRecord(selectedDate).note = noteEl ? noteEl.value : "";
        saveState();
        showToast("Observação do dia salva!");
      });
    }

    const expBtn = document.getElementById("btnExportJson");
    if (expBtn) {
      expBtn.addEventListener("click", () => {
        const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "pdi-victor-backup-" + todayIso() + ".json";
        a.click();
        URL.revokeObjectURL(url);
        showToast("Backup JSON completo (com exercícios) exportado!");
      });
    }

    const impInput = document.getElementById("inputImportJson");
    if (impInput) {
      impInput.addEventListener("change", (ev) => {
        const file = ev.target.files && ev.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(String(reader.result || "{}"));
            if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
              throw new Error("Formato inválido");
            }
            state = Object.assign(defaultState(), parsed, {
              exercises: Object.assign({}, parsed.exercises || {})
            });
            saveState();
            initRender();
            showToast("Backup JSON importado com sucesso!");
          } catch (e) {
            showToast("Erro ao importar JSON: arquivo inválido.");
          }
        };
        reader.readAsText(file);
        impInput.value = "";
      });
    }

    document.querySelectorAll("[data-scitype]").forEach((b) => {
      b.addEventListener("click", () => {
        state.sciType = b.dataset.scitype;
        renderScienceLibrary();
      });
    });

    const saveSafetyBtn = document.getElementById("btnSaveSafety");
    if (saveSafetyBtn) {
      saveSafetyBtn.addEventListener("click", () => {
        state.safety = {
          signals: (document.getElementById("sbSignals") || {}).value || "",
          coping: (document.getElementById("sbCoping") || {}).value || "",
          contacts: (document.getElementById("sbContacts") || {}).value || ""
        };
        saveState();
        showToast("Plano de Segurança salvo localmente!");
      });
    }
  }




  /* ==================== v9: ESTÚDIO DE VÍDEOS POV (YOUTUBE) ==================== */
  const POV_VIDEOS = [
    {
      id: "etapa1",
      stage: 1,
      title: "Etapa 1 · Parafuso cognitivo: força bruta, 100% IA ou regra 70/30",
      shortTitle: "Parafuso & Regra 70/30",
      duration: "1:20",
      src: "videos/etapa1-parafuso-ia.mp4?v=11",
      poster: "videos/etapa1-poster.jpg?v=11",
      exerciseId: "desabstracao_autossabotagem",
      exerciseLabel: "Praticar: Desabstração em 3 Passos (Ex. 13) →",
      epistemicTag: ""
    },
    {
      id: "etapa2",
      stage: 2,
      title: "Etapa 2 · Fuga rápida, repressão na marra ou regra dos 10 minutos",
      shortTitle: "Fuga vs. Ação Mínima",
      duration: "1:13",
      src: "videos/etapa2-fuga-autossabotagem.mp4?v=11",
      poster: "videos/etapa2-poster.jpg?v=11",
      exerciseId: "abc",
      exerciseLabel: "Praticar: Análise Funcional ABC (Ex. 1) →",
      epistemicTag: ""
    },
    {
      id: "etapa3",
      stage: 3,
      title: "Etapa 3 · Aprovação externa, paralisia ou autoria própria",
      shortTitle: "Raízes & Autoria",
      duration: "1:14",
      src: "videos/etapa3-raizes-autoria.mp4?v=11",
      poster: "videos/etapa3-poster.jpg?v=11",
      exerciseId: "autoinvestigacao_profunda",
      exerciseLabel: "Praticar: Auto-Investigação Profunda (Ex. 12) →",
      epistemicTag: "Fundamento Filosófico / Teórico (não evidência clínica por si só)"
    },
    {
      id: "etapa4",
      stage: 4,
      title: "Etapa 4 · Dia ruim: forçar ou sumir vs. Piso de 2 minutos",
      shortTitle: "Dia Ruim · Piso 2 min",
      duration: "1:13",
      src: "videos/etapa4-dia-ruim-reconstrucao.mp4?v=11",
      poster: "videos/etapa4-poster.jpg?v=11",
      exerciseId: "psiquiatra",
      exerciseLabel: "Praticar: Preparação para Consulta & Piso Mínimo →",
      epistemicTag: ""
    }
  ];
  let activePovId = "etapa1";

  function renderPovStudio() {
    const v = POV_VIDEOS.find((x) => x.id === activePovId) || POV_VIDEOS[0];
    const titleEl = document.getElementById("povVideoTitle");
    const badgeEl = document.getElementById("povEpistemicBadge");
    const videoEl = document.getElementById("povVideoPlayer");
    const sourceEl = document.getElementById("povVideoSource");
    const actionsEl = document.getElementById("povVideoActions");
    const gridEl = document.getElementById("povVideoGrid");
    if (titleEl) titleEl.textContent = v.title;
    if (badgeEl) {
      if (v.epistemicTag) {
        badgeEl.textContent = v.epistemicTag;
        badgeEl.hidden = false;
      } else {
        badgeEl.hidden = true;
      }
    }
    if (videoEl && sourceEl) {
      const wantSrc = v.src;
      if (sourceEl.getAttribute("src") !== wantSrc) {
        videoEl.pause();
        videoEl.setAttribute("poster", v.poster);
        sourceEl.setAttribute("src", wantSrc);
        videoEl.load();
      }
    }
    if (actionsEl) {
      actionsEl.innerHTML =
        '<button class="btn btn-primary" data-go="praticar:' + v.exerciseId + '">' + escapeHtml(v.exerciseLabel) + '</button>' +
        '<button class="btn" data-go="entender:etapa' + v.stage + '">Voltar à Etapa ' + v.stage + ' (Entender)</button>';
      bindGoButtons(actionsEl);
    }
    if (gridEl) {
      gridEl.innerHTML = POV_VIDEOS.map((item) => {
        const isActive = item.id === v.id;
        return '<button class="pov-card' + (isActive ? " active" : "") + '" type="button" role="tab" aria-selected="' + isActive + '" data-pov="' + item.id + '">' +
          '<div class="pov-thumb-wrap">' +
          '<img class="pov-thumb" src="' + item.poster + '" alt="' + escapeHtml(item.shortTitle) + '" loading="lazy" />' +
          '<span class="pov-dur">' + item.duration + '</span>' +
          '</div>' +
          '<div class="pov-card-meta">' +
          '<span class="pov-stage-pill">Etapa ' + item.stage + '</span>' +
          '<span class="pov-card-title">' + escapeHtml(item.shortTitle) + '</span>' +
          '</div></button>';
      }).join("");
      gridEl.querySelectorAll("[data-pov]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activePovId = btn.dataset.pov;
          renderPovStudio();
        });
      });
    }
  }

  /* ==================== v8: SEQUÊNCIA ÚNICA EM 5 PASSOS ==================== */
  const STEPS = {
    entender: "1. Entender",
    cenas: "2. Cenas",
    medir: "3. Medir",
    praticar: "4. Praticar",
    rota: "5. Rota & Fontes"
  };
  const LEGACY_TABS = {
    mapa: ["cenas", null],
    visao: ["rota", "visao"],
    protocolos: ["rota", "plano"],
    exercicios: ["praticar", null],
    testes: ["medir", "testes"],
    rastreador: ["medir", "diario"],
    ciencia: ["rota", "fontes"],
    chao: ["rota", "chao"]
  };
  const SUBVIEWS = { medir: ["testes", "diario"], rota: ["plano", "fontes", "visao", "chao"] };
  const currentSub = { medir: "testes", rota: "plano" };

  const SCENE_ORDER = ["memoria", "ia", "ciclo", "urge", "psicanalise", "conformismo", "humanismo", "existencial", "fundamentos", "abismo", "bifurcacao", "exposicao", "crise"];
  const STAGES = [
    {
      n: 1,
      title: "O Parafuso e a Falta de Desabstração",
      question: "Por que você trava em quase tudo e joga para a IA",
      scenes: ["memoria", "ia"],
      exercises: ["desabstracao_autossabotagem", "estudo_ia"],
      source: { label: "Base científica: carga cognitiva, memória de trabalho e IA", sub: "fontes" }
    },
    {
      n: 2,
      title: "A Fuga e a Autossabotagem",
      question: "Por que o alívio imediato vira culpa e vontade de largar tudo para se machucar",
      scenes: ["ciclo", "urge", "psicanalise", "conformismo"],
      exercises: ["abc", "desfusao", "desabstracao_autossabotagem", "psicanalise_padrao"],
      source: { label: "Base: Ativação Comportamental, ACT, Freud/Winnicott, Fromm", sub: "fontes" }
    },
    {
      n: 3,
      title: "As Raízes Profundas",
      question: "Identidade, vergonha, angústia e autoria",
      scenes: ["humanismo", "existencial", "fundamentos", "abismo", "bifurcacao"],
      exercises: ["termino", "humanismo_congruencia", "existencial_sentido", "filosofia_autonomia", "autoinvestigacao_profunda"],
      source: { label: "Matriz de Convergências e Divergências (4 autores)", sub: "matriz" }
    },
    {
      n: 4,
      title: "Reconstrução Real e Proteção na Crise",
      question: "Como agir mesmo no dia ruim sem desistir de tudo",
      scenes: ["exposicao", "crise"],
      exercises: ["exposicao", "domingo", "psiquiatra", "desabstracao_autossabotagem"],
      source: { label: "Plano 90 Dias · SUS · Plano de Segurança", sub: "plano" }
    }
  ];
  const SCENE_LINKS = {
    memoria: { stage: 1, ex: "desabstracao_autossabotagem", src: "fontes", bridge: "Quando a memória de trabalho lota, o parágrafo vira 'parafuso'. A Etapa 1 explica isso; o Exercício 13 transforma a tarefa em um passo concreto." },
    ia: { stage: 1, ex: "estudo_ia", src: "fontes", bridge: "Delegar tudo à IA costuma ser a saída rápida do travamento da Cena 3 — não preguiça. O exercício treina a Regra 70/30: um passo seu antes da IA." },
    ciclo: { stage: 2, ex: "abc", src: "fontes", bridge: "Depois do travamento (Etapa 1), a fuga traz alívio curto e culpa depois. A Análise ABC acha o ponto de corte desse ciclo." },
    urge: { stage: 2, ex: "desabstracao_autossabotagem", src: "fontes", bridge: "A fissura e a vontade de largar tudo sobem, chegam ao pico e descem. O Exercício 13 registra o sinal de autossabotagem e a reentrada mínima de 2 minutos." },
    psicanalise: { stage: 2, ex: "psicanalise_padrao", src: "fontes", bridge: "Desistir para se machucar pode repetir um padrão antigo de punição. Esta cena liga a Etapa 2 às raízes da Etapa 3." },
    conformismo: { stage: 2, ex: "desfusao", src: "matriz", bridge: "Fromm descreve a fuga da liberdade pelo conformismo e pela distração. A Desfusão separa o rótulo ('sou um peso') do fato." },
    humanismo: { stage: 3, ex: "humanismo_congruencia", src: "fontes", bridge: "Rogers: quando o valor próprio depende de aprovação, o self real e o ideal se afastam. Aqui começa a Etapa 3." },
    existencial: { stage: 3, ex: "existencial_sentido", src: "fontes", bridge: "Yalom e Frankl: a liberdade traz angústia, e a autoria pode ser retomada em escolhas pequenas e concretas." },
    fundamentos: { stage: 3, ex: "filosofia_autonomia", src: "matriz", bridge: "Kierkegaard, Fromm, May e Maslow como fundamento filosófico/teórico — compare-os na Matriz." },
    abismo: { stage: 3, ex: "autoinvestigacao_profunda", src: "matriz", bridge: "A vertigem diante das possibilidades (Kierkegaard, May) conversa com o travamento da Etapa 1. Use as perguntas do Exercício 12." },
    bifurcacao: { stage: 3, ex: "autoinvestigacao_profunda", src: "matriz", bridge: "Maslow: a escolha entre segurança e crescimento. Daqui o fio segue para a reconstrução prática da Etapa 4." },
    exposicao: { stage: 4, ex: "exposicao", src: "plano", bridge: "Dicção e timidez mudam por exposição gradual, um degrau por vez — parte do Plano de 90 Dias." },
    crise: { stage: 4, ex: "psiquiatra", src: "chao", bridge: "Na crise, o foco é segurança: Plano Stanley-Brown, CVV 188, SAMU 192 e o roteiro para o psiquiatra." }
  };
  const TEST_NEXT = {
    phq9: { stage: 2, links: [["praticar:abc", "Exercício 1 · Análise ABC"], ["medir:diario", "Diário diário"], ["rota:chao", "Plano de Segurança"]] },
    gad7: { stage: 2, links: [["cenas:urge", "Cena 2 · Curva da Fissura"], ["praticar:desfusao", "Exercício 2 · Desfusão"], ["rota:chao", "Chão & SUS"]] },
    asrs: { stage: 1, links: [["entender", "Etapa 1 · O Parafuso"], ["cenas:memoria", "Cena 3 · Memória & Travamento"], ["praticar:desabstracao_autossabotagem", "Exercício 13 · Desabstração"]] },
    csbd: { stage: 2, links: [["cenas:ciclo", "Cena 1 · Ciclo de Esquiva"], ["praticar:abc", "Exercício 1 · Análise ABC"], ["praticar:termino", "Exercício 3 · Pós-Término"]] }
  };

  function stageOfScene(id) {
    const l = SCENE_LINKS[id];
    return STAGES[(l ? l.stage : 1) - 1];
  }
  function exLabel(id) {
    const d = EXERCISES && EXERCISES.DEFINITIONS.find((x) => x.id === id);
    return d ? d.shortLabel : id;
  }
  function sceneLabel(id) {
    const sel = document.getElementById("sceneSelect");
    if (sel) {
      const o = Array.from(sel.options).find((x) => x.value === id);
      if (o) return o.textContent;
    }
    return id;
  }

  function showSubview(group, sub) {
    if (!SUBVIEWS[group] || !SUBVIEWS[group].includes(sub)) return;
    currentSub[group] = sub;
    document.querySelectorAll('.subview[data-group="' + group + '"]').forEach((v) => {
      v.classList.toggle("active", v.dataset.subview === sub);
    });
    const panel = document.getElementById("tab-" + group);
    if (panel) {
      panel.querySelectorAll(".subview-switch [data-sub]").forEach((b) => {
        b.classList.toggle("active", b.dataset.sub === sub);
      });
    }
  }

  function goTo(target, opts) {
    let [step, sub] = String(target || "entender").split(":");
    if (LEGACY_TABS[step]) {
      const m = LEGACY_TABS[step];
      step = m[0];
      if (!sub) sub = m[1];
    }
    if (!STEPS[step]) step = "entender";
    switchTab(step);
    if (step === "cenas" && sub && /^video-etapa[1-4]$/.test(sub)) {
      activePovId = sub.replace("video-", "");
      renderPovStudio();
      const studioEl = document.getElementById("povStudio");
      if (studioEl) setTimeout(() => studioEl.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
    } else if (step === "cenas" && sub && DIAGRAMS[sub]) {
      stopDiagramPlayer();
      state.activeDiag = sub;
      saveState();
      renderDiagram();
    }
    if (step === "praticar" && sub && EXERCISES && EXERCISES.DEFINITIONS.some((d) => d.id === sub)) {
      state.activeExercise = sub;
      editingExerciseId = null;
      saveState();
      renderExercises();
    }
    if (SUBVIEWS[step]) {
      showSubview(step, sub === "matriz" && step === "rota" ? "fontes" : sub && SUBVIEWS[step].includes(sub) ? sub : currentSub[step]);
    }
    if (sub === "matriz" || (opts && opts.anchor)) {
      const el = document.getElementById(sub === "matriz" ? "authorMatrix" : opts.anchor);
      if (el) setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
    }
    if (step === "entender" && sub && /^etapa[1-4]$/.test(sub)) {
      const el = document.getElementById(sub);
      if (el) {
        el.open = true;
        setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
      }
    }
  }

  function bindGoButtons(root) {
    (root || document).querySelectorAll("[data-go]").forEach((b) => {
      if (b.dataset.goBound) return;
      b.dataset.goBound = "1";
      b.addEventListener("click", (ev) => {
        ev.preventDefault();
        goTo(b.dataset.go);
      });
    });
  }

  const GUIDED_KEY = "pdi-victor-guided-opened-v11";
  let guidedDone = {};
  try {
    const saved = JSON.parse(localStorage.getItem(GUIDED_KEY) || "{}");
    if (saved && typeof saved === "object" && !Array.isArray(saved)) guidedDone = saved;
  } catch (e) { guidedDone = {}; }

  function renderFlowChain() {
    const wrap = document.getElementById("flowChain");
    if (!wrap) return;
    const intro = '<div class="flow-intro"><div class="eyebrow">Passo 1 · Entender · Sem linguagem de coach</div>' +
      '<h1>Um fio só: do travamento até a reconstrução.</h1>' +
      '<p>Quatro etapas em sequência. Cada uma liga o que acontece com você à cena, ao exercício e à fonte correspondentes. Toque numa etapa para abrir.</p>' +
      '<div class="flow-legend"><span>1 Entender</span><span>→</span><span>2 Cenas</span><span>→</span><span>3 Medir</span><span>→</span><span>4 Praticar</span><span>→</span><span>5 Rota</span></div></div>';
    const body = {
      1: {
        you: "Você contou que o 'parafuso' não acontece só na leitura: acontece com quase tudo o que tenta. E que manda a IA fazer porque não consegue fazer, aprender ou <strong>desabstrair</strong> as coisas.",
        mech: [
          ["Memória de trabalho limitada", "Quando a tarefa é densa, abstrata e vem com autocrítica, a memória de trabalho (~4 blocos) lota e a compreensão trava (Baddeley; Sweller)."],
          ["Função executiva", "Planejar, começar e dividir tarefas depende de funções executivas, avaliadas em rastreio pelo ASRS — rastreio não é diagnóstico."],
          ["'Desabstrair'", "Transformar um objetivo abstrato ('estudar', 'fazer arte') em passos concretos e pequenos é uma habilidade executiva. Sem esse passo, a tarefa parece um bloco impossível."],
          ["Descarga na IA", "Passar o esforço cognitivo para uma ferramenta (cognitive offloading) alivia na hora, mas pode reduzir a prática de quem está aprendendo (Risko & Gilbert; Bastani 2025; Lee 2025)."]
        ],
        note: "Leitura de trabalho, não diagnóstico: o travamento pode ter várias causas e vale levar ao psiquiatra."
      },
      2: {
        you: "Você contou que é autodestrutivo, que pode desistir de tudo só para se machucar e sentir mais, e que desiste fácil. Também falou de jogos, sexo e necessidade de aprovação como saídas.",
        mech: [
          ["Esquiva experiencial", "Fugir do desconforto alivia em minutos (reforço negativo) e aumenta a culpa e a sensação de incapacidade depois (Dimidjian; Hayes)."],
          ["Fissura e validação", "Impulsos sexuais e busca de aprovação funcionam como alívio curto; a curva da fissura sobe e desce se não for alimentada (Kraus; Bőthe)."],
          ["Desistir para se machucar", "Largar algo para sentir mais, ou para confirmar a ideia de ser 'um peso', pode ser lido como repetição de um padrão punitivo (Freud: compulsão à repetição; Winnicott) e como fuga do peso de escolher (Fromm). São hipóteses interpretativas, não causas comprovadas."],
          ["Reentrada sem punição", "A resposta prática não é se punir: é uma versão mínima de 2 minutos que mantém o fio vivo, sem voltar ao zero."]
        ],
        note: "Se a vontade de se machucar ou de morrer aparecer, use o Plano de Segurança e ligue CVV 188 (SAMU 192 em risco imediato)."
      },
      3: {
        you: "Você se descreveu como 'um peso vivo', 'medíocre', 'um coitado'. Essas frases têm história: o término, o IFMA, o ITA.",
        mech: [
          ["Psicanálise", "Falso self e vergonha: uma máscara construída para ser aceito pode esconder o que a pessoa sente de fato (Winnicott)."],
          ["Humanismo", "Rogers: condições de valor — sentir que só se é aceito sob certas condições — geram incongruência entre self real e ideal."],
          ["Existencialismo", "Yalom e Frankl: liberdade, responsabilidade e sentido; a autoria pode ser retomada mesmo depois de perdas."],
          ["4 fundamentos filosóficos", "Kierkegaard (angústia), Fromm (liberdade), Rollo May (si mesmo) e Maslow (ser). Fundamento filosófico/teórico, não evidência clínica de eficácia por si só."]
        ],
        note: ""
      },
      4: {
        you: "A psiquiatria é o que te deixa mais estável, mas os 3 remédios pesam no bolso e às vezes faltam. E há dias em que tudo parece inútil.",
        mech: [
          ["Medicação contínua", "Não interromper por conta própria. Em São Luís: UBS, FEME-MA e CAPS podem reduzir o custo — leve a pergunta ao psiquiatra."],
          ["Exposição gradual e dicção", "Timidez e dicção mudam por treino gradual, degrau por degrau (Mayo-Wilson, 2014)."],
          ["Movimento e sono", "Atividade física e sono regular têm efeito consistente sobre sintomas depressivos (Noetel, BMJ 2024; Watson, AASM)."],
          ["Piso de 2 minutos", "No dia ruim, o mínimo conta. Se sumiu por dias, não recomeça do Dia 1."],
          ["Segurança", "Plano de Segurança Stanley-Brown · CVV 188 · SAMU 192."]
        ],
        note: ""
      }
    };
    wrap.innerHTML = intro + STAGES.map((st, i) => {
      const b = body[st.n];
      const mainEx = { 1: "desabstracao_autossabotagem", 2: "abc", 3: "autoinvestigacao_profunda", 4: "psiquiatra" }[st.n];
      const exTexts = {
        1: ["Fazer o Exercício 13 · Desabstração", "Exercício 13: Desabstrair"],
        2: ["Fazer o Exercício 1 · Análise ABC", "Exercício 1: Análise ABC"],
        3: ["Fazer o Exercício 12 · Auto-Investigação", "Exercício 12: Autoanálise"],
        4: ["Fazer o Exercício 7 · Roteiro para o Psiquiatra", "Exercício 7: Psiquiatra"]
      };
      const third = {
        1: { label: "Medir atenção e funções executivas com o ASRS", short: "Medir atenção com o ASRS", go: "medir:testes", test: "asrs", action: "Medir" },
        2: { label: "Seguir para a Etapa 3", go: "entender:etapa3", action: "Seguir" },
        3: { label: "Seguir para a Etapa 4", go: "entender:etapa4", action: "Seguir" },
        4: { label: "Seguir para o Modo Dia Ruim e o Plano de 90 Dias", short: "Seguir para o Modo Dia Ruim", go: "rota:plano", action: "Seguir" }
      };
      const steps = [
        { label: "Assistir ao vídeo desta etapa (~1 min)", short: "Ver o vídeo desta etapa (~1 min)", go: "cenas:video-etapa" + st.n, action: "Assistir" },
        { label: exTexts[st.n][0], short: exTexts[st.n][1], go: "praticar:" + mainEx, action: "Fazer" },
        third[st.n]
      ];
      const srcTarget = st.source.sub === "chao" ? "rota:chao" : st.source.sub === "plano" ? "rota:plano" : st.source.sub === "matriz" ? "rota:matriz" : "rota:fontes";
      return '<details class="flow-stage stage-' + st.n + '" id="etapa' + st.n + '"' + (i === 0 ? " open" : "") + '>' +
        '<summary><span class="flow-num">' + st.n + '</span><span class="flow-titles"><strong>Etapa ' + st.n + ' — ' + escapeHtml(st.title) + '</strong><span>' + escapeHtml(st.question) + '</span></span></summary>' +
        '<div class="flow-body">' +
        '<div class="flow-you"><span class="flow-k">Nas suas palavras</span><p>' + b.you + '</p></div>' +
        '<div class="flow-mech">' + b.mech.map((m) => '<div class="flow-mech-item"><strong>' + escapeHtml(m[0]) + '</strong><span>' + m[1] + '</span></div>').join("") + '</div>' +
        (b.note ? '<p class="flow-note">' + escapeHtml(b.note) + '</p>' : "") +
        '<div class="guided-path" role="group" aria-labelledby="guidedTitle' + st.n + '"><h3 class="guided-title" id="guidedTitle' + st.n + '">Faça nesta ordem</h3><ol class="guided-list">' +
        steps.map((sp, j) => {
          const key = st.n + "-" + (j + 1);
          const done = !!guidedDone[key];
          return '<li class="guided-step' + (j === 0 ? ' guided-primary' : '') + (done ? ' is-done' : '') + '">' +
            '<span class="guided-num" aria-hidden="true">' + (done ? '✓' : String(j + 1)) + '</span>' +
            '<span class="guided-text"><span class="guided-full">' + escapeHtml(sp.label) + '</span><span class="guided-short">' + escapeHtml(sp.short || sp.label) + '</span></span>' +
            '<span class="guided-sr">' + (done ? 'Passo aberto anteriormente' : '') + '</span>' +
            '<button type="button" class="guided-btn" data-go="' + sp.go + '" data-guided="' + key + '"' + (sp.test ? ' data-guided-test="' + sp.test + '"' : '') + ' aria-label="' + escapeHtml(sp.label) + '">' + escapeHtml(sp.action) + '</button>' +
            '</li>';
        }).join("") +
        '</ol></div>' +
        '<details class="guided-more"><summary>Quer se aprofundar? (opcional)</summary><div class="guided-more-list">' +
        st.scenes.map((sc) => '<button type="button" class="guided-extra" data-go="cenas:' + sc + '">Cena ' + escapeHtml(sceneLabel(sc)) + '</button>').join("") +
        st.exercises.filter((ex) => ex !== mainEx).map((ex) => '<button type="button" class="guided-extra" data-go="praticar:' + ex + '">Exercício ' + escapeHtml(exLabel(ex)) + '</button>').join("") +
        '<button type="button" class="guided-extra" data-go="' + srcTarget + '">' + escapeHtml(st.source.label) + '</button>' +
        (st.n === 4 ? '<button type="button" class="guided-extra" data-go="rota:chao">CVV 188 · Plano de Segurança</button>' : "") +
        '</div></details></div></details>' +
        (i < STAGES.length - 1 ? '<div class="flow-arrow" aria-hidden="true">↓</div>' : "");
    }).join("");
    bindGoButtons(wrap);
    wrap.querySelectorAll("[data-guided]").forEach((btn) => {
      btn.addEventListener("click", () => {
        guidedDone[btn.dataset.guided] = true;
        try { localStorage.setItem(GUIDED_KEY, JSON.stringify(guidedDone)); } catch (e) {}
        const li = btn.closest(".guided-step");
        li.classList.add("is-done");
        li.querySelector(".guided-num").textContent = "✓";
        li.querySelector(".guided-sr").textContent = "Passo aberto anteriormente";
        if (btn.dataset.guidedTest) {
          const pill = Array.from(document.querySelectorAll(".test-pill")).find((el) => el.dataset.test === btn.dataset.guidedTest);
          if (pill) pill.click();
        }
      });
    });
  }

  function renderSceneStageBar() {
    const bar = document.getElementById("sceneStageBar");
    const sel = document.getElementById("sceneSelect");
    const id = DIAGRAMS[state.activeDiag] ? state.activeDiag : "ciclo";
    if (sel && sel.value !== id) sel.value = id;
    if (!bar) return;
    const link = SCENE_LINKS[id] || SCENE_LINKS.ciclo;
    const st = STAGES[link.stage - 1];
    const srcTarget = link.src === "matriz" ? "rota:matriz" : link.src === "chao" ? "rota:chao" : link.src === "plano" ? "rota:plano" : "rota:fontes";
    const srcLabel = link.src === "matriz" ? "Ver Matriz dos 4 autores →" : link.src === "chao" ? "Ver Plano de Segurança & SUS →" : link.src === "plano" ? "Ver Plano 90 Dias →" : "Ver base científica/filosófica →";
    bar.innerHTML =
      '<div class="scene-stage-top"><button class="badge badge-indigo stage-badge" data-go="entender:etapa' + st.n + '">Etapa ' + st.n + ' · ' + escapeHtml(st.title) + '</button></div>' +
      '<p class="scene-bridge">' + escapeHtml(link.bridge) + '</p>' +
      '<div class="scene-stage-actions">' +
      '<button class="btn btn-primary" data-go="praticar:' + link.ex + '">Praticar o exercício ligado a esta cena →</button>' +
      '<button class="btn" data-go="' + srcTarget + '">' + srcLabel + '</button>' +
      '</div>';
    bindGoButtons(bar);
  }

  function renderExerciseStageLinks() {
    const wrap = document.getElementById("exerciseStageLinks");
    if (!wrap || !EXERCISES) return;
    const def = EXERCISES.getById(state.activeExercise);
    const stages = STAGES.filter((s) => s.exercises.includes(def.id));
    const scenes = SCENE_ORDER.filter((sc) => SCENE_LINKS[sc].ex === def.id);
    wrap.innerHTML = '<span class="flow-k">Este exercício faz parte de</span>' +
      stages.map((s) => '<button class="chip-link" data-go="entender:etapa' + s.n + '">Etapa ' + s.n + ' · ' + escapeHtml(s.title) + '</button>').join("") +
      scenes.map((sc) => '<button class="chip-link chip-src" data-go="cenas:' + sc + '">▶ Cena ' + escapeHtml(sceneLabel(sc)) + '</button>').join("");
    bindGoButtons(wrap);
  }

  function appendTestNext() {
    const card = document.getElementById("testScoreCard");
    const nx = TEST_NEXT[state.activeTest] || TEST_NEXT.phq9;
    if (!card || !nx) return;
    const st = STAGES[nx.stage - 1];
    const div = document.createElement("div");
    div.className = "test-next";
    div.innerHTML = '<span class="flow-k">Próximo passo sugerido · Etapa ' + st.n + '</span><div class="flow-links">' +
      '<button class="chip-link" data-go="entender:etapa' + st.n + '">Etapa ' + st.n + ' · ' + escapeHtml(st.title) + '</button>' +
      nx.links.map((l) => '<button class="chip-link chip-ex" data-go="' + l[0] + '">' + escapeHtml(l[1]) + '</button>').join("") + '</div>';
    card.appendChild(div);
    bindGoButtons(div);
  }

  let v8Bound = false;
  function bindV8() {
    if (v8Bound) return;
    v8Bound = true;
    document.querySelectorAll(".subview-switch [data-sub]").forEach((b) => {
      b.addEventListener("click", () => {
        const group = b.closest(".tab-panel").id.replace("tab-", "");
        showSubview(group, b.dataset.sub);
      });
    });
    const sel = document.getElementById("sceneSelect");
    if (sel) {
      sel.addEventListener("change", () => {
        stopDiagramPlayer();
        state.activeDiag = sel.value;
        saveState();
        renderDiagram();
      });
    }
    const stepScene = (delta) => {
      const i = SCENE_ORDER.indexOf(state.activeDiag);
      const next = SCENE_ORDER[(Math.max(0, i) + delta + SCENE_ORDER.length) % SCENE_ORDER.length];
      stopDiagramPlayer();
      state.activeDiag = next;
      saveState();
      renderDiagram();
    };
    const prev = document.getElementById("btnPrevScene");
    const next = document.getElementById("btnNextScene");
    if (prev) prev.addEventListener("click", () => stepScene(-1));
    if (next) next.addEventListener("click", () => stepScene(1));
    const topD = document.getElementById("btnTopDossier");
    if (topD) topD.addEventListener("click", downloadDossierFile);
    bindGoButtons(document);
    showSubview("medir", "testes");
    showSubview("rota", "plano");
  }

  /* ==================== v7: MATRIZ DE CONVERGÊNCIAS E DIVERGÊNCIAS ==================== */
  let matrixDim = "paralisia";
  function renderAuthorMatrix() {
    const wrap = document.getElementById("authorMatrix");
    const M = DATA && DATA.AUTHOR_MATRIX;
    if (!wrap || !M) return;
    const dims = M.dimensions.concat([{ id: "convergencias", label: "Onde convergem" }]);
    if (!dims.some((d) => d.id === matrixDim)) matrixDim = "paralisia";
    let body = "";
    if (matrixDim === "convergencias") {
      body = '<div class="matrix-grid matrix-grid-2">' +
        '<div class="matrix-card"><div class="matrix-src">NotebookLM</div><ul>' + M.convergences.nlm.map((t) => "<li>" + escapeHtml(t) + "</li>").join("") + "</ul></div>" +
        '<div class="matrix-card"><div class="matrix-src">ChatGPT</div><ul>' + M.convergences.gpt.map((t) => "<li>" + escapeHtml(t) + "</li>").join("") + "</ul></div>" +
        "</div>";
    } else {
      const dim = M.dimensions.find((d) => d.id === matrixDim);
      body = '<div class="matrix-grid">' + M.authors.map((a) => {
        const c = dim.cells[a.id] || {};
        return '<div class="matrix-card" style="border-top:3px solid ' + a.color + ';">' +
          '<div class="matrix-author" style="color:' + a.color + ';">' + escapeHtml(a.name) + "</div>" +
          '<div class="matrix-work">' + escapeHtml(a.work) + "</div>" +
          '<p><span class="matrix-src">NotebookLM</span> ' + escapeHtml(c.nlm || "") + "</p>" +
          '<p><span class="matrix-src">ChatGPT</span> ' + escapeHtml(c.gpt || "") + "</p>" +
          "</div>";
      }).join("") + "</div>";
    }
    wrap.innerHTML =
      '<div class="matrix-head"><h3 id="authorMatrixTitle">Matriz de Convergências e Divergências</h3>' +
      '<span class="badge badge-amber">' + escapeHtml(M.epistemicTag) + "</span></div>" +
      '<p class="matrix-note">' + escapeHtml(M.epistemicNote) + "</p>" +
      '<div class="matrix-dims" role="tablist" aria-label="Dimensão da comparação">' +
      dims.map((d) => '<button class="seg-btn ' + (d.id === matrixDim ? "active" : "") + '" role="tab" aria-selected="' + (d.id === matrixDim) + '" data-mdim="' + d.id + '">' + escapeHtml(d.label) + "</button>").join("") +
      "</div>" + body +
      '<details class="matrix-readings"><summary>Quatro leituras de um mesmo comportamento (ChatGPT): querer estudar e buscar distrações</summary><div class="matrix-grid">' +
      M.readings.map((r) => '<div class="matrix-card"><div class="matrix-author">' + escapeHtml(r.author) + '</div><p>' + escapeHtml(r.q) + "</p></div>").join("") +
      '</div><p class="matrix-note">São hipóteses interpretativas complementares, não explicações causais comprovadas.</p></details>';
    wrap.querySelectorAll("[data-mdim]").forEach((b) => {
      b.addEventListener("click", () => {
        matrixDim = b.dataset.mdim;
        renderAuthorMatrix();
      });
    });
  }

  function initRender() {
    applyTheme();
    renderFlowChain();
    bindV8();
    switchTab("entender");
    renderHeroKpis();
    renderPovStudio();
    renderDiagram();
    renderAuthorMatrix();
    renderDomains();
    renderCompoundChart();
    renderPhase();
    renderIfThenList();
    renderExercises();
    renderTests();
    renderTracker();
    renderScienceLibrary();
    loadSafetyFields();
  }

  document.addEventListener("DOMContentLoaded", () => {
    bindEvents();
    initRender();
    if (SYNC) {
      SYNC.init({
        getState: () => state,
        applyState: applySyncedState,
        showToast,
        closeMobileDrawer
      });
    }
  });
})();
