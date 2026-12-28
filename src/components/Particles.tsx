import { useMemo } from 'react';

interface Particle {
  left: string;
  top: string;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
}

function generateParticles(count: number): Particle[] {
  return Array.from({ length: count }, (_, i) => ({
    left: `${(i * 37.3 + 11) % 100}%`,
    top: `${(i * 53.7 + 7) % 100}%`,
    size: 1.5 + ((i * 7) % 3),
    duration: 8 + ((i * 13) % 10),
    delay: (i * 1.3) % 9,
    opacity: 0.15 + ((i * 11) % 40) / 100,
  }));
}

export default function Particles({ count = 28 }: { count?: number }) {
  const particles = useMemo(() => generateParticles(count), [count]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {particles.map((p, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-violet-glow animate-float-slow"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            opacity: p.opacity,
            animationDuration: `${p.duration}s`,
            animationDelay: `-${p.delay}s`,
            filter: 'blur(0.5px)',
            boxShadow: '0 0 6px rgba(167, 139, 250, 0.8)',
          }}
        />
      ))}
    </div>
  );
}
