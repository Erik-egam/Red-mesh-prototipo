"use client";

import { useRef, useState } from "react";

const TOTAL_LENGTH = 502;
const HOLD_DURATION = 2000;

export default function SOSButton() {
  const [sosProgress, setSosProgress] = useState(0);
  const [sosTriggered, setSosTriggered] = useState(false);
  const [sosLabel, setSosLabel] = useState("Mantén presionado para pedir ayuda");
  const [sosLabelColor, setSosLabelColor] = useState("text-secondary");
  const sosHoldRef = useRef<{ start: number; raf: number } | null>(null);

  const resetPress = () => {
    if (sosHoldRef.current?.raf) cancelAnimationFrame(sosHoldRef.current.raf);
    sosHoldRef.current = null;
    setSosProgress(0);
    setSosLabel("Mantén presionado para pedir ayuda");
    setSosLabelColor("text-secondary");
  };

  const triggerSOS = () => {
    resetPress();
    setSosTriggered(true);
    if (navigator.vibrate) navigator.vibrate([200, 100, 200, 100, 400]);
    setSosLabel("¡Señal SOS Enviada a la Red!");
    setSosLabelColor("text-tertiary font-bold");

    setTimeout(() => {
      setSosTriggered(false);
      setSosLabel("Mantén presionado para pedir ayuda");
      setSosLabelColor("text-secondary");
    }, 3000);
  };

  const tick = (timestamp: number) => {
    if (!sosHoldRef.current) return;
    const start = sosHoldRef.current.start;
    const elapsed = timestamp - start;
    const ratio = Math.min(elapsed / HOLD_DURATION, 1);
    setSosProgress(ratio * 100);

    const remaining = Math.max(0, Math.ceil((HOLD_DURATION - elapsed) / 1000));
    if (remaining > 0) {
      setSosLabel(`Activando señal en ${remaining}s...`);
      setSosLabelColor("text-secondary animate-spin");
    }

    if (ratio < 1) {
      sosHoldRef.current.raf = requestAnimationFrame(tick);
    } else {
      triggerSOS();
    }
  };

  const startPress = (e: React.PointerEvent | React.TouchEvent) => {
    e.preventDefault();
    resetPress();
    sosHoldRef.current = { start: performance.now(), raf: 0 };
    sosHoldRef.current.raf = requestAnimationFrame(tick);
  };

  const endPress = () => {
    resetPress();
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    e.preventDefault();
    startPress(e);
  };

  const sosButtonClass = `w-36 h-36 rounded-full bg-gradient-to-tr from-secondary-container via-red-600 to-secondary flex flex-col items-center justify-center text-white shadow-lg active:scale-95 transition-all duration-150 ${sosTriggered ? "animate-bounce shadow-[0_0_50px_rgba(240,68,82,0.7)]" : ""}`;

  return (
    <section className="flex flex-col items-center justify-center pt-2 pb-1 relative">
      <div className="relative flex items-center justify-center">
        <div
          className={`absolute w-60 h-60 rounded-full bg-secondary-container/20 blur-2xl pointer-events-none transition-all duration-300 ${sosTriggered ? "scale-110" : ""}`}
          id="sos-halo"
        />
        <div className="absolute w-52 h-52 rounded-full border border-secondary/20 animate-ping pointer-events-none opacity-40" />

        <div className="relative w-44 h-44 flex items-center justify-center">
          <svg
            className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
            viewBox="0 0 176 176"
          >
            <circle cx="88" cy="88" fill="none" r="80" stroke="rgba(255, 178, 178, 0.15)" strokeWidth="5" />
            <circle
              className="transition-all duration-75 ease-linear"
              cx="88"
              cy="88"
              fill="none"
              r="80"
              stroke="#ffb4ab"
              strokeDasharray={TOTAL_LENGTH}
              strokeDashoffset={TOTAL_LENGTH - (sosProgress / 100) * TOTAL_LENGTH}
              strokeLinecap="round"
              strokeWidth="5"
            />
          </svg>

          <button
            aria-label="Botón de emergencia SOS, mantén presionado para emitir alarma de auxilio"
            onPointerDown={startPress}
            onPointerUp={endPress}
            onPointerLeave={endPress}
            onTouchStart={handleTouchStart}
            onTouchEnd={endPress}
            onTouchCancel={endPress}
            className={sosButtonClass}
            id="sos-btn"
            type="button"
          >
            <span className="font-mono text-[32px] tracking-wider leading-none font-bold text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
              SOS
            </span>
            <span className="material-symbols text-[20px] text-white/90 mt-1" style={{ fontVariationSettings: '"FILL" 1' }}>
              emergency_share
            </span>
          </button>
        </div>
      </div>

      <div className="flex flex-col items-center mt-3 text-center">
        <p className={`flex items-center gap-1.5 text-[13px] text-on-surface font-semibold transition-colors ${sosLabelColor}`} id="sos-label">
          <span className={`material-symbols text-[16px] ${sosTriggered ? "text-tertiary" : "text-secondary"}`} style={{ fontVariationSettings: '"FILL" 1' }}>
            {sosTriggered ? "cell_tower" : "touch_app"}
          </span>
          <span>{sosLabel}</span>
        </p>
        <p className="text-[10px] font-mono text-on-surface-variant uppercase tracking-widest mt-0.5">
          Protección de 2 segundos contra falsas alarmas
        </p>
      </div>
    </section>
  );
}
