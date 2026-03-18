import { initOrbit, ORBIT_CONFIG } from "./core/orbit.js";
import { getConstellationBuildDuration, initConstellation } from "./core/constellation.js";

function getGuestPlanetFromUrl() {
  const params = new URLSearchParams(window.location.search);
  return params.get("planet") === "right" ? "right" : "left";
}

function preloadImages(sources) {
  return Promise.all(
    sources.map(
      (source) =>
        new Promise((resolve) => {
          const image = new Image();
          image.onload = () => resolve();
          image.onerror = () => resolve();
          image.src = source;
        })
    )
  );
}

function initFloatingGuestStar({ triggerStar, floatingStar }) {
  if (!triggerStar || !floatingStar) {
    return {
      activate() {},
      reset() {}
    };
  }

  const starIcon = floatingStar.querySelector(".floating-guest-star__icon");
  let isActive = false;
  let travelTimer = 0;

  const activate = () => {
    if (isActive) {
      return;
    }

    isActive = true;
    floatingStar.classList.add("is-visible", "is-traveling");

    const triggerRect = (triggerStar.querySelector("use") || triggerStar).getBoundingClientRect();
    const iconRect = starIcon?.getBoundingClientRect();
    const sourceCenterX = triggerRect.left + triggerRect.width / 2;
    const sourceCenterY = triggerRect.top + triggerRect.height / 2;
    const targetCenterX = (iconRect?.left || 0) + (iconRect?.width || 0) / 2;
    const targetCenterY = (iconRect?.top || 0) + (iconRect?.height || 0) / 2;
    const deltaX = sourceCenterX - targetCenterX;
    const deltaY = sourceCenterY - targetCenterY;

    floatingStar.style.transform = `translate3d(${deltaX}px, ${deltaY}px, 0)`;

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        floatingStar.style.transform = "translate3d(0, 0, 0)";
      });
    });

    travelTimer = window.setTimeout(() => {
      floatingStar.classList.remove("is-traveling");
      travelTimer = 0;
    }, 1900);
  };

  return {
    activate,
    reset() {
      if (travelTimer) {
        window.clearTimeout(travelTimer);
        travelTimer = 0;
      }

      isActive = false;
      floatingStar.classList.remove("is-visible", "is-traveling");
      floatingStar.style.transform = "translate3d(0, 0, 0)";
    }
  };
}

function initContinuationStory(root) {
  if (!root) {
    return {
      start() {}
    };
  }

  const blocks = Array.from(root.querySelectorAll("[data-story-block]"));
  if (!blocks.length) {
    return {
      start() {}
    };
  }

  window.requestAnimationFrame(() => {
    blocks.forEach((block) => {
      block.classList.add("is-visible");
    });
  });

  return {
    start() {},
    destroy() {}
  };
}

function initRsvpForm(root = document) {
  const form = root.querySelector("[data-rsvp-form]");
  if (!form) {
    return;
  }

  const companionWrap = form.querySelector("[data-companion-wrap]");
  const companionInput = form.querySelector("[data-companion-input]");
  const companionRadios = Array.from(form.querySelectorAll('input[name="hasCompanion"]'));
  const status = form.querySelector("[data-rsvp-status]");
  const errorNodes = new Map(
    Array.from(form.querySelectorAll("[data-error-for]")).map((node) => [node.dataset.errorFor, node])
  );

  const clearErrors = () => {
    errorNodes.forEach((node) => {
      node.textContent = "";
    });
    status?.classList.remove("is-success", "is-error");
    if (status) {
      status.textContent = "";
    }
  };

  const setError = (key, text) => {
    const node = errorNodes.get(key);
    if (node) {
      node.textContent = text;
    }
  };

  const getRadioValue = (name) => {
    const selected = form.querySelector(`input[name="${name}"]:checked`);
    return selected?.value || "";
  };

  const toggleCompanionField = () => {
    const hasCompanion = getRadioValue("hasCompanion") === "yes";
    if (!companionWrap || !companionInput) {
      return;
    }

    companionWrap.hidden = !hasCompanion;
    companionInput.required = hasCompanion;

    if (!hasCompanion) {
      companionInput.value = "";
      setError("companionName", "");
    }
  };

  companionRadios.forEach((radio) => {
    radio.addEventListener("change", toggleCompanionField);
  });

  toggleCompanionField();

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    clearErrors();

    const attendance = getRadioValue("attendance");
    const hasCompanion = getRadioValue("hasCompanion");
    const earlyArrival = getRadioValue("earlyArrival");
    const companionName = companionInput?.value.trim() || "";
    let hasError = false;

    if (!attendance) {
      setError("attendance", "Пожалуйста, выберите вариант ответа.");
      hasError = true;
    }

    if (!hasCompanion) {
      setError("hasCompanion", "Пожалуйста, выберите вариант ответа.");
      hasError = true;
    }

    if (hasCompanion === "yes" && companionName.length < 2) {
      setError("companionName", "Укажите имя и фамилию спутницы.");
      hasError = true;
    }

    if (!earlyArrival) {
      setError("earlyArrival", "Пожалуйста, выберите вариант ответа.");
      hasError = true;
    }

    if (hasError) {
      status?.classList.add("is-error");
      if (status) {
        status.textContent = "Пожалуйста, заполните обязательные поля.";
      }
      return;
    }

    const formData = new FormData(form);
    const payload = {
      attendance,
      hasCompanion: hasCompanion === "yes",
      companionName: hasCompanion === "yes" ? companionName : "",
      drinks: formData.getAll("drinks"),
      earlyArrival,
      note: (formData.get("note") || "").toString().trim(),
      submittedAt: new Date().toISOString()
    };

    form.dispatchEvent(new CustomEvent("rsvp:submit", { detail: payload }));
    console.info("[RSVP] Payload ready to send", payload);

    status?.classList.add("is-success");
    if (status) {
      status.textContent = "Спасибо! Ваш ответ сохранён. Скоро подключим отправку.";
    }
  });
}

function initRouteButtons(root = document) {
  const routeButtons = Array.from(root.querySelectorAll("[data-route-button]"));
  if (!routeButtons.length) {
    return;
  }

  routeButtons.forEach((button) => {
    const address = button.dataset.routeAddress?.trim();
    const coordinates = button.dataset.routeCoordinates?.trim();
    if (!address && !coordinates) {
      return;
    }

    const encodedCoordinates = coordinates ? encodeURIComponent(coordinates) : "";
    const encodedAddress = address ? encodeURIComponent(address) : "";
    const destination = encodedCoordinates || encodedAddress;

    if (!destination) {
      return;
    }

    button.href = `https://yandex.ru/maps/?ll=48.646774%2C54.438278&mode=routes&rtext=~${destination}&rtt=auto&z=16`;
  });
}

const HERO_STAGE = {
  calm: "calm",
  reveal: "reveal",
  orbit: "orbit",
  memory: "memory",
  focus: "focus",
  guest: "guest",
  settled: "settled"
};

function setHeroStage(heroStage, stage) {
  if (!heroStage || heroStage.dataset.stage === stage) {
    return;
  }

  heroStage.dataset.stage = stage;
}

function isActivationKey(event) {
  return event.key === "Enter" || event.key === " ";
}

function initInviteOpen({ target, cta, reduceMotion }) {
  if (!target) {
    return {
      activate() {}
    };
  }

  const openInvite = () => {
    target.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start"
    });
  };

  const handleKeyOpen = (event) => {
    if (!isActivationKey(event)) {
      return;
    }

    event.preventDefault();
    openInvite();
  };

  let activePlanet = null;

  if (cta) {
    cta.setAttribute("role", "button");
    cta.tabIndex = 0;
    cta.setAttribute("aria-label", "Открыть приглашение");
    cta.removeAttribute("aria-hidden");
    cta.addEventListener("click", openInvite);
    cta.addEventListener("keydown", handleKeyOpen);
  }

  return {
    activate(planet) {
      if (!planet || activePlanet === planet) {
        return;
      }

      if (activePlanet) {
        activePlanet.classList.remove("planet--scroll-active");
        activePlanet.removeAttribute("role");
        activePlanet.removeAttribute("aria-label");
        activePlanet.removeAttribute("tabindex");
        activePlanet.removeEventListener("click", openInvite);
        activePlanet.removeEventListener("keydown", handleKeyOpen);
      }

      activePlanet = planet;
      activePlanet.classList.remove("planet--scroll-ready");
      activePlanet.classList.add("planet--scroll-active");
      activePlanet.setAttribute("role", "button");
      activePlanet.setAttribute("aria-label", "Открыть приглашение");
      activePlanet.tabIndex = 0;
      activePlanet.addEventListener("click", openInvite);
      activePlanet.addEventListener("keydown", handleKeyOpen);
    }
  };
}

function boot() {
  const heroStage = document.querySelector("[data-hero-stage]");
  const leftPlanet = document.querySelector('[data-planet="left"]');
  const rightPlanet = document.querySelector('[data-planet="right"]');
  const centerPlanet = document.querySelector('[data-planet="center"]');
  const introText = document.querySelector("[data-intro-text]");
  const introTextSecond = document.querySelector("[data-intro-text-second]");
  const guestName = document.querySelector("[data-guest-name]");
  const planetCta = document.querySelector("[data-planet-cta]");
  const scene = document.querySelector("[data-scene]");
  const continuationStory = document.querySelector("[data-continuation-story]");
  const openTarget = document.querySelector("[data-open-target]");
  const namedStar = scene?.querySelector(".star-named");
  const floatingGuestStar = document.querySelector("[data-floating-guest-star]");

  if (!leftPlanet || !rightPlanet || !centerPlanet) {
    console.error("[scene] Planet elements not found: data-planet left/right/center");
    return;
  }

  const heroMinimalMode = true;
  const enableHeroNarration = true;
  const guestPlanet = getGuestPlanetFromUrl();
  const orbit = initOrbit({ leftPlanet, rightPlanet, centerPlanet, guestPlanet });
  const heroTimers = new Set();
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const halfOrbitDuration = (Math.PI / ORBIT_CONFIG.speed) * 16.6667;
  const orbitStart = ORBIT_CONFIG.appearDelay + ORBIT_CONFIG.appearDuration * 0.34;
  const introRevealDelay = ORBIT_CONFIG.appearDelay + ORBIT_CONFIG.appearDuration * 0.78;
  const memoryStart = orbitStart + halfOrbitDuration;
  const memoryEnd =
    memoryStart +
    ORBIT_CONFIG.memoryFlipDelay +
    ORBIT_CONFIG.memoryFlipDuration * 2 +
    ORBIT_CONFIG.memoryPauseDuration +
    ORBIT_CONFIG.memoryResumeDelay;
  const focusStart = memoryEnd;
  const guestRevealStart = memoryEnd + 520;
  const narrativeStart = guestRevealStart + 1220;
  const constellationStartDelay = narrativeStart;
  const constellationBuildDuration = getConstellationBuildDuration();
  const secondLineResponsePause = window.innerWidth <= 768 ? 240 : 320;
  const secondLineRevealStart = constellationStartDelay + constellationBuildDuration + secondLineResponsePause;
  const settledStart = secondLineRevealStart + (window.innerWidth <= 768 ? 620 : 720);
  const heroCheckpoints = {
    orbitStart,
    memoryStart,
    memoryEnd,
    focusStart,
    narrativeStart,
    secondLineRevealStart,
    guestRevealStart,
    settledStart
  };
  const memoryAssetsReady = preloadImages([
    "./assets/memory-left.png",
    "./assets/memory-right.png",
    "./assets/memory-center.png"
  ]);
  const guestStarTrail = initFloatingGuestStar({
    triggerStar: namedStar,
    floatingStar: floatingGuestStar
  });
  initContinuationStory(continuationStory);
  initRsvpForm(continuationStory || document);
  initRouteButtons(document);
  const inviteOpen = initInviteOpen({
    target: openTarget,
    cta: planetCta,
    reduceMotion
  });

  const scheduleHeroTask = (callback, delay) => {
    const timerId = window.setTimeout(() => {
      heroTimers.delete(timerId);
      callback();
    }, delay);

    heroTimers.add(timerId);
    return timerId;
  };

  if (enableHeroNarration) {
    initConstellation({
      root: scene,
      startDelay: constellationStartDelay
    });
  }

  if (reduceMotion) {
    setHeroStage(heroStage, HERO_STAGE.focus);
    orbit.collapseToSinglePlanet({ guestPlanet });
    if (enableHeroNarration && introText) {
      scheduleHeroTask(() => {
        introText.classList.add("is-visible");
      }, 320);
      if (introTextSecond) {
        scheduleHeroTask(() => {
          introTextSecond.classList.add("is-visible");
        }, 1900);
      }
    }
    scheduleHeroTask(() => {
      setHeroStage(heroStage, HERO_STAGE.settled);
      planetCta?.classList.add("is-visible");
      inviteOpen.activate(orbit.activateInvitePlanet());
    }, 2520);
    return;
  }

  const heroTimeline = [
    {
      stage: HERO_STAGE.calm,
      delay: 0
    },
    {
      stage: HERO_STAGE.reveal,
      delay: Math.max(0, ORBIT_CONFIG.appearDelay - 720)
    },
    {
      stage: HERO_STAGE.orbit,
      delay: heroCheckpoints.orbitStart
    },
    {
      stage: HERO_STAGE.memory,
      delay: heroCheckpoints.memoryStart,
      action() {
        memoryAssetsReady.then(() => {
          orbit.playMemorySequence();
        });
      }
    },
    {
      stage: HERO_STAGE.focus,
      delay: heroCheckpoints.focusStart,
      action() {
        orbit.collapseToSinglePlanet({ guestPlanet });
      }
    },
    {
      stage: HERO_STAGE.guest,
      delay: heroCheckpoints.guestRevealStart,
      action() {
        if (!heroMinimalMode && guestName) {
          guestName.classList.add("is-visible");
        }
        if (!heroMinimalMode) {
          guestStarTrail.activate();
        }
      }
    },
    {
      stage: HERO_STAGE.settled,
      delay: heroCheckpoints.settledStart,
      action() {
        planetCta?.classList.add("is-visible");
        inviteOpen.activate(orbit.activateInvitePlanet());
      }
    }
  ];

  heroTimeline.forEach(({ stage, delay, action }) => {
    scheduleHeroTask(() => {
      setHeroStage(heroStage, stage);
      action?.();
    }, delay);
  });

  if (!heroMinimalMode && introText) {
    scheduleHeroTask(() => {
      introText.classList.add("is-visible");
    }, introRevealDelay);
  }

  if (enableHeroNarration && introText) {
    scheduleHeroTask(() => {
      introText.classList.add("is-visible");
    }, heroCheckpoints.narrativeStart);
  }

  if (enableHeroNarration && introTextSecond) {
    scheduleHeroTask(() => {
      introTextSecond.classList.add("is-visible");
    }, heroCheckpoints.secondLineRevealStart);
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot, { once: true });
} else {
  boot();
}
