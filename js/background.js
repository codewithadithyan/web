(() => {
  const layers = document.querySelectorAll(".aurora-layer");
  const canvas = document.getElementById("aurora-particles");
  if (!canvas && !layers.length) return;

  let ctx;
  let w = 0;
  let h = 0;
  let particles = [];
  let mx = 0;
  let my = 0;
  let tick = 0;

  function initParticles() {
    particles = [];
    const count = Math.min(70, Math.max(18, Math.floor((w * h) / 38000)));
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.6 + 0.4,
        a: Math.random() * 0.45 + 0.12,
        vx: (Math.random() - 0.5) * 0.12,
        vy: (Math.random() - 0.5) * 0.08,
        green: Math.random() > 0.45
      });
    }
  }

  function resize() {
    if (!canvas) return;
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    initParticles();
  }

  function drawParticles() {
    if (!ctx) return;
    const isDark = document.documentElement.classList.contains("dark");
    ctx.clearRect(0, 0, w, h);

    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0) p.x = w;
      if (p.x > w) p.x = 0;
      if (p.y < 0) p.y = h;
      if (p.y > h) p.y = 0;

      ctx.beginPath();
      if (p.green) {
        ctx.fillStyle = isDark
          ? `rgba(47, 191, 113, ${p.a})`
          : `rgba(21, 128, 61, ${p.a * 0.45})`;
      } else {
        ctx.fillStyle = isDark
          ? `rgba(255, 255, 255, ${p.a * 0.65})`
          : `rgba(15, 23, 18, ${p.a * 0.25})`;
      }
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function animateLayers() {
    if (!layers.length) return;
    tick += 0.0022;
    layers.forEach((layer, i) => {
      const depth = (i + 1) * 32;
      const driftX = Math.sin(tick + i) * 36;
      const driftY = Math.cos(tick + i * 1.15) * 28;
      const px = mx * depth + driftX;
      const py = my * depth + driftY;
      layer.style.transform = `translate(${px}px, ${py}px) scale(1.12)`;
    });
  }

  window.addEventListener(
    "pointermove",
    (e) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      mx = (e.clientX - cx) / cx;
      my = (e.clientY - cy) / cy;
    },
    { passive: true }
  );

  function loop() {
    drawParticles();
    animateLayers();
    requestAnimationFrame(loop);
  }

  function init() {
    if (canvas) {
      ctx = canvas.getContext("2d");
      resize();
      window.addEventListener("resize", resize);
    }
    loop();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
