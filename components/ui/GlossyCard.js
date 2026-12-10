'use client';

import { useRef, useState } from 'react';

/**
 * Reusable glossy card with mouse-tracking radial spotlight, specular glass sheen,
 * and subtle lift on hover.
 */
export default function GlossyCard({
  children,
  className = '',
  glowColor = 'rgba(168, 85, 247, 0.22)',
  borderGlowColor = 'rgba(192, 132, 252, 0.45)',
  lift = true,
  onClick,
  as: Tag = 'div',
}) {
  const cardRef = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  function handleMouseMove(e) {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  }

  return (
    <Tag
      ref={cardRef}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        transform: lift && hovered ? 'translateY(-3px)' : 'translateY(0)',
        borderColor: hovered ? borderGlowColor : 'rgba(255, 255, 255, 0.08)',
        boxShadow: hovered ? '0 16px 38px -14px rgba(139, 92, 246, 0.28)' : 'none',
      }}
      className={`relative rounded-2xl bg-[#100d24]/80 backdrop-blur-xl border overflow-hidden transition-all duration-300 ease-out ${className}`}
    >
      {/* Mouse-tracking radial glow */}
      <div
        className="pointer-events-none absolute -inset-px rounded-2xl transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0,
          background: `radial-gradient(320px circle at ${pos.x}px ${pos.y}px, ${glowColor}, transparent 65%)`,
        }}
      />

      {/* Mouse-tracking glossy glass sheen */}
      <div
        className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0,
          background: `radial-gradient(190px circle at ${pos.x}px ${pos.y}px, rgba(255, 255, 255, 0.085), transparent 60%)`,
        }}
      />

      <div className="relative z-10 h-full">{children}</div>
    </Tag>
  );
}
