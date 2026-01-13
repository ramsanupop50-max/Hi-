
import React from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  className?: string;
}

const Logo: React.FC<LogoProps> = ({ size = 'md', showText = true, className = "" }) => {
  const sizeMap = {
    sm: { shield: 32, font: 'text-lg' },
    md: { shield: 64, font: 'text-2xl' },
    lg: { shield: 120, font: 'text-4xl' },
    xl: { shield: 180, font: 'text-5xl' }
  };

  const dim = sizeMap[size];

  return (
    <div className={`flex flex-col items-center justify-center gap-4 ${className}`}>
      <svg 
        width={dim.shield} 
        height={dim.shield} 
        viewBox="0 0 100 110" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-xl"
      >
        {/* Shield Border */}
        <path 
          d="M50 5L10 20V50C10 75 25 95 50 105C75 95 90 75 90 50V20L50 5Z" 
          stroke="url(#shieldGradient)" 
          strokeWidth="4"
          fill="white"
          className="dark:fill-gray-900"
        />
        
        {/* Left Side: Brain/Network (Blue) */}
        <g opacity="0.9">
          <circle cx="35" cy="40" r="2" fill="#1e3a8a" />
          <circle cx="45" cy="35" r="2" fill="#1e3a8a" />
          <circle cx="45" cy="55" r="2" fill="#1e3a8a" />
          <circle cx="30" cy="55" r="2" fill="#1e3a8a" />
          <circle cx="35" cy="70" r="2" fill="#1e3a8a" />
          <path d="M35 40L45 35M45 35L45 55M45 55L30 55M30 55L35 40M35 40L45 55M30 55L35 70M45 55L35 70" stroke="#1e3a8a" strokeWidth="1" />
        </g>

        {/* Right Side: Robot (Green) */}
        <g opacity="0.9">
          <path d="M55 35H75V55H55V35Z" stroke="#10b981" strokeWidth="2" />
          <circle cx="65" cy="45" r="4" fill="#10b981" />
          <path d="M75 40V30" stroke="#10b981" strokeWidth="2" />
          <circle cx="75" cy="28" r="1.5" fill="#10b981" />
          <path d="M55 60L65 75L75 60L55 60Z" stroke="#10b981" strokeWidth="1.5" />
        </g>

        {/* Divider Line */}
        <line x1="50" y1="10" x2="50" y2="100" stroke="url(#shieldGradient)" strokeWidth="2" />

        <defs>
          <linearGradient id="shieldGradient" x1="10" y1="5" x2="90" y2="105" gradientUnits="userSpaceOnUse">
            <stop stopColor="#1e3a8a" />
            <stop offset="1" stopColor="#10b981" />
          </linearGradient>
        </defs>
      </svg>
      
      {showText && (
        <h2 className={`${dim.font} font-black tracking-tighter uppercase italic`}>
          <span className="text-blue-900 dark:text-blue-400">SMART</span>{' '}
          <span className="text-emerald-500">BOT</span>
        </h2>
      )}
    </div>
  );
};

export default Logo;
