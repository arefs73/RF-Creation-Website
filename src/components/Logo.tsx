import React from 'react';
import Image from 'next/image';

interface LogoProps {
  className?: string;
  size?: number;
}

export const Logo: React.FC<LogoProps> = ({ className = 'w-full h-full', size }) => {
  return (
    <div className={`relative ${className}`} style={size ? { width: size, height: size } : undefined}>
      <Image
        src="/logo.webp"
        alt="RF Craft Logo"
        fill
        sizes="(max-width: 768px) 70px, 140px"
        className="object-contain"
        priority
      />
    </div>
  );
};

export default Logo;
