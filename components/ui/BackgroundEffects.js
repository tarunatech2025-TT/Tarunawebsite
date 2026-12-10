'use client';

import { useEffect, useRef } from 'react';

export function ParticleConstellation() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const particles = Array.from({ length: 42 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: Math.random() * 2 + 1.2,
      color: Math.random() > 0.5 ? '#c084fc' : '#38bdf8',
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = 0.65;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = '#a855f7';
            ctx.globalAlpha = (1 - dist / 130) * 0.22;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;
      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none opacity-80" />;
}

export function CircuitLines() {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none opacity-45"
      viewBox="0 0 1440 600"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="circuitGlow1" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#a855f7" stopOpacity="0" />
          <stop offset="50%" stopColor="#ec4899" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* Static subtle traces */}
      <path d="M0 120 H220 L310 210 H1130 L1220 120 H1440" stroke="rgba(168,85,247,0.16)" strokeWidth="1.5" />
      <path d="M0 440 H320 L400 360 H1040 L1120 440 H1440" stroke="rgba(56,189,248,0.14)" strokeWidth="1.5" />
      <path d="M180 280 H520 L580 220 H880 L940 280 H1260" stroke="rgba(236,72,153,0.12)" strokeWidth="1.5" />
      {/* Animated glowing pulses */}
      <path
        d="M0 120 H220 L310 210 H1130 L1220 120 H1440"
        stroke="url(#circuitGlow1)"
        strokeWidth="2.5"
        className="circuit-pulse"
      />
      <path
        d="M0 440 H320 L400 360 H1040 L1120 440 H1440"
        stroke="url(#circuitGlow1)"
        strokeWidth="2.5"
        className="circuit-pulse-delay"
      />
      {/* Circuit nodes */}
      <circle cx="220" cy="120" r="4" fill="rgba(168,85,247,0.35)" />
      <circle cx="1220" cy="120" r="4" fill="rgba(168,85,247,0.35)" />
      <circle cx="320" cy="440" r="4" fill="rgba(56,189,248,0.35)" />
      <circle cx="1120" cy="440" r="4" fill="rgba(56,189,248,0.35)" />
    </svg>
  );
}

export function WireframeGlobe() {
  return (
    <div className="relative w-72 h-72 md:w-96 md:h-96 opacity-35 pointer-events-none select-none">
      <svg viewBox="0 0 200 200" className="w-full h-full animate-spin-slow" fill="none">
        <circle cx="100" cy="100" r="90" stroke="rgba(168,85,247,0.35)" strokeWidth="0.8" />
        <ellipse cx="100" cy="100" rx="90" ry="30" stroke="rgba(168,85,247,0.28)" strokeWidth="0.7" />
        <ellipse cx="100" cy="100" rx="90" ry="60" stroke="rgba(56,189,248,0.24)" strokeWidth="0.7" />
        <ellipse cx="100" cy="100" rx="30" ry="90" stroke="rgba(168,85,247,0.28)" strokeWidth="0.7" />
        <ellipse cx="100" cy="100" rx="60" ry="90" stroke="rgba(56,189,248,0.24)" strokeWidth="0.7" />
        <line x1="10" y1="100" x2="190" y2="100" stroke="rgba(168,85,247,0.25)" strokeWidth="0.7" />
        <line x1="100" y1="10" x2="100" y2="190" stroke="rgba(168,85,247,0.25)" strokeWidth="0.7" />
      </svg>
    </div>
  );
}
