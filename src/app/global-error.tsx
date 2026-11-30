'use client';

import React from 'react';

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#05070b] text-[#f5f7fa] flex items-center justify-center px-6 font-sans">
        <div className="max-w-md w-full border border-white/10 bg-[#0b1120] p-8 space-y-5 text-center">
          <span className="font-mono text-[11px] tracking-[0.16em] text-[#19BFEF] uppercase block">
            SYSTEM RECOVERY
          </span>
          <h1 className="text-2xl font-semibold uppercase text-[#f5f7fa]">
            Unable to load page
          </h1>
          <p className="text-sm text-[#94a3b8]">
            Please retry or return to the homepage.
          </p>
          <button
            type="button"
            onClick={() => reset()}
            className="bg-[#1677FF] text-[#f5f7fa] font-mono text-xs tracking-[0.14em] uppercase px-5 py-2.5 cursor-pointer"
          >
            Reload View
          </button>
        </div>
      </body>
    </html>
  );
}
