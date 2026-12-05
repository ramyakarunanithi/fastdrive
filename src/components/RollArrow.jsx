import React from 'react';
import { ArrowUpRight } from 'lucide-react';

/**
 * RollArrow: c99-style diagonal arrow transition on hover.
 */
export default function RollArrow({ className = 'w-4 h-4 text-current' }) {
  return (
    <span className="relative inline-flex items-center justify-center overflow-hidden w-4.5 h-4.5">
      <ArrowUpRight
        className={`${className} transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full group-hover:translate-x-full`}
      />
      <ArrowUpRight
        className={`${className} absolute transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] translate-y-full -translate-x-full group-hover:translate-y-0 group-hover:translate-x-0`}
        aria-hidden="true"
      />
    </span>
  );
}
