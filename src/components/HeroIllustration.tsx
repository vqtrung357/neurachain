import React from 'react';
import { cn } from '@/lib/utils';

export const HeroIllustration = ({ className, ...props }: React.SVGProps<SVGSVGElement>) => {
  return (
    <svg
      className={cn("absolute top-1/2 right-0 h-full w-auto -translate-y-1/2 translate-x-1/2 lg:translate-x-1/4 pointer-events-none opacity-5 text-primary", className)}
      width="1280"
      height="1280"
      viewBox="0 0 1280 1280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <g clipPath="url(#clip0_10_1)">
        <path d="M640 1280C993.465 1280 1280 993.465 1280 640C1280 286.535 993.465 0 640 0C286.535 0 0 286.535 0 640C0 993.465 286.535 1280 640 1280Z" fill="currentColor" fillOpacity="0.05"/>
        <path d="M640 1120C905.097 1120 1120 905.097 1120 640C1120 374.903 905.097 160 640 160C374.903 160 160 374.903 160 640C160 905.097 374.903 1120 640 1120Z" stroke="currentColor" strokeOpacity="0.2" strokeWidth="2"/>
        <path d="M640 960C816.731 960 960 816.731 960 640C960 463.269 816.731 320 640 320C463.269 320 320 463.269 320 640C320 816.731 463.269 960 640 960Z" stroke="currentColor" strokeOpacity="0.2" strokeWidth="2"/>
        <path d="M640 800C728.366 800 800 728.366 800 640C800 551.634 728.366 480 640 480C551.634 480 480 551.634 480 640C480 728.366 551.634 800 640 800Z" stroke="currentColor" strokeOpacity="0.2" strokeWidth="2"/>
        <path d="M-160 640H1440" stroke="currentColor" strokeOpacity="0.2" strokeWidth="2"/>
        <path d="M640 -160V1440" stroke="currentColor" strokeOpacity="0.2" strokeWidth="2"/>
        <path d="M80 80L1200 1200" stroke="currentColor" strokeOpacity="0.1" strokeWidth="1"/>
        <path d="M1200 80L80 1200" stroke="currentColor" strokeOpacity="0.1" strokeWidth="1"/>
        <circle cx="640" cy="640" r="40" fill="currentColor" fillOpacity="0.1"/>
        <circle cx="640" cy="640" r="20" fill="currentColor" fillOpacity="0.2"/>
        <rect x="200" y="200" width="80" height="80" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1" />
        <rect x="1000" y="1000" width="80" height="80" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1" />
        <rect x="200" y="1000" width="80" height="80" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1" />
        <rect x="1000" y="200" width="80" height="80" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1" />
      </g>
      <defs>
        <clipPath id="clip0_10_1">
          <rect width="1280" height="1280" fill="white"/>
        </clipPath>
      </defs>
    </svg>
  );
};