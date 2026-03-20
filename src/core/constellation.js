function randomRange(min, max) {
  return min + Math.random() * (max - min);
}

export const STAR_APPEAR_ORDER = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

const CONNECTION_COUNT = 3;

const STAR_APPEAR_STEP_MS = {
  desktop: 560,
  mobile: 520
};

const LINE_APPEAR_STEP_MS = {
  desktop: 420,
  mobile: 380
};

const CONSTELLATION_BUILD_BUFFER_MS = 900;

function getTimingPreset(isCompactViewport) {
  return {
    starStep: isCompactViewport ? STAR_APPEAR_STEP_MS.mobile : STAR_APPEAR_STEP_MS.desktop,
    lineStep: isCompactViewport ? LINE_APPEAR_STEP_MS.mobile : LINE_APPEAR_STEP_MS.desktop
  };
}

export function getConstellationBuildDuration({ isCompactViewport = window.innerWidth <= 768 } = {}) {
  const { starStep, lineStep } = getTimingPreset(isCompactViewport);
  const starCount = STAR_APPEAR_ORDER.length;
  const lastStarReveal = starStep * Math.max(starCount - 1, 0);
  const lineBaseDelay = lastStarReveal + starStep + 360;
  const lastLineReveal = lineBaseDelay + lineStep * Math.max(CONNECTION_COUNT - 1, 0);

  return lastLineReveal + CONSTELLATION_BUILD_BUFFER_MS;
}

export function initConstellation({ root, startDelay = 0 } = {}) {
  if (!root) {
    return () => {};
  }

  const svg = root.querySelector(".constellation");
  if (!svg) {
    return () => {};
  }

  const stars = Array.from(svg.querySelectorAll(".star"));
  const lines = Array.from(svg.querySelectorAll(".line"));
  const timeouts = [];
  const isCompactViewport = window.innerWidth <= 768;

  lines.forEach((line) => {
    const len = line.getTotalLength();
    line.style.setProperty("--len", `${len}`);
  });

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) {
    stars.forEach((star) => star.classList.add("is-on", "twinkle"));
    lines.forEach((line) => line.classList.add("is-on"));
    return () => {};
  }

  const run = () => {
    const { starStep, lineStep } = getTimingPreset(isCompactViewport);
    const starsInOrder = STAR_APPEAR_ORDER.map((index) => stars[index]).filter(Boolean);
    const lineBaseDelay = starStep * starsInOrder.length + 360;
    const twinkleDelay = getConstellationBuildDuration({ isCompactViewport });

    starsInOrder.forEach((star, index) => {
      const delay = index * starStep;
      const timer = window.setTimeout(() => {
        star.classList.add("is-on");
      }, delay);
      timeouts.push(timer);
    });

    lines.forEach((line, index) => {
      const delay = lineBaseDelay + index * lineStep;
      const timer = window.setTimeout(() => {
        line.classList.add("is-on");
      }, delay);
      timeouts.push(timer);
    });

    const twinkleTimer = window.setTimeout(() => {
      stars.forEach((star) => {
        star.style.setProperty("--twinkle-delay", `${randomRange(0, 1.8).toFixed(2)}s`);
        star.style.setProperty("--twinkle-dur", `${randomRange(5.8, 8.2).toFixed(2)}s`);
        star.classList.add("twinkle");
      });
    }, twinkleDelay);
    timeouts.push(twinkleTimer);
  };

  timeouts.push(window.setTimeout(run, startDelay));

  return () => {
    timeouts.forEach((timer) => window.clearTimeout(timer));
  };
}
