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
    toggle.textContent =
      state === "playing" ? "mute" : state === "blocked" ? "play" : "sound";
  }

  if (status instanceof HTMLElement) {
    const messages = {
      idle: "Музыка готова и ждёт вашего сигнала.",
      blocked: "Браузер не разрешил автозапуск. Можно включить музыку одним тапом.",
      playing: "Музыка вечера уже звучит.",
      muted: "Музыка выключена, но её можно вернуть в любой момент.",
      unavailable: "Музыкальный файл пока не подключён. Финальная сцена работает и без него."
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
      setAudioState(root, "idle");
    }
  };

  const handleError = () => {
    updateState("unavailable");
  };

  audio.loop = true;
  audio.volume = volume;

  if (source) {
    audio.src = source;
    audio.load();
  } else {
    updateState("unavailable");
  }

  toggle?.addEventListener("click", toggleAudio);
  audio.addEventListener("loadeddata", handleLoaded);
  audio.addEventListener("error", handleError);

  if (!source) {
    return {
      refresh() {},
      destroy() {
        toggle?.removeEventListener("click", toggleAudio);
        audio.removeEventListener("loadeddata", handleLoaded);
        audio.removeEventListener("error", handleError);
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
      } else if (currentState === "muted") {
        updateState("muted");
      } else if (currentState !== "blocked" && currentState !== "unavailable") {
        updateState("idle");
      }
    },
    destroy() {
      toggle?.removeEventListener("click", toggleAudio);
      audio.removeEventListener("loadeddata", handleLoaded);
      audio.removeEventListener("error", handleError);
      audio.pause();
    }
  };
}
