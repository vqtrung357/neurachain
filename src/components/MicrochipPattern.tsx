import React from 'react';
import { cn } from '@/lib/utils';

interface MicrochipPatternProps extends React.SVGProps<SVGSVGElement> {
  id: string;
}

export const MicrochipPattern = ({ id, className, ...props }: MicrochipPatternProps) => {
  return (
    <svg
      className={cn("pointer-events-none absolute inset-0 h-full w-full", className)}
      aria-hidden="true"
      {...props}
    >
      <defs>
        <pattern
          id={id}
          width="40"
          height="40"
          patternUnits="userSpaceOnUse"
          patternContentUnits="userSpaceOnUse"
          x="0"
          y="0"
        >
          <path
            d="M0 20h40M20 0v40"
            className="stroke-primary/10"
            fill="none"
            strokeWidth="0.5"
          />
          <circle cx="20" cy="20" r="1" className="fill-primary/20" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
};