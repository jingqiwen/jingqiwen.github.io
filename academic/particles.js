(function () {
  "use strict";

  const figure = document.getElementById("particle-galaxy");
  if (!figure) return;

  const canvas = figure.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const pauseButton = document.getElementById("galaxy-pause");
  const resetButton = document.getElementById("galaxy-reset");
  const keyboardHelp = document.getElementById("galaxy-keys");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const tau = Math.PI * 2;
  const palette = ["#b2f3ff", "#5cd3ff", "#a5a5ff", "#e4ceff", "#fff8db"];
  const initialTilt = 0.92;
  const initialTurn = -0.12;
  const centerX = () => width * (width <= 620 ? 0.67 : 0.71);
  const centerY = () => height * (width <= 620 ? 0.60 : 0.49);

  let width = 0;
  let height = 0;
  let scale = 0;
  let compact;
  let stars;
  let particles;
  let tilt = initialTilt;
  let turn = initialTurn;
  let spin = 0;
  let paused = false;
  let inView = true;
  let frameId = 0;
  let lastFrame = null;
  let pointer = null;
  let drag = null;
  let burst = null;

  function scatter() {
    return (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;
  }

  function buildParticles(count) {
    return Array.from({ length: count }, (_, index) => {
      const core = index < count * 0.20;
      const radius = core ? Math.pow(Math.random(), 1.7) * 0.27 : 0.14 + Math.random() * 0.99;
      const arm = (index % 3) * tau / 3;
      const angle = core ? Math.random() * tau : arm + 5.1 * radius + scatter() * 0.78;
      const color = core ? 4 : (index % 11 === 0 ? 3 : (index % 3 + (radius > 0.83 ? 1 : 0)));
      return {
        x: Math.cos(angle) * radius,
        y: Math.sin(angle) * radius,
        z: scatter() * (core ? 0.21 : 0.14 - radius * 0.07),
        size: (core ? 1.05 : 0.55) + Math.pow(Math.random(), 2) * (core ? 2.75 : 1.3),
        opacity: core ? 0.82 + Math.random() * 0.18 : 0.28 + Math.random() * 0.46,
        color: palette[color]
      };
    });
  }

  function resize() {
    const bounds = canvas.getBoundingClientRect();
    const small = bounds.width < 430;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, small ? 1.5 : 2);
    width = bounds.width;
    height = bounds.height;
    scale = Math.min(width * (width <= 620 ? 0.53 : 0.37), height * 0.74);
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

    if (compact !== small) {
      compact = small;
      particles = buildParticles(small ? 1080 : 2200);
      stars = Array.from({ length: small ? 45 : 78 }, () => ({
        x: Math.random(), y: Math.random(), opacity: 0.11 + Math.random() * 0.40
      }));
    }
    scheduleDraw();
  }

  function draw(burstAge) {
    ctx.clearRect(0, 0, width, height);
    const cx = centerX();
    const cy = centerY();

    ctx.fillStyle = palette[0];
    for (const star of stars) {
      ctx.globalAlpha = star.opacity;
      ctx.fillRect(star.x * width, star.y * height, 1, 1);
    }

    const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, scale * 0.67);
    glow.addColorStop(0, "rgba(255, 239, 190, .78)");
    glow.addColorStop(0.13, "rgba(255, 210, 145, .48)");
    glow.addColorStop(0.40, "rgba(151, 140, 251, .22)");
    glow.addColorStop(1, "rgba(88, 136, 232, 0)");
    ctx.globalAlpha = 1;
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, width, height);

    const coreGlow = ctx.createRadialGradient(cx, cy, 0, cx, cy, scale * 0.22);
    coreGlow.addColorStop(0, "rgba(255, 255, 244, .94)");
    coreGlow.addColorStop(0.06, "rgba(255, 244, 205, .82)");
    coreGlow.addColorStop(0.22, "rgba(255, 213, 145, .43)");
    coreGlow.addColorStop(0.58, "rgba(255, 178, 115, .12)");
    coreGlow.addColorStop(1, "rgba(255, 178, 115, 0)");
    ctx.fillStyle = coreGlow;
    ctx.fillRect(0, 0, width, height);

    const cosSpin = Math.cos(spin);
    const sinSpin = Math.sin(spin);
    const cosTilt = Math.cos(tilt);
    const sinTilt = Math.sin(tilt);
    const cosTurn = Math.cos(turn);
    const sinTurn = Math.sin(turn);
    const influence = compact ? 62 : 86;
    const rippleRadius = burstAge * (scale * 0.003 + 0.07);

    for (const particle of particles) {
      const orbitX = particle.x * cosSpin - particle.y * sinSpin;
      const orbitY = particle.x * sinSpin + particle.y * cosSpin;
      const tiltedY = orbitY * cosTilt - particle.z * sinTilt;
      const tiltedZ = orbitY * sinTilt + particle.z * cosTilt;
      const rotatedX = orbitX * cosTurn + tiltedZ * sinTurn;
      const depth = tiltedZ * cosTurn - orbitX * sinTurn;
      const perspective = 1 / (1 - depth * 0.25);
      let x = cx + (rotatedX * 0.96 + tiltedY * 0.28) * scale * perspective;
      let y = cy + (tiltedY * 0.96 - rotatedX * 0.28) * scale * perspective;

      if (pointer && !drag && !reducedMotion.matches) {
        const dx = x - pointer.x;
        const dy = y - pointer.y;
        const distance = Math.hypot(dx, dy);
        const push = Math.max(0, 1 - distance / influence) ** 2;
        x += dx * push * 1.35;
        y += dy * push * 1.35;
      }

      if (burst) {
        const dx = x - burst.x;
        const dy = y - burst.y;
        const distance = Math.hypot(dx, dy);
        const wave = Math.max(0, 1 - Math.abs(distance - rippleRadius) / 62);
        const push = wave * (1 - burstAge / 740) * 43 / Math.max(12, distance);
        x += dx * push;
        y += dy * push;
      }

      const size = particle.size * perspective;
      ctx.globalAlpha = Math.min(1, particle.opacity * perspective);
      ctx.fillStyle = particle.color;
      ctx.fillRect(x, y, size, size);
    }
    ctx.globalAlpha = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, 2.2, 0, tau);
    ctx.fillStyle = "rgba(255, 255, 242, .96)";
    ctx.fill();
  }

  function scheduleDraw() {
    if (!frameId && inView && !document.hidden) frameId = requestAnimationFrame(render);
  }

  function render(time) {
    frameId = 0;
    const autoRotate = !paused && !reducedMotion.matches;
    if (autoRotate && lastFrame !== null) spin += Math.min(time - lastFrame, 34) * 0.00015;
    lastFrame = autoRotate ? time : null;

    const burstAge = burst ? Math.max(0, time - burst.started) : 0;
    if (burstAge >= 740) burst = null;
    draw(burstAge);
    if (autoRotate || burst) scheduleDraw();
  }

  function updateVisibility() {
    if (!inView || document.hidden) {
      cancelAnimationFrame(frameId);
      frameId = 0;
      lastFrame = null;
      pointer = null;
      burst = null;
      return;
    }
    scheduleDraw();
  }

  function updateMotionPreference() {
    pauseButton.hidden = reducedMotion.matches;
    keyboardHelp.textContent = reducedMotion.matches
      ? "方向键旋转，Home 键复位。"
      : "方向键旋转，空格键触发粒子飞溅，Home 键复位。";
    if (reducedMotion.matches) burst = null;
    labelPause();
    scheduleDraw();
  }

  function resetView() {
    tilt = initialTilt;
    turn = initialTurn;
    spin = 0;
    pointer = null;
    burst = null;
    scheduleDraw();
  }

  function splash(x, y) {
    if (reducedMotion.matches) return;
    burst = { x, y, started: performance.now() };
    scheduleDraw();
  }

  function rotate(horizontal, vertical) {
    turn = (turn + horizontal) % tau;
    tilt = Math.max(-1.45, Math.min(1.45, tilt + vertical));
    scheduleDraw();
  }

  function point(event) {
    const bounds = canvas.getBoundingClientRect();
    return { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
  }

  canvas.addEventListener("pointerdown", (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    const { x, y } = point(event);
    drag = { id: event.pointerId, x, y, moved: false };
    pointer = null;
    canvas.setPointerCapture(event.pointerId);
  });

  canvas.addEventListener("pointermove", (event) => {
    if (!event.isPrimary) return;
    const { x, y } = point(event);
    if (drag?.id === event.pointerId) {
      const dx = x - drag.x;
      const dy = y - drag.y;
      if (!drag.moved && Math.hypot(dx, dy) < 5) return;
      drag.moved = true;
      drag.x = x;
      drag.y = y;
      rotate(dx * 0.009, dy * 0.009);
    } else if (event.pointerType === "mouse" && !reducedMotion.matches) {
      pointer = { x, y };
      scheduleDraw();
    }
  });

  canvas.addEventListener("pointerup", (event) => {
    if (drag?.id !== event.pointerId) return;
    if (!drag.moved) {
      const { x, y } = point(event);
      splash(x, y);
    }
    drag = null;
  });

  canvas.addEventListener("lostpointercapture", () => { drag = null; });
  canvas.addEventListener("pointerleave", () => {
    pointer = null;
    scheduleDraw();
  });

  const keyDirections = { ArrowLeft: [-0.15, 0], ArrowRight: [0.15, 0], ArrowUp: [0, -0.15], ArrowDown: [0, 0.15] };
  canvas.addEventListener("keydown", (event) => {
    const direction = keyDirections[event.key];
    if (direction) rotate(...direction);
    else if (event.key === "Home") resetView();
    else if (event.code === "Space" && !reducedMotion.matches) splash(centerX(), centerY());
    else return;
    event.preventDefault();
  });

  pauseButton.addEventListener("click", () => {
    paused = !paused;
    lastFrame = null;
    pauseButton.setAttribute("aria-pressed", String(paused));
    labelPause();
    scheduleDraw();
  });
  function labelPause() {
    const en = document.documentElement.lang === 'en';
    const label = en ? (paused ? 'Play galaxy' : 'Pause galaxy') : (paused ? '播放星云' : '暂停星云');
    pauseButton.textContent = en ? (paused ? 'Play' : 'Pause') : (paused ? '播放' : '暂停');
    pauseButton.setAttribute('aria-label', label);
    pauseButton.title = label;
    if (en) keyboardHelp.textContent = reducedMotion.matches
      ? 'Use the arrow keys to rotate and Home to reset.'
      : 'Use the arrow keys to rotate, Space to scatter, and Home to reset.';
    else keyboardHelp.textContent = reducedMotion.matches
      ? '方向键旋转，Home 键复位。'
      : '方向键旋转，空格键触发粒子飞溅，Home 键复位。';
  }
  document.addEventListener('site-language', labelPause);
  labelPause();
  resetButton.addEventListener("click", resetView);

  figure.hidden = false;
  resize();
  updateMotionPreference();
  if ("ResizeObserver" in window) new ResizeObserver(resize).observe(canvas);
  else window.addEventListener("resize", resize);

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      updateVisibility();
    }).observe(canvas);
  }
  document.addEventListener("visibilitychange", updateVisibility);
  reducedMotion.addEventListener("change", updateMotionPreference);
})();
