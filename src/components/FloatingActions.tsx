import { useState } from 'react';

export function FloatingActions() {
  return (
    <div className="fixed bottom-6 right-6 z-[110] flex flex-col gap-3">
      {/* WhatsApp Button */}
      <a 
        href="https://wa.me/918499877947" 
        target="_blank" 
        rel="noopener noreferrer"
        className="relative flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_0_20px_rgba(37,211,102,0.65)] ring-2 ring-white/80 transition-transform hover:scale-110"
        title="Chat on WhatsApp"
      >
        <span className="pointer-events-none absolute inset-0 rounded-full bg-[#25D366] opacity-75 animate-ping" />
        <svg className="relative z-10 animate-pulse" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
          <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
        </svg>
      </a>

      {/* Call Button */}
      <a 
        href="tel:+918499877947"
        className="relative flex h-12 w-12 items-center justify-center rounded-full bg-[var(--clay)] text-white shadow-[0_0_20px_rgba(184,115,82,0.65)] ring-2 ring-white/80 transition-transform hover:scale-110"
        title="Call Us"
      >
        <span className="pointer-events-none absolute inset-0 rounded-full bg-[var(--clay)] opacity-75 animate-ping" />
        <svg className="relative z-10 animate-pulse" xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      </a>
    </div>
  );
}
