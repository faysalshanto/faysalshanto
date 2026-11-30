'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log digest only without exposing stack trace in UI
    if (error?.digest) {
      console.error('Application error digest:', error.digest);
    }
  }, [error]);

  return (
    <div className="min-h-screen bg-[#05070b] text-[#f5f7fa] flex items-center justify-center px-6">
      <div className="max-w-md w-full border hairline bg-[#0b1120] p-8 space-y-5 text-center">
        <span className="font-mono text-[11px] tracking-[0.16em] text-[#19BFEF] uppercase block">
          ERROR // SAFE FALLBACK
        </span>
        <h1 className="type-section uppercase text-[#f5f7fa]">Something went wrong</h1>
        <p className="text-sm text-[#94a3b8] leading-relaxed">
          An unexpected error occurred while rendering this view. No internal details were exposed.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => reset()}
            className="bg-[#1677FF] hover:bg-[#19BFEF] hover:text-[#05070b] text-[#f5f7fa] font-mono text-xs tracking-[0.14em] uppercase px-5 py-2.5 transition-colors cursor-pointer"
          >
            Try Again
          </button>
          <Link
            href="/"
            className="border hairline hover:border-[#19BFEF] text-[#f5f7fa] font-mono text-xs tracking-[0.14em] uppercase px-5 py-2.5 transition-colors"
          >
            Home
          </Link>
        </div>
      </div>
    </div>
  );
}
