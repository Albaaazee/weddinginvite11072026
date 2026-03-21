const FINALE_HEADING = "Новая звезда уже на нашем небе";
const WEDDING_DATE = new Date("2026-07-11T00:00:00+04:00");
const FINALE_GUEST_STAR_URL = "./assets/finale-guest-star-crop.png";

function hashSeed(seed) {
  let hash = 2166136261;

  for (let index = 0; index < seed.length; index += 1) {
    hash ^= seed.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }

  return hash >>> 0;
}

function createSeededRandom(seed) {
  let state = hashSeed(seed) || 1;

  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function buildFinaleCopy({ guestName, companionName, attendanceBranch, hasCompanion }) {
  if (attendanceBranch === "declined") {
    return {
      heading: FINALE_HEADING,
      body:
        hasCompanion && companionName
          ? `${guestName} и ${companionName}, спасибо, что откликнулись. Даже если в этот день вы не рядом, ваши имена всё равно остаются частью нашего неба.`
          : "Спасибо, что откликнулись. Даже если в этот день вы не рядом, ваше имя всё равно остаётся частью нашего неба."
    };
  }

  return {
    heading: FINALE_HEADING,
    body:
      hasCompanion && companionName
        ? `${guestName} и ${companionName}, спасибо, что откликнулись и будете рядом с нами в этот день. Наше небо уже светится теплее благодаря вам двоим.`
        : "Спасибо, что откликнулись и будете рядом с нами в этот день. Наше небо уже светится теплее благодаря вам."
  };
}

function formatCountdownValue(value) {
  return String(value).padStart(2, "0");
}

function getCountdownText(targetDate) {
  const remaining = Math.max(0, targetDate.getTime() - Date.now());
  const totalSeconds = Math.floor(remaining / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return `${days} д ${formatCountdownValue(hours)}:${formatCountdownValue(minutes)}:${formatCountdownValue(seconds)}`;
}

function getSubmissionCount(options = {}) {
  const submissionCount = Number(options.submissionCount);
  if (Number.isFinite(submissionCount) && submissionCount > 0) {
    return Math.round(submissionCount);
  }

  return 1;
}

export function buildFinaleModel(payload = {}, options = {}) {
  const guestName = String(payload.guestName || "Дорогой гость").trim() || "Дорогой гость";
  const companionName = String(payload.companionName || "").trim();
  const attendanceBranch = payload.attendanceBranch === "declined" ? "declined" : "attending";
  const isAttending = attendanceBranch === "attending";
  const hasCompanion = companionName.length > 0;
  const submissionCount = Math.max(1, getSubmissionCount(options));
  const copy = buildFinaleCopy({
    guestName,
    companionName,
    attendanceBranch,
    hasCompanion
  });

  return {
    guestName,
    companionName,
    attendanceBranch,
    isAttending,
    hasCompanion,
    submissionCount,
    heading: copy.heading,
    body: copy.body
  };
}

export function createNamedStars(model) {
  const namedStars = [
    {
      name: model.guestName,
      size: model.hasCompanion ? 1.24 : 1.36,
      accent: "guest"
    }
  ];

  if (model.hasCompanion) {
    namedStars.push({
      name: model.companionName,
      size: 1.14,
      accent: "companion"
    });
  }

  return namedStars;
}

export function createAmbientStars(model) {
  const submissionCount = Math.min(36, Math.max(10, Number(model.submissionCount || 1) + 8));
  const seed = `${model.guestName}:${model.companionName}:${model.submissionCount}`;
  const random = createSeededRandom(seed);

  return Array.from({ length: submissionCount }, (_, index) => ({
    size: (0.72 + random() * 1.2).toFixed(2),
    opacity: (0.18 + random() * 0.26).toFixed(2),
    delay: (random() * 4.6).toFixed(2),
    duration: (5.6 + random() * 4.4).toFixed(2),
    drift: Math.round((random() - 0.5) * 16),
    lift: Math.round((random() - 0.5) * 22),
    left: `${(8 + random() * 84).toFixed(2)}%`,
    top: `${(10 + ((index + random()) / submissionCount) * 62).toFixed(2)}%`
  }));
}

function createStarElement(star, { named = false } = {}) {
  const element = document.createElement("div");
  element.className = named ? "finale-star finale-star--named" : "finale-star finale-star--ambient";
  element.style.setProperty("--finale-star-size", `${star.size}`);

  if (!named) {
    element.style.setProperty("--finale-star-opacity", `${star.opacity}`);
    element.style.setProperty("--finale-star-delay", `${star.delay}s`);
    element.style.setProperty("--finale-star-duration", `${star.duration}s`);
    element.style.setProperty("--finale-star-drift", `${star.drift}px`);
    element.style.setProperty("--finale-star-lift", `${star.lift}px`);
    element.style.left = star.left;
    element.style.top = star.top;
    return element;
  }

  const icon = document.createElement("img");
  icon.className = "finale-star__icon";
  icon.src = FINALE_GUEST_STAR_URL;
  icon.alt = "";
  icon.width = 64;
  icon.height = 64;
  icon.decoding = "async";

  const label = document.createElement("span");
  label.className = "finale-star__label";
  label.textContent = star.name;
  element.append(icon, label);

  return element;
}

export function renderFinale(root, model) {
  if (!(root instanceof HTMLElement)) {
    return;
  }

  const headingNode = root.querySelector("[data-finale-heading]");
  const bodyNode = root.querySelector("[data-finale-body]");
  const countdownNode = root.querySelector("[data-finale-countdown]");
  const ambientNode = root.querySelector("[data-finale-ambient]");
  const starsNode = root.querySelector("[data-finale-named-stars]");

  root.hidden = false;
  root.setAttribute("aria-hidden", "false");
  root.dataset.finaleReady = "true";
  root.dataset.attendanceBranch = model.attendanceBranch;
  root.dataset.submissionCount = String(model.submissionCount);

  if (headingNode instanceof HTMLElement) {
    headingNode.textContent = model.heading;
  }

  if (bodyNode instanceof HTMLElement) {
    bodyNode.hidden = false;
    bodyNode.style.display = "block";
    bodyNode.style.visibility = "visible";
    bodyNode.style.opacity = "1";
    bodyNode.textContent = model.body;
  }

  if (countdownNode instanceof HTMLElement) {
    countdownNode.textContent = getCountdownText(WEDDING_DATE);
    root.__finaleCountdownTimer && window.clearInterval(root.__finaleCountdownTimer);
    root.__finaleCountdownTimer = window.setInterval(() => {
      countdownNode.textContent = getCountdownText(WEDDING_DATE);
    }, 1000);
  }

  if (ambientNode instanceof HTMLElement) {
    ambientNode.replaceChildren();
    createAmbientStars(model).forEach((star) => {
      ambientNode.appendChild(createStarElement(star));
    });
  }

  if (starsNode instanceof HTMLElement) {
    starsNode.hidden = false;
    starsNode.style.display = "grid";
    starsNode.style.visibility = "visible";
    starsNode.style.opacity = "1";
    starsNode.replaceChildren();

    const namedStars = createNamedStars(model);
    namedStars.forEach((star) => {
      starsNode.appendChild(createStarElement(star, { named: true }));
    });
  }

  window.requestAnimationFrame(() => {
    root.classList.add("is-visible");
  });
}

export async function loadSubmissionCount(endpoint) {
  if (!endpoint) {
    return 1;
  }

  try {
    const response = await fetch(endpoint, {
      method: "GET",
      headers: {
        Accept: "application/json"
      },
      cache: "no-store"
    });

    if (!response.ok) {
      return 1;
    }

    const data = await response.json();
    const submissionCount = Number(data?.submissionCount);

    if (!data?.ok || !Number.isFinite(submissionCount) || submissionCount < 1) {
      return 1;
    }

    return Math.round(submissionCount);
  } catch (error) {
    return 1;
  }
}
