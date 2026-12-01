"use client";

export default function ProtectionCard() {
  return (
    <section className="bg-surface-container rounded-xl p-3 shadow-md flex flex-col gap-2">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-surface-container-high flex items-center justify-center text-tertiary shrink-0">
            <span className="material-symbols text-[20px]" style={{ fontVariationSettings: '"FILL" 1' }}>
              shield_with_heart
            </span>
          </div>
          <div className="flex flex-col min-w-0">
            <h3 className="text-[13px] text-on-surface font-semibold truncate">Protección activa</h3>
            <p className="text-[12px] text-on-surface-variant truncate">Estás protegido cuando estás conectado</p>
          </div>
        </div>
      </div>
    </section>
  );
}
