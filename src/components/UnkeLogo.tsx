import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'horizontal' | 'icon';
  theme?: 'dark' | 'light' | 'auto';
}

export const FwdLogo: React.FC<LogoProps> = ({
  className = 'h-8 w-auto',
  variant = 'horizontal',
}) => {
  if (variant === 'icon') {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 100 100"
        className={className}
        fill="none"
        aria-label="Forward Diseño"
      >
        <rect width="100" height="100" rx="24" fill="url(#fwdIconGrad)" />
        <defs>
          <linearGradient id="fwdIconGrad" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#e58e26" />
          </linearGradient>
        </defs>
        <text
          x="50"
          y="62"
          fontFamily="system-ui, -apple-system, sans-serif"
          fontSize="36"
          fontWeight="900"
          textAnchor="middle"
          fill="#141414"
          letterSpacing="-1"
        >
          FWD
        </text>
      </svg>
    );
  }

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {/* Sleek FWD Monogram Badge */}
      <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-br from-[#f59e0b] to-[#e58e26] flex items-center justify-center shadow-md shadow-[#e58e26]/20 shrink-0">
        <span className="font-black text-xs sm:text-sm tracking-tighter text-[#141414] font-mono">
          FWD
        </span>
      </div>
      <div className="flex flex-col text-left">
        <span className="text-sm sm:text-base font-black tracking-wider uppercase text-white leading-none">
          FORWARD
        </span>
        <span className="text-[9px] sm:text-[10px] font-bold tracking-widest text-[#e58e26] uppercase leading-tight mt-0.5">
          DISEÑO & COMUNICACIÓN
        </span>
      </div>
    </div>
  );
};

// Aliased export for compatibility
export const UnkeLogo = FwdLogo;
