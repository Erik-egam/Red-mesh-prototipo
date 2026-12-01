"use client";

export default function TelemetryPills() {
  return (
    <div className="flex items-center gap-1 overflow-x-auto no-scrollbar pb-0.5">
      <div className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-surface-container-high text-on-surface shrink-0">
        <span className="material-symbols text-[15px] text-primary">group</span>
        <span className="text-sm font-medium">5 Conectados</span>
      </div>
      <div className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-surface-container-high text-on-surface shrink-0">
        <span className="material-symbols text-[15px] text-tertiary">my_location</span>
        <span className="text-sm font-medium">GPS: ±3m</span>
      </div>
      <div className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-surface-container-high text-on-surface shrink-0">
        <span className="material-symbols text-[15px] text-primary-fixed-dim">cell_tower</span>
        <span className="text-sm font-medium">Mesh: Estable</span>
      </div>
    </div>
  );
}
