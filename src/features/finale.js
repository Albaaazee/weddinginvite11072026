const FINALE_HEADING = "Новая звезда уже на нашем небе";
const WEDDING_DATE = new Date("2026-07-11T00:00:00+04:00");
const FINALE_GUEST_STAR_URL = "/assets/finale-guest-star-crop.png";

function buildFinaleCopy({ guestName, companionName, attendanceBranch, hasCompanion }) {
  if (attendanceBranch === "declined") {
    return {
      heading: FINALE_HEADING,
      body:
        hasCompanion && companionName
          ? `${guestName} и ${companionName}, спасибо, что ответили нам. Даже если в этот день вы не рядом, ваши имена всё равно остаются частью нашего неба.`
          : "Спасибо, что ответили нам. Даже если в этот день вы не рядом, ваше имя всё равно остаётся частью нашего неба."
    };
  }

  return {
    heading: FINALE_HEADING,
    body:
      hasCompanion && companionName
        ? `${guestName} и ${companionName}, спасибо, что будете рядом с нами в этот день. Наше небо уже светится теплее благодаря вам двоим.`
        : "Спасибо, что будете рядом с нами в этот день. Наше небо уже светится теплее благодаря вам."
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

function getAcceptedCount(options = {}) {
  const acceptedCount = Number(options.acceptedCount);
  if (Number.isFinite(acceptedCount) && acceptedCount > 0) {
    return Math.round(acceptedCount);
  }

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
  const acceptedCount = Math.max(1, getAcceptedCount(options));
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
    acceptedCount,
    submissionCount: acceptedCount,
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

function createStarElement(star, { named = false } = {}) {
  const element = document.createElement("div");
  element.className = named ? "finale-star finale-star--named" : "finale-star";
  element.style.setProperty("--finale-star-size", `${star.size}`);

  if (!named) {
    element.style.setProperty("--finale-star-opacity", `${star.opacity}`);
    element.style.setProperty("--finale-star-delay", `${star.delay}s`);
    element.style.setProperty("--finale-star-duration", `${star.duration}s`);
    element.style.setProperty("--finale-star-drift", `${star.drift}px`);
    element.style.setProperty("--finale-star-lift", `${star.lift}px`);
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
  const starsNode = root.querySelector("[data-finale-named-stars]");

  root.hidden = false;
  root.setAttribute("aria-hidden", "false");
  root.dataset.finaleReady = "true";
  root.dataset.attendanceBranch = model.attendanceBranch;
  root.dataset.acceptedCount = String(model.acceptedCount);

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
    const acceptedCount = Number(data?.acceptedCount);
    if (data?.ok && Number.isFinite(acceptedCount) && acceptedCount > 0) {
      return Math.round(acceptedCount);
    }

    const submissionCount = Number(data?.submissionCount);

    if (!data?.ok || !Number.isFinite(submissionCount) || submissionCount < 1) {
      return 1;
    }

    return Math.round(submissionCount);
  } catch (error) {
    return 1;
  }
}
