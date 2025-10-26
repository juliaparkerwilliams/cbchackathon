'use client';

import { useState } from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  animated?: boolean;
  className?: string;
}

export default function Logo({ size = 'md', animated = true, className = '' }: LogoProps) {
  const [isHovered, setIsHovered] = useState(false);

  const sizes = {
    sm: { width: 24, height: 24, strokeWidth: 2 },
    md: { width: 32, height: 32, strokeWidth: 2.5 },
    lg: { width: 48, height: 48, strokeWidth: 3 },
  };

  const { width, height, strokeWidth } = sizes[size];

  return (
    <div
      className={`inline-flex items-center justify-center ${className}`}
      onMouseEnter={() => animated && setIsHovered(true)}
      onMouseLeave={() => animated && setIsHovered(false)}
    >
      <svg
        width={width}
        height={height}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`transition-transform duration-300 ${isHovered ? 'scale-110' : 'scale-100'}`}
      >
        {/* Spark/Asterisk forming abstract S */}
        <g className={animated && isHovered ? 'animate-spark-pulse' : ''}>
          {/* Top spark - forms top of S */}
          <path
            d="M16 4 L16 12"
            stroke="url(#sparkGradient)"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            className="transition-all duration-300"
          />

          {/* Top-right diagonal */}
          <path
            d="M21 7 L16 12"
            stroke="url(#sparkGradient)"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            className="transition-all duration-300"
          />

          {/* Middle horizontal - creates S curve */}
          <path
            d="M12 16 L20 16"
            stroke="url(#sparkGradient)"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            className="transition-all duration-300"
          />

          {/* Middle-left diagonal */}
          <path
            d="M11 13 L16 16"
            stroke="url(#accentGradient)"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            className="transition-all duration-300"
          />

          {/* Middle-right diagonal */}
          <path
            d="M21 19 L16 16"
            stroke="url(#accentGradient)"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            className="transition-all duration-300"
          />

          {/* Bottom spark - forms bottom of S */}
          <path
            d="M16 20 L16 28"
            stroke="url(#accentGradient)"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            className="transition-all duration-300"
          />

          {/* Bottom-left diagonal */}
          <path
            d="M11 25 L16 20"
            stroke="url(#accentGradient)"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            className="transition-all duration-300"
          />
        </g>

        {/* Gradients */}
        <defs>
          <linearGradient id="sparkGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6C5CE7" />
            <stop offset="100%" stopColor="#4D3FE0" />
          </linearGradient>
          <linearGradient id="accentGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00E5A0" />
            <stop offset="100%" stopColor="#6C5CE7" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

// Separate component for logo with text
export function LogoWithText({ size = 'md', className = '' }: Omit<LogoProps, 'animated'>) {
  const textSizes = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-3xl',
  };

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <Logo size={size} animated={true} />
      <span className={`font-heading font-bold tracking-tight ${textSizes[size]}`}>
        StudySpark
      </span>
    </div>
  );
}
