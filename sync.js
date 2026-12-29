/* ==========================================================================
   sync.js — Sincronização em nuvem via GitHub Gist privado (PC + Celular)
   Token armazenado exclusivamente no localStorage de cada dispositivo.
   ========================================================================== */

(function () {
  "use strict";

  const DEFAULT_GIST_ID = "b95ec854b2500df76d6a3ab2a2a5087a";
  const DB_FILENAME = "pdi-victor-db.json";
  const TOKEN_KEY = "pdi_sync_token";
  const GIST_KEY = "pdi_sync_gist_id";
  const LOCAL_TS_KEY = "pdi_sync_local_updated_at";
  const LAST_SYNC_KEY = "pdi_sync_last_synced_at";
  const TOKEN_HELP_URL = "https://github.com/settings/tokens/new?scopes=gist&description=PDI-Victor-Sync";

  let hooks = {
    getState: () => ({}),
    applyState: () => {},
    showToast: () => {},
    closeMobileDrawer: () => {}
  };

  let debounceTimer = null;
  let currentStatus = "offline";
  let lastError = "";
  let inFlight = false;

  function getToken() {
    try { return (localStorage.getItem(TOKEN_KEY) || "").trim(); } catch (e) { return ""; }
  }

  function setToken(tok) {
    try {
      const clean = String(tok || "").trim();
      if (clean) localStorage.setItem(TOKEN_KEY, clean);
      else localStorage.removeItem(TOKEN_KEY);
    } catch (e) { /* ignore */ }
  }

  function getGistId() {
    try {
      const saved = (localStorage.getItem(GIST_KEY) || "").trim();
      return saved || DEFAULT_GIST_ID;
    } catch (e) {
      return DEFAULT_GIST_ID;
    }
  }

  function setGistId(id) {
    try {
      const clean = String(id || "").trim();
      if (clean) localStorage.setItem(GIST_KEY, clean);
      else localStorage.removeItem(GIST_KEY);
    } catch (e) { /* ignore */ }
  }

  function getLocalUpdatedAt() {
    try { return localStorage.getItem(LOCAL_TS_KEY) || ""; } catch (e) { return ""; }
  }

  function setLocalUpdatedAt(iso) {
    try { localStorage.setItem(LOCAL_TS_KEY, iso); } catch (e) { /* ignore */ }
  }

  function getLastSyncedAt() {
    try { return localStorage.getItem(LAST_SYNC_KEY) || ""; } catch (e) { return ""; }
  }

  function setLastSyncedAt(iso) {
    try { localStorage.setItem(LAST_SYNC_KEY, iso); } catch (e) { /* ignore */ }
  }

  function formatHHMM(iso) {
    if (!iso) return "";
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "";
    return String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
  }

  function hasMeaningfulState(st) {
    if (!st || typeof st !== "object" || Array.isArray(st)) return false;
    return Object.keys(st).length > 0;
  }

  function updateStatusUI(status, detail) {
    currentStatus = status;
    if (status === "error") lastError = detail || "Falha na sincronização";
    else lastError = "";

    const pill = document.getElementById("btnCloudSync");
    const pillLabel = document.getElementById("cloudPillLabel");
    const drawerLabel = document.getElementById("cloudDrawerLabel");
    const modalStatus = document.getElementById("cloudStatusText");

    let shortText = "Nuvem: Offline";
    let fullText = "Offline — conecte seu token GitHub (escopo gist) para sincronizar PC e celular.";

    if (status === "syncing") {
      shortText = "Sincronizando...";
      fullText = detail || "Sincronizando com o Gist privado...";
    } else if (status === "synced") {
      const hhmm = formatHHMM(getLastSyncedAt());
      shortText = hhmm ? "Sincronizado " + hhmm : "Sincronizado";
      fullText = detail || ("Conectado ao banco único privado. Última sincronização: " + (hhmm || "agora") + ".");
    } else if (status === "error") {
      shortText = "Nuvem: Erro";
      fullText = "Erro: " + lastError;
    }

    if (pill) {
      pill.classList.remove("cloud-offline", "cloud-syncing", "cloud-synced", "cloud-error");
      pill.classList.add("cloud-" + status);
      pill.title = fullText;
    }
    if (pillLabel) pillLabel.textContent = shortText;
    if (drawerLabel) drawerLabel.textContent = shortText;
    if (modalStatus) {
      modalStatus.textContent = fullText;
      modalStatus.className = "cloud-status-box cloud-status-" + status;
    }
  }

  function apiHeaders(token) {
    return {
      "Authorization": "Bearer " + token,
      "Accept": "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "Content-Type": "application/json"
    };
  }

  async function pullFromCloud(options) {
    const opts = options || {};
    const token = getToken();
    const gistId = getGistId();
    if (!token) {
      updateStatusUI("offline");
      if (opts.interactive) hooks.showToast("Informe seu token do GitHub para sincronizar.");
      return { ok: false, reason: "no_token" };
    }
    if (!gistId) {
      updateStatusUI("error", "Gist ID vazio.");
      return { ok: false, reason: "no_gist_id" };
    }
    if (inFlight && !opts.force) return { ok: false, reason: "busy" };

    inFlight = true;
    updateStatusUI("syncing", "Baixando dados da nuvem...");
    try {
      const res = await fetch("https://api.github.com/gists/" + encodeURIComponent(gistId), {
        method: "GET",
        headers: apiHeaders(token),
        cache: "no-store"
      });
      if (!res.ok) {
        const msg = res.status === 401 ? "Token inválido ou expirado (401)." : res.status === 404 ? "Gist não encontrado ou sem permissão (404)." : "HTTP " + res.status;
        throw new Error(msg);
      }
      const data = await res.json();
      const fileObj = data && data.files && data.files[DB_FILENAME];
      if (!fileObj) {
        throw new Error("Arquivo " + DB_FILENAME + " não encontrado no Gist.");
      }
      let rawContent = fileObj.content || "{}";
      if (fileObj.truncated && fileObj.raw_url) {
        const rawRes = await fetch(fileObj.raw_url, { cache: "no-store" });
        if (rawRes.ok) rawContent = await rawRes.text();
      }
      const parsed = JSON.parse(rawContent);
      const remoteUpdatedAt = parsed && typeof parsed.updatedAt === "string" ? parsed.updatedAt : "";
      const remoteState = parsed && parsed.state && typeof parsed.state === "object" ? parsed.state : {};
      const localUpdatedAt = getLocalUpdatedAt();
      const remoteHasData = hasMeaningfulState(remoteState);
      const nowIso = new Date().toISOString();

      const remoteTime = remoteUpdatedAt ? Date.parse(remoteUpdatedAt) : 0;
      const localTime = localUpdatedAt ? Date.parse(localUpdatedAt) : 0;

      if (opts.force) {
        if (remoteHasData) {
          hooks.applyState(remoteState);
          setLocalUpdatedAt(remoteUpdatedAt || nowIso);
          setLastSyncedAt(nowIso);
          updateStatusUI("synced", "Dados baixados da nuvem com sucesso.");
          if (opts.interactive) hooks.showToast("Dados baixados da nuvem!");
        } else {
          setLastSyncedAt(nowIso);
          updateStatusUI("synced", "Banco na nuvem ainda está vazio. Use 'Forçar envio' para subir os dados locais.");
          if (opts.interactive) hooks.showToast("Banco na nuvem está vazio.");
        }
      } else if (remoteHasData && (!localTime || remoteTime > localTime)) {
        hooks.applyState(remoteState);
        setLocalUpdatedAt(remoteUpdatedAt || nowIso);
        setLastSyncedAt(nowIso);
        updateStatusUI("synced", "Atualizado com a versão mais recente da nuvem.");
        if (opts.interactive) hooks.showToast("Sincronizado com a nuvem!");
      } else if (!remoteHasData || (localTime && localTime > remoteTime)) {
        inFlight = false;
        return await pushToCloud(hooks.getState(), { interactive: opts.interactive });
      } else {
        setLastSyncedAt(nowIso);
        updateStatusUI("synced");
        if (opts.interactive) hooks.showToast("Já está atualizado com a nuvem.");
      }
      return { ok: true };
    } catch (err) {
      const msg = err && err.message ? err.message : "Falha de rede";
      updateStatusUI("error", msg);
      if (opts.interactive) hooks.showToast("Erro na nuvem: " + msg);
      return { ok: false, error: msg };
    } finally {
      inFlight = false;
    }
  }

  async function pushToCloud(stateObj, options) {
    const opts = options || {};
    const token = getToken();
    const gistId = getGistId();
    if (!token) {
      updateStatusUI("offline");
      if (opts.interactive) hooks.showToast("Informe seu token do GitHub para enviar.");
      return { ok: false, reason: "no_token" };
    }
    if (!gistId) {
      updateStatusUI("error", "Gist ID vazio.");
      return { ok: false, reason: "no_gist_id" };
    }
    if (inFlight && !opts.force) return { ok: false, reason: "busy" };

    inFlight = true;
    updateStatusUI("syncing", "Enviando dados para a nuvem...");
    try {
      const nowIso = new Date().toISOString();
      const payload = {
        files: {
          [DB_FILENAME]: {
            content: JSON.stringify({
              version: 2,
              updatedAt: nowIso,
              state: stateObj || hooks.getState()
            }, null, 2)
          }
        }
      };
      const res = await fetch("https://api.github.com/gists/" + encodeURIComponent(gistId), {
        method: "PATCH",
        headers: apiHeaders(token),
        body: JSON.stringify(payload)
      });
      if (!res.ok) {
        const msg = res.status === 401 ? "Token inválido ou sem escopo gist (401)." : res.status === 404 ? "Gist não encontrado (404)." : "HTTP " + res.status;
        throw new Error(msg);
      }
      setLocalUpdatedAt(nowIso);
      setLastSyncedAt(nowIso);
      updateStatusUI("synced");
      if (opts.interactive) hooks.showToast("Dados enviados para a nuvem!");
      return { ok: true };
    } catch (err) {
      const msg = err && err.message ? err.message : "Falha de rede";
      updateStatusUI("error", msg);
      if (opts.interactive) hooks.showToast("Erro ao enviar: " + msg);
      return { ok: false, error: msg };
    } finally {
      inFlight = false;
    }
  }

  function schedulePush(stateObj) {
    setLocalUpdatedAt(new Date().toISOString());
    if (!getToken()) return;
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      pushToCloud(stateObj || hooks.getState());
    }, 1500);
  }

  function openModal() {
    if (hooks.closeMobileDrawer) hooks.closeMobileDrawer();
    const modal = document.getElementById("cloudModal");
    const backdrop = document.getElementById("cloudModalBackdrop");
    const tokenInput = document.getElementById("cloudTokenInput");
    const gistInput = document.getElementById("cloudGistIdInput");
    if (tokenInput) tokenInput.value = getToken();
    if (gistInput) gistInput.value = getGistId();
    updateStatusUI(currentStatus, lastError || undefined);
    if (backdrop) backdrop.classList.add("open");
    if (modal) modal.classList.add("open");
  }

  function closeModal() {
    const modal = document.getElementById("cloudModal");
    const backdrop = document.getElementById("cloudModalBackdrop");
    if (backdrop) backdrop.classList.remove("open");
    if (modal) modal.classList.remove("open");
  }

  function bindModalEvents() {
    const openBtns = [document.getElementById("btnCloudSync"), document.getElementById("btnDrawerCloud")];
    openBtns.forEach((b) => { if (b) b.addEventListener("click", openModal); });

    const closeBtn = document.getElementById("btnCloseCloudModal");
    const backdrop = document.getElementById("cloudModalBackdrop");
    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    if (backdrop) backdrop.addEventListener("click", closeModal);

    const toggleVis = document.getElementById("btnToggleTokenVis");
    const tokenInput = document.getElementById("cloudTokenInput");
    if (toggleVis && tokenInput) {
      toggleVis.addEventListener("click", () => {
        const isPass = tokenInput.type === "password";
        tokenInput.type = isPass ? "text" : "password";
        toggleVis.textContent = isPass ? "Ocultar" : "Mostrar";
      });
    }

    const saveBtn = document.getElementById("btnCloudSave");
    if (saveBtn) {
      saveBtn.addEventListener("click", async () => {
        const tok = (document.getElementById("cloudTokenInput") || {}).value || "";
        const gid = (document.getElementById("cloudGistIdInput") || {}).value || DEFAULT_GIST_ID;
        if (!tok.trim()) {
          hooks.showToast("Cole seu token GitHub (escopo gist) primeiro.");
          return;
        }
        setToken(tok);
        setGistId(gid);
        await pullFromCloud({ interactive: true });
      });
    }

    const pullBtn = document.getElementById("btnCloudPull");
    if (pullBtn) {
      pullBtn.addEventListener("click", () => pullFromCloud({ force: true, interactive: true }));
    }

    const pushBtn = document.getElementById("btnCloudPush");
    if (pushBtn) {
      pushBtn.addEventListener("click", () => pushToCloud(hooks.getState(), { force: true, interactive: true }));
    }

    const clearBtn = document.getElementById("btnCloudDisconnect");
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        clearTimeout(debounceTimer);
        setToken("");
        if (tokenInput) tokenInput.value = "";
        updateStatusUI("offline");
        hooks.showToast("Desconectado neste dispositivo (dados locais preservados).");
      });
    }

    document.addEventListener("keydown", (ev) => {
      if (ev.key === "Escape") closeModal();
    });
  }

  function init(config) {
    hooks = Object.assign(hooks, config || {});
    bindModalEvents();
    if (getToken()) {
      pullFromCloud({ interactive: false });
    } else {
      updateStatusUI("offline");
    }
  }

  window.PDI_SYNC = {
    DEFAULT_GIST_ID,
    TOKEN_HELP_URL,
    init,
    pullFromCloud,
    pushToCloud,
    schedulePush,
    openModal,
    closeModal
  };
})();
