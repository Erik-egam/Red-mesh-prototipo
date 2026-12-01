"use client";

export default function AlertsStatus() {
  return (
    <section className="bg-surface-container rounded-xl p-3 shadow-sm flex items-center justify-between gap-2">
      <div className="flex items-center gap-2 min-w-0">
        <div className="w-8 h-8 rounded-full bg-tertiary/15 text-tertiary flex items-center justify-center shrink-0">
          <span className="material-symbols text-[20px]" style={{ fontVariationSettings: '"FILL" 1' }}>
            check_circle
          </span>
        </div>
        <div className="flex flex-col min-w-0">
          <p className="text-[13px] text-on-surface font-semibold truncate">Sin incidentes activos</p>
          <p className="text-[12px] text-on-surface-variant truncate">Zona segura en las últimas 24h</p>
        </div>
      </div>
      <div className="flex items-center gap-1 text-on-surface-variant shrink-0">
        <span className="material-symbols text-[14px]">sync</span>
        <span className="text-[10px] font-mono">Hace 12s</span>
      </div>
    </section>
  );
}
