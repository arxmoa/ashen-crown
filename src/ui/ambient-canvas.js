// Live atmospheric particle & rift aura canvas background

export function initAmbientCanvas(canvas) {
  if (!canvas || typeof window === 'undefined') return { setTheme() {} };
  const ctx = canvas.getContext('2d');
  if (!ctx) return { setTheme() {} };

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const theme = {
    emberColor: 'rgba(244, 212, 131, 0.42)',
    riftColor: 'rgba(56, 189, 248, 0.16)'
  };

  const particles = Array.from({ length: 46 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: 0.8 + Math.random() * 2.2,
    vy: -0.18 - Math.random() * 0.45,
    vx: (Math.random() - 0.5) * 0.28,
    alpha: 0.25 + Math.random() * 0.65
  }));

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  function frame() {
    ctx.clearRect(0, 0, width, height);

    // Subtle upper rift halo
    const grad = ctx.createRadialGradient(width * 0.5, 0, 20, width * 0.5, 0, Math.max(width, height) * 0.62);
    grad.addColorStop(0, theme.riftColor);
    grad.addColorStop(1, 'rgba(10, 11, 16, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.y < -10) {
        p.y = height + 10;
        p.x = Math.random() * width;
      }
      if (p.x < -10) p.x = width + 10;
      if (p.x > width + 10) p.x = -10;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = theme.emberColor;
      ctx.globalAlpha = p.alpha;
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    window.requestAnimationFrame(frame);
  }

  window.requestAnimationFrame(frame);

  return {
    setTheme(act = 1, dominantCovenant = 'order') {
      if (dominantCovenant === 'abyss') {
        theme.emberColor = 'rgba(192, 132, 252, 0.46)';
        theme.riftColor = 'rgba(168, 85, 247, 0.2)';
      } else if (dominantCovenant === 'chaos') {
        theme.emberColor = 'rgba(56, 189, 248, 0.46)';
        theme.riftColor = 'rgba(56, 189, 248, 0.18)';
      } else if (act === 3) {
        theme.emberColor = 'rgba(248, 113, 113, 0.45)';
        theme.riftColor = 'rgba(220, 38, 38, 0.18)';
      } else {
        theme.emberColor = 'rgba(244, 212, 131, 0.44)';
        theme.riftColor = 'rgba(212, 168, 83, 0.15)';
      }
    }
  };
}
