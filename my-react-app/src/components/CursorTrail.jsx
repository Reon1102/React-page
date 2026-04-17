import { useEffect, useRef } from "react";

// ─── Tuning ───────────────────────────────────────────────
const PARTICLE_RATE   = 3;      // particles spawned per mousemove event
const PARTICLE_LIFE   = 900;    // ms
const HALO_RADIUS     = 28;     // px — soft glow that follows cursor
const HALO_SPRING     = 0.12;   // spring stiffness (0–1)
const RIPPLE_LIFE     = 600;    // ms — click ripple
const RIPPLE_MAX_R    = 80;     // px

// Palette: ice-blue → electric-blue → violet
const COLORS = [
  [180, 220, 255],   // ice
  [100, 160, 255],   // sky
  [ 47, 107, 255],   // brand blue
  [ 80, 140, 255],   // mid
  [130,  80, 255],   // violet accent
];

function randColor() {
  return COLORS[Math.floor(Math.random() * COLORS.length)];
}

function lerp(a, b, t) { return a + (b - a) * t; }

// ─── Particle ─────────────────────────────────────────────
function spawnParticle(x, y, now) {
  const angle  = Math.random() * Math.PI * 2;
  const speed  = 0.6 + Math.random() * 2.2;
  const spin   = (Math.random() - 0.5) * 0.08;   // angular drift
  const size   = 1.5 + Math.random() * 3;
  const [r, g, b] = randColor();
  return {
    x, y,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed - 0.4,            // slight upward bias
    spin,
    angle,
    size,
    r, g, b,
    born: now,
    life: PARTICLE_LIFE * (0.6 + Math.random() * 0.8),
    tail: [],                                      // comet tail history
  };
}

export default function CursorTrail() {
  const canvasRef  = useRef(null);
  const particles  = useRef([]);
  const ripples    = useRef([]);
  const halo       = useRef({ x: -200, y: -200, tx: -200, ty: -200 });
  const rafRef     = useRef(null);
  const lastPos    = useRef({ x: -999, y: -999 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx    = canvas.getContext("2d");

    // ── resize ──────────────────────────────────────────
    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // ── mouse move ──────────────────────────────────────
    const onMove = (e) => {
      const x = e.clientX ?? e.touches?.[0]?.clientX;
      const y = e.clientY ?? e.touches?.[0]?.clientY;
      if (x == null) return;

      halo.current.tx = x;
      halo.current.ty = y;

      const dx = x - lastPos.current.x;
      const dy = y - lastPos.current.y;
      const speed = Math.sqrt(dx * dx + dy * dy);
      lastPos.current = { x, y };

      // spawn more particles when moving fast
      const count = Math.min(PARTICLE_RATE + Math.floor(speed * 0.15), 8);
      const now   = performance.now();
      for (let i = 0; i < count; i++) {
        particles.current.push(spawnParticle(x, y, now));
      }
    };

    // ── click ripple ────────────────────────────────────
    const onClick = (e) => {
      ripples.current.push({
        x: e.clientX,
        y: e.clientY,
        born: performance.now(),
      });
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("touchmove",  onMove, { passive: true });
    window.addEventListener("click",      onClick);

    // ── draw loop ────────────────────────────────────────
    const draw = () => {
      const now = performance.now();
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // ── spring halo ─────────────────────────────────
      const h = halo.current;
      h.x = lerp(h.x, h.tx, HALO_SPRING);
      h.y = lerp(h.y, h.ty, HALO_SPRING);

      const hg = ctx.createRadialGradient(h.x, h.y, 0, h.x, h.y, HALO_RADIUS);
      hg.addColorStop(0,   "rgba(120, 180, 255, 0.18)");
      hg.addColorStop(0.4, "rgba( 47, 107, 255, 0.10)");
      hg.addColorStop(1,   "rgba( 47, 107, 255, 0.00)");
      ctx.beginPath();
      ctx.arc(h.x, h.y, HALO_RADIUS, 0, Math.PI * 2);
      ctx.fillStyle = hg;
      ctx.fill();

      // ── click ripples ───────────────────────────────
      ripples.current = ripples.current.filter(rp => now - rp.born < RIPPLE_LIFE);
      for (const rp of ripples.current) {
        const t    = (now - rp.born) / RIPPLE_LIFE;
        const ease = 1 - Math.pow(1 - t, 3);          // ease-out cubic
        const r    = ease * RIPPLE_MAX_R;
        const a    = (1 - t) * 0.5;

        // outer ring
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(100, 160, 255, ${a.toFixed(3)})`;
        ctx.lineWidth   = 1.5 * (1 - t);
        ctx.stroke();

        // inner ring (offset timing)
        const r2 = ease * RIPPLE_MAX_R * 0.55;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, r2, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(180, 220, 255, ${(a * 0.7).toFixed(3)})`;
        ctx.lineWidth   = 1 * (1 - t);
        ctx.stroke();
      }

      // ── particles ───────────────────────────────────
      particles.current = particles.current.filter(p => now - p.born < p.life);

      for (const p of particles.current) {
        const age  = now - p.born;
        const life = 1 - age / p.life;
        const ease = life * life;                      // ease-out quad

        // update position
        p.x     += p.vx;
        p.y     += p.vy;
        p.vy    += 0.018;                              // gentle gravity
        p.vx    *= 0.985;                              // air drag
        p.angle += p.spin;

        // record tail (every other frame)
        if (p.tail.length === 0 || age % 2 < 1) {
          p.tail.push({ x: p.x, y: p.y, a: ease });
          if (p.tail.length > 10) p.tail.shift();
        }

        // ── comet tail ──────────────────────────────
        if (p.tail.length > 1) {
          for (let i = 1; i < p.tail.length; i++) {
            const ta  = (i / p.tail.length) * ease * 0.45;
            const tw  = (i / p.tail.length) * p.size * 0.7;
            ctx.beginPath();
            ctx.moveTo(p.tail[i - 1].x, p.tail[i - 1].y);
            ctx.lineTo(p.tail[i].x,     p.tail[i].y);
            ctx.strokeStyle = `rgba(${p.r},${p.g},${p.b},${ta.toFixed(3)})`;
            ctx.lineWidth   = tw;
            ctx.lineCap     = "round";
            ctx.stroke();
          }
        }

        // ── star core ───────────────────────────────
        const sz  = p.size * ease;
        const grd = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, sz * 2.5);
        grd.addColorStop(0,   `rgba(255, 255, 255, ${(ease * 0.9).toFixed(3)})`);
        grd.addColorStop(0.3, `rgba(${p.r},${p.g},${p.b},${(ease * 0.7).toFixed(3)})`);
        grd.addColorStop(1,   `rgba(${p.r},${p.g},${p.b},0)`);

        ctx.beginPath();
        ctx.arc(p.x, p.y, sz * 2.5, 0, Math.PI * 2);
        ctx.fillStyle = grd;
        ctx.fill();

        // ── sparkle cross ───────────────────────────
        if (sz > 1.2) {
          const arm = sz * 2.8;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.angle);
          ctx.globalAlpha = ease * 0.55;
          ctx.strokeStyle = `rgba(200, 230, 255, ${(ease * 0.6).toFixed(3)})`;
          ctx.lineWidth   = 0.8;
          ctx.lineCap     = "round";
          // horizontal arm
          ctx.beginPath();
          ctx.moveTo(-arm, 0);
          ctx.lineTo( arm, 0);
          ctx.stroke();
          // vertical arm
          ctx.beginPath();
          ctx.moveTo(0, -arm * 0.6);
          ctx.lineTo(0,  arm * 0.6);
          ctx.stroke();
          ctx.restore();
          ctx.globalAlpha = 1;
        }
      }

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize",    resize);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("touchmove", onMove);
      window.removeEventListener("click",     onClick);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position:      "fixed",
        inset:         0,
        pointerEvents: "none",
        zIndex:        9999,
      }}
      aria-hidden="true"
    />
  );
}
