import React, { useState } from 'react';

interface SvgProps {
  className?: string;
  size?: number;
}

/**
 * Spawns a lightweight burst of colorful stars & dots at viewport coordinates.
 */
export function triggerStarBurst(clientX: number, clientY: number, count = 12) {
  if (typeof window === 'undefined') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const colors = ['#FFC837', '#FF6B8B', '#32D48C', '#8A64FF', '#4CB5F5'];
  const shapes = ['★', '✦', '●', '♥'];

  for (let i = 0; i < count; i++) {
    const el = document.createElement('span');
    el.textContent = shapes[Math.floor(Math.random() * shapes.length)];
    el.style.position = 'fixed';
    el.style.left = `${clientX}px`;
    el.style.top = `${clientY}px`;
    el.style.pointerEvents = 'none';
    el.style.zIndex = '9999';
    el.style.fontSize = `${14 + Math.random() * 14}px`;
    el.style.color = colors[Math.floor(Math.random() * colors.length)];
    el.style.fontWeight = '900';
    el.style.transform = 'translate(-50%, -50%)';
    el.style.transition = `transform 750ms cubic-bezier(0.22, 1, 0.36, 1), opacity 750ms ease-out`;
    el.style.willChange = 'transform, opacity';
    document.body.appendChild(el);

    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
    const distance = 50 + Math.random() * 85;
    const dx = Math.cos(angle) * distance;
    const dy = Math.sin(angle) * distance - 20;
    const rot = (Math.random() - 0.5) * 260;

    requestAnimationFrame(() => {
      el.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) rotate(${rot}deg) scale(1.15)`;
      el.style.opacity = '0';
    });

    window.setTimeout(() => {
      el.remove();
    }, 800);
  }
}

/**
 * Interactive smiling sun easter egg: click to toggle cool sunglasses!
 */
export const SmilingSun: React.FC<SvgProps> = ({ className = '', size = 96 }) => {
  const [cool, setCool] = useState(false);

  return (
    <button
      type="button"
      onClick={(e) => {
        setCool((v) => !v);
        triggerStarBurst(e.clientX, e.clientY, 10);
      }}
      title={cool ? 'Too cool for school!' : 'Tap the sun!'}
      aria-label="Interactive smiling sun"
      className={`group cursor-pointer focus:outline-none transition-transform duration-300 hover:scale-110 active:scale-95 ${className}`}
    >
      <svg width={size} height={size} viewBox="0 0 120 120" fill="none">
        <g className="origin-center animate-[spin_22s_linear_infinite]">
          {Array.from({ length: 10 }).map((_, i) => (
            <rect
              key={i}
              x="55"
              y="4"
              width="10"
              height="18"
              rx="5"
              fill="#FFA900"
              stroke="#2C3E50"
              strokeWidth="3.5"
              transform={`rotate(${i * 36} 60 60)`}
            />
          ))}
        </g>
        <circle cx="60" cy="60" r="34" fill="#FFC837" stroke="#2C3E50" strokeWidth="4.5" />
        {/* Rosy cheeks */}
        <circle cx="44" cy="65" r="5" fill="#FF6B8B" opacity="0.55" />
        <circle cx="76" cy="65" r="5" fill="#FF6B8B" opacity="0.55" />
        {cool ? (
          <g>
            {/* Sunglasses */}
            <rect x="38" y="49" width="19" height="13" rx="4" fill="#2C3E50" />
            <rect x="63" y="49" width="19" height="13" rx="4" fill="#2C3E50" />
            <path d="M57 54h6" stroke="#2C3E50" strokeWidth="3.5" />
            <path d="M41 53l5 5" stroke="white" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
            <path d="M66 53l5 5" stroke="white" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
            {/* Confident smirk */}
            <path d="M50 71c5 6 16 6 21-1" stroke="#2C3E50" strokeWidth="4" strokeLinecap="round" />
          </g>
        ) : (
          <g>
            {/* Cute eyes */}
            <circle cx="48" cy="55" r="4" fill="#2C3E50" />
            <circle cx="72" cy="55" r="4" fill="#2C3E50" />
            <circle cx="49.5" cy="53.5" r="1.4" fill="white" />
            <circle cx="73.5" cy="53.5" r="1.4" fill="white" />
            {/* Big smile */}
            <path d="M48 67c3 8 21 8 24 0" stroke="#2C3E50" strokeWidth="4" strokeLinecap="round" />
          </g>
        )}
      </svg>
    </button>
  );
};

export const PuffyCloud: React.FC<SvgProps & { tint?: string }> = ({
  className = '',
  size = 110,
  tint = '#FFFFFF',
}) => (
  <svg width={size} height={size * 0.62} viewBox="0 0 120 74" fill="none" className={className}>
    <path
      d="M28 64h66c12 0 21-9 21-20 0-10-8-19-18-20C94 12 83 4 70 4c-11 0-21 7-25 17-2-1-5-1-8-1-10 0-18 8-18 18 0 1 0 2 0 3C11 43 6 49 6 56c0 5 5 8 22 8Z"
      fill={tint}
      stroke="#2C3E50"
      strokeWidth="4.5"
      strokeLinejoin="round"
    />
    <circle cx="49" cy="42" r="2.8" fill="#2C3E50" />
    <circle cx="71" cy="42" r="2.8" fill="#2C3E50" />
    <path d="M55 47c2.5 3.5 7.5 3.5 10 0" stroke="#2C3E50" strokeWidth="3" strokeLinecap="round" />
    <circle cx="41" cy="46" r="3.5" fill="#FF6B8B" opacity="0.45" />
    <circle cx="79" cy="46" r="3.5" fill="#FF6B8B" opacity="0.45" />
  </svg>
);

export const PlayfulRainbow: React.FC<SvgProps> = ({ className = '', size = 140 }) => (
  <svg width={size} height={size * 0.6} viewBox="0 0 160 96" fill="none" className={className}>
    <path d="M16 84a64 64 0 0 1 128 0" stroke="#FF6B8B" strokeWidth="14" strokeLinecap="round" />
    <path d="M30 84a50 50 0 0 1 100 0" stroke="#FFC837" strokeWidth="14" strokeLinecap="round" />
    <path d="M44 84a36 36 0 0 1 72 0" stroke="#32D48C" strokeWidth="14" strokeLinecap="round" />
    <path d="M58 84a22 22 0 0 1 44 0" stroke="#8A64FF" strokeWidth="14" strokeLinecap="round" />
    {/* Cute base clouds */}
    <circle cx="20" cy="84" r="11" fill="#FFFFFF" stroke="#2C3E50" strokeWidth="3.5" />
    <circle cx="140" cy="84" r="11" fill="#FFFFFF" stroke="#2C3E50" strokeWidth="3.5" />
  </svg>
);

export const PaperPlaneDoodle: React.FC<SvgProps> = ({ className = '', size = 72 }) => (
  <svg width={size} height={size * 0.72} viewBox="0 0 90 65" fill="none" className={className}>
    <path
      d="M6 31L83 7L57 58L41 37L6 31Z"
      fill="#FFFFFF"
      stroke="#2C3E50"
      strokeWidth="4"
      strokeLinejoin="round"
    />
    <path d="M83 7L41 37L37 54L49 44" stroke="#2C3E50" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M41 37L57 58" fill="#FFC837" opacity="0.35" />
  </svg>
);

export const ToyRocket: React.FC<SvgProps> = ({ className = '', size = 64 }) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none" className={className}>
    {/* Flame */}
    <path
      d="M32 60c0 8 8 15 8 15s8-7 8-15"
      fill="#FFA900"
      stroke="#2C3E50"
      strokeWidth="3.5"
      strokeLinejoin="round"
    />
    {/* Fins */}
    <path d="M26 44L14 57l14-3" fill="#FF6B8B" stroke="#2C3E50" strokeWidth="3.5" strokeLinejoin="round" />
    <path d="M54 44l12 13-14-3" fill="#FF6B8B" stroke="#2C3E50" strokeWidth="3.5" strokeLinejoin="round" />
    {/* Body */}
    <path
      d="M40 8C26 20 24 38 26 56h28c2-18 0-36-14-48Z"
      fill="#FFFFFF"
      stroke="#2C3E50"
      strokeWidth="4"
      strokeLinejoin="round"
    />
    {/* Nose cone */}
    <path d="M31.5 21.5h17C46 15.5 43.2 11 40 8c-3.2 3-6 7.5-8.5 13.5Z" fill="#FF6B8B" stroke="#2C3E50" strokeWidth="3" strokeLinejoin="round" />
    {/* Window */}
    <circle cx="40" cy="36" r="8" fill="#4CB5F5" stroke="#2C3E50" strokeWidth="3.5" />
    <circle cx="37.5" cy="33.5" r="2.2" fill="#FFFFFF" opacity="0.85" />
  </svg>
);

export const ToyBlocksDoodle: React.FC<SvgProps> = ({ className = '', size = 84 }) => (
  <svg width={size} height={size * 0.85} viewBox="0 0 100 85" fill="none" className={className}>
    <rect x="8" y="42" width="38" height="36" rx="8" fill="#FFC837" stroke="#2C3E50" strokeWidth="4" />
    <text x="27" y="67" textAnchor="middle" fill="#2C3E50" fontWeight="900" fontSize="22" fontFamily="Fredoka, sans-serif">A</text>
    <rect x="52" y="42" width="38" height="36" rx="8" fill="#32D48C" stroke="#2C3E50" strokeWidth="4" />
    <text x="71" y="67" textAnchor="middle" fill="#2C3E50" fontWeight="900" fontSize="22" fontFamily="Fredoka, sans-serif">B</text>
    <rect x="30" y="6" width="38" height="36" rx="8" fill="#FF6B8B" stroke="#2C3E50" strokeWidth="4" />
    <text x="49" y="31" textAnchor="middle" fill="#FFFFFF" fontWeight="900" fontSize="22" fontFamily="Fredoka, sans-serif">C</text>
  </svg>
);

export const CrayonDoodle: React.FC<SvgProps & { color?: string }> = ({
  className = '',
  size = 76,
  color = '#8A64FF',
}) => (
  <svg width={size} height={size * 0.36} viewBox="0 0 110 40" fill="none" className={className}>
    <path d="M18 8h68l16 12-16 12H18V8Z" fill={color} stroke="#2C3E50" strokeWidth="4" strokeLinejoin="round" />
    <rect x="8" y="10" width="12" height="20" rx="4" fill="#FFC837" stroke="#2C3E50" strokeWidth="3.5" />
    <rect x="32" y="8" width="34" height="24" fill="#FFFFFF" opacity="0.28" />
    <line x1="34" y1="8" x2="34" y2="32" stroke="#2C3E50" strokeWidth="3.5" />
    <line x1="72" y1="8" x2="72" y2="32" stroke="#2C3E50" strokeWidth="3.5" />
  </svg>
);

/**
 * Playful wavy divider between sections to avoid harsh rectangular cuts.
 */
export const WaveDivider: React.FC<{
  fill?: string;
  className?: string;
  flip?: boolean;
}> = ({ fill = '#FFFFFF', className = '', flip = false }) => (
  <div
    className={`w-full overflow-hidden leading-none pointer-events-none select-none ${
      flip ? 'rotate-180' : ''
    } ${className}`}
    aria-hidden="true"
  >
    <svg
      viewBox="0 0 1440 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-10 sm:h-14 md:h-20 block"
      preserveAspectRatio="none"
    >
      <path
        d="M0 32C120 72 240 0 360 28C480 56 600 76 720 40C840 4 960 64 1080 48C1200 32 1320 0 1440 28V80H0V32Z"
        fill={fill}
      />
    </svg>
  </div>
);

/**
 * Tiny friendly emoji-style avatar for teacher cards (fallback/overlay badge).
 */
export const CuteBadgeSticker: React.FC<{
  emoji: string;
  label: string;
  bg?: string;
  className?: string;
}> = ({ emoji, label, bg = 'bg-marigold', className = '' }) => (
  <span
    onClick={(e) => triggerStarBurst(e.clientX, e.clientY, 8)}
    className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border-3 border-ink shadow-[3px_3px_0_#2C3E50] font-display font-bold text-sm text-ink cursor-pointer select-none transition-transform duration-300 hover:scale-105 hover:-rotate-2 active:scale-95 ${bg} ${className}`}
  >
    <span className="text-base leading-none">{emoji}</span>
    <span>{label}</span>
  </span>
);
