"use client";

import { useState } from "react";
import { useEmergency } from "@/components/context/EmergencyContext";
import { useNavigation } from "@/components/context/NavigationContext";

export default function BienvenidaAcceso() {
  const [name, setName] = useState("");
  const [documentNumber, setDocumentNumber] = useState("");
  const [joinLoading, setJoinLoading] = useState(false);
  const [joinSuccess, setJoinSuccess] = useState(false);
  const { setCurrentUser } = useEmergency();
  const { setScreen } = useNavigation();

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !documentNumber.trim()) return;
    setJoinLoading(true);
    setTimeout(() => {
      setJoinLoading(false);
      setJoinSuccess(true);
      setCurrentUser({
        id: "me",
        name: name.trim(),
        documentNumber: documentNumber.trim(),
        status: "online",
        lastUpdate: "Ahora",
        distance: "En este punto",
        battery: "96%",
      });
      setTimeout(() => {
        setJoinSuccess(false);
        setScreen("mapa");
      }, 1500);
    }, 1200);
  };

  return (
    <div className="flex flex-col relative w-full min-h-screen bg-surface pt-safe pb-safe">
      {/* Fondo ambiental sutil */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-24 -left-24 w-64 h-64 bg-primary/10 rounded-full blur-[100px]" />
        <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-tertiary/10 rounded-full blur-[80px]" />
      </div>

      {/* Contenido centrado */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 pt-4 pb-safe">
        
        {/* Logo y marca */}
        <div className="flex flex-col items-center mb-8">
          <div className="relative w-20 h-20 rounded-full bg-surface-container flex items-center justify-center p-2 shadow-inner border border-outline-variant/30 mb-4">
            <div className="absolute inset-0 bg-primary/25 rounded-full blur-[20px] scale-90" />
            <svg className="w-12 h-12 relative z-10 drop-shadow-[0_0_12px_rgba(74,142,255,0.5)]" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="16" cy="16" r="14" stroke="#4a8eff" strokeWidth="2" />
              <path d="M16 6 L16 10 M16 22 L16 26 M6 16 L10 16 M22 16 L26 16" stroke="#4a8eff" strokeWidth="2" strokeLinecap="round" />
              <circle cx="16" cy="16" r="2.5" fill="#4a8eff" />
            </svg>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-high/80 backdrop-blur-sm border border-outline-variant/30 text-tertiary shadow-sm mb-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-tertiary opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-tertiary" />
            </span>
            <span className="text-xs font-mono text-tertiary tracking-wider uppercase">
              Búsqueda general — Sin código de red
            </span>
          </div>

          <h1 className="font-bold text-2xl tracking-tight text-on-surface mb-2">
            Tu seguridad,{" "}
            <span className="bg-gradient-to-r from-primary to-tertiary bg-clip-text text-transparent">
              conectada
            </span>
          </h1>
          <p className="text-sm text-on-surface-variant max-w-xs mx-auto leading-relaxed text-center">
            Regístrate para ver a las personas cercanas en el mapa y recibir alertas SOS en tiempo real.
          </p>
        </div>

        {/* Formulario centrado */}
        <form onSubmit={handleJoin} className="w-full max-w-md bg-surface-container rounded-2xl p-6 shadow-2xl border border-outline-variant/20">
          <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

          {/* Nombre */}
          <div className="flex flex-col gap-2 text-left mb-4">
            <label htmlFor="user-name" className="flex items-center justify-between text-xs text-on-surface-variant font-medium uppercase tracking-wider">
              <span>Nombre completo</span>
              <span className="text-primary/70">Requerido</span>
            </label>
            <div className="relative flex items-center">
              <span className="material-symbols-outlined absolute left-3 text-on-surface-variant/60 text-[18px] pointer-events-none z-10">
                person
              </span>
              <input
                id="user-name"
                type="text"
                placeholder="Juan Pérez"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-surface-container-low text-on-surface placeholder:text-on-surface-variant/40 text-base rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:bg-surface-container-highest transition-all duration-200 border border-transparent focus:border-primary/50"
              />
            </div>
          </div>

          {/* Documento */}
          <div className="flex flex-col gap-2 text-left mb-6">
            <label htmlFor="user-document" className="flex items-center justify-between text-xs text-on-surface-variant font-medium uppercase tracking-wider">
              <span>Número de documento</span>
              <span className="text-primary/70">Requerido</span>
            </label>
            <div className="relative flex items-center">
              <span className="material-symbols-outlined absolute left-3 text-on-surface-variant/60 text-[18px] pointer-events-none z-10">
                badge
              </span>
              <input
                id="user-document"
                type="text"
                placeholder="12345678"
                required
                value={documentNumber}
                onChange={(e) => setDocumentNumber(e.target.value.replace(/\D/g, ""))}
                className="w-full bg-surface-container-low text-on-surface placeholder:text-on-surface-variant/40 text-base font-mono rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:bg-surface-container-highest transition-all duration-200 border border-transparent focus:border-primary/50"
              />
            </div>
          </div>

          {/* Botón unirse */}
          <button
            type="submit"
            disabled={joinLoading || joinSuccess || !name.trim() || !documentNumber.trim()}
            className={`w-full mt-2 py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed ${
              joinSuccess
                ? "bg-tertiary"
                : "bg-primary-container text-white hover:bg-primary-container/90 active:scale-[0.98] shadow-lg"
            }`}
          >
            {joinSuccess ? (
              <>
                <span className="material-symbols-outlined text-[18px]">check_circle</span>
                <span>¡Conectado!</span>
              </>
            ) : joinLoading ? (
              <>
                <span className="material-symbols-outlined animate-spin text-[16px]">progress_activity</span>
                <span>Buscando personas cercanas...</span>
              </>
            ) : (
              <>
                <span className="material-symbols-outlined text-[20px]">login</span>
                <span>Unirme a la búsqueda</span>
              </>
            )}
          </button>
        </form>

        {/* Footer */}
        <div className="flex items-center justify-center gap-2 mt-8 text-center px-4">
          <span className="material-symbols-outlined text-tertiary text-[16px]">enhanced_encryption</span>
          <span className="text-xs text-on-surface-variant">
            Prototipo — Búsqueda general de personas cercanas
          </span>
        </div>
      </div>
    </div>
  );
}
