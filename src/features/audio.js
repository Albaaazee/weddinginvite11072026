function translate(key, fallback) {
  const translator = globalThis.__inviteI18n?.t;
  return typeof translator === "function" ? translator(key) : fallback;
}

function resolveAudioElements(root) {
  if (!(root instanceof HTMLElement) && root !== document) {
    return {};
  }

  return {
    container: root.querySelector("[data-audio-controls]"),
    audio: root.querySelector("[data-audio-element]"),
    toggle: root.querySelector("[data-audio-toggle]"),
    status: root.querySelector("[data-audio-status]")
  };
}

export function setAudioState(root, state) {
  const { container, toggle, status } = resolveAudioElements(root);
  if (!(container instanceof HTMLElement)) {
    return;
  }

  container.classList.remove("is-idle", "is-blocked", "is-playing", "is-muted", "is-unavailable");
  container.classList.add(`is-${state}`);

  if (toggle instanceof HTMLButtonElement) {
    toggle.hidden = state === "unavailable";
    toggle.disabled = state === "unavailable";
    toggle.textContent = state === "playing" ? "mute" : "sound";
    toggle.setAttribute("aria-pressed", state === "playing" ? "true" : "false");
    toggle.setAttribute(
      "aria-label",
      state === "playing"
        ? translate("audio.toggle.disable", "Выключить музыку")
        : translate("audio.toggle.enable", "Включить музыку")
    );
    toggle.title =
      state === "playing"
        ? translate("audio.toggle.disable", "Выключить музыку")
        : translate("audio.toggle.enable", "Включить музыку");
  }

  if (status instanceof HTMLElement) {
    const messages = {
      idle: translate("audio.status.idle", "Музыка готова."),
      blocked: translate("audio.status.blocked", "Автозапуск заблокирован. Включите музыку одним тапом."),
      playing: translate("audio.status.playing", "Музыка уже звучит."),
      muted: translate("audio.status.muted", "Музыка выключена."),
      unavailable: translate("audio.status.unavailable", "Музыкальный файл пока не подключён.")
    };

    status.textContent = messages[state] || messages.idle;
  }

  container.hidden = state === "unavailable";
}

export async function attemptAutoplay(audioEl) {
  if (!(audioEl instanceof HTMLAudioElement)) {
    return {
      ok: false,
      state: "unavailable"
    };
  }

  try {
    await audioEl.play();
    return {
      ok: true,
      state: "playing"
    };
  } catch (error) {
    return {
      ok: false,
      state: "blocked",
      error
    };
  }
}

export function initFinaleAudio(root, options = {}) {
  const { container, audio, toggle } = resolveAudioElements(root);
  if (!(container instanceof HTMLElement) || !(audio instanceof HTMLAudioElement)) {
    return {
      refresh() {},
      destroy() {}
    };
  }

  const source = String(
    options.source || audio.dataset.audioSource || container.dataset.audioSource || ""
  ).trim();
  const volume = Number.isFinite(options.volume) ? options.volume : 0.55;

  let currentState = "idle";

  const updateState = (nextState) => {
    currentState = nextState;
    setAudioState(root, nextState);
  };

  const playAudio = async () => {
    if (!audio.currentSrc) {
      updateState("unavailable");
      return;
    }

    try {
      await audio.play();
      updateState("playing");
    } catch (error) {
      updateState("blocked");
    }
  };

  const toggleAudio = async () => {
    if (audio.paused) {
      await playAudio();
      return;
    }

    audio.pause();
    updateState("muted");
  };

  const handleLoaded = () => {
    if (currentState === "idle") {
      updateState("idle");
    }
  };

  const handleLocaleChange = () => {
    updateState(currentState);
  };

  const handleError = () => {
    updateState("unavailable");
  };

  audio.loop = true;
  audio.volume = volume;
  audio.playsInline = true;

  if (source) {
    audio.src = source;
    audio.load();
  } else {
    updateState("unavailable");
  }

  toggle?.addEventListener("click", toggleAudio);
  audio.addEventListener("loadeddata", handleLoaded);
  audio.addEventListener("error", handleError);
  window.addEventListener("invite:localechange", handleLocaleChange);

  if (!source) {
    return {
      refresh() {
        updateState("unavailable");
      },
      destroy() {
        toggle?.removeEventListener("click", toggleAudio);
        audio.removeEventListener("loadeddata", handleLoaded);
        audio.removeEventListener("error", handleError);
        window.removeEventListener("invite:localechange", handleLocaleChange);
      }
    };
  }

  updateState("idle");
  attemptAutoplay(audio).then(({ state }) => {
    updateState(state);
  });

  return {
    refresh() {
      if (!audio.paused) {
        updateState("playing");
      } else if (currentState === "blocked") {
        updateState("blocked");
      } else if (currentState === "muted") {
        updateState("muted");
      } else if (currentState === "unavailable") {
        updateState("unavailable");
      } else if (currentState !== "blocked" && currentState !== "unavailable") {
        updateState("idle");
      }
    },
    destroy() {
      toggle?.removeEventListener("click", toggleAudio);
      audio.removeEventListener("loadeddata", handleLoaded);
      audio.removeEventListener("error", handleError);
      window.removeEventListener("invite:localechange", handleLocaleChange);
      audio.pause();
    }
  };
}
