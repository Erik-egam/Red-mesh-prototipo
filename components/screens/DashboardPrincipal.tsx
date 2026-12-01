"use client";

import { useRef, useState } from "react";
import { useEmergency } from "@/components/context/EmergencyContext";
import Header from "../layout/Header";
import BottomNav from "../layout/BottomNav";

const FILL = { fontVariationSettings: '"FILL" 1' };

const MEMBERS = [
  { name: "Sarah (Tú)", status: "En casa", color: "bg-tertiary", text: "SJ", online: true },
  { name: "Carlos", status: "1.2 km • Móvil", color: "bg-primary", text: "CM", online: true },
  { name: "Elena", status: "350m • Segura", color: "bg-tertiary", text: "ER", online: true },
  { name: "Mateo", status: "Escuela", color: "bg-tertiary", text: "MM", online: true },
];

export default function DashboardPrincipal() {
  const { triggerSOS: emergencyTriggerSOS, isSOSActive } = useEmergency();
  const [locationSharing, setLocationSharing] = useState(true);
  const [locationStatus, setLocationStatus] = useState("En vivo • Activo");

  const sosHoldRef = useRef<{ start: number; raf: number } | null>(null);
  const [sosProgress, setSosProgress] = useState(0);
  const [sosTriggered, setSosTriggered] = useState(false);
  const [sosLabel, setSosLabel] = useState("Mantén presionado para pedir ayuda");
  const [sosLabelColor, setSosLabelColor] = useState("text-secondary");

  const TOTAL_LENGTH = 502;
  const HOLD_DURATION = 2000;

  const resetPress = () => {
    if (sosHoldRef.current?.raf) cancelAnimationFrame(sosHoldRef.current.raf);
    sosHoldRef.current = null;
    setSosProgress(0);
    setSosLabel("Mantén presionado para pedir ayuda");
    setSosLabelColor("text-secondary");
  };

  const handleSOSComplete = () => {
    resetPress();
    setSosTriggered(true);
    emergencyTriggerSOS();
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
      handleSOSComplete();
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

  return (
    <div className="flex flex-col relative w-full min-h-screen bg-surface pt-16 pb-28">
      <Header title="Inicio" subtitle="Dashboard Principal" />

      <main className="flex flex-col w-full pt-2 pb-4 select-none px-4">
        {/* Identity Header */}
        <section className="flex flex-col gap-2 pt-1">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 min-w-0">
              <div className="relative shrink-0">
                <div className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center text-primary font-bold shadow-lg border border-outline-variant/30">
                  SJ
                </div>
                <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-tertiary border-2 border-surface" />
              </div>
              <div className="flex flex-col min-w-0">
                <div className="flex items-center gap-2">
                  <h2 className="font-bold text-base text-on-surface truncate">Sarah J.</h2>
                  <span className="material-symbols-outlined text-[18px] text-tertiary" style={FILL}>
                    verified_user
                  </span>
                </div>
                <p className="text-xs text-on-surface-variant flex items-center gap-1">
                  <span>Tú • En casa</span>
                </p>
              </div>
            </div>
            <div className="flex flex-col items-end gap-1">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-container-high shadow-md border border-outline-variant/20">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-tertiary opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-tertiary" />
                </span>
                <span className="text-xs font-mono text-tertiary font-bold tracking-wide uppercase">
                  Conectado
                </span>
              </div>
              <div className="px-3 py-1 rounded-full bg-surface-container-low text-on-surface-variant text-xs font-mono tracking-wider border border-outline-variant/20">
                RED-8821 (Familia)
              </div>
            </div>
          </div>
        </section>

        {/* Protection Card */}
        <section className="bg-surface-container rounded-2xl p-4 shadow-lg border border-outline-variant/20 mt-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-surface-container-high flex items-center justify-center text-tertiary shrink-0 shadow-sm">
                <span className="material-symbols-outlined text-[22px]" style={FILL}>
                  shield_with_heart
                </span>
              </div>
              <div className="flex flex-col min-w-0">
                <h3 className="text-sm text-on-surface font-bold truncate">Protección activa</h3>
                <p className="text-xs text-on-surface-variant truncate">Estás protegido cuando estás conectado</p>
              </div>
            </div>
          </div>
        </section>

        {/* Telemetry Pills */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 mt-3">
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-surface-container-high text-on-surface shrink-0 border border-outline-variant/20">
            <span className="material-symbols-outlined text-[16px] text-primary">group</span>
            <span className="text-sm font-bold">5 Conectados</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-surface-container-high text-on-surface shrink-0 border border-outline-variant/20">
            <span className="material-symbols-outlined text-[16px] text-tertiary">my_location</span>
            <span className="text-sm font-bold">GPS: ±3m</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-surface-container-high text-on-surface shrink-0 border border-outline-variant/20">
            <span className="material-symbols-outlined text-[16px] text-primary-fixed-dim">cell_tower</span>
            <span className="text-sm font-bold">Mesh: Estable</span>
          </div>
        </div>

        {/* SOS Button Section - CENTRAL */}
        <section className="flex flex-col items-center justify-center pt-4 pb-2 relative mt-4">
          <div className="relative flex items-center justify-center">
            <div
              className={`absolute w-72 h-72 rounded-full bg-secondary-container/20 blur-[80px] pointer-events-none transition-all duration-300 ${sosTriggered ? "scale-110" : ""}`}
              id="sos-halo"
            />
            <div className="absolute w-64 h-64 rounded-full border border-secondary/20 animate-ping pointer-events-none opacity-40" />

            <div className="relative w-48 h-48 flex items-center justify-center">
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
                aria-label="Botón de emergencia SOS"
                onPointerDown={startPress}
                onPointerUp={endPress}
                onPointerLeave={endPress}
                onTouchStart={handleTouchStart}
                onTouchEnd={endPress}
                onTouchCancel={endPress}
                className={`w-40 h-40 rounded-full bg-gradient-to-tr from-secondary-container via-red-600 to-secondary flex flex-col items-center justify-center text-white shadow-glow-sos active:scale-95 transition-all duration-150 ${sosTriggered ? "animate-bounce shadow-glow-sos-active" : ""}`}
                id="sos-btn"
                type="button"
              >
                <span className="font-mono text-[36px] tracking-wider leading-none font-bold text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
                  SOS
                </span>
                <span className="material-symbols-outlined text-[24px] text-white/90 mt-1" style={FILL}>
                  emergency_share
                </span>
              </button>
            </div>
          </div>

          <div className="flex flex-col items-center mt-4 text-center">
            <p className={`flex items-center gap-2 text-base text-on-surface font-bold transition-colors ${sosLabelColor}`} id="sos-label">
              <span className={`material-symbols-outlined text-[18px] ${sosTriggered ? "text-tertiary" : "text-secondary"}`} style={FILL}>
                {sosTriggered ? "cell_tower" : "touch_app"}
              </span>
              <span>{sosLabel}</span>
            </p>
            <p className="text-xs font-mono text-on-surface-variant uppercase tracking-widest mt-1">
              Protección de 2 segundos contra falsas alarmas
            </p>
          </div>
        </section>

        {/* Quick Actions */}
        <section className="grid grid-cols-2 gap-3 mt-4">
          <div className="bg-surface-container rounded-2xl p-4 shadow-lg border border-outline-variant/20 flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-surface-container-high flex items-center justify-center text-primary shadow-sm">
                <span className="material-symbols-outlined text-[22px]">radar</span>
              </div>
              <button
                aria-label="Alternar compartir ubicación"
                aria-pressed={locationSharing}
                onClick={() => {
                  setLocationSharing(!locationSharing);
                  setLocationStatus(locationSharing ? "Pausado" : "En vivo • Activo");
                }}
                className={`w-12 h-6 rounded-full p-0.5 flex transition-colors cursor-pointer ${locationSharing ? "bg-tertiary-container justify-end" : "bg-surface-container-highest justify-start"}`}
                type="button"
              >
                <span className={`w-5 h-5 rounded-full bg-on-tertiary shadow-sm transition-transform ${locationSharing ? "" : "translate-x-[-14px]"}`} />
              </button>
            </div>
            <h4 className="text-sm text-on-surface font-bold leading-tight">Compartir ruta</h4>
            <p className={`text-xs mt-0.5 ${locationSharing ? "text-tertiary font-bold" : "text-on-surface-variant"}`} id="location-status">
              {locationStatus}
            </p>
          </div>

          <a href="/mapa" className="bg-surface-container rounded-2xl p-4 shadow-lg border border-outline-variant/20 flex flex-col justify-between gap-3 group hover:bg-surface-bright transition-colors">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-surface-container-high group-hover:bg-surface-bright flex items-center justify-center text-primary-container transition-colors">
                <span className="material-symbols-outlined text-[22px]">map</span>
              </div>
              <div className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant group-hover:text-on-surface transition-all">
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </div>
            </div>
            <div>
              <h4 className="text-sm text-on-surface font-bold leading-tight">Mapa en vivo</h4>
              <p className="text-xs text-on-surface-variant mt-0.5">Explorar cuadrante</p>
            </div>
          </a>
        </section>

        {/* Members List */}
        <section className="flex flex-col gap-3 mt-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[20px] text-primary">diversity_3</span>
              <h3 className="font-bold text-base text-on-surface">Red Cercana</h3>
            </div>
            <span className="text-xs font-mono text-on-surface-variant uppercase">4 de 5 en línea</span>
          </div>
          <div className="flex items-center gap-3 overflow-x-auto no-scrollbar pb-1">
            {MEMBERS.map((m) => (
              <div key={m.name} className="flex flex-col items-center bg-surface-container rounded-2xl p-3 min-w-[100px] text-center shadow-lg border border-outline-variant/20 shrink-0">
                <div className="relative mb-2">
                  <div className={`${m.color} flex items-center justify-center text-on-primary font-mono font-bold text-xs w-14 h-14 rounded-full shadow-md`}>
                    {m.text}
                  </div>
                  <span className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-surface-container ${m.online ? "bg-tertiary" : "bg-primary"}`} />
                </div>
                <p className="text-sm text-on-surface font-bold truncate w-full">{m.name}</p>
                <span className={`text-xs font-mono text-on-surface-variant mt-1 truncate w-full ${m.online ? "text-tertiary" : "text-on-surface-variant"}`}>
                  {m.status}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Alerts Status */}
        <section className="bg-surface-container rounded-2xl p-4 shadow-lg border border-outline-variant/20 mt-4 mb-2">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-full bg-tertiary/20 text-tertiary flex items-center justify-center shrink-0 shadow-sm">
                <span className="material-symbols-outlined text-[22px]" style={FILL}>
                  check_circle
                </span>
              </div>
              <div className="flex flex-col min-w-0">
                <p className="text-sm text-on-surface font-bold truncate">Sin incidentes activos</p>
                <p className="text-xs text-on-surface-variant truncate">Zona segura en las últimas 24h</p>
              </div>
            </div>
            <div className="flex items-center gap-1 text-on-surface-variant shrink-0">
              <span className="material-symbols-outlined text-[16px]">sync</span>
              <span className="text-xs font-mono">Hace 12s</span>
            </div>
          </div>
        </section>
      </main>

      <BottomNav activeScreen="inicio" />
    </div>
  );
}
