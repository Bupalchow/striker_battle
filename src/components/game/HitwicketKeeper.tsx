import type { Direction } from '../../types';

interface HitwicketKeeperProps {
  gender: 'male' | 'female';
  direction?: Direction | null;
  isRevealing?: boolean;
  scored?: boolean | null;
  className?: string;
}

export function HitwicketKeeper({
  gender = 'male',
  direction = null,
  isRevealing = false,
  scored = null,
  className = '',
}: HitwicketKeeperProps) {
  // Determine animation state based on reveal and score outcome
  let transformStyle = 'translate-x-0 translate-y-0 rotate-0 scale-100';
  let animationClass = 'animate-bounce-gentle';

  if (isRevealing) {
    if (direction === 'left') {
      transformStyle = '-translate-x-24 -translate-y-6 -rotate-45 scale-110';
      animationClass = 'transition-all duration-500 ease-out';
    } else if (direction === 'right') {
      transformStyle = 'translate-x-24 -translate-y-6 rotate-45 scale-110';
      animationClass = 'transition-all duration-500 ease-out';
    } else if (direction === 'center') {
      transformStyle = 'translate-x-0 -translate-y-12 scale-125';
      animationClass = 'transition-all duration-500 ease-out';
    }
  }

  // Kit colors and hair styles based on gender
  const isFemale = gender === 'female';
  const jerseyColor = isFemale ? '#ec4899' : '#10b981'; // Pink vs Emerald Green
  const jerseyAccent = isFemale ? '#f472b6' : '#34d399';
  const hairColor = isFemale ? '#7c2d12' : '#1e293b';

  return (
    <div
      className={`relative flex flex-col items-center justify-center transition-all duration-500 ${transformStyle} ${animationClass} ${className}`}
    >
      <svg
        viewBox="0 0 160 180"
        className="h-28 w-28 sm:h-36 sm:w-36 drop-shadow-[0_10px_15px_rgba(0,0,0,0.5)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Glow Shadow under Feet */}
        <ellipse cx="80" cy="168" rx="40" ry="8" fill="rgba(0,0,0,0.3)" />

        {/* Left Glove (Moving) */}
        <g className={isRevealing ? '' : 'animate-pulse'}>
          <rect x="15" y="70" width="28" height="28" rx="8" fill="#f59e0b" stroke="#fff" strokeWidth="2" />
          <circle cx="29" cy="84" r="5" fill="#d97706" />
        </g>

        {/* Right Glove (Moving) */}
        <g className={isRevealing ? '' : 'animate-pulse'}>
          <rect x="117" y="70" width="28" height="28" rx="8" fill="#f59e0b" stroke="#fff" strokeWidth="2" />
          <circle cx="131" cy="84" r="5" fill="#d97706" />
        </g>

        {/* Arms */}
        <path d="M35 90 Q 55 95 60 100" stroke="#f87171" strokeWidth="12" strokeLinecap="round" />
        <path d="M125 90 Q 105 95 100 100" stroke="#f87171" strokeWidth="12" strokeLinecap="round" />

        {/* Legs */}
        <rect x="60" y="125" width="14" height="35" rx="6" fill="#1e293b" />
        <rect x="86" y="125" width="14" height="35" rx="6" fill="#1e293b" />
        {/* Socks & Shoes */}
        <rect x="58" y="150" width="18" height="15" rx="4" fill="#38bdf8" />
        <rect x="84" y="150" width="18" height="15" rx="4" fill="#38bdf8" />

        {/* Body Jersey */}
        <path
          d="M50 90 L60 130 L100 130 L110 90 Q 80 85 50 90 Z"
          fill={jerseyColor}
          stroke="#ffffff"
          strokeWidth="2"
        />
        {/* Jersey Number & Stripes */}
        <path d="M80 90 L80 130" stroke={jerseyAccent} strokeWidth="6" opacity="0.6" />
        <text x="80" y="115" textAnchor="middle" fill="#ffffff" fontSize="18" fontWeight="bold" fontFamily="sans-serif">
          1
        </text>

        {/* Neck */}
        <rect x="74" y="72" width="12" height="18" fill="#fca5a5" />

        {/* Head / Face */}
        <circle cx="80" cy="55" r="26" fill="#fca5a5" stroke="#f87171" strokeWidth="1.5" />

        {/* Hair Style */}
        {isFemale ? (
          /* Female Ponytail & Hair Cutout */
          <g>
            <path d="M54 55 Q 80 25 106 55 Q 80 35 54 55 Z" fill={hairColor} />
            <path d="M104 50 Q 125 45 120 70 Q 105 65 104 50 Z" fill={hairColor} />
            <circle cx="106" cy="54" r="5" fill="#ec4899" />
          </g>
        ) : (
          /* Male Spiky Hair Cutout */
          <path d="M54 52 Q 60 25 80 28 Q 100 25 106 52 Q 80 40 54 52 Z" fill={hairColor} />
        )}

        {/* Expressive Eyes */}
        {isRevealing && scored === false ? (
          /* Happy / Saved Eyes */
          <g>
            <path d="M68 52 Q 72 46 76 52" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
            <path d="M84 52 Q 88 46 92 52" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
          </g>
        ) : isRevealing && scored === true ? (
          /* Shocked / Scored Eyes */
          <g>
            <circle cx="72" cy="52" r="4" fill="#0f172a" />
            <circle cx="88" cy="52" r="4" fill="#0f172a" />
          </g>
        ) : (
          /* Normal Focus Eyes */
          <g>
            <circle cx="72" cy="52" r="3.5" fill="#0f172a" />
            <circle cx="88" cy="52" r="3.5" fill="#0f172a" />
            <circle cx="73" cy="50" r="1" fill="#ffffff" />
            <circle cx="89" cy="50" r="1" fill="#ffffff" />
          </g>
        )}

        {/* Mouth */}
        {isRevealing && scored === false ? (
          <path d="M72 64 Q 80 72 88 64" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" fill="none" />
        ) : isRevealing && scored === true ? (
          <circle cx="80" cy="65" r="4" fill="#0f172a" />
        ) : (
          <path d="M74 64 Q 80 68 86 64" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        )}
      </svg>
    </div>
  );
}
