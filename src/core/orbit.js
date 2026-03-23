const ORBIT_CONFIG = {
  radiusX: 248,
  radiusY: 60,
  speed: 0.0086,
  minScale: 0.86,
  maxScale: 1.1,
  backOpacity: 0.64,
  backBlur: 1.1,
  appearDelay: 1200,
  appearDuration: 2400,
  memoryPauseDuration: 1300,
  memoryFlipDelay: 860,
  memoryFlipDuration: 980,
  memoryResumeDelay: 780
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
  if (window.innerWidth <= 768) {
    return {
      chosen: {
        x: 0,
        y: 0,
        scale: 1.16,
        opacity: 1,
        blur: 0,
        zIndex: 1680
      },
      other: {
        x: 0,
        y: Math.min(window.innerHeight * 0.02, 12),
        scale: 0.8,
        opacity: 0,
        blur: 7.2,
        zIndex: 900
      },
      center: {
        x: 0,
        y: Math.min(window.innerHeight * 0.028, 18),
        scale: 0.96,
        opacity: 0.88,
        blur: 0,
        zIndex: 1240
      },
      inviteOffsetY: Math.min(window.innerHeight * 0.44, 332),
      inviteScale: 1.56,
      inviteOpacity: 0.985,
      inviteBlur: 0.08,
      inviteSaturate: 1.16,
      inviteContrast: 1.12,
      inviteBrightness: 1.08,
      inviteZIndex: 1460,
      inviteOvershoot: 18,
      inviteRebound: 8,
      inviteLaunchDrop: 18
    };
  }

  return {
    chosen: {
      x: 0,
      y: 0,
      scale: 1.18,
      opacity: 1,
      blur: 0,
      zIndex: 1720
    },
    other: {
      x: 0,
      y: Math.min(window.innerHeight * 0.022, 18),
      scale: 0.82,
      opacity: 0,
      blur: 7.6,
      zIndex: 920
    },
      center: {
        x: 0,
        y: Math.min(window.innerHeight * 0.02, 20),
        scale: 0.98,
        opacity: 0.9,
        blur: 0,
        zIndex: 1260
      },
      inviteOffsetY: Math.min(window.innerHeight * 0.48, 388),
      inviteScale: 1.52,
      inviteOpacity: 0.98,
      inviteBlur: 0.12,
      inviteSaturate: 1.14,
      inviteContrast: 1.1,
      inviteBrightness: 1.07,
      inviteZIndex: 1480,
      inviteOvershoot: 22,
      inviteRebound: 10,
      inviteLaunchDrop: 24
  };
}

export function initOrbit({ leftPlanet, rightPlanet, centerPlanet, guestPlanet = "left" }) {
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
  let focusGuestPlanet = guestPlanet === "right" ? "right" : "left";
  let collapseTransition = null;
  let pendingCollapseGuestPlanet = null;
  const planets = [leftPlanet, rightPlanet, centerPlanet];
  let lastPlanetState = {
    left: null,
    right: null,
    center: null
  };
  let memoryLock = null;
  let previewSequenceId = 0;
  let activePreviewPlanetKey = null;
  const previewTimers = new Set();

  const getChosenPlanet = () => (focusGuestPlanet === "right" ? rightPlanet : leftPlanet);
  const getOtherPlanet = () => (focusGuestPlanet === "right" ? leftPlanet : rightPlanet);
  const getPlanetByKey = (planetKey) => (planetKey === "right" ? rightPlanet : leftPlanet);
  const getOtherPlanetByKey = (planetKey) => (planetKey === "right" ? leftPlanet : rightPlanet);
  const setTrackedState = (planetKey, state) => {
    lastPlanetState[planetKey] = state;
  };
  const getPlanetAngles = () => {
    if (focusGuestPlanet === "right") {
      return {
        left: angle,
        right: angle + Math.PI
      };
    }

    return {
      left: angle + Math.PI,
      right: angle
    };
  };

  const clearPlanetAnimations = () => {
    planets.forEach((planet) => {
      planet.getAnimations().forEach((animation) => animation.cancel());
      planet.querySelectorAll(".planet__memory").forEach((memoryLayer) => {
        memoryLayer.getAnimations().forEach((animation) => animation.cancel());
      });
    });
  };

  const clearPreviewTimers = () => {
    previewTimers.forEach((timer) => {
      window.clearTimeout(timer);
    });
    previewTimers.clear();
  };

  const clearPreviewState = () => {
    activePreviewPlanetKey = null;
    leftPlanet.classList.remove("planet--memory-back", "planet--preview-ready");
    rightPlanet.classList.remove("planet--memory-back", "planet--preview-ready");
  };

  const startCollapseToSingle = (nextGuestPlanet = focusGuestPlanet) => {
    hasCollapsedToSingle = true;
    pendingCollapseGuestPlanet = null;
    focusGuestPlanet = nextGuestPlanet;
    clearPlanetAnimations();
    leftPlanet.classList.remove("planet--preview-ready");
    rightPlanet.classList.remove("planet--preview-ready");
    [leftPlanet, rightPlanet, centerPlanet].forEach((planet) => {
      setPlanetTransition(planet, "none");
    });
    centerPlanet.classList.remove("planet--scroll-ready");
    centerPlanet.classList.remove("planet--scroll-active");

    const layout = getSinglePlanetLayout(nextGuestPlanet);
    const chosenFrom =
      nextGuestPlanet === "right"
        ? { ...(memoryLock?.rightFrom || lastPlanetState.right) }
        : { ...(memoryLock?.leftFrom || lastPlanetState.left) };
    const otherFrom =
      nextGuestPlanet === "right"
        ? { ...(memoryLock?.leftFrom || lastPlanetState.left) }
        : { ...(memoryLock?.rightFrom || lastPlanetState.right) };
    const centerFrom = { ...(memoryLock?.centerFrom || lastPlanetState.center) };

    collapseTransition = {
      startedAt: 0,
      duration: 2200,
      layout,
      chosenFrom,
      otherFrom,
      centerFrom
    };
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
    const planetAngles = getPlanetAngles();
    const leftAngle = planetAngles.left;
    const rightAngle = planetAngles.right;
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
        const leftFrom = lastPlanetState.left || {
          x: -responsive.radiusX,
          y: orbitOffsetY,
          scale: 1,
          opacity: 0.96,
          blur: 0.16,
          zIndex: 980
        };
        const rightFrom = lastPlanetState.right || {
          x: responsive.radiusX,
          y: orbitOffsetY,
          scale: 1,
          opacity: 0.96,
          blur: 0.16,
          zIndex: 980
        };
        const centerFrom =
          lastPlanetState.center ||
          getCenterPlanetState(easedAppear, centerPlanetVisibility, window.innerHeight * 0.03);

        memoryLock = {
          leftFrom,
          rightFrom,
          centerFrom
        };
      }

      const leftState = memoryLock.leftFrom;
      const rightState = memoryLock.rightFrom;
      const centerState = memoryLock.centerFrom;

      applyPlanetState(leftPlanet, leftState);
      applyPlanetState(rightPlanet, rightState);
      setTrackedState("left", leftState);
      setTrackedState("right", rightState);

      if (!invitePlanetArmed) {
        applyPlanetState(centerPlanet, centerState);
        setTrackedState("center", centerState);
      }
    } else if (collapseTransition) {
      if (collapseTransition.startedAt === 0) {
        collapseTransition.startedAt = timestamp;
      }

      const progress = easeOutCubic(
        clamp((timestamp - collapseTransition.startedAt) / collapseTransition.duration, 0, 1)
      );
      const chosenPlanet = getChosenPlanet();
      const otherPlanet = getOtherPlanet();
      const chosenProgress = progress;
      const otherProgress = easeOutCubic(clamp((progress - 0.7) / 0.3, 0, 1));
      const centerProgress = easeOutCubic(Math.min(1, progress * 0.78));
      const chosenState = mixPlanetState(
        collapseTransition.chosenFrom,
        collapseTransition.layout.chosen,
        chosenProgress
      );
      const otherState = mixPlanetState(
        collapseTransition.otherFrom,
        collapseTransition.layout.other,
        otherProgress
      );
      const centerState = mixPlanetState(
        collapseTransition.centerFrom,
        collapseTransition.layout.center,
        centerProgress
      );

      applyPlanetState(chosenPlanet, chosenState);
      applyPlanetState(otherPlanet, otherState);
      applyPlanetState(centerPlanet, centerState);

      if (focusGuestPlanet === "right") {
        setTrackedState("right", chosenState);
        setTrackedState("left", otherState);
      } else {
        setTrackedState("left", chosenState);
        setTrackedState("right", otherState);
      }
      setTrackedState("center", centerState);

      if (progress >= 1) {
        getChosenPlanet().classList.add("planet--preview-ready");
        getOtherPlanet().classList.remove("planet--preview-ready");
        collapseTransition = null;
        isStopped = true;
      }
    } else {
      memoryLock = null;

      const centerState = getCenterPlanetState(easedAppear, centerPlanetVisibility, orbitOffsetY);
      if (!invitePlanetArmed) {
        applyPlanetState(centerPlanet, centerState);
      }
      setTrackedState("center", centerState);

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

      setTrackedState("left", leftState);
      setTrackedState("right", rightState);
    }

    if (!isStopped) {
      animationFrameId = window.requestAnimationFrame(render);
    }
  };

  const collapseToSinglePlanet = ({ guestPlanet = "left" } = {}) => {
    if (hasCollapsedToSingle) {
      return;
    }

    if (isMemorySequenceActive) {
      pendingCollapseGuestPlanet = guestPlanet;
      return;
    }

    startCollapseToSingle(guestPlanet);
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
    centerPlanet.style.opacity = String(focusLayout.inviteOpacity);
    centerPlanet.style.filter =
      `blur(${focusLayout.inviteBlur.toFixed(2)}px) ` +
      `saturate(${focusLayout.inviteSaturate}) contrast(${focusLayout.inviteContrast}) brightness(${focusLayout.inviteBrightness})`;
    centerPlanet.style.zIndex = String(focusLayout.inviteZIndex);

    const startTransform = `translate(-50%, -50%) translate(${focusLayout.chosen.x}px, ${focusLayout.chosen.y + focusLayout.inviteLaunchDrop}px) scale(${focusLayout.center.scale * 0.84})`;
    const midTransform = `translate(-50%, -50%) translate(${focusLayout.center.x}px, ${focusLayout.center.y + focusLayout.inviteOffsetY * 0.7}px) scale(${focusLayout.inviteScale * 0.95})`;
    const endTransform = `translate(-50%, -50%) translate(${focusLayout.center.x}px, ${focusLayout.center.y + focusLayout.inviteOffsetY}px) scale(${focusLayout.inviteScale})`;
    const overshootTransform = `translate(-50%, -50%) translate(${focusLayout.center.x}px, ${focusLayout.center.y + focusLayout.inviteOffsetY + focusLayout.inviteOvershoot}px) scale(${focusLayout.inviteScale})`;
    const reboundTransform = `translate(-50%, -50%) translate(${focusLayout.center.x}px, ${focusLayout.center.y + focusLayout.inviteOffsetY - focusLayout.inviteRebound}px) scale(${focusLayout.inviteScale})`;

    centerPlanet.style.transform = startTransform;
    chosenPlanet.style.opacity = "1";
    chosenPlanet.style.filter = "blur(0px)";
    chosenPlanet.style.zIndex = "1600";
    otherPlanet.style.opacity = "0";
    otherPlanet.style.filter = "blur(4px)";

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        if (typeof centerPlanet.animate === "function") {
          centerPlanet.animate(
            [
              { transform: startTransform },
              { transform: midTransform, offset: 0.62 },
              { transform: overshootTransform, offset: 0.86 },
              { transform: reboundTransform, offset: 0.94 },
              { transform: endTransform }
            ],
            {
              duration: 3600,
              easing: "cubic-bezier(0.16, 0.92, 0.18, 1)",
              fill: "forwards"
            }
          );
        }
        centerPlanet.style.transform = endTransform;
      });
    });

    return centerPlanet;
  };

  const playFlip = (showBackFace) => {
    if (showBackFace) {
      centerPlanet.classList.add("planet--memory-back");
    }

    planets.forEach((planet) => {
      const baseTransform = planet.style.transform || getComputedStyle(planet).transform;
      const memoryLayer = planet.querySelector(".planet__memory");
      const isCenterPlanet = planet === centerPlanet;

      if (!isCenterPlanet && typeof planet.animate === "function") {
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
        if (isCenterPlanet) {
          memoryLayer.animate(
            [
              {
                opacity: showBackFace ? 0 : 1,
                transform: showBackFace ? "scale(0.82)" : "scale(0.96)"
              },
              {
                opacity: showBackFace ? 1 : 0,
                transform: showBackFace ? "scale(0.96)" : "scale(0.88)"
              }
            ],
            {
              duration: ORBIT_CONFIG.memoryFlipDuration * 0.82,
              easing: "cubic-bezier(0.2, 0.76, 0.18, 1)"
            }
          );
        } else {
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
      }
    });

    window.setTimeout(() => {
      [leftPlanet, rightPlanet].forEach((planet) => {
        planet.classList.toggle("planet--memory-back", showBackFace);
      });

      if (!showBackFace) {
        centerPlanet.classList.remove("planet--memory-back");
      }
    }, ORBIT_CONFIG.memoryFlipDuration * 0.5);
  };

  const playPlanetPreviewFlip = (planet, showBackFace) => {
    if (!planet) {
      return;
    }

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

    const toggleTimer = window.setTimeout(() => {
      planet.classList.toggle("planet--memory-back", showBackFace);
      previewTimers.delete(toggleTimer);
    }, ORBIT_CONFIG.memoryFlipDuration * 0.5);
    previewTimers.add(toggleTimer);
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
      if (pendingCollapseGuestPlanet) {
        startCollapseToSingle(pendingCollapseGuestPlanet);
        memoryLock = null;
        return;
      }

      memoryLock = null;
    }, ORBIT_CONFIG.memoryFlipDelay + ORBIT_CONFIG.memoryFlipDuration * 2 + ORBIT_CONFIG.memoryPauseDuration + ORBIT_CONFIG.memoryResumeDelay);
  };

  const previewForegroundPlanetMemory = (planetKey) => {
    if (isMemorySequenceActive || collapseTransition || !hasCollapsedToSingle) {
      return false;
    }

    const chosenKey = focusGuestPlanet === "right" ? "right" : "left";
    if (planetKey !== chosenKey) {
      return false;
    }

    if (activePreviewPlanetKey === planetKey) {
      previewSequenceId += 1;
      clearPlanetAnimations();
      clearPreviewTimers();
      activePreviewPlanetKey = null;
      playPlanetPreviewFlip(getPlanetByKey(planetKey), false);
      return true;
    }

    previewSequenceId += 1;
    const currentSequenceId = previewSequenceId;
    clearPlanetAnimations();
    clearPreviewTimers();
    clearPreviewState();

    const selectedPlanet = getPlanetByKey(planetKey);
    const otherPlanet = getOtherPlanetByKey(planetKey);
    const selectedState = lastPlanetState[planetKey];
    const otherState = lastPlanetState[planetKey === "right" ? "left" : "right"];
    const centerState = lastPlanetState.center;

    if (selectedState) {
      applyPlanetState(selectedPlanet, selectedState);
    }
    if (otherState) {
      applyPlanetState(otherPlanet, otherState);
    }
    if (centerState && !invitePlanetArmed) {
      applyPlanetState(centerPlanet, centerState);
    }

    selectedPlanet.classList.add("planet--preview-ready");
    otherPlanet.classList.remove("planet--preview-ready");
    activePreviewPlanetKey = planetKey;

    playPlanetPreviewFlip(selectedPlanet, true);

    const hideTimer = window.setTimeout(() => {
      if (currentSequenceId !== previewSequenceId) {
        return;
      }
      activePreviewPlanetKey = null;
      playPlanetPreviewFlip(selectedPlanet, false);
      previewTimers.delete(hideTimer);
    }, ORBIT_CONFIG.memoryFlipDelay + ORBIT_CONFIG.memoryPauseDuration);
    previewTimers.add(hideTimer);

    return true;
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
    previewForegroundPlanetMemory,
    collapseToSinglePlanet,
    activateInvitePlanet,
    destroy() {
      isStopped = true;
      clearPreviewTimers();
      window.cancelAnimationFrame(animationFrameId);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    }
  };
}

export { ORBIT_CONFIG };
