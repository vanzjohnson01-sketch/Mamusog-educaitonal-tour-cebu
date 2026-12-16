import { useReducedMotion } from 'framer-motion';

const PARTICLES = [
  { left: '8%', top: '14%', size: 6, delay: '0s', duration: '15s' },
  { left: '24%', top: '38%', size: 4, delay: '2.5s', duration: '18s' },
  { left: '42%', top: '18%', size: 5, delay: '4s', duration: '16s' },
  { left: '66%', top: '26%', size: 7, delay: '1.2s', duration: '20s' },
  { left: '84%', top: '16%', size: 5, delay: '3.4s', duration: '17s' },
  { left: '16%', top: '72%', size: 5, delay: '5s', duration: '19s' },
  { left: '54%', top: '64%', size: 6, delay: '2s', duration: '21s' },
  { left: '78%', top: '78%', size: 4, delay: '6s', duration: '16s' },
  { left: '92%', top: '48%', size: 6, delay: '1.8s', duration: '22s' },
];

export default function AmbientBackground() {
  const reduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Slowly breathing ambient aurora gradients */}
      <div
        className={`absolute -top-40 left-[12%] h-[34rem] w-[34rem] rounded-full bg-[#60A5FA]/18 blur-[125px] dark:bg-[#2563EB]/16 ${
          reduceMotion ? '' : 'animate-aurora-slow'
        }`}
      />
      <div
        className={`absolute top-[34%] -right-32 h-[32rem] w-[32rem] rounded-full bg-[#2563EB]/14 blur-[135px] dark:bg-[#60A5FA]/12 ${
          reduceMotion ? '' : 'animate-aurora-reverse'
        }`}
      />
      <div
        className={`absolute bottom-[-10rem] left-[28%] h-[28rem] w-[28rem] rounded-full bg-[#3B82F6]/12 blur-[125px] dark:bg-[#1D4ED8]/14 ${
          reduceMotion ? '' : 'animate-aurora-slow'
        }`}
      />

      {/* Lightweight GPU-composited floating particles */}
      {!reduceMotion &&
        PARTICLES.map((p, idx) => (
          <span
            key={idx}
            className="animate-particle-drift absolute rounded-full bg-gradient-to-br from-[#2563EB]/55 to-[#60A5FA]/45 blur-[0.5px] dark:from-[#60A5FA]/45 dark:to-[#2563EB]/30"
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              animationDelay: p.delay,
              animationDuration: p.duration,
            }}
          />
        ))}
    </div>
  );
}
