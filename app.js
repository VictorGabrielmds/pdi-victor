/* ==========================================================================
   app.js — Engine v12 do PDI Baseado em Evidências (90 Dias)
   Trilha guiada em 4 etapas na mesma tela + Meus registros + Consulta.
   Preserva STORAGE_KEY ("pdi_victor_v2_state") e schema Gist do sync.js.
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.PDI_DATA;
  const DIAGRAMS = window.PDI_DIAGRAMS;
  const EXERCISES = window.PDI_EXERCISES;
  const SYNC = window.PDI_SYNC;
  const STORAGE_KEY = "pdi_victor_v2_state";
  const ASSET_V = "12";

  const STEP_LABELS = ["1. Vídeo", "2. A verdade", "3. Por quê", "4. Praticar", "5. Fechar"];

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

  function formatDuration(sec) {
    if (!Number.isFinite(sec) || sec <= 0) return "";
    const total = Math.round(sec);
    const m = Math.floor(total / 60);
    const s = total % 60;
    return m + ":" + String(s).padStart(2, "0");
  }

  function defaultState() {
    return {
      theme: "dark",
      speechRate: 1,
      activeDiag: "memoria",
      selectedNode: {
        ciclo: "gatilho", urge: "pico", memoria: "gargalo", ia: "ativa",
        exposicao: "degrau1", crise: "tunel", psicanalise: "repeticao",
        humanismo: "condicoes", existencial: "liberdade", fundamentos: "angustia",
        abismo: "corredor", conformismo: "angustia", bifurcacao: "seguranca"
      },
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
          trigger: "surgir fissura ou tédio intenso à noite",
          action: "aciono 10 minutos de pausa e deixo o celular fora do quarto."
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
      activeExercise: "desabstracao_autossabotagem",
      exercises: {},
      truthAnswers: {},
      trail: {
        stage: 1,
        step: 1,
        inPlayer: false,
        completedSteps: {},
        completedStages: {},
        todayActionDone: {}
      }
    };
  }

  function mergeState(parsed) {
    const base = defaultState();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return base;
    const trailIn = parsed.trail && typeof parsed.trail === "object" ? parsed.trail : {};
    return Object.assign(base, parsed, {
      selectedNode: Object.assign(base.selectedNode, parsed.selectedNode || {}),
      draftAnswers: Object.assign(base.draftAnswers, parsed.draftAnswers || {}),
      safety: Object.assign(base.safety, parsed.safety || {}),
      exercises: Object.assign({}, base.exercises, parsed.exercises || {}),
      truthAnswers: Object.assign({}, base.truthAnswers, parsed.truthAnswers || {}),
      trail: Object.assign(base.trail, trailIn, {
        completedSteps: Object.assign({}, trailIn.completedSteps || {}),
        completedStages: Object.assign({}, trailIn.completedStages || {}),
        todayActionDone: Object.assign({}, trailIn.todayActionDone || {})
      })
    });
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      return mergeState(JSON.parse(raw));
    } catch (e) {
      return defaultState();
    }
  }

  let state = loadState();
  let selectedDate = todayIso();
  let activeTab = "trilha";
  let activeConsultaSub = "cenas";
  let activePovId = "etapa1";
  let matrixDim = "paralisia";
  let truthRevealMap = {}; // { stageN: countShown }

  // Shared audio player for narrated diagrams
  let activeAudio = null;
  let activeAudioStopCb = null;

  function stopDiagramAudio() {
    if (activeAudio) {
      try { activeAudio.pause(); } catch (e) {}
      activeAudio = null;
    }
    if (activeAudioStopCb) {
      const cb = activeAudioStopCb;
      activeAudioStopCb = null;
      cb();
    }
  }

  function saveState(opts) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      /* ignore quota */
    }
    if (SYNC && !(opts && opts.skipSync)) {
      SYNC.schedulePush(state);
    }
  }

  function applySyncedState(remoteState) {
    state = mergeState(remoteState);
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

  function applyTheme() {
    const theme = state.theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "light" ? "#f7f8fa" : "#0d1117");
  }

  /* ==================== GLOBAL NAVIGATION (3 ITEMS) ==================== */
  function switchTab(tab) {
    if (!["trilha", "registros", "consulta"].includes(tab)) tab = "trilha";
    stopDiagramAudio();
    activeTab = tab;
    document.querySelectorAll(".tab-panel").forEach((p) => {
      p.classList.toggle("active", p.id === "tab-" + tab);
    });
    document.querySelectorAll(".nav-btn[data-tab]").forEach((b) => {
      b.classList.toggle("active", b.dataset.tab === tab);
    });
    document.querySelectorAll(".mob-btn[data-mobtab]").forEach((b) => {
      b.classList.toggle("active", b.dataset.mobtab === tab);
    });
    if (tab === "trilha") renderTrailView();
    if (tab === "registros") renderRegistros();
    if (tab === "consulta") renderConsultaSub(activeConsultaSub);
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function renderConsultaSub(sub) {
    if (!["cenas", "exercicios", "testes", "plano", "biblioteca", "saude"].includes(sub)) sub = "cenas";
    stopDiagramAudio();
    activeConsultaSub = sub;
    document.querySelectorAll("#consultaSubnav [data-csub]").forEach((b) => {
      b.classList.toggle("active", b.dataset.csub === sub);
    });
    document.querySelectorAll(".csub-panel").forEach((p) => {
      p.classList.toggle("active", p.dataset.cpanel === sub);
    });
    if (sub === "cenas") {
      renderPovStudio();
      const mount = document.getElementById("consultaDiagramMount");
      if (mount) mountDiagramWidget(mount, state.activeDiag || "memoria");
    } else if (sub === "exercicios") {
      renderConsultaExercises();
    } else if (sub === "testes") {
      renderConsultaTests();
    } else if (sub === "plano") {
      renderPhase();
      renderIfThenList();
      renderDomains();
      renderCompoundChart();
    } else if (sub === "biblioteca") {
      renderScienceLibrary();
      renderAuthorMatrix();
    } else if (sub === "saude") {
      loadSafetyFields();
    }
  }

  /* ==================== DIA RUIM IN-PLACE SHEET ==================== */
  function openBadDaySheet() {
    const bd = document.getElementById("badDayBackdrop");
    const sh = document.getElementById("badDaySheet");
    const prev = document.getElementById("badDaySafetyPreview");
    if (prev) {
      const s = state.safety || {};
      if (s.signals || s.coping || s.contacts) {
        prev.innerHTML =
          "<strong>Seu Plano de Segurança salvo:</strong>" +
          (s.signals ? "<div>Sinais: " + escapeHtml(s.signals) + "</div>" : "") +
          (s.coping ? "<div>Contenção: " + escapeHtml(s.coping) + "</div>" : "") +
          (s.contacts ? "<div>Contatos: " + escapeHtml(s.contacts) + "</div>" : "");
      } else {
        prev.innerHTML = "Você ainda não preencheu seus contatos e sinais no Plano de Segurança.";
      }
    }
    if (bd) bd.hidden = false;
    if (sh) sh.hidden = false;
  }

  function closeBadDaySheet() {
    const bd = document.getElementById("badDayBackdrop");
    const sh = document.getElementById("badDaySheet");
    if (bd) bd.hidden = true;
    if (sh) sh.hidden = true;
  }

  /* ==================== VIDEO CHAPTERS & METADATA HELPER ==================== */
  function attachVideoMetadata(videoEl, durEl, chaptersEl, videoObj) {
    if (!videoEl) return;
    const updateDur = () => {
      if (durEl && Number.isFinite(videoEl.duration) && videoEl.duration > 0) {
        durEl.textContent = "Duração: " + formatDuration(videoEl.duration);
      }
    };
    videoEl.addEventListener("loadedmetadata", updateDur);
    if (videoEl.readyState >= 1) updateDur();

    if (chaptersEl) {
      const chs = Array.isArray(videoObj && videoObj.chapters) ? videoObj.chapters : [];
      if (chs.length > 0) {
        chaptersEl.hidden = false;
        chaptersEl.innerHTML = chs.map((c) =>
          '<button type="button" class="chapter-btn" data-seek="' + Number(c.t || 0) + '">' +
          '<span class="chapter-time">' + escapeHtml(formatDuration(Number(c.t || 0)) || "0:00") + '</span>' +
          '<span>' + escapeHtml(c.label || "") + '</span></button>'
        ).join("");
        chaptersEl.querySelectorAll("[data-seek]").forEach((btn) => {
          btn.addEventListener("click", () => {
            videoEl.currentTime = Number(btn.dataset.seek) || 0;
            videoEl.play().catch(() => {});
          });
        });
      } else {
        chaptersEl.hidden = true;
        chaptersEl.innerHTML = "";
      }
    }
  }

  /* ==================== TRILHA HOME & STAGE PLAYER ==================== */
  function countStageDoneSteps(stageN) {
    let c = 0;
    for (let s = 1; s <= 5; s++) {
      if (state.trail.completedSteps[stageN + "-" + s]) c++;
    }
    return c;
  }

  function renderTrailView() {
    const homeEl = document.getElementById("trailHome");
    const playerEl = document.getElementById("stagePlayer");
    if (!homeEl || !playerEl) return;

    if (state.trail.inPlayer) {
      homeEl.hidden = true;
      playerEl.hidden = false;
      renderStagePlayer();
    } else {
      playerEl.hidden = true;
      homeEl.hidden = false;
      renderTrailHome();
    }
  }

  function renderTrailHome() {
    const stages = DATA.TRAIL_STAGES || [];
    const curStageNum = Math.min(4, Math.max(1, Number(state.trail.stage) || 1));
    const curStepNum = Math.min(5, Math.max(1, Number(state.trail.step) || 1));
    const curStage = stages.find((s) => s.n === curStageNum) || stages[0];

    const doneStagesCount = stages.filter((s) => state.trail.completedStages[s.n]).length;
    const totalStepsDone = Object.keys(state.trail.completedSteps || {}).filter((k) => state.trail.completedSteps[k]).length;
    const pct = Math.min(100, Math.round((totalStepsDone / (stages.length * 5)) * 100));

    const resumeEl = document.getElementById("trailResumeCard");
    if (resumeEl && curStage) {
      const hasStarted = totalStepsDone > 0 || curStageNum > 1 || curStepNum > 1;
      const allDone = doneStagesCount === stages.length;
      const ctaText = allDone
        ? "Revisar trilha · Etapa 1 →"
        : hasStarted
          ? "Continuar · Etapa " + curStage.n + " →"
          : "Começar Etapa 1 →";
      const subText = allDone
        ? "Todas as 4 etapas concluídas. Você pode revisar qualquer etapa ou abrir seus registros."
        : "Passo " + curStepNum + " de 5 · " + STEP_LABELS[curStepNum - 1].replace(/^[0-9]+\.\s*/, "");

      resumeEl.innerHTML =
        '<div class="resume-meta">' +
          '<div>' +
            '<div class="eyebrow">' + (allDone ? "Trilha concluída" : (hasStarted ? "De onde você parou" : "Próximo passo")) + '</div>' +
            '<div class="resume-title">Etapa ' + curStage.n + ' — ' + escapeHtml(curStage.title) + '</div>' +
            '<div class="resume-sub">' + escapeHtml(subText) + '</div>' +
          '</div>' +
          '<span class="player-progress-label">' + doneStagesCount + '/4 etapas</span>' +
        '</div>' +
        '<div class="progress-track"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
        '<div class="resume-actions">' +
          '<button type="button" class="btn btn-primary" id="btnTrailResume">' + escapeHtml(ctaText) + '</button>' +
          '<span class="muted">' + pct + '% da trilha</span>' +
        '</div>';

      const btn = document.getElementById("btnTrailResume");
      if (btn) {
        btn.addEventListener("click", () => {
          if (allDone) {
            openStage(1, 1);
          } else {
            openStage(curStageNum, curStepNum);
          }
        });
      }
    }

    const pathEl = document.getElementById("trailPath");
    if (pathEl) {
      pathEl.innerHTML = stages.map((st) => {
        const isDone = Boolean(state.trail.completedStages[st.n]);
        const isCur = !isDone && st.n === curStageNum;
        const doneSteps = countStageDoneSteps(st.n);
        const statusText = isDone ? "Concluída" : (doneSteps > 0 ? doneSteps + "/5 passos" : "5 passos");
        const cls = "trail-item" + (isDone ? " is-done" : (isCur ? " is-current" : ""));
        return (
          '<li class="' + cls + '">' +
            '<button type="button" class="trail-item-btn" data-open-stage="' + st.n + '">' +
              '<span class="trail-num" aria-hidden="true">' + (isDone ? "✓" : st.n) + '</span>' +
              '<div>' +
                '<div class="trail-item-title">' + escapeHtml(st.title) + '</div>' +
                '<div class="trail-item-sub">' + escapeHtml(st.subtitle) + '</div>' +
              '</div>' +
              '<span class="trail-item-status">' + escapeHtml(statusText) + '</span>' +
            '</button>' +
          '</li>'
        );
      }).join("");

      pathEl.querySelectorAll("[data-open-stage]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const n = Number(btn.dataset.openStage) || 1;
          const targetStep = (n === state.trail.stage && !state.trail.completedStages[n]) ? (state.trail.step || 1) : 1;
          openStage(n, targetStep);
        });
      });
    }
  }

  function openStage(stageN, stepN) {
    stopDiagramAudio();
    state.trail.stage = Math.min(4, Math.max(1, Number(stageN) || 1));
    state.trail.step = Math.min(5, Math.max(1, Number(stepN) || 1));
    state.trail.inPlayer = true;
    saveState();
    renderTrailView();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function exitStageToHome() {
    stopDiagramAudio();
    state.trail.inPlayer = false;
    saveState();
    renderTrailView();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function renderStagePlayer() {
    const stages = DATA.TRAIL_STAGES || [];
    const stageN = Math.min(4, Math.max(1, Number(state.trail.stage) || 1));
    const stepN = Math.min(5, Math.max(1, Number(state.trail.step) || 1));
    const stage = stages.find((s) => s.n === stageN) || stages[0];
    if (!stage) return;

    const progText = document.getElementById("stageProgressText");
    const progFill = document.getElementById("stageProgressFill");
    const dotsEl = document.getElementById("stageStepDots");
    const contentEl = document.getElementById("stageStepContent");
    const prevBtn = document.getElementById("btnStagePrev");
    const nextBtn = document.getElementById("btnStageNext");

    if (progText) progText.textContent = "Etapa " + stage.n + " · passo " + stepN + " de 5";
    if (progFill) progFill.style.width = String(stepN * 20) + "%";

    if (dotsEl) {
      dotsEl.innerHTML = STEP_LABELS.map((lbl, idx) => {
        const sNum = idx + 1;
        const isActive = sNum === stepN;
        const isDone = Boolean(state.trail.completedSteps[stage.n + "-" + sNum]);
        return '<button type="button" class="step-dot' + (isActive ? " active" : "") + (isDone ? " done" : "") + '" role="tab" aria-selected="' + isActive + '" data-jump-step="' + sNum + '">' + escapeHtml(lbl) + '</button>';
      }).join("");
      dotsEl.querySelectorAll("[data-jump-step]").forEach((b) => {
        b.addEventListener("click", () => {
          openStage(stage.n, Number(b.dataset.jumpStep));
        });
      });
    }

    if (prevBtn) {
      prevBtn.textContent = stepN === 1 ? "← Trilha" : "← Voltar";
    }
    if (nextBtn) {
      nextBtn.textContent = stepN < 5 ? "Continuar →" : (stage.close.nextLabel + " →");
    }

    if (!contentEl) return;
    if (stepN === 1) renderStepVideo(contentEl, stage);
    else if (stepN === 2) renderStepTruth(contentEl, stage);
    else if (stepN === 3) renderStepWhy(contentEl, stage);
    else if (stepN === 4) renderStepPractice(contentEl, stage);
    else if (stepN === 5) renderStepClose(contentEl, stage);
  }

  function renderStepVideo(container, stage) {
    const vid = (DATA.POV_VIDEOS || []).find((v) => v.id === stage.videoId) || (DATA.POV_VIDEOS || [])[0];
    container.innerHTML =
      '<div class="step-head">' +
        '<p class="eyebrow">Etapa ' + stage.n + ' · O que acontece</p>' +
        '<h2>' + escapeHtml(stage.title) + '</h2>' +
        '<p class="muted">' + escapeHtml(stage.subtitle) + '</p>' +
      '</div>' +
      '<div class="video-frame">' +
        '<video id="stageVideoPlayer" controls playsinline preload="metadata" poster="' + escapeHtml(vid.poster) + '">' +
          '<source src="' + escapeHtml(vid.src) + '" type="video/mp4" />' +
        '</video>' +
      '</div>' +
      '<div class="video-meta-row">' +
        '<span>' + escapeHtml(stage.videoContext) + '</span>' +
        '<span class="mono-dur" id="stageVideoDuration"></span>' +
      '</div>' +
      (vid.epistemicTag ? '<div class="epistemic-note">' + escapeHtml(vid.epistemicTag) + '</div>' : '') +
      '<div id="stageVideoChapters" class="chapter-list" hidden></div>';

    attachVideoMetadata(
      document.getElementById("stageVideoPlayer"),
      document.getElementById("stageVideoDuration"),
      document.getElementById("stageVideoChapters"),
      vid
    );
  }

  function renderStepTruth(container, stage) {
    const lines = stage.truth.lines || [];
    const shown = Math.min(lines.length, Math.max(1, truthRevealMap[stage.n] || 1));
    truthRevealMap[stage.n] = shown;
    const savedList = Array.isArray(state.truthAnswers[stage.n]) ? state.truthAnswers[stage.n] : [];
    const latestSaved = savedList.length ? savedList[savedList.length - 1] : null;

    let linesHtml = "";
    for (let i = 0; i < shown; i++) {
      const item = lines[i];
      const isLatest = i === shown - 1;
      linesHtml +=
        '<div class="truth-line' + (isLatest ? " is-latest" : "") + '">' +
          '<div class="truth-label">' + escapeHtml(item.label) + '</div>' +
          '<p class="truth-text">' + escapeHtml(item.text) + '</p>' +
        '</div>';
    }

    const revealBarHtml = shown < lines.length
      ? '<div class="truth-reveal-bar">' +
          '<button type="button" class="btn" id="btnNextTruthLine">Próxima linha (' + (shown + 1) + '/' + lines.length + ')</button>' +
          '<button type="button" class="text-link" id="btnRevealAllTruth">Mostrar todas</button>' +
        '</div>'
      : '';

    container.innerHTML =
      '<div class="step-head">' +
        '<p class="eyebrow">Etapa ' + stage.n + ' · A verdade</p>' +
        '<h2>Sem suavizar os fatos</h2>' +
        '<p class="muted">' + escapeHtml(stage.truth.intro) + '</p>' +
      '</div>' +
      '<div class="truth-list">' + linesHtml + '</div>' +
      revealBarHtml +
      '<div class="truth-question-box">' +
        '<div class="eyebrow">Sua resposta por escrito</div>' +
        '<p class="truth-question-text">' + escapeHtml(stage.truth.question) + '</p>' +
        '<textarea id="truthAnswerInput" rows="3" placeholder="' + escapeHtml(stage.truth.placeholder) + '">' + escapeHtml(latestSaved ? latestSaved.text : "") + '</textarea>' +
        '<div class="row-actions" style="margin-top:0.75rem;">' +
          '<button type="button" class="btn" id="btnSaveTruthAnswer">Salvar resposta</button>' +
          '<span class="saved-note" id="truthSavedNote">' + (latestSaved ? "Salvo em " + escapeHtml(latestSaved.date) : "") + '</span>' +
        '</div>' +
      '</div>';

    const nextLineBtn = document.getElementById("btnNextTruthLine");
    if (nextLineBtn) {
      nextLineBtn.addEventListener("click", () => {
        truthRevealMap[stage.n] = shown + 1;
        renderStepTruth(container, stage);
      });
    }
    const allBtn = document.getElementById("btnRevealAllTruth");
    if (allBtn) {
      allBtn.addEventListener("click", () => {
        truthRevealMap[stage.n] = lines.length;
        renderStepTruth(container, stage);
      });
    }
    const saveBtn = document.getElementById("btnSaveTruthAnswer");
    if (saveBtn) {
      saveBtn.addEventListener("click", () => {
        const input = document.getElementById("truthAnswerInput");
        const val = input ? input.value.trim() : "";
        if (!val) {
          showToast("Escreva sua resposta antes de salvar.");
          return;
        }
        if (!Array.isArray(state.truthAnswers[stage.n])) state.truthAnswers[stage.n] = [];
        state.truthAnswers[stage.n].push({ date: todayIso(), text: val });
        saveState();
        const noteEl = document.getElementById("truthSavedNote");
        if (noteEl) noteEl.textContent = "Salvo em " + todayIso() + " (" + state.truthAnswers[stage.n].length + " registro(s))";
        showToast("Resposta salva.");
      });
    }
  }

  function renderStepWhy(container, stage) {
    const why = stage.why;
    const ideasHtml = (why.ideas || []).map((id) =>
      '<div class="idea-item"><strong>' + escapeHtml(id.title) + '</strong><p>' + escapeHtml(id.text) + '</p></div>'
    ).join("");

    const artItems = (why.articleIdx || []).map((i) => DATA.ARTICLES[i]).filter(Boolean);
    const bookItems = (why.bookIdx || []).map((i) => DATA.BOOKS[i]).filter(Boolean);
    const sourcesHtml = []
      .concat(artItems.map((a) => '<li><strong>' + escapeHtml(a.authors) + ' (' + a.year + ').</strong> ' + escapeHtml(a.title) + ' — ' + escapeHtml(a.venue) + '</li>'))
      .concat(bookItems.map((b) => '<li><strong>' + escapeHtml(b.authors) + ' (' + b.year + ').</strong> ' + escapeHtml(b.title) + ' — ' + escapeHtml(b.evidencia || b.venue) + '</li>'))
      .join("");

    container.innerHTML =
      '<div class="step-head">' +
        '<p class="eyebrow">Etapa ' + stage.n + ' · Por que acontece</p>' +
        '<h2>O mecanismo em 3 pontos</h2>' +
        '<p class="muted">' + escapeHtml(why.intro) + '</p>' +
        (why.epistemicTag ? '<div class="epistemic-note">' + escapeHtml(why.epistemicTag) + '</div>' : '') +
      '</div>' +
      '<div class="idea-list">' + ideasHtml + '</div>' +
      '<div id="stageDiagramMount"></div>' +
      '<details class="inline-details">' +
        '<summary>Fontes desta etapa (' + (artItems.length + bookItems.length) + ' referências)</summary>' +
        '<ul class="source-list">' + sourcesHtml + '</ul>' +
      '</details>';

    const diagMount = document.getElementById("stageDiagramMount");
    if (diagMount) mountDiagramWidget(diagMount, why.diagramId);
  }

  function renderStepPractice(container, stage) {
    const def = EXERCISES.getById(stage.practice.exerciseId);
    container.innerHTML =
      '<div class="step-head">' +
        '<p class="eyebrow">Etapa ' + stage.n + ' · Praticar aqui</p>' +
        '<h2>' + escapeHtml(def ? def.title.replace(/^[0-9]+\.\s*/, "") : "Prática") + '</h2>' +
        '<p class="muted">' + escapeHtml(stage.practice.intro) + '</p>' +
      '</div>' +
      '<div id="stageExerciseMount"></div>';

    const exMount = document.getElementById("stageExerciseMount");
    if (exMount && def) {
      mountExerciseWidget(exMount, def.id, { inline: true });
    }
  }

  function renderStepClose(container, stage) {
    const cl = stage.close;
    const isChecked = state.trail.todayActionDone[stage.n] === todayIso();

    container.innerHTML =
      '<div class="step-head">' +
        '<p class="eyebrow">Etapa ' + stage.n + ' · Fechamento</p>' +
        '<h2>Um passo concreto para hoje</h2>' +
        '<p class="muted">Sem prometer uma semana perfeita. Só uma ação verificável hoje.</p>' +
      '</div>' +
      '<div class="action-box">' +
        '<div class="eyebrow">' + escapeHtml(cl.actionTitle) + '</div>' +
        '<p>' + escapeHtml(cl.actionText) + '</p>' +
        '<label class="action-check-label">' +
          '<input type="checkbox" id="stageTodayActionCheck"' + (isChecked ? " checked" : "") + ' />' +
          '<span>Compromisso de hoje registrado</span>' +
        '</label>' +
      '</div>' +
      '<details class="inline-details" id="stageCloseTestDetails">' +
        '<summary>' + escapeHtml(cl.testPrompt) + '</summary>' +
        '<div id="stageInlineTestMount" style="margin-top:1rem;"></div>' +
      '</details>';

    const chk = document.getElementById("stageTodayActionCheck");
    if (chk) {
      chk.addEventListener("change", () => {
        if (chk.checked) {
          state.trail.todayActionDone[stage.n] = todayIso();
          showToast("Ação de hoje marcada.");
        } else {
          delete state.trail.todayActionDone[stage.n];
        }
        saveState();
      });
    }

    const det = document.getElementById("stageCloseTestDetails");
    if (det && cl.testId) {
      det.addEventListener("toggle", () => {
        if (det.open) {
          const m = document.getElementById("stageInlineTestMount");
          if (m && !m.dataset.loaded) {
            m.dataset.loaded = "1";
            mountTestWidget(m, cl.testId);
          }
        }
      });
    }
  }

  function handleStagePrev() {
    const stageN = Number(state.trail.stage) || 1;
    const stepN = Number(state.trail.step) || 1;
    if (stepN <= 1) {
      exitStageToHome();
    } else {
      openStage(stageN, stepN - 1);
    }
  }

  function handleStageNext() {
    const stageN = Number(state.trail.stage) || 1;
    const stepN = Number(state.trail.step) || 1;

    // Auto-save truth answer if user typed something on step 2 without clicking "Salvar resposta"
    if (stepN === 2) {
      const inp = document.getElementById("truthAnswerInput");
      if (inp && inp.value.trim()) {
        const list = Array.isArray(state.truthAnswers[stageN]) ? state.truthAnswers[stageN] : [];
        const last = list.length ? list[list.length - 1] : null;
        if (!last || last.text !== inp.value.trim()) {
          list.push({ date: todayIso(), text: inp.value.trim() });
          state.truthAnswers[stageN] = list;
        }
      }
    }

    state.trail.completedSteps[stageN + "-" + stepN] = true;

    if (stepN < 5) {
      openStage(stageN, stepN + 1);
    } else {
      state.trail.completedStages[stageN] = true;
      if (stageN < 4) {
        saveState();
        showToast("Etapa " + stageN + " concluída. Seguindo para a Etapa " + (stageN + 1) + ".");
        openStage(stageN + 1, 1);
      } else {
        state.trail.inPlayer = false;
        saveState();
        showToast("Trilha das 4 etapas concluída.");
        switchTab("registros");
      }
    }
  }

  /* ==================== REUSABLE DIAGRAM WIDGET (SVG + 53 MP3s) ==================== */
  function mountDiagramWidget(container, diagId) {
    stopDiagramAudio();
    const diag = DIAGRAMS[diagId] || DIAGRAMS.memoria;
    if (!diag) return;

    let playing = false;
    let stepIdx = 0;
    let selectedNodeId = state.selectedNode[diag.id] || diag.defaultNode;

    function render() {
      const tl = diag.timeline || [];
      const curStep = tl[stepIdx] || tl[0];
      const node = (diag.nodes && diag.nodes[selectedNodeId]) || Object.values(diag.nodes || {})[0];
      const svgHtml = diag.renderSvg(selectedNodeId, playing);

      container.innerHTML =
        '<div class="diagram-widget">' +
          '<div class="diagram-head">' +
            '<div>' +
              '<h3>' + escapeHtml(diag.title) + '</h3>' +
              (diag.epistemicTag ? '<span class="epistemic-note">' + escapeHtml(diag.epistemicTag) + '</span>' : '') +
            '</div>' +
            '<span class="player-progress-label">' + (stepIdx + 1) + '/' + tl.length + '</span>' +
          '</div>' +
          '<div class="diagram-svg-wrap">' + svgHtml + '</div>' +
          '<div class="diagram-controls">' +
            '<button type="button" class="btn btn-sm" data-dact="play">' + (playing ? "Pausar narração" : "Ouvir cena") + '</button>' +
            '<button type="button" class="btn btn-sm btn-ghost" data-dact="prev">← Passo</button>' +
            '<button type="button" class="btn btn-sm btn-ghost" data-dact="next">Passo →</button>' +
          '</div>' +
          (curStep ? '<p class="diagram-caption">' + escapeHtml(curStep.caption) + '</p>' : '') +
          (node ? (
            '<div class="diagram-detail">' +
              '<h4>' + escapeHtml(node.title) + '</h4>' +
              '<p class="muted">' + escapeHtml(node.mechanism) + '</p>' +
              (node.evidence ? '<p class="muted" style="font-size:0.86rem;">Fonte: ' + escapeHtml(node.evidence) + '</p>' : '') +
            '</div>'
          ) : '') +
        '</div>';

      container.querySelectorAll("[data-node]").forEach((g) => {
        g.addEventListener("click", () => {
          selectedNodeId = g.getAttribute("data-node");
          state.selectedNode[diag.id] = selectedNodeId;
          const matchIdx = tl.findIndex((t) => t.nodeId === selectedNodeId);
          if (matchIdx >= 0) stepIdx = matchIdx;
          saveState();
          render();
        });
      });

      const playBtn = container.querySelector('[data-dact="play"]');
      const prevBtn = container.querySelector('[data-dact="prev"]');
      const nextBtn = container.querySelector('[data-dact="next"]');

      if (playBtn) {
        playBtn.addEventListener("click", () => {
          if (playing) {
            stopDiagramAudio();
            playing = false;
            render();
          } else {
            playing = true;
            playStep(stepIdx);
          }
        });
      }
      if (prevBtn) {
        prevBtn.addEventListener("click", () => {
          stopDiagramAudio();
          playing = false;
          stepIdx = (stepIdx - 1 + tl.length) % tl.length;
          selectedNodeId = tl[stepIdx].nodeId;
          render();
        });
      }
      if (nextBtn) {
        nextBtn.addEventListener("click", () => {
          stopDiagramAudio();
          playing = false;
          stepIdx = (stepIdx + 1) % tl.length;
          selectedNodeId = tl[stepIdx].nodeId;
          render();
        });
      }
    }

    function playStep(idx) {
      const tl = diag.timeline || [];
      if (idx >= tl.length) {
        playing = false;
        render();
        return;
      }
      stepIdx = idx;
      selectedNodeId = tl[idx].nodeId;
      render();
      const audio = new Audio("audio/" + diag.id + "-" + idx + ".mp3?v=" + ASSET_V);
      activeAudio = audio;
      activeAudioStopCb = () => { playing = false; };
      audio.onended = () => {
        if (playing) playStep(idx + 1);
      };
      audio.onerror = () => {
        playing = false;
        render();
      };
      audio.play().catch(() => {
        playing = false;
        render();
      });
    }

    render();
  }

  /* ==================== REUSABLE EXERCISE WIDGET ==================== */
  function mountExerciseWidget(container, exId, opts) {
    const def = EXERCISES.getById(exId) || EXERCISES.DEFINITIONS[0];
    if (!def) return;
    const inline = Boolean(opts && opts.inline);

    function render() {
      const entries = Array.isArray(state.exercises[def.id]) ? state.exercises[def.id] : [];
      const fieldsHtml = def.fields.map((f) => {
        const fid = "exf-" + def.id + "-" + f.key + (inline ? "-inl" : "");
        const ctrl = f.type === "textarea"
          ? '<textarea id="' + fid + '" data-exkey="' + escapeHtml(f.key) + '" rows="2" placeholder="' + escapeHtml(f.placeholder || "") + '"></textarea>'
          : '<input type="text" id="' + fid + '" data-exkey="' + escapeHtml(f.key) + '" placeholder="' + escapeHtml(f.placeholder || "") + '" />';
        return '<div><label for="' + fid + '">' + escapeHtml(f.label) + '</label>' + ctrl + '</div>';
      }).join("");

      const entriesHtml = inline && entries.length
        ? '<div class="ex-entry-list">' +
            '<div class="eyebrow">Registros salvos (' + entries.length + ')</div>' +
            entries.slice(-3).reverse().map((ent) => {
              const vals = def.fields.map((f) => {
                const v = ent.values && ent.values[f.key];
                return v ? '<div><strong>' + escapeHtml(f.label.replace(/:$/, "")) + ':</strong> ' + escapeHtml(v) + '</div>' : '';
              }).join("");
              return '<div class="ex-entry-item"><div class="ex-entry-date">' + escapeHtml(ent.date || "—") + '</div>' + vals + '</div>';
            }).join("") +
          '</div>'
        : '';

      container.innerHTML =
        (!inline ? '<div class="eyebrow">' + escapeHtml(def.citation || "") + '</div><h3>' + escapeHtml(def.title) + '</h3><p class="muted" style="margin:0.4rem 0 1rem;">' + escapeHtml(def.intro) + '</p>' : '') +
        '<form class="ex-form-stack" data-exform="' + escapeHtml(def.id) + '">' +
          fieldsHtml +
          '<div class="row-actions">' +
            '<button type="submit" class="btn ' + (inline ? "" : "btn-primary") + '">Salvar registro</button>' +
            '<span class="saved-note" data-exstatus></span>' +
          '</div>' +
        '</form>' +
        entriesHtml;

      const form = container.querySelector("form[data-exform]");
      if (form) {
        form.addEventListener("submit", (e) => {
          e.preventDefault();
          const values = {};
          let hasAny = false;
          form.querySelectorAll("[data-exkey]").forEach((el) => {
            const v = el.value.trim();
            values[el.dataset.exkey] = v;
            if (v) hasAny = true;
          });
          if (!hasAny) {
            showToast("Preencha ao menos um campo antes de salvar.");
            return;
          }
          if (!Array.isArray(state.exercises[def.id])) state.exercises[def.id] = [];
          state.exercises[def.id].push({ date: todayIso(), values });
          saveState();
          showToast("Exercício salvo.");
          if (opts && typeof opts.onSaved === "function") opts.onSaved();
          render();
        });
      }
    }

    render();
  }

  /* ==================== REUSABLE TEST WIDGET (WITH PHQ-9 ITEM 9 ALERT) ==================== */
  function mountTestWidget(container, testId, onSaved) {
    const test = DATA.TESTS[testId];
    if (!test) return;
    if (!Array.isArray(state.draftAnswers[testId]) || state.draftAnswers[testId].length !== test.questions.length) {
      state.draftAnswers[testId] = new Array(test.questions.length).fill(null);
    }

    let lastResult = null;

    function render() {
      const draft = state.draftAnswers[testId];
      const qHtml = test.questions.map((q, idx) => {
        const optsHtml = test.options.map((o) => {
          const sel = draft[idx] === o.value;
          return '<button type="button" class="test-opt' + (sel ? " selected" : "") + '" data-tq="' + idx + '" data-tv="' + o.value + '">' + escapeHtml(o.label) + '</button>';
        }).join("");
        return '<div class="test-item"><div class="test-q">' + (idx + 1) + '. ' + escapeHtml(q) + '</div><div class="test-opts">' + optsHtml + '</div></div>';
      }).join("");

      const resHtml = lastResult
        ? '<div class="test-result-box">' +
            '<div><strong>Pontuação: ' + escapeHtml(lastResult.total) + '</strong> — ' + escapeHtml(lastResult.band) + '</div>' +
            '<p class="muted" style="margin-top:0.4rem;">' + escapeHtml(lastResult.advice || "") + '</p>' +
            (lastResult.item9Alert
              ? '<div class="safety-alert"><strong>Atenção de segurança (Item 9 do PHQ-9):</strong> Você marcou pensamentos de se ferir ou de morte. Não fique sozinho com isso agora — ligue <strong>CVV 188</strong> (24h, gratuito), acione o <strong>SAMU 192</strong> em risco imediato e avise seu psiquiatra.</div>'
              : '') +
          '</div>'
        : '';

      container.innerHTML =
        '<h3>' + escapeHtml(test.name) + '</h3>' +
        '<p class="muted" style="margin:0.35rem 0 1rem;">' + escapeHtml(test.disclaimer || "") + '</p>' +
        qHtml +
        '<div class="row-actions" style="margin-top:1.1rem;">' +
          '<button type="button" class="btn btn-primary" data-tact="score">Calcular e salvar</button>' +
          '<button type="button" class="btn btn-ghost" data-tact="clear">Limpar</button>' +
        '</div>' +
        resHtml;

      container.querySelectorAll("[data-tq]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const qi = Number(btn.dataset.tq);
          const qv = Number(btn.dataset.tv);
          state.draftAnswers[testId][qi] = qv;
          saveState();
          render();
        });
      });

      const scoreBtn = container.querySelector('[data-tact="score"]');
      if (scoreBtn) {
        scoreBtn.addEventListener("click", () => {
          if (draft.some((v) => v === null || v === undefined)) {
            showToast("Responda todas as perguntas antes de calcular.");
            return;
          }
          const res = test.interpret(draft);
          lastResult = res;
          const extra = testId === "phq9" ? { item9: draft[8] } : {};
          state.testHistory.push({
            date: todayIso(),
            testId: testId,
            total: res.total,
            band: res.band,
            extra: extra
          });
          saveState();
          showToast("Resultado salvo no histórico.");
          if (typeof onSaved === "function") onSaved();
          render();
        });
      }

      const clearBtn = container.querySelector('[data-tact="clear"]');
      if (clearBtn) {
        clearBtn.addEventListener("click", () => {
          state.draftAnswers[testId] = new Array(test.questions.length).fill(null);
          lastResult = null;
          saveState();
          render();
        });
      }
    }

    render();
  }

  /* ==================== TAB 2: MEUS REGISTROS ==================== */
  function renderRegistros() {
    renderTracker();
    renderTruthRecords();
    renderExerciseRecordsSummary();
    renderTestHistoryInto(document.getElementById("recordsTestHistory"));
  }

  function renderTracker() {
    const dateInput = document.getElementById("trackerDate");
    if (dateInput) dateInput.value = selectedDate;
    const rec = state.tracker[selectedDate] || { habits: {}, note: "" };
    const grid = document.getElementById("trackerGrid");
    const statsEl = document.getElementById("trackerStats");
    const noteEl = document.getElementById("trackerNote");

    if (noteEl) noteEl.value = rec.note || "";

    const states = [
      { id: "", label: "—" },
      { id: "min", label: "Mínimo" },
      { id: "target", label: "Alvo" },
      { id: "pausa", label: "Dia ruim" }
    ];

    if (grid) {
      grid.innerHTML = DATA.TRACKER_HABITS.map((h) => {
        const cur = (rec.habits && rec.habits[h.id]) || "";
        const btns = states.map((st) =>
          '<button type="button" class="seg-btn' + (cur === st.id ? " active" : "") + '" data-hid="' + h.id + '" data-hval="' + st.id + '">' + st.label + '</button>'
        ).join("");
        return (
          '<div class="tracker-row">' +
            '<div>' +
              '<div class="tracker-label">' + escapeHtml(h.name) + '</div>' +
              '<div class="tracker-desc">' + escapeHtml(h.minDesc) + '</div>' +
            '</div>' +
            '<div class="row-actions">' + btns + '</div>' +
          '</div>'
        );
      }).join("");

      grid.querySelectorAll("[data-hid]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (!state.tracker[selectedDate]) state.tracker[selectedDate] = { habits: {}, note: "" };
          state.tracker[selectedDate].habits[btn.dataset.hid] = btn.dataset.hval;
          saveState();
          renderTracker();
        });
      });
    }

    if (statsEl) {
      const doneCount = DATA.TRACKER_HABITS.filter((h) => {
        const v = rec.habits && rec.habits[h.id];
        return v === "min" || v === "target" || v === "pausa";
      }).length;
      const totalDays = Object.keys(state.tracker || {}).length;
      statsEl.textContent = "Em " + selectedDate + ": " + doneCount + "/" + DATA.TRACKER_HABITS.length + " protocolos · " + totalDays + " dia(s) com registro.";
    }
  }

  function renderTruthRecords() {
    const el = document.getElementById("truthRecordsCard");
    if (!el) return;
    const stages = DATA.TRAIL_STAGES || [];
    const blocks = [];
    for (const st of stages) {
      const list = Array.isArray(state.truthAnswers[st.n]) ? state.truthAnswers[st.n] : [];
      if (!list.length) continue;
      blocks.push(
        '<div class="ex-entry-item">' +
          '<div class="eyebrow">Etapa ' + st.n + ' · ' + escapeHtml(st.title) + '</div>' +
          list.slice().reverse().map((it) =>
            '<div style="margin-top:0.35rem;"><span class="ex-entry-date">' + escapeHtml(it.date) + '</span> — ' + escapeHtml(it.text) + '</div>'
          ).join("") +
        '</div>'
      );
    }
    el.innerHTML =
      '<h3>Respostas de “A verdade”</h3>' +
      (blocks.length ? blocks.join("") : '<p class="muted" style="margin-top:0.5rem;">Nenhuma resposta registrada ainda. Elas aparecem aqui conforme você avança pela Trilha.</p>');
  }

  function renderExerciseRecordsSummary() {
    const el = document.getElementById("exerciseRecordsCard");
    if (!el) return;
    const total = EXERCISES.countAllEntries(state.exercises);
    const items = [];
    for (const def of EXERCISES.DEFINITIONS) {
      const list = Array.isArray(state.exercises[def.id]) ? state.exercises[def.id] : [];
      if (!list.length) continue;
      const last = list[list.length - 1];
      items.push(
        '<div class="ex-entry-item">' +
          '<strong>' + escapeHtml(def.title) + '</strong> <span class="muted">(' + list.length + ' registro(s) · último em ' + escapeHtml(last.date || "—") + ')</span>' +
        '</div>'
      );
    }
    el.innerHTML =
      '<div class="block-head"><h3>Exercícios preenchidos (' + total + ')</h3><button type="button" class="text-link" id="btnRecordsOpenEx">Abrir todos em Consulta</button></div>' +
      (items.length ? items.join("") : '<p class="muted">Nenhum exercício salvo ainda.</p>');

    const openBtn = document.getElementById("btnRecordsOpenEx");
    if (openBtn) {
      openBtn.addEventListener("click", () => {
        activeConsultaSub = "exercicios";
        switchTab("consulta");
      });
    }
  }

  function renderTestHistoryInto(el) {
    if (!el) return;
    const hist = Array.isArray(state.testHistory) ? state.testHistory : [];
    if (!hist.length) {
      el.innerHTML = '<h3>Histórico de rastreios</h3><p class="muted" style="margin-top:0.5rem;">Nenhum rastreio salvo ainda.</p>';
      return;
    }
    el.innerHTML =
      '<h3>Histórico de rastreios (' + hist.length + ')</h3>' +
      hist.slice().reverse().map((h) => {
        const t = DATA.TESTS[h.testId];
        const alertTag = (h.testId === "phq9" && h.extra && h.extra.item9 > 0) ? ' · <strong style="color:var(--danger)">Item 9 positivo</strong>' : "";
        return '<div class="ex-entry-item"><span class="ex-entry-date">' + escapeHtml(h.date) + '</span> · <strong>' + escapeHtml(t ? t.name : h.testId) + '</strong>: ' + escapeHtml(h.total) + ' (' + escapeHtml(h.band) + ')' + alertTag + '</div>';
      }).join("");
  }

  /* ==================== TAB 3: CONSULTA ==================== */
  function renderPovStudio() {
    const videos = DATA.POV_VIDEOS || [];
    const v = videos.find((x) => x.id === activePovId) || videos[0];
    if (!v) return;
    const titleEl = document.getElementById("povVideoTitle");
    const badgeEl = document.getElementById("povEpistemicBadge");
    const videoEl = document.getElementById("povVideoPlayer");
    const sourceEl = document.getElementById("povVideoSource");
    const chaptersEl = document.getElementById("povVideoChapters");
    const gridEl = document.getElementById("povVideoGrid");

    if (titleEl) titleEl.textContent = v.title;
    if (badgeEl) {
      badgeEl.textContent = v.epistemicTag || "";
      badgeEl.hidden = !v.epistemicTag;
    }
    if (videoEl && sourceEl) {
      if (sourceEl.getAttribute("src") !== v.src) {
        videoEl.pause();
        videoEl.setAttribute("poster", v.poster);
        sourceEl.setAttribute("src", v.src);
        videoEl.load();
      }
      attachVideoMetadata(videoEl, null, chaptersEl, v);
    }
    if (gridEl) {
      gridEl.innerHTML = videos.map((item) => {
        const isAct = item.id === v.id;
        return '<button type="button" class="pov-card' + (isAct ? " active" : "") + '" role="tab" aria-selected="' + isAct + '" data-pov="' + item.id + '">' +
          '<img class="pov-thumb" src="' + escapeHtml(item.poster) + '" alt="' + escapeHtml(item.shortTitle) + '" loading="lazy" />' +
          '<span class="pov-card-title">Etapa ' + item.stage + ' · ' + escapeHtml(item.shortTitle) + '</span>' +
        '</button>';
      }).join("");
      gridEl.querySelectorAll("[data-pov]").forEach((b) => {
        b.addEventListener("click", () => {
          activePovId = b.dataset.pov;
          renderPovStudio();
        });
      });
    }
  }

  function renderConsultaExercises() {
    const pillsEl = document.getElementById("exercisePills");
    const formEl = document.getElementById("exerciseFormCard");
    const histEl = document.getElementById("exerciseHistoryCard");
    const activeDef = EXERCISES.getById(state.activeExercise) || EXERCISES.DEFINITIONS[0];

    if (pillsEl) {
      pillsEl.innerHTML = EXERCISES.DEFINITIONS.map((d) => {
        const cnt = (state.exercises[d.id] || []).length;
        return '<button type="button" class="seg-btn' + (d.id === activeDef.id ? " active" : "") + '" data-exid="' + d.id + '">' +
          escapeHtml(d.shortLabel || d.title) + (cnt ? " (" + cnt + ")" : "") + '</button>';
      }).join("");
      pillsEl.querySelectorAll("[data-exid]").forEach((b) => {
        b.addEventListener("click", () => {
          state.activeExercise = b.dataset.exid;
          saveState();
          renderConsultaExercises();
        });
      });
    }

    if (formEl) {
      mountExerciseWidget(formEl, activeDef.id, {
        inline: false,
        onSaved: () => renderConsultaExercises()
      });
    }

    if (histEl) {
      const list = Array.isArray(state.exercises[activeDef.id]) ? state.exercises[activeDef.id] : [];
      if (!list.length) {
        histEl.innerHTML = '<h3>Histórico deste exercício</h3><p class="muted" style="margin-top:0.5rem;">Nenhum registro salvo ainda.</p>';
      } else {
        histEl.innerHTML =
          '<h3>Histórico (' + list.length + ')</h3>' +
          list.slice().reverse().map((ent, rIdx) => {
            const realIdx = list.length - 1 - rIdx;
            const vals = activeDef.fields.map((f) => {
              const v = ent.values && ent.values[f.key];
              return v ? '<div><strong>' + escapeHtml(f.label.replace(/:$/, "")) + ':</strong> ' + escapeHtml(v) + '</div>' : '';
            }).join("");
            return '<div class="ex-entry-item"><div class="row-actions" style="justify-content:space-between;"><span class="ex-entry-date">' + escapeHtml(ent.date || "—") + '</span><button type="button" class="text-link" data-del-ex="' + realIdx + '">Remover</button></div>' + vals + '</div>';
          }).join("");

        histEl.querySelectorAll("[data-del-ex]").forEach((b) => {
          b.addEventListener("click", () => {
            const idx = Number(b.dataset.delEx);
            if (Number.isInteger(idx) && state.exercises[activeDef.id]) {
              state.exercises[activeDef.id].splice(idx, 1);
              saveState();
              renderConsultaExercises();
            }
          });
        });
      }
    }
  }

  function renderConsultaTests() {
    document.querySelectorAll("#testSubnav [data-test]").forEach((b) => {
      b.classList.toggle("active", b.dataset.test === state.activeTest);
    });
    const cont = document.getElementById("testContainer");
    const hist = document.getElementById("testHistoryCard");
    if (cont) mountTestWidget(cont, state.activeTest, () => renderTestHistoryInto(hist));
    renderTestHistoryInto(hist);
  }

  function renderPhase() {
    const p = DATA.PHASES[state.phase] || DATA.PHASES[1];
    document.querySelectorAll("[data-phase]").forEach((b) => {
      b.classList.toggle("active", Number(b.dataset.phase) === state.phase);
    });
    const el = document.getElementById("phaseContent");
    if (!el || !p) return;

    const steps = p.steps || [];
    const shown = state.focusMode ? [steps[state.focusIdx % steps.length]] : steps;
    const focusControls = state.focusMode
      ? '<div class="row-actions" style="margin-top:0.85rem;"><button type="button" class="btn btn-sm" id="btnFocusPrev">← Anterior</button><span class="muted">Passo ' + ((state.focusIdx % steps.length) + 1) + '/' + steps.length + '</span><button type="button" class="btn btn-sm" id="btnFocusNext">Próximo →</button></div>'
      : '';

    el.innerHTML =
      '<p class="muted"><strong>Objetivo:</strong> ' + escapeHtml(p.goal) + '</p>' +
      '<p class="muted" style="font-size:0.9rem;"><strong>Critério de avanço:</strong> ' + escapeHtml(p.criteria) + '</p>' +
      shown.map((s) =>
        '<div class="ex-entry-item">' +
          '<strong>' + escapeHtml(s.area) + '</strong>' +
          '<div>Mínimo: ' + escapeHtml(s.minimo) + '</div>' +
          '<div class="muted">Alvo: ' + escapeHtml(s.alvo) + '</div>' +
        '</div>'
      ).join("") +
      focusControls;

    const fp = document.getElementById("btnFocusPrev");
    const fn = document.getElementById("btnFocusNext");
    if (fp) fp.addEventListener("click", () => { state.focusIdx = (state.focusIdx - 1 + steps.length) % steps.length; renderPhase(); });
    if (fn) fn.addEventListener("click", () => { state.focusIdx = (state.focusIdx + 1) % steps.length; renderPhase(); });
  }

  function renderIfThenList() {
    const el = document.getElementById("ifThenList");
    if (!el) return;
    if (!state.ifThen.length) {
      el.innerHTML = '<p class="muted">Nenhum plano salvo.</p>';
      return;
    }
    el.innerHTML = state.ifThen.map((item, i) =>
      '<div class="if-then-item">' +
        '<div><strong>SE</strong> ' + escapeHtml(item.trigger) + ' → <strong>ENTÃO</strong> ' + escapeHtml(item.action) + '</div>' +
        '<button type="button" class="text-link" data-del-if="' + i + '">Remover</button>' +
      '</div>'
    ).join("");
    el.querySelectorAll("[data-del-if]").forEach((b) => {
      b.addEventListener("click", () => {
        state.ifThen.splice(Number(b.dataset.delIf), 1);
        saveState();
        renderIfThenList();
      });
    });
  }

  function renderDomains() {
    document.querySelectorAll("[data-horizon]").forEach((b) => {
      b.classList.toggle("active", Number(b.dataset.horizon) === state.horizon);
    });
    const el = document.getElementById("domainsGrid");
    if (!el) return;
    el.innerHTML = DATA.DOMAINS.map((d) => {
      const h = d.horizons[state.horizon] || d.horizons[1];
      return (
        '<div class="domain-item">' +
          '<h4>' + escapeHtml(d.title) + '</h4>' +
          '<p><strong>Tendência na inércia:</strong> ' + escapeHtml((h.inertia || []).join(" ")) + '</p>' +
          '<p><strong>Tendência com prática mínima:</strong> ' + escapeHtml((h.build || []).join(" ")) + '</p>' +
        '</div>'
      );
    }).join("");
  }

  function renderCompoundChart() {
    const wrap = document.getElementById("compoundChartWrap");
    const valEl = document.getElementById("consistencyVal");
    const sumEl = document.getElementById("compoundSummary");
    const slider = document.getElementById("consistencySlider");
    const freq = Math.min(7, Math.max(2, Number(state.consistency) || 5));
    if (slider) slider.value = String(freq);
    if (valEl) valEl.textContent = String(freq);

    const weeks = 12;
    const ptsMin = [];
    const ptsAll = [];
    let cMin = 10;
    let cAll = 10;
    for (let w = 0; w <= weeks; w++) {
      ptsMin.push([w, cMin]);
      ptsAll.push([w, cAll]);
      cMin = cMin + freq * 1.15;
      cAll = (w % 3 === 0) ? cAll + 6 : Math.max(8, cAll - 2.2);
    }
    const maxY = Math.max(cMin, cAll, 40);
    const W = 560, H = 160, pad = 20;
    const toX = (w) => pad + (w / weeks) * (W - pad * 2);
    const toY = (v) => H - pad - (v / maxY) * (H - pad * 2);
    const pathOf = (pts) => pts.map((p, i) => (i === 0 ? "M" : "L") + toX(p[0]).toFixed(1) + "," + toY(p[1]).toFixed(1)).join(" ");

    const gain = Math.round(((cMin - cAll) / Math.max(1, cAll)) * 100);
    if (sumEl) sumEl.textContent = (gain >= 0 ? "+" : "") + gain + "% em 12 semanas";

    if (wrap) {
      wrap.innerHTML =
        '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Simulação de consistência mínima vs tudo ou nada">' +
          '<path d="' + pathOf(ptsAll) + '" fill="none" stroke="var(--text-muted)" stroke-width="2" stroke-dasharray="4 4" />' +
          '<path d="' + pathOf(ptsMin) + '" fill="none" stroke="var(--accent)" stroke-width="2.5" />' +
        '</svg>';
    }
  }

  function renderScienceLibrary() {
    const all = [].concat(DATA.ARTICLES, DATA.BOOKS);
    const cAll = document.getElementById("countAll");
    const cArt = document.getElementById("countArt");
    const cBook = document.getElementById("countBook");
    if (cAll) cAll.textContent = String(all.length);
    if (cArt) cArt.textContent = String(DATA.ARTICLES.length);
    if (cBook) cBook.textContent = String(DATA.BOOKS.length);

    document.querySelectorAll("[data-scitype]").forEach((b) => {
      b.classList.toggle("active", b.dataset.scitype === state.sciType);
    });

    const bar = document.getElementById("sciTopicBar");
    if (bar) {
      bar.innerHTML = DATA.SCI_TOPICS.map((t) =>
        '<button type="button" class="seg-btn' + (t.id === state.sciTopic ? " active" : "") + '" data-scitopic="' + t.id + '">' + escapeHtml(t.label) + '</button>'
      ).join("");
      bar.querySelectorAll("[data-scitopic]").forEach((b) => {
        b.addEventListener("click", () => {
          state.sciTopic = b.dataset.scitopic;
          saveState();
          renderScienceLibrary();
        });
      });
    }

    const filtered = all.filter((it) => {
      if (state.sciType !== "all" && it.type !== state.sciType) return false;
      if (state.sciTopic !== "all" && it.topic !== state.sciTopic) return false;
      return true;
    });

    const listEl = document.getElementById("sciList");
    if (listEl) {
      listEl.innerHTML = filtered.map((it) =>
        '<div class="sci-item">' +
          '<div class="sci-meta">' + (it.type === "article" ? "Artigo" : "Livro") + ' · ' + escapeHtml(it.authors) + ' (' + escapeHtml(it.year) + ')</div>' +
          '<div class="sci-title">' + (it.url ? '<a href="' + escapeHtml(it.url) + '" target="_blank" rel="noopener">' + escapeHtml(it.title) + '</a>' : escapeHtml(it.title)) + '</div>' +
          '<div class="sci-desc">' + escapeHtml(it.conceito || it.evidencia || "") + '</div>' +
        '</div>'
      ).join("");
    }
  }

  function renderAuthorMatrix() {
    const wrap = document.getElementById("authorMatrix");
    const M = DATA.AUTHOR_MATRIX;
    if (!wrap || !M) return;

    const dims = M.dimensions.concat([{ id: "convergencias", label: "Convergências" }]);
    let body = "";
    if (matrixDim === "convergencias") {
      body =
        '<div class="matrix-grid">' +
          '<div class="matrix-card"><div class="matrix-author">Leitura 1 (NotebookLM)</div><p class="muted">' + escapeHtml(M.convergences.nlm) + '</p></div>' +
          '<div class="matrix-card"><div class="matrix-author">Leitura 2 (ChatGPT)</div><p class="muted">' + escapeHtml(M.convergences.gpt) + '</p></div>' +
        '</div>';
    } else {
      const dim = M.dimensions.find((d) => d.id === matrixDim) || M.dimensions[0];
      body = '<div class="matrix-grid">' +
        M.authors.map((a) => {
          const cell = dim.cells[a.id] || {};
          return '<div class="matrix-card"><div class="matrix-author">' + escapeHtml(a.name) + ' · <span class="muted">' + escapeHtml(a.work) + '</span></div>' +
            '<p class="muted">' + escapeHtml(cell.nlm || "") + '</p>' +
            (cell.gpt ? '<p class="muted" style="font-size:0.88rem;">' + escapeHtml(cell.gpt) + '</p>' : '') +
          '</div>';
        }).join("") +
      '</div>';
    }

    wrap.innerHTML =
      '<div class="block-head"><h3 id="authorMatrixTitle">Matriz de Convergências e Divergências</h3><span class="epistemic-note">' + escapeHtml(M.epistemicTag) + '</span></div>' +
      '<p class="muted">' + escapeHtml(M.epistemicNote) + '</p>' +
      '<div class="pill-select" role="tablist" aria-label="Dimensão">' +
        dims.map((d) => '<button type="button" class="seg-btn' + (d.id === matrixDim ? " active" : "") + '" data-mdim="' + d.id + '">' + escapeHtml(d.label) + '</button>').join("") +
      '</div>' +
      body;

    wrap.querySelectorAll("[data-mdim]").forEach((b) => {
      b.addEventListener("click", () => {
        matrixDim = b.dataset.mdim;
        renderAuthorMatrix();
      });
    });
  }

  function loadSafetyFields() {
    const s = state.safety || {};
    const f1 = document.getElementById("sbSignals");
    const f2 = document.getElementById("sbCoping");
    const f3 = document.getElementById("sbContacts");
    if (f1) f1.value = s.signals || "";
    if (f2) f2.value = s.coping || "";
    if (f3) f3.value = s.contacts || "";
  }

  /* ==================== DOSSIER & BACKUP ==================== */
  function downloadDossier() {
    const md = EXERCISES.buildFullDossier(state, DATA, todayIso());
    const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "dossie-pdi-" + todayIso() + ".md";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    showToast("Dossiê baixado.");
  }

  function copyDossier() {
    const md = EXERCISES.buildFullDossier(state, DATA, todayIso());
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(md).then(() => showToast("Dossiê copiado.")).catch(() => showToast("Não foi possível copiar."));
    }
  }

  /* ==================== BIND EVENTS ==================== */
  function bindEvents() {
    document.querySelectorAll(".nav-btn[data-tab]").forEach((b) => {
      b.addEventListener("click", () => switchTab(b.dataset.tab));
    });
    document.querySelectorAll(".mob-btn[data-mobtab]").forEach((b) => {
      b.addEventListener("click", () => switchTab(b.dataset.mobtab));
    });

    const brandBtn = document.getElementById("btnBrandHome");
    if (brandBtn) {
      brandBtn.addEventListener("click", () => {
        state.trail.inPlayer = false;
        saveState();
        switchTab("trilha");
      });
    }

    const themeBtn = document.getElementById("btnTheme");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        state.theme = state.theme === "light" ? "dark" : "light";
        applyTheme();
        saveState();
      });
    }

    // Dia Ruim sheet
    const openBd = document.getElementById("btnOpenBadDay");
    const homeBd = document.getElementById("btnHomeBadDay");
    const closeBd = document.getElementById("btnCloseBadDay");
    const bdBg = document.getElementById("badDayBackdrop");
    const goSafety = document.getElementById("btnGoSafetyPlan");
    if (openBd) openBd.addEventListener("click", openBadDaySheet);
    if (homeBd) homeBd.addEventListener("click", openBadDaySheet);
    if (closeBd) closeBd.addEventListener("click", closeBadDaySheet);
    if (bdBg) bdBg.addEventListener("click", closeBadDaySheet);
    if (goSafety) {
      goSafety.addEventListener("click", () => {
        closeBadDaySheet();
        activeConsultaSub = "saude";
        switchTab("consulta");
      });
    }

    // Stage Player nav
    const exitStageBtn = document.getElementById("btnExitStage");
    const prevStageBtn = document.getElementById("btnStagePrev");
    const nextStageBtn = document.getElementById("btnStageNext");
    if (exitStageBtn) exitStageBtn.addEventListener("click", exitStageToHome);
    if (prevStageBtn) prevStageBtn.addEventListener("click", handleStagePrev);
    if (nextStageBtn) nextStageBtn.addEventListener("click", handleStageNext);

    // Consulta subnav
    document.querySelectorAll("#consultaSubnav [data-csub]").forEach((b) => {
      b.addEventListener("click", () => renderConsultaSub(b.dataset.csub));
    });

    // Scene selector in Consulta
    const sceneSel = document.getElementById("sceneSelect");
    if (sceneSel) {
      sceneSel.addEventListener("change", () => {
        state.activeDiag = sceneSel.value;
        saveState();
        const mount = document.getElementById("consultaDiagramMount");
        if (mount) mountDiagramWidget(mount, state.activeDiag);
      });
    }

    // Tests subnav in Consulta
    document.querySelectorAll("#testSubnav [data-test]").forEach((b) => {
      b.addEventListener("click", () => {
        state.activeTest = b.dataset.test;
        saveState();
        renderConsultaTests();
      });
    });

    // Plano 90 Dias
    document.querySelectorAll("[data-phase]").forEach((b) => {
      b.addEventListener("click", () => {
        state.phase = Number(b.dataset.phase) || 1;
        state.focusIdx = 0;
        saveState();
        renderPhase();
      });
    });
    const focusBtn = document.getElementById("btnToggleFocus");
    if (focusBtn) {
      focusBtn.addEventListener("click", () => {
        state.focusMode = !state.focusMode;
        focusBtn.textContent = state.focusMode ? "Ver lista completa" : "1 passo por vez";
        saveState();
        renderPhase();
      });
    }
    const ifPreset = document.getElementById("ifPreset");
    if (ifPreset) {
      ifPreset.addEventListener("change", () => {
        const p = DATA.IF_THEN_PRESETS && DATA.IF_THEN_PRESETS[ifPreset.value];
        if (p) {
          const tEl = document.getElementById("ifTrigger");
          const aEl = document.getElementById("ifAction");
          if (tEl) tEl.value = p.trigger;
          if (aEl) aEl.value = p.action;
        }
      });
    }
    const addIfBtn = document.getElementById("btnAddIfThen");
    if (addIfBtn) {
      addIfBtn.addEventListener("click", () => {
        const tEl = document.getElementById("ifTrigger");
        const aEl = document.getElementById("ifAction");
        const tr = tEl ? tEl.value.trim() : "";
        const ac = aEl ? aEl.value.trim() : "";
        if (!tr || !ac) { showToast("Preencha SE e ENTÃO."); return; }
        state.ifThen.push({ id: "u-" + Date.now(), trigger: tr, action: ac });
        if (tEl) tEl.value = "";
        if (aEl) aEl.value = "";
        saveState();
        renderIfThenList();
        showToast("Plano Se → Então salvo.");
      });
    }

    // Visão 1-5 anos & compound slider
    document.querySelectorAll("[data-horizon]").forEach((b) => {
      b.addEventListener("click", () => {
        state.horizon = Number(b.dataset.horizon) || 1;
        saveState();
        renderDomains();
      });
    });
    const slider = document.getElementById("consistencySlider");
    if (slider) {
      slider.addEventListener("input", () => {
        state.consistency = Number(slider.value) || 5;
        saveState();
        renderCompoundChart();
      });
    }

    // Biblioteca type filter
    document.querySelectorAll("[data-scitype]").forEach((b) => {
      b.addEventListener("click", () => {
        state.sciType = b.dataset.scitype;
        saveState();
        renderScienceLibrary();
      });
    });

    // Safety plan save
    const saveSafetyBtn = document.getElementById("btnSaveSafety");
    if (saveSafetyBtn) {
      saveSafetyBtn.addEventListener("click", () => {
        const f1 = document.getElementById("sbSignals");
        const f2 = document.getElementById("sbCoping");
        const f3 = document.getElementById("sbContacts");
        state.safety = {
          signals: f1 ? f1.value.trim() : "",
          coping: f2 ? f2.value.trim() : "",
          contacts: f3 ? f3.value.trim() : ""
        };
        saveState();
        showToast("Plano de Segurança salvo.");
      });
    }

    // Tracker controls
    const shiftDate = (delta) => {
      const parts = selectedDate.split("-").map(Number);
      const d = new Date(parts[0], parts[1] - 1, parts[2] + delta);
      selectedDate = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
      renderTracker();
    };
    const prevDay = document.getElementById("btnPrevDay");
    const nextDay = document.getElementById("btnNextDay");
    const dateInp = document.getElementById("trackerDate");
    const saveNote = document.getElementById("btnSaveNote");
    if (prevDay) prevDay.addEventListener("click", () => shiftDate(-1));
    if (nextDay) nextDay.addEventListener("click", () => shiftDate(1));
    if (dateInp) dateInp.addEventListener("change", () => { if (dateInp.value) { selectedDate = dateInp.value; renderTracker(); } });
    if (saveNote) {
      saveNote.addEventListener("click", () => {
        const nEl = document.getElementById("trackerNote");
        if (!state.tracker[selectedDate]) state.tracker[selectedDate] = { habits: {}, note: "" };
        state.tracker[selectedDate].note = nEl ? nEl.value.trim() : "";
        saveState();
        showToast("Nota do dia salva.");
      });
    }

    // Dossier & Backup
    const dlBtn = document.getElementById("btnDownloadDossier");
    const cpBtn = document.getElementById("btnCopyDossier");
    const prBtn = document.getElementById("btnPrintDossier");
    const exBtn = document.getElementById("btnExportJson");
    const imBtn = document.getElementById("btnImportJson");
    const imFile = document.getElementById("importFileInput");
    if (dlBtn) dlBtn.addEventListener("click", downloadDossier);
    if (cpBtn) cpBtn.addEventListener("click", copyDossier);
    if (prBtn) prBtn.addEventListener("click", () => window.print());
    if (exBtn) {
      exBtn.addEventListener("click", () => {
        const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "pdi-backup-" + todayIso() + ".json";
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 1000);
        showToast("Backup exportado.");
      });
    }
    if (imBtn && imFile) {
      imBtn.addEventListener("click", () => imFile.click());
      imFile.addEventListener("change", () => {
        const file = imFile.files && imFile.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(String(reader.result || "{}"));
            state = mergeState(parsed);
            saveState();
            initRender();
            showToast("Backup restaurado.");
          } catch (e) {
            showToast("Arquivo JSON inválido.");
          }
        };
        reader.readAsText(file);
        imFile.value = "";
      });
    }
  }

  function initRender() {
    applyTheme();
    const sceneSel = document.getElementById("sceneSelect");
    if (sceneSel && state.activeDiag) sceneSel.value = state.activeDiag;
    renderTrailView();
    if (activeTab === "registros") renderRegistros();
    if (activeTab === "consulta") renderConsultaSub(activeConsultaSub);
  }

  document.addEventListener("DOMContentLoaded", () => {
    bindEvents();
    initRender();
    if (SYNC) {
      SYNC.init({
        getState: () => state,
        applyState: applySyncedState,
        showToast,
        closeMobileDrawer: () => {}
      });
    }
  });
})();
