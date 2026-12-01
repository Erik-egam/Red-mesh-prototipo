"use client";

export default function IdentityHeader() {
  return (
    <section className="flex flex-col gap-1 pt-1">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 min-w-0">
          <div className="relative shrink-0">
            <div className="w-11 h-11 rounded-full bg-surface-container-high flex items-center justify-center text-primary font-semibold shadow-md">
              SJ
            </div>
            <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-tertiary-container border-2 border-surface" />
          </div>
          <div className="flex flex-col min-w-0">
            <div className="flex items-center gap-1">
              <h2 className="font-semibold text-sm text-on-surface truncate">Sarah J.</h2>
              <span className="material-symbols text-[16px] text-tertiary" style={{ fontVariationSettings: '"FILL" 1' }}>
                verified_user
              </span>
            </div>
            <p className="text-[12px] text-on-surface-variant flex items-center gap-1">
              <span>Tú • En casa</span>
            </p>
          </div>
        </div>
        <div className="flex flex-col items-end gap-1">
          <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-container-high shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-tertiary opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-tertiary" />
            </span>
            <span className="text-[10px] font-mono text-tertiary font-bold tracking-wide uppercase">Conectado</span>
          </div>
          <div className="px-2 py-0.5 rounded-full bg-surface-container-low text-on-surface-variant text-[10px] font-mono tracking-wider">
            RED-8821 (Familia)
          </div>
        </div>
      </div>
    </section>
  );
}
