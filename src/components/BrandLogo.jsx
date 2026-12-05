import React, { useState } from 'react';

export default function BrandLogo({ size = 'md' }) {
  const [imgError, setImgError] = useState(false);

  const dims =
    size === 'sm'
      ? 'w-8 h-8'
      : size === 'lg'
      ? 'w-11 h-11'
      : 'w-9 h-9 sm:w-10 sm:h-10';

  const textSize =
    size === 'sm'
      ? 'text-lg'
      : size === 'lg'
      ? 'text-2xl'
      : 'text-xl sm:text-[22px]';

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      {!imgError ? (
        <img
          src="https://fastdriveee.vercel.app/assets/logo-DnFTrhQA.png"
          alt="Fastdriveee logo"
          onError={() => setImgError(true)}
          className={`${dims} rounded-full object-cover border border-[#00A872]/50 bg-[#0C1411] shadow-[0_0_15px_rgba(0,168,114,0.25)]`}
        />
      ) : (
        <div
          className={`${dims} rounded-full bg-[#0C1411] border-2 border-[#00A872] flex items-center justify-center shadow-[0_0_15px_rgba(0,168,114,0.3)]`}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="w-5 h-5 text-[#00A872]"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
            <circle cx="7" cy="17" r="2" />
            <path d="M9 17h6" />
            <circle cx="17" cy="17" r="2" />
          </svg>
        </div>
      )}

      <span className={`${textSize} font-display font-black italic tracking-tight leading-none`}>
        <span className="text-white">Fast</span>
        <span className="text-[#00A872]">driveee</span>
      </span>
    </div>
  );
}
