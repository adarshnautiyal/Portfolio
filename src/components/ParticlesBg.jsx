const particles = Array.from({ length: 18 }, (_, index) => ({
  size: Math.round(Math.random() * 20) + 12,
  left: `${Math.random() * 95}%`,
  top: `${Math.random() * 95}%`,
  delay: `${Math.random() * 8}s`,
  duration: `${10 + Math.random() * 8}s`,
  opacity: 0.18 + Math.random() * 0.18,
}));

export default function ParticlesBg() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((particle, index) => (
        <span
          key={index}
          className="particle"
          style={{
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            left: particle.left,
            top: particle.top,
            animationDelay: particle.delay,
            animationDuration: particle.duration,
            opacity: particle.opacity,
          }}
        />
      ))}
    </div>
  );
}
