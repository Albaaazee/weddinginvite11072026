import { initOrbit, ORBIT_CONFIG } from "./core/orbit.js?v=20260323b";
import { getConstellationBuildDuration, initConstellation } from "./core/constellation.js?v=20260323b";
import { buildFinaleModel, loadSubmissionCount, renderFinale } from "./features/finale.js?v=20260323b";
import { initFinaleAudio } from "./features/audio.js?v=20260323b";
import { initSiteLocale, onLocaleChange, t } from "./features/i18n.js?v=20260323b";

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

function initHeroViewportLock(heroStage) {
  if (!(heroStage instanceof HTMLElement)) {
    return {
      lock() {},
      destroy() {}
    };
  }

  let resizeFrame = 0;
  let isLocked = false;

  const applyHeight = (height) => {
    const nextHeight = Math.max(1, Math.round(height));
    heroStage.style.setProperty("--hero-stage-height", `${nextHeight}px`);
  };

  const syncHeight = () => {
    if (isLocked) {
      return;
    }

    applyHeight(window.innerHeight || heroStage.getBoundingClientRect().height);
  };

  const handleResize = () => {
    if (resizeFrame) {
      window.cancelAnimationFrame(resizeFrame);
    }

    resizeFrame = window.requestAnimationFrame(() => {
      resizeFrame = 0;
      syncHeight();
    });
  };

  syncHeight();
  window.addEventListener("resize", handleResize);
  window.addEventListener("orientationchange", handleResize);

  return {
    lock() {
      isLocked = true;
      applyHeight(heroStage.getBoundingClientRect().height);
    },
    destroy() {
      if (resizeFrame) {
        window.cancelAnimationFrame(resizeFrame);
        resizeFrame = 0;
      }

      window.removeEventListener("resize", handleResize);
      window.removeEventListener("orientationchange", handleResize);
    }
  };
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

function normalizeRsvpPayload({
  guestName,
  attendance,
  hasCompanion,
  companionName,
  drinks,
  earlyArrival,
  note
}) {
  const isAttending = attendance === "yes";
  const trimmedCompanionName = String(companionName || "").trim();
  const hasCompanionValue = isAttending && (Boolean(hasCompanion) || trimmedCompanionName.length >= 2);

  return {
    schemaVersion: "rsvp-v1",
    source: "wedding-invite",
    guestName,
    guestPlanet: getGuestPlanetFromUrl(),
    attendance,
    attendanceBranch: isAttending ? "attending" : "declined",
    isAttending,
    hasCompanion: hasCompanionValue,
    companionName: isAttending ? trimmedCompanionName : "",
    drinks: isAttending ? drinks : [],
    earlyArrival: isAttending ? earlyArrival : "",
    note,
    userAgent: window.navigator.userAgent,
    submittedAt: new Date().toISOString()
  };
}

async function submitRsvpToEndpoint(endpoint, payload) {
  const request = (async () => {
    const response = await fetch(endpoint, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "text/plain;charset=utf-8"
      },
      body: JSON.stringify(payload)
    });

    if (response.type === "opaque") {
      // Apps Script web apps don't expose CORS headers for browser JSON clients.
      // `no-cors` lets the request reach the endpoint; an opaque response still
      // indicates the browser completed the network handoff successfully.
      return {
        ok: true,
        opaque: true
      };
    }

    let data = null;

    try {
      data = await response.json();
    } catch (error) {
      data = null;
    }

    if (!response.ok || data?.ok === false) {
      throw new Error(data?.error || "RSVP_SUBMIT_FAILED");
    }

    return data;
  })().catch((error) => ({ __error: error }));

  const useSoftTimeout = endpoint.includes("script.google.com/macros/");
  const result = useSoftTimeout
    ? await Promise.race([
        request,
        new Promise((resolve) => {
          window.setTimeout(() => {
            resolve({
              ok: true,
              opaque: true,
              assumedDelivered: true
            });
          }, 2600);
        })
      ])
    : await request;

  if (result && typeof result === "object" && "__error" in result) {
    throw result.__error;
  }

  return result;
}

function initRsvpForm(root = document) {
  const form = root.querySelector("[data-rsvp-form]");
  if (!form) {
    return;
  }

  const guestNameInput = form.querySelector("[data-guest-input]");
  const companionWrap = form.querySelector("[data-companion-wrap]");
  const companionInput = form.querySelector("[data-companion-input]");
  const attendanceRadios = Array.from(form.querySelectorAll('input[name="attendance"]'));
  const earlyArrivalRadios = Array.from(form.querySelectorAll('input[name="earlyArrival"]'));
  const drinkCheckboxes = Array.from(form.querySelectorAll('input[name="drinks"]'));
  const noteInput = form.querySelector('textarea[name="note"]');
  const status = form.querySelector("[data-rsvp-status]");
  const submitButton = form.querySelector(".rsvp-submit");
  const endpoint = form.dataset.rsvpEndpoint?.trim() || "";
  const finaleStage = document.querySelector("[data-finale-stage]");
  const finaleScreen = document.querySelector("[data-finale-screen]");
  const finaleHeading = document.querySelector("[data-finale-heading]");
  const attendanceOnlySections = Array.from(form.querySelectorAll("[data-rsvp-attending-only]"));
  const errorNodes = new Map(
    Array.from(form.querySelectorAll("[data-error-for]")).map((node) => [node.dataset.errorFor, node])
  );
  let finaleRenderVersion = 0;
  let latestFinalePayload = null;
  let latestSubmissionCount = 1;
  const fieldConfigs = new Map([
    [
      "guestName",
      {
        wrapper: errorNodes.get("guestName")?.closest(".rsvp-fieldset") || null,
        inputs: guestNameInput ? [guestNameInput] : []
      }
    ],
    [
      "attendance",
      {
        wrapper: errorNodes.get("attendance")?.closest(".rsvp-fieldset") || null,
        inputs: attendanceRadios
      }
    ],
    [
      "companionName",
      {
        wrapper: companionWrap || null,
        inputs: companionInput ? [companionInput] : []
      }
    ],
    [
      "earlyArrival",
      {
        wrapper: errorNodes.get("earlyArrival")?.closest(".rsvp-fieldset") || null,
        inputs: earlyArrivalRadios
      }
    ]
  ]);

  const setFieldInvalid = (key, isInvalid) => {
    const config = fieldConfigs.get(key);
    if (!config) {
      return;
    }

    config.wrapper?.classList.toggle("is-invalid", isInvalid);

    if (config.wrapper) {
      config.wrapper.setAttribute("aria-invalid", isInvalid ? "true" : "false");
    }

    config.inputs.forEach((input) => {
      input.setAttribute("aria-invalid", isInvalid ? "true" : "false");
    });
  };

  const clearStatus = () => {
    status?.classList.remove("is-success", "is-error", "is-pending");
    if (status) {
      status.textContent = "";
      delete status.dataset.messageKey;
    }
  };

  const setStatus = (type, messageKey) => {
    if (!status) {
      return;
    }

    status.classList.remove("is-success", "is-error", "is-pending");
    if (type) {
      status.classList.add(type);
    }
    status.dataset.messageKey = messageKey || "";
    status.textContent = messageKey ? t(messageKey) : "";
  };

  const setSubmitting = (isSubmitting) => {
    if (submitButton instanceof HTMLButtonElement) {
      submitButton.disabled = isSubmitting;
      submitButton.setAttribute("aria-busy", isSubmitting ? "true" : "false");
    }
  };

  const clearErrors = () => {
    errorNodes.forEach((node) => {
      node.textContent = "";
      delete node.dataset.messageKey;
    });
    fieldConfigs.forEach((_, key) => {
      setFieldInvalid(key, false);
    });
    clearStatus();
  };

  const setError = (key, messageKey) => {
    const node = errorNodes.get(key);
    if (node) {
      node.dataset.messageKey = messageKey || "";
      node.textContent = messageKey ? t(messageKey) : "";
    }
    setFieldInvalid(key, Boolean(messageKey));
  };

  const clearFieldError = (key) => {
    const node = errorNodes.get(key);
    if (node) {
      node.textContent = "";
      delete node.dataset.messageKey;
    }
    setFieldInvalid(key, false);
  };

  const getRadioValue = (name) => {
    const selected = form.querySelector(`input[name="${name}"]:checked`);
    return selected?.value || "";
  };

  const showFinaleScene = async (payload) => {
    if (!(finaleStage instanceof HTMLElement) || !(finaleScreen instanceof HTMLElement)) {
      return;
    }

    latestFinalePayload = payload;
    finaleRenderVersion += 1;
    const renderVersion = finaleRenderVersion;
    let currentModel = buildFinaleModel(payload);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    latestSubmissionCount = currentModel.submissionCount;

    finaleStage.hidden = false;
    renderFinale(finaleScreen, currentModel);
    document.body.classList.add("finale-visible");
    finaleStage.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start"
    });
    finaleHeading?.focus({ preventScroll: true });

    const submissionCount = await loadSubmissionCount(endpoint);
    if (renderVersion !== finaleRenderVersion || submissionCount === currentModel.submissionCount) {
      return;
    }

    latestSubmissionCount = submissionCount;
    currentModel = buildFinaleModel(payload, { submissionCount });
    renderFinale(finaleScreen, currentModel);
  };

  onLocaleChange(() => {
    errorNodes.forEach((node) => {
      if (node.dataset.messageKey) {
        node.textContent = t(node.dataset.messageKey);
      }
    });

    if (status?.dataset.messageKey) {
      status.textContent = t(status.dataset.messageKey);
    }

    if (
      latestFinalePayload &&
      finaleStage instanceof HTMLElement &&
      finaleScreen instanceof HTMLElement &&
      !finaleStage.hidden
    ) {
      renderFinale(finaleScreen, buildFinaleModel(latestFinalePayload, { submissionCount: latestSubmissionCount }));
    }
  });

  const toggleAttendanceSections = () => {
    const isAttending = getRadioValue("attendance") === "yes";

    attendanceOnlySections.forEach((section) => {
      section.hidden = !isAttending;
      section.setAttribute("aria-hidden", isAttending ? "false" : "true");

      Array.from(section.querySelectorAll("input, select, textarea, button")).forEach((control) => {
        control.disabled = !isAttending;
      });
    });

    if (!isAttending) {
      clearFieldError("companionName");
      clearFieldError("earlyArrival");
      if (companionInput) {
        companionInput.value = "";
      }
    }
  };

  const attachGroupListeners = (inputs, key, onChange) => {
    inputs.forEach((input) => {
      input.addEventListener("change", () => {
        clearStatus();
        clearFieldError(key);
        onChange?.();
      });
    });
  };

  form.addEventListener("input", clearStatus);
  form.addEventListener("change", clearStatus);

  attachGroupListeners(attendanceRadios, "attendance", () => {
    toggleAttendanceSections();

    if (getRadioValue("attendance") !== "yes") {
      clearFieldError("companionName");
      clearFieldError("earlyArrival");
    }
  });
  attachGroupListeners(earlyArrivalRadios, "earlyArrival");

  companionInput?.addEventListener("input", () => {
    clearStatus();
    const length = companionInput.value.trim().length;
    if (length === 0 || length >= 2) {
      clearFieldError("companionName");
    }
  });
  guestNameInput?.addEventListener("input", () => {
    clearStatus();
    if (guestNameInput.value.trim().length >= 2) {
      clearFieldError("guestName");
    }
  });

  drinkCheckboxes.forEach((checkbox) => {
    checkbox.addEventListener("change", clearStatus);
  });
  noteInput?.addEventListener("input", clearStatus);

  toggleAttendanceSections();

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    clearErrors();

    const attendance = getRadioValue("attendance");
    const earlyArrival = getRadioValue("earlyArrival");
    const guestName = guestNameInput?.value.trim() || "";
    const companionName = companionInput?.value.trim() || "";
    const isAttending = attendance === "yes";
    const hasCompanion = isAttending && companionName.length >= 2;
    let hasError = false;
    let firstInvalidControl = null;

    const setFirstInvalidControl = (control) => {
      if (!firstInvalidControl && control) {
        firstInvalidControl = control;
      }
    };

    if (guestName.length < 2) {
      setError("guestName", "rsvp.error.guestName");
      hasError = true;
      setFirstInvalidControl(guestNameInput);
    }

    if (!attendance) {
      setError("attendance", "rsvp.error.attendance");
      hasError = true;
      setFirstInvalidControl(attendanceRadios[0]);
    }

    if (isAttending && companionName.length === 1) {
      setError("companionName", "rsvp.error.companionName");
      hasError = true;
      setFirstInvalidControl(companionInput);
    }

    if (isAttending && !earlyArrival) {
      setError("earlyArrival", "rsvp.error.earlyArrival");
      hasError = true;
      setFirstInvalidControl(earlyArrivalRadios[0]);
    }

    if (hasError) {
      setStatus("is-error", "rsvp.error.form");
      firstInvalidControl?.focus();
      return;
    }

    const formData = new FormData(form);
    const payload = normalizeRsvpPayload({
      guestName,
      attendance,
      hasCompanion,
      companionName,
      drinks: formData.getAll("drinks"),
      earlyArrival,
      note: (formData.get("note") || "").toString().trim()
    });
    const finalePromise = showFinaleScene(payload);

    form.dispatchEvent(new CustomEvent("rsvp:submit", { detail: payload }));
    console.info("[RSVP] Payload ready to send", payload);

    if (!endpoint) {
      setStatus("is-success", "rsvp.status.successLocal");
      await finalePromise;
      return;
    }

    setSubmitting(true);
    setStatus("is-pending", "rsvp.status.pending");

    try {
      await submitRsvpToEndpoint(endpoint, payload);
      setStatus("is-success", "rsvp.status.success");
      await finalePromise;
    } catch (error) {
      console.error("[RSVP] Submit failed", error);
      setStatus("is-error", "rsvp.status.error");
      await finalePromise;
    } finally {
      setSubmitting(false);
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

function initInviteOpen({ target, cta, reduceMotion, onOpen }) {
  if (!target) {
    return {
      activate() {}
    };
  }

  let openGuardTimer = 0;
  let hasOpened = false;
  let isOpening = false;

  const blurActiveTrigger = () => {
    const activeElement = document.activeElement;
    if (activeElement instanceof HTMLElement) {
      activeElement.blur();
    }
  };

  const clearOpenGuard = () => {
    if (openGuardTimer) {
      window.clearTimeout(openGuardTimer);
      openGuardTimer = 0;
    }

    isOpening = false;
  };

  const scheduleOpenGuardRelease = (targetTop) => {
    const distance = Math.abs(window.scrollY - targetTop);
    const guardDuration = distance < 12 ? 0 : 160;

    if (guardDuration === 0) {
      window.requestAnimationFrame(clearOpenGuard);
      return;
    }

    openGuardTimer = window.setTimeout(() => {
      clearOpenGuard();
    }, guardDuration);
  };

  const openInvite = () => {
    if (isOpening) {
      return;
    }

    isOpening = true;
    blurActiveTrigger();

    if (!hasOpened) {
      hasOpened = true;
      onOpen?.();
      if (activePlanet) {
        activePlanet.classList.remove("planet--scroll-active", "planet--scroll-ready");
        detachInviteTrigger(activePlanet);
      }
      if (cta) {
        cta.classList.remove("is-visible");
        cta.setAttribute("aria-hidden", "true");
        detachInviteTrigger(cta);
      }
      document.body.classList.add("invite-opened");
      window.requestAnimationFrame(() => {
        window.scrollTo({
          top: 0,
          behavior: "auto"
        });
        scheduleOpenGuardRelease(0);
      });
      return;
    }

    const targetTop = Math.max(0, Math.round(target.getBoundingClientRect().top + window.scrollY));
    window.scrollTo({
      top: targetTop,
      behavior: "auto"
    });
    scheduleOpenGuardRelease(targetTop);
  };

  const handleKeyOpen = (event) => {
    if (!isActivationKey(event)) {
      return;
    }

    event.preventDefault();
    openInvite();
  };

  let activePlanet = null;
  const refreshTriggerLabels = () => {
    if (activePlanet) {
      activePlanet.setAttribute("aria-label", t("hero.openInvite"));
    }

    if (cta) {
      cta.setAttribute("aria-label", t("hero.openInvite"));
    }
  };

  const attachInviteTrigger = (node) => {
    if (!node) {
      return;
    }

    node.setAttribute("role", "button");
    node.setAttribute("aria-label", t("hero.openInvite"));
    node.tabIndex = 0;
    node.addEventListener("click", openInvite);
    node.addEventListener("keydown", handleKeyOpen);
  };
  const detachInviteTrigger = (node) => {
    if (!node) {
      return;
    }

    node.removeAttribute("role");
    node.removeAttribute("aria-label");
    node.removeAttribute("tabindex");
    node.removeEventListener("click", openInvite);
    node.removeEventListener("keydown", handleKeyOpen);
  };

  if (cta) {
    cta.removeAttribute("aria-hidden");
  }

  onLocaleChange(refreshTriggerLabels);

  return {
    activate(planet) {
      if (hasOpened) {
        return;
      }

      if (!planet || activePlanet === planet) {
        return;
      }

      if (activePlanet) {
        activePlanet.classList.remove("planet--scroll-active");
        detachInviteTrigger(activePlanet);
      }

      activePlanet = planet;
      activePlanet.classList.remove("planet--scroll-ready");
      activePlanet.classList.add("planet--scroll-active");
      attachInviteTrigger(activePlanet);
    }
  };
}

function boot() {
  initSiteLocale();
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
  const heroViewportLock = initHeroViewportLock(heroStage);
  const guestPlanet = getGuestPlanetFromUrl();
  const orbit = initOrbit({ leftPlanet, rightPlanet, centerPlanet, guestPlanet });
  const heroTimers = new Set();
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const halfOrbitDuration = (Math.PI / ORBIT_CONFIG.speed) * 16.6667;
  const focusPlanetSettleDuration = 2200;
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
  const guestRevealStart = focusStart + focusPlanetSettleDuration;
  const invitePlanetDropStart = guestRevealStart + (window.innerWidth <= 768 ? 160 : 220);
  const narrativeStart = invitePlanetDropStart + (window.innerWidth <= 768 ? 920 : 1040);
  const constellationStartDelay = narrativeStart;
  const constellationBuildDuration = getConstellationBuildDuration();
  const secondLineResponsePause = window.innerWidth <= 768 ? 420 : 520;
  const secondLineRevealStart = constellationStartDelay + constellationBuildDuration + secondLineResponsePause;
  const settledStart = invitePlanetDropStart;
  const inviteLabelRevealDelay = secondLineRevealStart - invitePlanetDropStart + (window.innerWidth <= 768 ? 880 : 980);
  const heroCheckpoints = {
    orbitStart,
    memoryStart,
    memoryEnd,
    focusStart,
    invitePlanetDropStart,
    narrativeStart,
    secondLineRevealStart,
    guestRevealStart,
    settledStart
  };
  const memoryAssetsReady = preloadImages([
    "./assets/memory-left.png",
    "./assets/memory-right.png",
    "./assets/%D1%81%D0%B5%D1%80%D0%B4%D1%86%D0%B5.png",
    "./assets/%D0%BC%D0%B0%D0%BB%D0%B5%D0%BD%D1%8C%D0%BA%D0%B0%D1%8F%20%D0%BF%D0%BB%D0%B0%D0%BD%D0%B5%D1%82%D0%B0.png",
    "./assets/%D0%B1%D0%B0%D1%88%D0%BA%D0%B8%D1%80%D0%B8%D1%8F.png",
    "./assets/%D1%83%D0%BB%D1%8C%D1%8F%D0%BD%D0%BE%D0%B2%D1%81%D0%BA.png",
    "./assets/planet-center.png",
    "./assets/finale-guest-star-crop.png",
    "./assets/трубка.png",
    "./assets/иснт.png"
  ]);
  const guestStarTrail = initFloatingGuestStar({
    triggerStar: namedStar,
    floatingStar: floatingGuestStar
  });
  initFinaleAudio(document.body, {
    volume: 0.42
  });
  initContinuationStory(continuationStory);
  initRsvpForm(continuationStory || document);
  initRouteButtons(document);
  const stopConstellation = enableHeroNarration
    ? initConstellation({
        root: scene,
        startDelay: constellationStartDelay
      })
    : () => {};
  const inviteOpen = initInviteOpen({
    target: openTarget,
    cta: planetCta,
    reduceMotion,
    onOpen() {
      heroTimers.forEach((timerId) => {
        window.clearTimeout(timerId);
      });
      heroTimers.clear();
      heroViewportLock.lock();
      orbit.destroy();
      stopConstellation();
      guestStarTrail.reset();
      if (heroStage) {
        setHeroStage(heroStage, HERO_STAGE.settled);
      }
    }
  });

  const bindPlanetMemoryPreview = (planet, planetKey) => {
    if (!planet) {
      return;
    }

    const handlePreview = (event) => {
      event.preventDefault();
      if (document.body.classList.contains("invite-opened")) {
        return;
      }

      orbit.previewForegroundPlanetMemory?.(planetKey);
    };

    planet.addEventListener("pointerup", handlePreview);
  };

  bindPlanetMemoryPreview(leftPlanet, "left");
  bindPlanetMemoryPreview(rightPlanet, "right");

  const scheduleHeroTask = (callback, delay) => {
    const timerId = window.setTimeout(() => {
      heroTimers.delete(timerId);
      callback();
    }, delay);

    heroTimers.add(timerId);
    return timerId;
  };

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
      inviteOpen.activate(orbit.activateInvitePlanet());
      scheduleHeroTask(() => {
        planetCta?.classList.add("is-visible");
      }, 520);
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
        inviteOpen.activate(orbit.activateInvitePlanet());
        scheduleHeroTask(() => {
          planetCta?.classList.add("is-visible");
        }, inviteLabelRevealDelay);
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
