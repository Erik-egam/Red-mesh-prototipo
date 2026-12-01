"use client";

import { useRef, useState, Suspense } from "react";
import dynamic from "next/dynamic";
import { useEmergency } from "@/components/context/EmergencyContext";
import Header from "../layout/Header";
import BottomNav from "../layout/BottomNav";

const SafeMap = dynamic(() => import("../map/SafeMap"), { ssr: false, loading: () => null });

const FILL = { fontVariationSettings: '"FILL" 1' };

export default function MapaTiempoReal() {
  const { users, isSOSActive, triggerSOS, cancelSOS } = useEmergency();
  const [layerMode, setLayerMode] = useState("layers");
  const [toastVisible, setToastVisible] = useState(false);

  const LAYER_ICONS = ["layers", "traffic", "satellite"] as const;

  const handleRecenter = () => {
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 2200);
  };

  const handleLayerChange = () => {
    const current = LAYER_ICONS.indexOf(layerMode as typeof LAYER_ICONS[number]);
    const next = (current + 1) % LAYER_ICONS.length;
    setLayerMode(LAYER_ICONS[next]);
  };

  // Separar usuarios SOS (prioridad, rojo) de usuarios normales
  const sosUsers = users.filter((u) => u.status === "sos");
  // Usuarios normales ordenados por distancia (cercanos primero)
  const normalUsers = users
    .filter((u) => u.status === "online" && u.id !== "me")
    .sort((a, b) => {
      const distA = parseFloat(a.distance?.replace(/[^0-9.]/g, "") || "9999");
      const distB = parseFloat(b.distance?.replace(/[^0-9.]/g, "") || "9999");
      return distA - distB;
    });

  // Si el usuario actual tiene SOS activo, mostrar pantalla de emergencia
  if (isSOSActive) {
    return (
      <div className="flex flex-col relative w-full min-h-screen bg-surface pt-16 pb-28">
        <Header title="Emergencia" subtitle="Alerta SOS Activa" />

        <main className="flex flex-col w-full pt-4 select-none">
          <div className="flex flex-col items-center justify-center w-full py-8 px-4">
            <div className="relative flex items-center justify-center">
              <div className="absolute w-80 h-80 rounded-full bg-secondary-container/30 blur-[100px] pointer-events-none animate-pulse" />
              <div className="relative z-10 flex flex-col items-center">
                <div className="w-24 h-24 rounded-full bg-secondary-container flex items-center justify-center text-white shadow-[0_0_40px_rgba(168,2,38,0.6)] mb-4 border-4 border-secondary/50">
                  <span className="material-symbols-outlined text-[48px]" style={FILL}>
                    emergency_share
                  </span>
                </div>
                <h2 className="text-2xl font-bold text-on-surface mb-2">ALERTA SOS ACTIVA</h2>
                <p className="text-secondary font-bold text-lg mb-6">
                  Tu señal de emergencia ha sido enviada a la red
                </p>

                <button
                  onClick={cancelSOS}
                  className="w-full max-w-md py-4 rounded-2xl bg-secondary-container text-white font-bold text-lg flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(168,2,38,0.5)] hover:bg-secondary-container/90 transition-all active:scale-[0.98]"
                >
                  <span className="material-symbols-outlined text-[24px]" style={FILL}>
                    cancel
                  </span>
                  <span>Cancelar alerta SOS</span>
                </button>
              </div>
            </div>
          </div>

          <div className="mt-auto pb-safe px-4">
            <BottomNav activeScreen="mapa" />
          </div>
        </main>
      </div>
    );
  }

  // SOS long-press state (para el FAB del mapa)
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
    triggerSOS();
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
      <Header title="Mapa" subtitle="Mapa en Tiempo Real" />

      <main className="flex flex-col w-full pt-1 relative select-none flex-1">
        <div className="flex flex-col w-full relative flex-1 min-h-0">

          {/* Status Floater */}
          <div className="px-4 pt-1 pb-1 flex items-center justify-between z-20">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-surface-container/90 backdrop-blur-md shadow-lg border border-outline-variant/20">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-tertiary opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-tertiary" />
                </span>
                <span className="text-xs font-mono text-on-surface tracking-wider uppercase">Personas cercanas</span>
              </div>
              <div className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-surface-container-high/80 text-primary border border-outline-variant/20">
                <span className="material-symbols-outlined text-[14px]">group</span>
                <span className="text-xs font-mono font-bold">{normalUsers.length + 1} visibles</span>
              </div>
              {sosUsers.length > 0 && (
                <div className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-secondary-container/20 text-secondary border border-secondary/30">
                  <span className="material-symbols-outlined text-[14px] text-secondary">emergency</span>
                  <span className="text-xs font-mono text-secondary font-bold">{sosUsers.length} emergencia(s)</span>
                </div>
              )}
            </div>
            <div className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-surface-container/90 backdrop-blur-md shadow-lg border border-outline-variant/20">
              <span className="material-symbols-outlined text-tertiary text-[16px]">wifi_tethering</span>
              <span className="text-xs font-mono text-tertiary">Malla 5G Óptima</span>
            </div>
          </div>

          {/* Mapa Real con Leaflet */}
          <div className="w-full h-[55vh] min-h-[400px]">
            <Suspense fallback={<div className="h-full w-full bg-surface-container-low rounded-2xl flex items-center justify-center border border-outline-variant/30"><span className="text-on-surface-variant">Cargando mapa...</span></div>}>
              <SafeMap />
            </Suspense>
          </div>

          {/* Botón SOS gigante flotante sobre el mapa */}
          <div className="fixed bottom-[140px] right-4 z-[100] flex flex-col items-end gap-2 pointer-events-auto">
            <div className="relative w-40 h-40 flex items-center justify-center">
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
                aria-label="Botón de emergencia SOS, mantén presionado para pedir ayuda"
                onPointerDown={startPress}
                onPointerUp={endPress}
                onPointerLeave={endPress}
                onTouchStart={handleTouchStart}
                onTouchEnd={endPress}
                onTouchCancel={endPress}
                className={`w-28 h-28 rounded-full bg-gradient-to-tr from-secondary-container via-red-600 to-secondary flex flex-col items-center justify-center text-white shadow-[0_0_30px_rgba(168,2,38,0.5)] active:scale-95 transition-all duration-150 ${sosTriggered ? "animate-bounce shadow-[0_0_40px_rgba(168,2,38,0.7)]" : ""}`}
                id="sos-btn-mapa"
                type="button"
              >
                <span className="font-mono text-[24px] tracking-wider leading-none font-bold text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]">
                  SOS
                </span>
                <span className="material-symbols-outlined text-[16px] text-white/90 mt-0.5" style={FILL}>
                  emergency_share
                </span>
              </button>
            </div>

            <div className="flex flex-col items-center mt-2 text-center">
              <p className={`flex items-center gap-2 text-xs text-on-surface font-bold transition-colors ${sosLabelColor}`}>
                <span className={`material-symbols-outlined text-[14px] ${sosTriggered ? "text-tertiary" : "text-secondary"}`} style={FILL}>
                  {sosTriggered ? "cell_tower" : "touch_app"}
                </span>
                <span>{sosLabel}</span>
              </p>
            </div>
          </div>

          {/* Botón centrar */}
          <div className="absolute bottom-4 right-4 z-50 flex flex-col items-end gap-2">
            <div className={`px-3 py-1 rounded-full bg-surface-container-highest text-primary text-[10px] font-mono font-bold shadow-lg ${toastVisible ? "" : "hidden"}`} id="toast-centered">
              Centrado en tu ubicación
            </div>
            <button
              aria-label="Centrar en mi ubicación"
              onClick={handleRecenter}
              className="w-14 h-14 rounded-2xl bg-surface-container-high backdrop-blur-md flex items-center justify-center text-primary shadow-xl shadow-primary-container/20 hover:bg-surface-bright active:scale-90 transition-all border border-outline-variant/30"
              id="btn-recenter"
              type="button"
            >
              <span className="material-symbols-outlined text-[28px]">my_location</span>
            </button>
          </div>

          {/* Bottom Sheet: Personas Cercanas */}
          <div className="flex flex-col w-full bg-surface-container-low rounded-t-[32px] pt-1 pb-6 px-4 shadow-2xl relative z-50 mt-[-12px] border-t border-outline-variant/30">
            <div className="w-full flex items-center justify-center py-1 cursor-grab">
              <div className="w-12 h-[3px] rounded-full bg-surface-variant opacity-80" />
            </div>

            <div className="flex items-center justify-between mt-3 mb-4">
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-base text-on-surface">Personas Cercanas</h3>
                <span className="px-2.5 py-0.5 rounded-full bg-primary-container/20 text-primary text-[10px] font-mono font-bold border border-primary/30">
                  {users.length}
                </span>
              </div>
              <button
                aria-label="Compartir mi posición"
                className="flex items-center gap-2 text-primary hover:text-primary-fixed-dim transition-colors py-1.5 px-3 rounded-xl bg-surface-container border border-outline-variant/20"
                type="button"
              >
                <span className="material-symbols-outlined text-[18px]">share_location</span>
                <span className="text-xs font-mono font-bold">Compartir</span>
              </button>
            </div>

            <div className="flex flex-col gap-2">
              {/* Usuarios SOS primero (prioridad) */}
              {sosUsers.map((user) => (
                <div
                  key={user.id}
                  className="flex flex-col p-3 rounded-2xl bg-secondary-container/10 border border-secondary/30 shadow-lg transition-all hover:bg-secondary-container/20 group"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="relative shrink-0">
                        <div className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center text-secondary font-mono font-bold text-xs shadow-inner border border-secondary/50">
                          {user.name.split(" ").map((n) => n[0]).join("")}
                        </div>
                        <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-secondary animate-ping" />
                      </div>
                      <div className="flex flex-col min-w-0">
                        <div className="flex items-center gap-2">
                          <span className={`text-sm text-secondary font-bold truncate`}>{user.name} ⚠</span>
                          <span className="text-[9px] px-2 py-0.5 rounded bg-secondary/20 text-secondary font-bold flex items-center gap-0.5 border border-secondary/50">
                            <span className="material-symbols-outlined text-[10px]">emergency</span>
                            SOS ACTIVO
                          </span>
                        </div>
                        <span className="text-xs text-secondary/80 truncate">{user.lastUpdate} • {user.distance}</span>
                      </div>
                    </div>
                    <button
                      aria-label={`Ayudar a ${user.name}`}
                      className="w-10 h-10 rounded-xl bg-secondary-container/20 text-secondary flex items-center justify-center hover:bg-secondary-container/40 active:scale-95 transition-all border border-secondary/30"
                      type="button"
                    >
                      <span className="material-symbols-outlined text-[18px]" style={FILL}>
                        help
                      </span>
                    </button>
                  </div>
                  <div className="mt-2 flex items-center justify-between w-full">
                    <div className="flex items-center gap-1 text-secondary text-xs font-mono">
                      <span className="material-symbols-outlined text-[12px]">battery_5_bar</span>
                      <span>{user.battery ?? "100%"}</span>
                    </div>
                    <span className="text-[10px] font-mono text-secondary font-bold tracking-widest uppercase">PRIORIDAD ALTA</span>
                  </div>
                </div>
              ))}

              {/* Usuarios normales ordenados por distancia (cercanos primero) */}
              {normalUsers.map((user) => {
                const isCarlos = user.id === "carlos";
                const isElena = user.id === "elena";
                const isMateo = user.id === "mateo";

                let name, status, distance, icon, color, initials;
                if (isCarlos) {
                  name = "Carlos Mendoza"; status = "Actualizado hace 1 min • 28 km/h"; distance = "1.2 km";
                  icon = "directions_car"; color = "text-primary"; initials = "CM";
                } else if (isElena) {
                  name = "Elena Ramos"; status = "Actualizado ahora • Estática"; distance = "350 m";
                  icon = "near_me"; color = "text-tertiary"; initials = "ER";
                } else {
                  name = "Mateo Morales"; status = "Colegio México • Hace 4 min"; distance = "3.8 km";
                  icon = "fence"; color = "text-tertiary"; initials = "MM";
                }

                return (
                  <div
                    key={user.id}
                    className="flex flex-col p-3 rounded-2xl bg-surface-container transition-all hover:bg-surface-container-high group border border-outline-variant/20"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="relative shrink-0">
                          <div className={`w-12 h-12 rounded-full ${color.replace("text-", "bg-")} flex items-center justify-center text-on-${color.split("-")[1]} font-mono font-bold text-xs shadow-md`}>
                            {initials}
                          </div>
                          <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-tertiary border-2 border-surface-container" />
                        </div>
                        <div className="flex flex-col min-w-0">
                          <div className="flex items-center gap-2">
                            <span className={`text-sm text-on-surface font-bold truncate`}>{name}</span>
                            <span className={`text-[9px] px-2 py-0.5 rounded ${color.replace("text-", "bg-")}/20 ${color} font-bold flex items-center gap-0.5 border border-outline-variant/30`}>
                              {user.status.split(" • ")[0]}
                            </span>
                          </div>
                          <span className="text-xs text-on-surface-variant truncate">{status}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <div className="flex flex-col items-end">
                          <span className={`text-sm ${color} font-bold`}>{distance}</span>
                          <div className="flex items-center text-tertiary gap-0.5">
                            <span className="material-symbols-outlined text-[12px]">battery_5_bar</span>
                            <span className="text-xs font-mono">{user.battery ?? "100%"}</span>
                          </div>
                        </div>
                        <button
                          aria-label={`Contactar a ${name}`}
                          className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center hover:bg-primary/20 active:scale-95 transition-all border border-primary/20"
                          type="button"
                        >
                          <span className={`material-symbols-outlined text-[18px] ${color}`}>{icon}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Yo */}
              <div className="flex items-center justify-between p-3 rounded-2xl bg-surface-container-high/40 border border-primary/30">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="relative shrink-0">
                    <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-on-primary font-mono font-bold text-xs shadow-lg">
                      TÚ
                    </div>
                    <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-primary border-2 border-surface-container" />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-on-surface font-bold truncate">Tú (Dispositivo)</span>
                      <span className="text-[9px] px-2 py-0.5 rounded bg-primary/20 text-primary font-bold border border-primary/30">Transmisor</span>
                    </div>
                    <span className="text-xs text-on-surface-variant truncate">Pereira, Risaralda • Precisión 100%</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <div className="flex flex-col items-end">
                    <span className="text-sm text-primary font-bold">En este punto</span>
                    <div className="flex items-center text-primary gap-0.5">
                      <span className="material-symbols-outlined text-[12px]">bolt</span>
                      <span className="text-xs font-mono">96%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <BottomNav activeScreen="mapa" />
    </div>
  );
}
