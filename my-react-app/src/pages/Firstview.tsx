import React, { useMemo } from "react";

type Particle = {
  id: number;
  left: number;
  top: number;
  size: number;
  opacity: number;
  duration: number;
  delay: number;
  dx: number;
  dy: number;
};

export default function Hero() {
  const particles = useMemo<Particle[]>(() => {
    const count = 36; // ↓ reduced for realism

    return Array.from({ length: count }).map((_, i) => {
      const size = 1 + Math.random() * 2.5; // ↓ smaller

      return {
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        size,
        opacity: 0.03 + Math.random() * 0.05, // ↓ softer
        duration: 18 + Math.random() * 20, // ↓ slower
        delay: Math.random() * -20,
        dx: -20 + Math.random() * 40, // ↓ subtle
        dy: 10 + Math.random() * 20,
      };
    });
  }, []);

  return (
    <section className="fv-root">
      <div className="fv-particles">
        {particles.map((p) => (
          <span
            key={p.id}
            className="fv-particle"
            style={
              {
                left: `${p.left}%`,
                top: `${p.top}%`,
                width: `${p.size}px`,
                height: `${p.size}px`,
                opacity: p.opacity,
                animationDuration: `${p.duration}s`,
                animationDelay: `${p.delay}s`,
                "--dx": `${p.dx}px`,
                "--dy": `${p.dy}px`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      <div className="fv-content">
        <div className="fv-avatar">
          <img src="public/logo.png" alt="OyaTSU" />
        </div>

        <h1 className="fv-title">OyaTSU</h1>
        <p className="fv-subtitle">合同会社</p>

        <p className="fv-desc">
          IT開発・Webアプリケーション開発
          <br />
          モバイルアプリケーション開発・AI開発
        </p>

        <div className="fv-divider">
          <span />
          <p>高品質・低価格を実現</p>
          <span />
        </div>
      </div>

      <div className="fv-scroll">
        <div className="dot" />
      </div>
    </section>
  );
}