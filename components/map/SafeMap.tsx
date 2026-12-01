"use client";

import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import { useEmergency } from "@/components/context/EmergencyContext";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Icono personalizado para usuario normal
const userIcon = L.divIcon({
  className: "safe-map-user-icon",
  html: `<div class="w-10 h-10 rounded-full bg-tertiary flex items-center justify-center text-on-tertiary shadow-lg border-2 border-surface-container font-bold text-xs flex-shrink-0">📍</div>`,
  iconSize: [40, 40] as [number, number],
  iconAnchor: [20, 20] as [number, number],
});

// Icono personalizado para usuario SOS (rojo, prioridad)
const sosIcon = L.divIcon({
  className: "safe-map-sos-icon",
  html: `<div class="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary shadow-[0_0_20px_rgba(168,2,38,0.5)] border-4 border-secondary animate-pulse font-bold text-xs">⚠</div>`,
  iconSize: [48, 48] as [number, number],
  iconAnchor: [24, 24] as [number, number],
});

// Icono para el usuario actual (azul)
const meIcon = L.divIcon({
  className: "safe-map-me-icon",
  html: `<div class="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-on-primary shadow-lg border-2 border-surface-container font-bold text-xs">TÚ</div>`,
  iconSize: [40, 40] as [number, number],
  iconAnchor: [20, 20] as [number, number],
});

type MapMember = {
  id: string;
  name: string;
  documentNumber?: string;
  status: "online" | "sos" | "offline";
  distance?: string;
  lastUpdate: string;
  battery?: string;
  position: [number, number];
};

export default function SafeMap() {
  const { users, isSOSActive } = useEmergency();
  const [mapCenter, setMapCenter] = useState<[number, number]>([19.4326, -99.1332]);
  const [markerPositions, setMarkerPositions] = useState<MapMember[]>([]);

  // Generar posiciones aleatorias cercanas para demo
  useEffect(() => {
    const base: [number, number] = [19.4326, -99.1332];
    const positions = users.map((u) => {
      const offsetLat = (Math.random() - 0.5) * 0.02;
      const offsetLng = (Math.random() - 0.5) * 0.02;
      return {
        ...u,
        position: [base[0] + offsetLat, base[1] + offsetLng],
      } as MapMember;
    });
    setMarkerPositions(positions);
    setMapCenter(base);
  }, [users]);

  const basePosition: [number, number] = [19.4326, -99.1332];

  if (isSOSActive) {
    return null;
  }

  return (
    <div className="flex flex-col h-full">
      <MapContainer
        center={mapCenter}
        zoom={14}
        style={{ height: "100%", width: "100%" }}
        className="w-full h-full rounded-2xl shadow-inner border border-outline-variant/30"
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a> contributors'
        />

        {/* Usuario actual */}
        <Marker position={basePosition} icon={meIcon as any}>
          <Popup>
            <div className="flex flex-col gap-1">
              <span className="font-bold text-primary text-sm">Tú (Dispositivo)</span>
              <span className="text-xs text-on-surface-variant">Precisión 100% • 96% batería</span>
            </div>
          </Popup>
        </Marker>

        {/* Usuarios con SOS - ROJO con prioridad */}
        {markerPositions
          .filter((u) => u.status === "sos")
          .map((user) => (
            <Marker key={user.id} position={user.position} icon={sosIcon as any}>
              <Popup className="max-w-xs">
                <div className="flex flex-col gap-1 bg-secondary-container p-2 rounded-lg border border-secondary">
                  <span className="text-secondary font-bold text-sm flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]">emergency</span>
                    {user.name} ⚠
                  </span>
                  <span className="text-xs text-on-secondary/90 uppercase tracking-wider font-bold">
                    SOS ACTIVO - PRIORIDAD
                  </span>
                  <span className="text-xs text-on-secondary/80">{user.lastUpdate}</span>
                  <span className="text-xs text-on-secondary/80">{user.distance ?? ""}</span>
                </div>
              </Popup>
            </Marker>
          ))}

        {/* Usuarios normales - cercanos primero */}
        {markerPositions
          .filter((u) => u.status === "online" && u.id !== "me")
          .map((user) => (
            <Marker key={user.id} position={user.position} icon={userIcon as any}>
              <Popup className="max-w-xs">
                <div className="flex flex-col gap-1 bg-surface-container p-2 rounded-lg border border-outline-variant/20">
                  <span className="font-bold text-on-surface text-sm">{user.name}</span>
                  <span className="text-xs text-tertiary">{user.distance ?? ""}</span>
                  <span className="text-xs text-on-surface-variant">{user.lastUpdate}</span>
                  {user.battery && (
                    <span className="text-xs text-on-surface-variant">Batería: {user.battery}</span>
                  )}
                </div>
              </Popup>
            </Marker>
          ))}
      </MapContainer>

      {/* Botón centrar en mi ubicación */}
      <div className="absolute bottom-4 right-4 z-50">
        <button
          onClick={() => setMapCenter(basePosition)}
          className="w-12 h-12 rounded-2xl bg-surface-container-high backdrop-blur-md flex items-center justify-center text-primary shadow-xl shadow-primary-container/20 hover:bg-surface-bright active:scale-90 transition-all border border-outline-variant/30"
        >
          <span className="material-symbols-outlined text-[24px]">my_location</span>
        </button>
      </div>
    </div>
  );
}
