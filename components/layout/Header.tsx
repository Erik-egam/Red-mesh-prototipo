"use client";

import Image from "next/image";

export default function Header({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 pt-safe bg-surface/90 backdrop-blur-xl border-b border-outline-variant/20">
      <div className="h-16 px-4 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <div className="relative shrink-0">
            <Image
              src="/next.svg"
              alt="SafeNet Logo"
              width={32}
              height={32}
              className="h-8 w-auto object-contain shrink-0"
              priority
            />
            <div className="absolute -right-1 -bottom-1 w-2.5 h-2.5 rounded-full bg-tertiary border-2 border-surface" />
          </div>
          <div className="flex flex-col min-w-0">
            <div className="flex items-center gap-1">
              <span className="font-semibold text-sm tracking-tight text-on-surface truncate">
                SafeNet
              </span>
              {subtitle && (
                <span className="hidden sm:inline-block text-[10px] uppercase text-on-surface-variant">
                  {subtitle}
                </span>
              )}
            </div>
            <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-surface-container-high w-fit mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-tertiary animate-pulse" />
              <span className="text-[10px] uppercase text-on-surface-variant truncate max-w-[140px]">
                Red: Familia Norte #4092
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            aria-label="Estado de red y escudo"
            className="w-10 h-10 flex items-center justify-center rounded-xl bg-surface-container text-tertiary hover:bg-surface-container-high active:scale-95 transition-all"
          >
            <span className="material-symbols-outlined text-[20px]">security</span>
          </button>
          <div className="relative w-10 h-10 flex items-center justify-center">
            <Image
              src="/next.svg"
              alt="Profile"
              width={32}
              height={32}
              className="w-8 h-8 rounded-full object-cover ring-2 ring-surface-container-highest"
            />
            <span className="absolute bottom-1 right-1 w-2.5 h-2.5 rounded-full bg-tertiary ring-2 ring-surface" />
          </div>
        </div>
      </div>
    </header>
  );
}
