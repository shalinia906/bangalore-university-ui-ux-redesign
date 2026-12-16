import React from 'react';
import officialLogo from '../assets/bangalore-university-logo-transparent.png';

interface UniversityLogoProps {
  variant?: 'light' | 'dark' | 'white';
  size?: 'sm' | 'md' | 'lg';
  showSubtitle?: boolean;
}

export const UniversityLogo: React.FC<UniversityLogoProps> = ({
  variant = 'dark',
  size = 'md',
  showSubtitle = true,
}) => {
  const isWhite = variant === 'white';
  const logoSizes = { sm: 'w-20 h-20', md: 'w-32 h-32', lg: 'w-36 h-36' };
  const titleSizes = { sm: 'text-xl', md: 'text-4xl md:text-5xl', lg: 'text-4xl md:text-6xl' };

  return (
    <div className="bu-official-identity flex items-center gap-5 group cursor-pointer">
      <img
        src={officialLogo}
        alt="Bangalore University official logo"
        className={`${logoSizes[size]} bu-official-logo shrink-0 object-contain`}
      />
      <div className="flex flex-col">
        <div className="flex items-center gap-2">
          <span className={`text-[12px] md:text-sm font-semibold tracking-wider ${isWhite ? 'text-amber-300' : 'text-blue-900'}`}>
            ಬೆಂಗಳೂರು ವಿಶ್ವವಿದ್ಯಾಲಯ
          </span>
          <span className={`hidden sm:inline-block text-[10px] px-1.5 py-0.5 rounded font-bold uppercase tracking-wider ${
            isWhite ? 'bg-amber-400/20 text-amber-300 border border-amber-400/30' : 'bg-blue-100 text-blue-900 border border-blue-200'
          }`}>
            NAAC A++ (3.75)
          </span>
        </div>
        <h1 className={`font-display font-bold tracking-wide uppercase leading-tight ${titleSizes[size]} ${isWhite ? 'text-white' : 'text-slate-900'}`}>
          Bangalore University
        </h1>
        {showSubtitle && (
          <p className={`text-xs md:text-sm font-medium tracking-normal ${isWhite ? 'text-slate-300' : 'text-slate-600'}`}>
            Jnana Bharathi Campus, Bengaluru, Karnataka, India
          </p>
        )}
      </div>
    </div>
  );
};
