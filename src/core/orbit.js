const ORBIT_CONFIG = {
  radiusX: 248,
  radiusY: 60,
  speed: 0.006,
  minScale: 0.86,
  maxScale: 1.1,
  backOpacity: 0.64,
  backBlur: 1.1,
  appearDelay: 2200,
  appearDuration: 2600,
  memoryPauseDuration: 1700,
  memoryFlipDelay: 1080,
  memoryFlipDuration: 1220,
  memoryResumeDelay: 1160
};

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function lerp(start, end, progress) {
  return start + (end - start) * progress;
}

function easeOutCubic(progress) {
  return 1 - Math.pow(1 - progress, 3);
}

function setStyleIfChanged(element, property, value) {
  if (element.style[property] !== value) {
    element.style[property] = value;
  }
}

function getResponsiveConfig() {
  if (window.innerWidth <= 768) {
    return {
      radiusX: Math.min(window.innerWidth * 0.25, 112),
      radiusY: Math.min(window.innerWidth * 0.075, 32)
    };
  }

  return {
    radiusX: Math.min(window.innerWidth * 0.19, ORBIT_CONFIG.radiusX),
    radiusY: Math.min(window.innerWidth * 0.042, ORBIT_CONFIG.radiusY)
  };
}

function setPlanetState(planet, x, y, scale, opacity, blur, zIndex) {
  const transform = `translate(-50%, -50%) translate(${x}px, ${y}px) scale(${scale})`;
  const opacityValue = String(Number(opacity.toFixed(4)));
  const filterValue = `blur(${Math.max(0, blur).toFixed(2)}px)`;
  const zIndexValue = String(zIndex);

  setStyleIfChanged(planet, "transform", transform);
  setStyleIfChanged(planet, "opacity", opacityValue);
  setStyleIfChanged(planet, "filter", filterValue);
  setStyleIfChanged(planet, "zIndex", zIndexValue);
}

function applyPlanetState(planet, state) {
  setPlanetState(planet, state.x, state.y, state.scale, state.opacity, state.blur, state.zIndex);
}

function mixPlanetState(start, end, progress) {
  return {
    x: lerp(start.x, end.x, progress),
    y: lerp(start.y, end.y, progress),
    scale: lerp(start.scale, end.scale, progress),
    opacity: lerp(start.opacity, end.opacity, progress),
    blur: lerp(start.blur, end.blur, progress),
    zIndex: Math.round(lerp(start.zIndex, end.zIndex, progress))
  };
}

function getCenterPlanetState(progress, visibilityFactor, offsetY = 0) {
  const scale = lerp(0.84, 1, progress);
  const opacity = progress * visibilityFactor;
  const blur = lerp(8, 0, progress) + (1 - visibilityFactor) * 1.8;

  return {
    x: 0,
    y: offsetY,
    scale,
    opacity,
    blur,
    zIndex: 220
  };
}

function getDepth(angle) {
  return (Math.sin(angle) + 1) * 0.5;
}

function getFrontFocus(depth) {
  return clamp((depth - 0.88) / 0.12, 0, 1);
}

function getOrbitPlanetState(
  angle,
  radiusX,
  radiusY,
  appearProgress,
  visibilityFactor,
  offsetY = 0,
  presentation = ORBIT_CONFIG
) {
  const x = Math.cos(angle) * radiusX;
  const y = Math.sin(angle) * radiusY + offsetY;
  const depth = getDepth(angle);
  const scale = lerp(presentation.minScale, presentation.maxScale, depth) * lerp(0.8, 1, appearProgress);
  const opacity = lerp(presentation.backOpacity, 1, depth) * appearProgress * visibilityFactor;
  const blur =
    (lerp(presentation.backBlur, 0, depth) + (1 - visibilityFactor) * 1.9) *
    (0.4 + (1 - appearProgress) * 0.6);
  const zIndex = Math.round(20 + depth * 1000);

  return { x, y, scale, opacity, blur, zIndex };
}

function setOrbitPlanet(planet, angle, radiusX, radiusY, appearProgress, visibilityFactor, offsetY = 0, presentation = ORBIT_CONFIG) {
  const state = getOrbitPlanetState(
    angle,
    radiusX,
    radiusY,
    appearProgress,
    visibilityFactor,
    offsetY,
    presentation
  );

  applyPlanetState(planet, state);
  return state;
}

function setPlanetTransition(planet, transition) {
  setStyleIfChanged(planet, "transition", transition);
}

function getSinglePlanetLayout(guestPlanet) {
  const side = guestPlanet === "right" ? 1 : -1;

  if (window.innerWidth <= 768) {
    return {
      chosen: {
        x: side * Math.min(window.innerWidth * 0.018, 8),
        y: -Math.min(window.innerHeight * 0.01, 8),
        scale: 1.24,
        opacity: 1,
        blur: 0,
        zIndex: 1680
      },
      other: {
        x: side * -Math.min(window.innerWidth * 0.44, 156),
        y: Math.min(window.innerHeight * 0.05, 26),
        scale: 0.8,
        opacity: 0.22,
        blur: 5.4,
        zIndex: 760
      },
      center: {
        x: 0,
        y: Math.min(window.innerHeight * 0.16, 92),
        scale: 0.72,
        opacity: 0.14,
        blur: 3.2,
        zIndex: 700
      },
      inviteOffsetY: Math.min(window.innerHeight * 0.1, 56),
      inviteScale: 1.26
    };
  }

  return {
    chosen: {
      x: side * Math.min(window.innerWidth * 0.02, 18),
      y: -Math.min(window.innerHeight * 0.012, 10),
      scale: 1.28,
      opacity: 1,
      blur: 0,
      zIndex: 1720
    },
    other: {
      x: side * -Math.min(window.innerWidth * 0.34, 328),
      y: Math.min(window.innerHeight * 0.055, 34),
      scale: 0.82,
      opacity: 0.18,
      blur: 6.1,
      zIndex: 780
    },
    center: {
      x: 0,
      y: Math.min(window.innerHeight * 0.18, 128),
      scale: 0.74,
      opacity: 0.12,
      blur: 3.4,
      zIndex: 720
    },
    inviteOffsetY: Math.min(window.innerHeight * 0.1, 74),
    inviteScale: 1.3
  };
}

export function initOrbit({ leftPlanet, rightPlanet, centerPlanet }) {
  if (!leftPlanet || !rightPlanet || !centerPlanet) {
    return () => {};
  }

  let animationFrameId = 0;
  let angle = 0;
  let lastTimestamp = 0;
  let startTimestamp = 0;
  let isStopped = false;
  let hasCollapsedToSingle = false;
  let isMemorySequenceActive = false;
  let invitePlanetArmed = false;
  let focusGuestPlanet = "left";
  const planets = [leftPlanet, rightPlanet, centerPlanet];
  let lastPlanetState = {
    left: null,
    right: null,
    center: null
  };
  let memoryLock = null;

  const getChosenPlanet = () => (focusGuestPlanet === "right" ? rightPlanet : leftPlanet);
  const getOtherPlanet = () => (focusGuestPlanet === "right" ? leftPlanet : rightPlanet);

  const clearPlanetAnimations = () => {
    planets.forEach((planet) => {
      planet.getAnimations().forEach((animation) => animation.cancel());
      planet.querySelectorAll(".planet__memory").forEach((memoryLayer) => {
        memoryLayer.getAnimations().forEach((animation) => animation.cancel());
      });
    });
  };

  const render = (timestamp) => {
    if (isStopped) {
      return;
    }

    if (startTimestamp === 0) {
      startTimestamp = timestamp;
    }

    if (lastTimestamp === 0) {
      lastTimestamp = timestamp;
    }

    const delta = timestamp - lastTimestamp;
    lastTimestamp = timestamp;

    const elapsed = timestamp - startTimestamp;
    const appearElapsed = elapsed - ORBIT_CONFIG.appearDelay;
    const appearProgress = clamp(appearElapsed / ORBIT_CONFIG.appearDuration, 0, 1);
    const easedAppear = easeOutCubic(appearProgress);
    const responsive = getResponsiveConfig();
    const leftAngle = angle + Math.PI;
    const rightAngle = angle;
    const leftDepth = getDepth(leftAngle);
    const rightDepth = getDepth(rightAngle);
    const focusGate = clamp((easedAppear - 0.68) / 0.32, 0, 1);
    const leftFocus = getFrontFocus(leftDepth) * focusGate;
    const rightFocus = getFrontFocus(rightDepth) * focusGate;
    const centerVisibility = 1 - Math.max(leftFocus, rightFocus) * 0.42;
    const leftVisibility = 1 - rightFocus * 0.42;
    const rightVisibility = 1 - leftFocus * 0.42;
    const isMemoryLocked = isMemorySequenceActive;
    const orbitPresentation = isMemoryLocked
      ? {
          minScale: 0.92,
          maxScale: 1.04,
          backOpacity: 0.76,
          backBlur: 0.45
        }
      : ORBIT_CONFIG;
    const leftPlanetVisibility = isMemoryLocked ? Math.max(leftVisibility, 0.9) : leftVisibility;
    const rightPlanetVisibility = isMemoryLocked ? Math.max(rightVisibility, 0.9) : rightVisibility;
    const centerPlanetVisibility = isMemoryLocked ? Math.min(centerVisibility, 0.68) : centerVisibility;
    const orbitRadiusX = responsive.radiusX;
    const orbitRadiusY = responsive.radiusY;
    const orbitOffsetY = window.innerHeight * (isMemoryLocked ? 0.014 : 0.03);

    if (appearElapsed > ORBIT_CONFIG.appearDuration * 0.34 && !isMemorySequenceActive) {
      angle += ORBIT_CONFIG.speed * (delta / 16.6667);
    }

    if (isMemoryLocked) {
      if (!memoryLock) {
        const memorySpread = responsive.radiusX * (window.innerWidth <= 768 ? 0.92 : 0.98);
        const memoryLineY = window.innerWidth <= 768 ? 8 : 12;
        const memoryScale = window.innerWidth <= 768 ? 0.98 : 1.02;
        const leftFrom = lastPlanetState.left || {
          x: -memorySpread,
          y: memoryLineY,
          scale: memoryScale,
          opacity: 0.96,
          blur: 0.16,
          zIndex: 980
        };
        const rightFrom = lastPlanetState.right || {
          x: memorySpread,
          y: memoryLineY,
          scale: memoryScale,
          opacity: 0.96,
          blur: 0.16,
          zIndex: 980
        };
        const centerFrom =
          lastPlanetState.center ||
          getCenterPlanetState(easedAppear, centerPlanetVisibility, window.innerHeight * 0.03);
        const resolveSide = (state, fallbackX) => {
          if (Math.abs(state.x) > 1) {
            return Math.sign(state.x);
          }

          return Math.sign(fallbackX) || 1;
        };
        const leftSide = resolveSide(leftFrom, -memorySpread);
        const rightSide = resolveSide(rightFrom, memorySpread);

        memoryLock = {
          startedAt: timestamp,
          leftFrom,
          rightFrom,
          centerFrom,
          leftTo: {
            x: leftSide * memorySpread,
            y: memoryLineY,
            scale: memoryScale,
            opacity: 0.96,
            blur: 0.16,
            zIndex: 980
          },
          rightTo: {
            x: rightSide * memorySpread,
            y: memoryLineY,
            scale: memoryScale,
            opacity: 0.96,
            blur: 0.16,
            zIndex: 980
          },
          centerTo: {
            x: 0,
            y: centerFrom.y,
            scale: Math.max(centerFrom.scale, 0.94),
            opacity: Math.max(centerFrom.opacity, 0.58),
            blur: Math.min(centerFrom.blur, 1.1),
            zIndex: 940
          }
        };
      }

      const memoryLockProgress = easeOutCubic(clamp((timestamp - memoryLock.startedAt) / 540, 0, 1));
      const leftState = mixPlanetState(memoryLock.leftFrom, memoryLock.leftTo, memoryLockProgress);
      const rightState = mixPlanetState(memoryLock.rightFrom, memoryLock.rightTo, memoryLockProgress);
      const centerState = mixPlanetState(memoryLock.centerFrom, memoryLock.centerTo, memoryLockProgress);

      applyPlanetState(leftPlanet, leftState);
      applyPlanetState(rightPlanet, rightState);
      lastPlanetState.left = leftState;
      lastPlanetState.right = rightState;

      if (!invitePlanetArmed) {
        applyPlanetState(centerPlanet, centerState);
        lastPlanetState.center = centerState;
      }
    } else {
      memoryLock = null;

      const centerState = getCenterPlanetState(easedAppear, centerPlanetVisibility, orbitOffsetY);
      if (!invitePlanetArmed) {
        applyPlanetState(centerPlanet, centerState);
      }
      lastPlanetState.center = centerState;

      const leftState = setOrbitPlanet(
        leftPlanet,
        leftAngle,
        orbitRadiusX,
        orbitRadiusY,
        easedAppear,
        leftPlanetVisibility,
        orbitOffsetY,
        orbitPresentation
      );
      const rightState = setOrbitPlanet(
        rightPlanet,
        rightAngle,
        orbitRadiusX,
        orbitRadiusY,
        easedAppear,
        rightPlanetVisibility,
        orbitOffsetY,
        orbitPresentation
      );

      lastPlanetState.left = leftState;
      lastPlanetState.right = rightState;
    }

    animationFrameId = window.requestAnimationFrame(render);
  };

  const collapseToSinglePlanet = ({ guestPlanet = "left" } = {}) => {
    if (hasCollapsedToSingle || isMemorySequenceActive) {
      return;
    }

    hasCollapsedToSingle = true;
    isStopped = true;
    focusGuestPlanet = guestPlanet;
    window.cancelAnimationFrame(animationFrameId);
    clearPlanetAnimations();
    centerPlanet.classList.remove("planet--scroll-ready");

    const chosenPlanet = guestPlanet === "right" ? rightPlanet : leftPlanet;
    const otherPlanet = guestPlanet === "right" ? leftPlanet : rightPlanet;
    const layout = getSinglePlanetLayout(guestPlanet);

    setPlanetTransition(
      chosenPlanet,
      "transform 3.3s cubic-bezier(0.16, 0.84, 0.16, 1), opacity 2s ease, filter 2s ease"
    );
    setPlanetTransition(
      otherPlanet,
      "transform 3.45s cubic-bezier(0.16, 0.84, 0.16, 1), opacity 3s ease, filter 3s ease"
    );
    setPlanetTransition(
      centerPlanet,
      "transform 3.05s cubic-bezier(0.16, 0.84, 0.16, 1), opacity 2.5s ease, filter 2.5s ease"
    );

    setPlanetState(
      chosenPlanet,
      layout.chosen.x,
      layout.chosen.y,
      layout.chosen.scale,
      layout.chosen.opacity,
      layout.chosen.blur,
      layout.chosen.zIndex
    );
    setPlanetState(
      otherPlanet,
      layout.other.x,
      layout.other.y,
      layout.other.scale,
      layout.other.opacity,
      layout.other.blur,
      layout.other.zIndex
    );
    setPlanetState(
      centerPlanet,
      layout.center.x,
      layout.center.y,
      layout.center.scale,
      layout.center.opacity,
      layout.center.blur,
      layout.center.zIndex
    );
  };

  const activateInvitePlanet = () => {
    if (invitePlanetArmed) {
      return centerPlanet;
    }

    invitePlanetArmed = true;
    clearPlanetAnimations();
    const focusLayout = getSinglePlanetLayout(focusGuestPlanet);
    const chosenPlanet = getChosenPlanet();
    const otherPlanet = getOtherPlanet();

    setPlanetTransition(
      centerPlanet,
      "transform 1.85s cubic-bezier(0.18, 0.86, 0.16, 1), opacity 1.2s ease, filter 1.2s ease, box-shadow 220ms ease"
    );
    centerPlanet.classList.add("planet--scroll-ready");
    centerPlanet.style.opacity = "1";
    centerPlanet.style.filter = "blur(0px)";
    centerPlanet.style.zIndex = "1750";

    const startTransform = `translate(-50%, -50%) translate(${focusLayout.center.x}px, ${focusLayout.center.y}px) scale(${focusLayout.center.scale})`;
    const endTransform = `translate(-50%, -50%) translate(${focusLayout.center.x}px, ${focusLayout.center.y + focusLayout.inviteOffsetY}px) scale(${focusLayout.inviteScale})`;

    centerPlanet.style.transform = startTransform;
    chosenPlanet.style.opacity = "1";
    chosenPlanet.style.filter = "blur(0px)";
    chosenPlanet.style.zIndex = "1600";
    otherPlanet.style.opacity = "0";
    otherPlanet.style.filter = "blur(4px)";

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        centerPlanet.style.transform = endTransform;
      });
    });

    return centerPlanet;
  };

  const playFlip = (showBackFace) => {
    planets.forEach((planet) => {
      const baseTransform = planet.style.transform || getComputedStyle(planet).transform;
      const memoryLayer = planet.querySelector(".planet__memory");

      if (typeof planet.animate === "function") {
        planet.animate(
          [
            {
              transform: `${baseTransform} scaleX(1)`
            },
            {
              transform: `${baseTransform} scaleX(0.18)`,
              offset: 0.5
            },
            {
              transform: `${baseTransform} scaleX(1)`
            }
          ],
          {
            duration: ORBIT_CONFIG.memoryFlipDuration,
            easing: "cubic-bezier(0.22, 0.72, 0.18, 1)"
          }
        );
      }

      if (memoryLayer && typeof memoryLayer.animate === "function") {
        memoryLayer.animate(
          [
            { opacity: showBackFace ? 0 : 1 },
            { opacity: showBackFace ? 0.02 : 0.98, offset: 0.45 },
            { opacity: showBackFace ? 1 : 0 }
          ],
          {
            duration: ORBIT_CONFIG.memoryFlipDuration * 0.8,
            easing: "cubic-bezier(0.22, 0.72, 0.18, 1)"
          }
        );
      }
    });

    window.setTimeout(() => {
      [leftPlanet, rightPlanet, centerPlanet].forEach((planet) => {
        planet.classList.toggle("planet--memory-back", showBackFace);
      });
    }, ORBIT_CONFIG.memoryFlipDuration * 0.5);
  };

  const playMemorySequence = () => {
    if (isMemorySequenceActive || hasCollapsedToSingle) {
      return;
    }

    isMemorySequenceActive = true;

    window.setTimeout(() => {
      playFlip(true);
    }, ORBIT_CONFIG.memoryFlipDelay);

    window.setTimeout(() => {
      playFlip(false);
    }, ORBIT_CONFIG.memoryFlipDelay + ORBIT_CONFIG.memoryFlipDuration + ORBIT_CONFIG.memoryPauseDuration);

    window.setTimeout(() => {
      clearPlanetAnimations();
      isMemorySequenceActive = false;
      memoryLock = null;
    }, ORBIT_CONFIG.memoryFlipDelay + ORBIT_CONFIG.memoryFlipDuration * 2 + ORBIT_CONFIG.memoryPauseDuration + ORBIT_CONFIG.memoryResumeDelay);
  };

  centerPlanet.style.opacity = "0";
  leftPlanet.style.opacity = "0";
  rightPlanet.style.opacity = "0";

  animationFrameId = window.requestAnimationFrame(render);

  const handleVisibilityChange = () => {
    if (document.hidden) {
      lastTimestamp = 0;
    }
  };

  document.addEventListener("visibilitychange", handleVisibilityChange);

  return {
    playMemorySequence,
    collapseToSinglePlanet,
    activateInvitePlanet,
    destroy() {
      isStopped = true;
      window.cancelAnimationFrame(animationFrameId);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    }
  };
}

export { ORBIT_CONFIG };
