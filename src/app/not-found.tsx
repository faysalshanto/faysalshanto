import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#05070b] text-[#f5f7fa] flex items-center justify-center px-6">
      <div className="max-w-md w-full border hairline bg-[#0b1120] p-8 space-y-5 text-center">
        <span className="font-mono text-[11px] tracking-[0.16em] text-[#19BFEF] uppercase block">
          404 // NOT FOUND
        </span>
        <h1 className="type-section uppercase text-[#f5f7fa]">Page not found</h1>
        <p className="text-sm text-[#94a3b8] leading-relaxed">
          The requested page does not exist or has been moved.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-block bg-[#1677FF] hover:bg-[#19BFEF] hover:text-[#05070b] text-[#f5f7fa] font-mono text-xs tracking-[0.14em] uppercase px-5 py-2.5 transition-colors"
          >
            Return Home
          </Link>
        </div>
      </div>
    </div>
  );
}
