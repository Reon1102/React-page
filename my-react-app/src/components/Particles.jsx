import { useEffect, useRef } from "react";

const TOTAL = 60;
const LARGE_COUNT = 5;

function rand(min, max) {
  return Math.random() * (max - min) + min;
}

function spawnParticle(index) {
  const isLarge = index < LARGE_COUNT;
  const size = isLarge ? rand(30, 40) : rand(2, 6);

  // Vertical bias: more particles toward bottom
  const yFrac = Math.random();
  const topPct = yFrac < 0.55
    ? rand(50, 100)
    : yFrac < 0.80
      ? rand(20, 55)
      : rand(0, 20);

  const baseOpacity = topPct < 20
    ? rand(0.05, 0.09)
    : topPct < 50
      ? rand(0.08, 0.15)
      : rand(0.12, 0.25);
  const opacity = isLarge ? Math.min(baseOpacity * 1.4, 0.25) : baseOpacity;

  // Motion type: 0 = upward drift, 1 = diagonal, 2 = curved
  const motionType = Math.floor(rand(0, 3));

  // Speed: px per second — noticeably fast
  const speed = rand(80, 220);

  // Direction vector based on motion type
  let vx, vy;
  if (motionType === 0) {
    // Upward steam: mostly up, slight horizontal
    vx = rand(-25, 25);
    vy = -speed;
  } else if (motionType === 1) {
    // Diagonal wind: strong horizontal + upward
    const angle = rand(-60, -20) * (Math.PI / 180);
    vx = Math.cos(angle) * speed * (Math.random() > 0.5 ? 1 : -1);
    vy = Math.sin(angle) * speed;
  } else {
    // Mixed: any direction with upward bias
    const angle = rand(200, 340) * (Math.PI / 180);
    vx = Math.cos(angle) * speed;
    vy = Math.sin(angle) * speed;
  }

  // Curve: slight sinusoidal wobble perpendicular to motion
  const wobbleAmp = rand(0, 30);
  const wobbleFreq = rand(0.4, 1.2);
  const wobblePhase = rand(0, Math.PI * 2);

  // Spawn position: start from within viewport (or just outside on entry edge)
  const x = rand(0, window.innerWidth);
  const y = topPct / 100 * window.innerHeight;

  return {
    x, y,
    vx, vy,
    size,
    opacity,
    wobbleAmp,
    wobbleFreq,
    wobblePhase,
    age: 0,
    isLarge,
  };
}

export default function Particles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let W = window.innerWidth;
    let H = window.innerHeight;
    canvas.width = W;
    canvas.height = H;

    const particles = Array.from({ length: TOTAL }, (_, i) => spawnParticle(i));

    let lastTime = null;
    let rafId;
    let largeIndex = 0;

    function isOffscreen(p) {
      const margin = p.size + 10;
      return (
        p.x < -margin ||
        p.x > W + margin ||
        p.y < -margin ||
        p.y > H + margin
      );
    }

    function respawn(i) {
      const isLarge = largeIndex < LARGE_COUNT;
      const p = spawnParticle(isLarge ? largeIndex++ % LARGE_COUNT : LARGE_COUNT + i);

      // Spawn on a random edge so it enters the screen
      const edge = Math.floor(rand(0, 4));
      if (edge === 0) { p.x = rand(0, W); p.y = H + p.size; }       // bottom
      else if (edge === 1) { p.x = -p.size; p.y = rand(0, H); }     // left
      else if (edge === 2) { p.x = W + p.size; p.y = rand(0, H); }  // right
      else { p.x = rand(0, W); p.y = -p.size; }                     // top

      return p;
    }

    function draw(ts) {
      if (!lastTime) lastTime = ts;
      const dt = Math.min((ts - lastTime) / 1000, 0.05);
      lastTime = ts;

      ctx.clearRect(0, 0, W, H);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.age += dt;

        // Wobble perpendicular to velocity
        const wobble = Math.sin(p.age * p.wobbleFreq * Math.PI * 2 + p.wobblePhase) * p.wobbleAmp;
        const len = Math.sqrt(p.vx * p.vx + p.vy * p.vy) || 1;
        const nx = -p.vy / len;
        const ny = p.vx / len;

        p.x += (p.vx + nx * wobble * p.wobbleFreq) * dt;
        p.y += (p.vy + ny * wobble * p.wobbleFreq) * dt;

        if (isOffscreen(p)) {
          particles[i] = respawn(i);
          continue;
        }

        // Draw soft circle
        const grad = ctx.createRadialGradient(
          p.x - p.size * 0.2, p.y - p.size * 0.2, 0,
          p.x, p.y, p.size
        );
        grad.addColorStop(0, `rgba(47,107,255,${p.opacity})`);
        grad.addColorStop(1, `rgba(47,107,255,0)`);

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
      }

      rafId = requestAnimationFrame(draw);
    }

    rafId = requestAnimationFrame(draw);

    function onResize() {
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W;
      canvas.height = H;
    }
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
      }}
      aria-hidden="true"
    />
  );
}
