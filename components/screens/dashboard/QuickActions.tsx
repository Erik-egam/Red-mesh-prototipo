"use client";

export default function QuickActions() {
  return (
    <section className="grid grid-cols-2 gap-2">
      <div className="bg-surface-container rounded-xl p-3 shadow-sm flex flex-col justify-between gap-2">
        <div className="flex items-center justify-between">
          <div className="w-9 h-9 rounded-lg bg-surface-container-high flex items-center justify-center text-primary">
            <span className="material-symbols text-[22px]">radar</span>
          </div>
          <button
            aria-label="Alternar compartir ubicación"
            aria-pressed="true"
            className="w-11 h-6 rounded-full p-0.5 flex transition-colors cursor-pointer bg-tertiary-container justify-end"
            type="button"
          >
            <span className="w-5 h-5 rounded-full bg-on-tertiary shadow-sm transition-transform" />
          </button>
        </div>
        <h4 className="text-[13px] text-on-surface font-semibold leading-tight">Compartir ruta</h4>
        <p className="text-[12px] mt-0.5 text-tertiary" id="location-status">
          En vivo • Activo
        </p>
      </div>

      <a href="/mapa" className="bg-surface-container rounded-xl p-3 shadow-sm flex flex-col justify-between gap-2 group hover:bg-surface-container-high transition-colors">
        <div className="flex items-center justify-between">
          <div className="w-9 h-9 rounded-lg bg-surface-container-high group-hover:bg-surface-bright flex items-center justify-center text-primary-container transition-colors">
            <span className="material-symbols text-[22px]">map</span>
          </div>
          <div className="w-7 h-7 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant group-hover:text-on-surface group-hover:translate-x-0.5 transition-all">
            <span className="material-symbols text-[16px]">arrow_forward</span>
          </div>
        </div>
        <div>
          <h4 className="text-[13px] text-on-surface font-semibold leading-tight">Mapa en vivo</h4>
          <p className="text-[12px] text-on-surface-variant mt-0.5">Explorar cuadrante</p>
        </div>
      </a>
    </section>
  );
}
