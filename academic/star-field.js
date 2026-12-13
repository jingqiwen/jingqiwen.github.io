(function () {
  "use strict";

  const canvas = document.querySelector("#star-field canvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const palettes = {
    dark: ["#8db8ff", "#75d6fa", "#b0acff", "#deefff"],
    light: ["#214b8a", "#276982", "#4b5293", "#e0f5ff"]
  };
  const tau = 2 * Math.PI;
  let width = 0;
  let height = 0;
  let particles = [];
  let frameId = 0;
  let lastFrame = null;
  let elapsed = 0;
  let parallaxX = 0;
  let parallaxY = 0;
  let theme = document.documentElement.dataset.theme;

  function createParticles(count) {
    return Array.from({ length: count }, (_, index) => {
      const x = Math.random();
      const stream = index < count * 0.48;
      const spread = (Math.random() + Math.random() + Math.random() - 1.5) * 0.31;
      const streamY = index % 2 === 0
        ? 0.82 - x * 0.54 + Math.sin(x * 5.6) * 0.13
        : 0.73 - x * 0.61 + Math.sin(x * 6.6 - 0.9) * 0.12;
      const depth = Math.pow(Math.random(), 1.7);
      return {
        x,
        y: stream ? streamY + spread : Math.random(),
        depth,
        phase: Math.random() * tau,
        size: 0.64 + depth * 1.23,
        alpha: 0.22 + depth * 0.56,
        color: index % palettes.dark.length
      };
    });
  }

  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

    const density = width < 650 ? 180 : 620;
    if (particles.length !== density) particles = createParticles(density);
    scheduleDraw();
  }

  function draw(time) {
    frameId = 0;
    const animate = !reducedMotion.matches;
    const delta = lastFrame === null ? 16 : Math.min(time - lastFrame, 50);
    lastFrame = animate ? time : null;
    if (animate) elapsed += delta * 0.001;

    const mouse = window.heroMouse;
    const active = animate && mouse?.active;
    const targetX = active ? mouse.x : 0;
    const targetY = active ? mouse.y : 0;
    const easing = 1 - Math.exp(-delta * 0.008);
    parallaxX = animate ? parallaxX + (targetX - parallaxX) * easing : 0;
    parallaxY = animate ? parallaxY + (targetY - parallaxY) * easing : 0;
    const cursorX = (targetX + 1) * width * 0.5;
    const cursorY = (targetY + 1) * height * 0.5;
    const light = theme === "light";
    const colors = light ? palettes.light : palettes.dark;

    ctx.clearRect(0, 0, width, height);
    for (const particle of particles) {
      const drift = elapsed * (0.21 + particle.depth * 0.12) + particle.phase;
      const depthShift = 8 + particle.depth * 33;
      let x = particle.x * width + Math.sin(drift) * (3 + particle.depth * 11) - parallaxX * depthShift;
      let y = particle.y * height + Math.cos(drift * 0.8) * (3 + particle.depth * 9) - parallaxY * depthShift * 0.75;
      let brightness = 1;

      if (active) {
        const offsetX = x - cursorX;
        const offsetY = y - cursorY;
        const distanceSquared = offsetX * offsetX + offsetY * offsetY;
        if (distanceSquared < 110 * 110) {
          const strength = (1 - Math.sqrt(distanceSquared) / 110) ** 2;
          x += offsetX * strength * (0.35 + particle.depth * 1.1);
          y += offsetY * strength * (0.35 + particle.depth * 1.1);
          brightness += strength * 0.78;
        }
      }

      const twinkle = 0.78 + Math.sin(drift * 1.72) * 0.22;
      const alpha = Math.min(1, particle.alpha * twinkle * brightness * (light ? 0.48 : 1));
      ctx.globalAlpha = alpha;
      ctx.fillStyle = colors[particle.color];
      ctx.fillRect(x, y, particle.size, particle.size);

      if (particle.depth > 0.83) {
        ctx.globalAlpha = alpha * 0.16;
        ctx.fillRect(x - 1.25, y - 1.25, particle.size + 2.5, particle.size + 2.5);
      }
    }
    ctx.globalAlpha = 1;
    if (animate) scheduleDraw();
  }

  function scheduleDraw() {
    if (!frameId && !document.hidden) frameId = requestAnimationFrame(draw);
  }

  function visibilityChanged() {
    if (document.hidden) {
      cancelAnimationFrame(frameId);
      frameId = 0;
      lastFrame = null;
    } else {
      scheduleDraw();
    }
  }

  window.heroBackground = {
    setTheme(nextTheme) {
      theme = nextTheme;
      scheduleDraw();
    }
  };

  if ("ResizeObserver" in window) new ResizeObserver(resize).observe(canvas);
  else window.addEventListener("resize", resize);
  document.addEventListener("visibilitychange", visibilityChanged);
  reducedMotion.addEventListener("change", scheduleDraw);
  resize();
})();
