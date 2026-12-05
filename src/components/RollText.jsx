import React from 'react';

/**
 * RollText: c99-style kinetic vertical letter modulation on hover.
 */
export default function RollText({ text, className = '', stagger = false }) {
  if (stagger) {
    const letters = text.split('');
    return (
      <span className={`inline-flex overflow-hidden relative ${className}`}>
        <span className="inline-flex">
          {letters.map((char, i) => (
            <span
              key={i}
              style={{ transitionDelay: `${i * 16}ms` }}
              className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full"
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
        </span>
        <span className="inline-flex absolute top-full left-0" aria-hidden="true">
          {letters.map((char, i) => (
            <span
              key={i}
              style={{ transitionDelay: `${i * 16}ms` }}
              className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full"
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
        </span>
      </span>
    );
  }

  return (
    <span className={`inline-flex overflow-hidden relative ${className}`}>
      <span className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">
        {text}
      </span>
      <span
        className="inline-block absolute top-full left-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full"
        aria-hidden="true"
      >
        {text}
      </span>
    </span>
  );
}
