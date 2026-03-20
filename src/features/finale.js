const ATTENDING_HEADING = "Финальная звёздная сцена";
const DECLINED_HEADING = "Финальная звёздная сцена";

function hashString(value) {
  let hash = 2166136261;

  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }

  return hash >>> 0;
}

function createSeededRandom(seed) {
  let state = seed || 1;

  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function buildFinaleCopy({ guestName, companionName, attendanceBranch, hasCompanion }) {
  if (attendanceBranch === "declined") {
    return {
      heading: DECLINED_HEADING,
      body: `${guestName}, спасибо, что были с нами в этом приглашении. Нам будет жаль не увидеть вас в этот день рядом, но ваше имя всё равно остаётся в нашем небе очень тёплым светом.`,
      companion: hasCompanion && companionName
        ? `И звезда ${companionName} тоже будет сиять рядом с вами в этом маленьком созвездии памяти о нашем дне.`
        : ""
    };
  }

  return {
    heading: ATTENDING_HEADING,
    body: `${guestName}, спасибо, что откликнулись на наше приглашение. Нам очень радостно знать, что в этот день наше небо станет ярче именно благодаря вам.`,
    companion: hasCompanion && companionName
      ? `Теперь рядом загораются сразу две именные звезды: ${guestName} и ${companionName}.`
      : ""
  };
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
  const hasCompanion = Boolean(payload.hasCompanion && companionName);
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
    body: copy.body,
    companion: copy.companion
  };
}

export function createNamedStars(model) {
  const namedStars = [
    {
      name: model.guestName,
      size: model.hasCompanion ? 1.24 : 1.38,
      accent: "guest"
    }
  ];

  if (model.hasCompanion) {
    namedStars.push({
      name: model.companionName,
      size: 1.16,
      accent: "companion"
    });
  }

  return namedStars;
}

function createAmbientStars(model, namedStarCount) {
  const seed = hashString(`${model.guestName}|${model.companionName}|${model.acceptedCount}`);
  const random = createSeededRandom(seed);
  const total = Math.max(namedStarCount, model.acceptedCount);
  const ambientStars = [];

  for (let index = 0; index < total; index += 1) {
    ambientStars.push({
      size: 0.46 + random() * 0.38,
      delay: (random() * 1.2).toFixed(2),
      duration: (4.8 + random() * 2.4).toFixed(2),
      opacity: (0.16 + random() * 0.28).toFixed(2),
      drift: ((random() - 0.5) * 18).toFixed(2),
      lift: ((random() - 0.5) * 10).toFixed(2)
    });
  }

  return ambientStars;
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

  const halo = document.createElement("span");
  halo.className = "finale-star__halo";
  halo.setAttribute("aria-hidden", "true");
  element.appendChild(halo);

  const label = document.createElement("span");
  label.className = "finale-star__label";
  label.textContent = star.name;
  element.appendChild(label);

  return element;
}

export function renderFinale(root, model) {
  if (!(root instanceof HTMLElement)) {
    return;
  }

  const headingNode = root.querySelector("[data-finale-heading]");
  const bodyNode = root.querySelector("[data-finale-body]");
  const companionNode = root.querySelector("[data-finale-companion]");
  const starsNode = root.querySelector("[data-finale-stars]");

  root.hidden = false;
  root.setAttribute("aria-hidden", "false");
  root.dataset.attendanceBranch = model.attendanceBranch;
  root.dataset.acceptedCount = String(model.acceptedCount);

  headingNode.textContent = model.heading;
  bodyNode.textContent = model.body;

  if (companionNode instanceof HTMLElement) {
    companionNode.hidden = !model.companion;
    companionNode.textContent = model.companion;
  }

  if (starsNode instanceof HTMLElement) {
    starsNode.replaceChildren();

    const namedStars = createNamedStars(model);
    const ambientStars = createAmbientStars(model, namedStars.length);
    let cursor = 0;

    namedStars.forEach((star, index) => {
      const nextCursor = Math.round(((index + 1) * ambientStars.length) / (namedStars.length + 1));

      ambientStars.slice(cursor, nextCursor).forEach((ambientStar) => {
        starsNode.appendChild(createStarElement(ambientStar));
      });

      starsNode.appendChild(createStarElement(star, { named: true }));
      cursor = nextCursor;
    });

    ambientStars.slice(cursor).forEach((ambientStar) => {
      starsNode.appendChild(createStarElement(ambientStar));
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
