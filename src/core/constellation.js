function randomRange(min, max) {
  return min + Math.random() * (max - min);
}

const DESKTOP_STARS = [
  { x: 76, y: 210, size: 30 },
  { x: 184, y: 142, size: 30 },
  { x: 312, y: 88, size: 29 },
  { x: 458, y: 164, size: 31 },
  { x: 596, y: 110, size: 30 },
  { x: 714, y: 194, size: 29 },
  { x: 846, y: 124, size: 30 },
  { x: 938, y: 228, size: 29 }
];

const MOBILE_STARS = [
  { x: 64, y: 264, size: 32 },
  { x: 176, y: 180, size: 31 },
  { x: 302, y: 122, size: 31 },
  { x: 438, y: 198, size: 32 },
  { x: 576, y: 136, size: 31 },
  { x: 704, y: 224, size: 31 },
  { x: 838, y: 166, size: 32 },
  { x: 946, y: 254, size: 31 }
];

export const STAR_APPEAR_ORDER = [0, 2, 1, 4, 3, 6, 5, 7];
export const CONNECTIONS = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 5],
  [5, 6],
  [6, 7]
];

const STAR_APPEAR_STEP_MS = {
  desktop: 360,
  mobile: 340
};

const LINE_APPEAR_STEP_MS = {
  desktop: 240,
  mobile: 220
};

const CONSTELLATION_BUILD_BUFFER_MS = 900;

function createStarNode(index, config) {
  const group = document.createElementNS("http://www.w3.org/2000/svg", "g");
  group.classList.add("star");
  group.dataset.index = String(index);
  group.setAttribute("transform", `translate(${config.x} ${config.y})`);

  const graphic = document.createElementNS("http://www.w3.org/2000/svg", "g");
  graphic.classList.add("star__graphic");

  const haloOuter = document.createElementNS("http://www.w3.org/2000/svg", "circle");
  haloOuter.classList.add("star__halo", "star__halo--outer");
  haloOuter.setAttribute("r", String(config.size * 0.62));

  const haloInner = document.createElementNS("http://www.w3.org/2000/svg", "circle");
  haloInner.classList.add("star__halo", "star__halo--inner");
  haloInner.setAttribute("r", String(config.size * 0.3));

  const spark = document.createElementNS("http://www.w3.org/2000/svg", "path");
  spark.classList.add("star__spark");
  const outer = config.size * 0.48;
  const inner = config.size * 0.18;
  spark.setAttribute(
    "d",
    `M 0 -${outer} C ${inner} -${inner}, ${inner} -${inner}, ${outer} 0 C ${inner} ${inner}, ${inner} ${inner}, 0 ${outer} C -${inner} ${inner}, -${inner} ${inner}, -${outer} 0 C -${inner} -${inner}, -${inner} -${inner}, 0 -${outer} Z`
  );

  const core = document.createElementNS("http://www.w3.org/2000/svg", "circle");
  core.classList.add("star__core");
  core.setAttribute("r", String(config.size * 0.12));

  graphic.appendChild(haloOuter);
  graphic.appendChild(haloInner);
  graphic.appendChild(spark);
  graphic.appendChild(core);
  group.appendChild(graphic);
  return group;
}

function createLineNode(from, to) {
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.classList.add("line");
  const midpointX = (from.x + to.x) / 2;
  const midpointY = (from.y + to.y) / 2;
  const arcDirection = to.y >= from.y ? -1 : 1;
  const bend = Math.min(34, Math.max(18, Math.abs(to.x - from.x) * 0.08));
  const controlX = midpointX;
  const controlY = midpointY + bend * arcDirection;
  path.setAttribute("d", `M${from.x} ${from.y} Q${controlX} ${controlY} ${to.x} ${to.y}`);
  return path;
}

function getTimingPreset(isCompactViewport) {
  return {
    starStep: isCompactViewport ? STAR_APPEAR_STEP_MS.mobile : STAR_APPEAR_STEP_MS.desktop,
    lineStep: isCompactViewport ? LINE_APPEAR_STEP_MS.mobile : LINE_APPEAR_STEP_MS.desktop
  };
}

export function getConstellationBuildDuration({ isCompactViewport = window.innerWidth <= 768 } = {}) {
  const { starStep, lineStep } = getTimingPreset(isCompactViewport);
  const starCount = STAR_APPEAR_ORDER.length;
  const connectionCount = CONNECTIONS.length;
  const lastStarReveal = starStep * Math.max(starCount - 1, 0);
  const lineBaseDelay = lastStarReveal + starStep + 280;
  const lastLineReveal = lineBaseDelay + lineStep * Math.max(connectionCount - 1, 0);

  return lastLineReveal + CONSTELLATION_BUILD_BUFFER_MS;
}

export function initConstellation({ root, startDelay = 0 } = {}) {
  if (!root) {
    return () => {};
  }

  const svg = root.querySelector(".constellation");
  const starsLayer = svg?.querySelector("[data-constellation-stars]");
  const linesLayer = svg?.querySelector("[data-constellation-lines]");
  if (!svg || !starsLayer || !linesLayer) {
    return () => {};
  }

  const starConfigs = window.innerWidth <= 768 ? MOBILE_STARS : DESKTOP_STARS;
  starsLayer.replaceChildren(...starConfigs.map((config, index) => createStarNode(index, config)));
  linesLayer.replaceChildren(
    ...CONNECTIONS.map(([fromIndex, toIndex]) => createLineNode(starConfigs[fromIndex], starConfigs[toIndex]))
  );

  const stars = Array.from(starsLayer.querySelectorAll(".star"));
  const lines = Array.from(linesLayer.querySelectorAll(".line"));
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
    const lineBaseDelay = starStep * starsInOrder.length + 280;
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
        star.style.setProperty("--twinkle-delay", `${randomRange(0, 1.4).toFixed(2)}s`);
        star.style.setProperty("--twinkle-dur", `${randomRange(4.4, 6.2).toFixed(2)}s`);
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
