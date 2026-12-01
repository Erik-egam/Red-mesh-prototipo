"use client";

import { useNavigation } from "@/components/context/NavigationContext";
import BienvenidaAcceso from "@/components/screens/BienvenidaAcceso";
import DashboardPrincipal from "@/components/screens/DashboardPrincipal";
import MapaTiempoReal from "@/components/screens/MapaTiempoReal";
import PlaceholderScreen from "@/components/screens/PlaceholderScreen";
import Header from "@/components/layout/Header";
import BottomNav from "@/components/layout/BottomNav";

type ScreenName = "inicio" | "mapa" | "emergencias" | "comunidad" | "configuracion";

const SCREEN_TITLES: Record<ScreenName, { title: string; subtitle?: string; icon: string }> = {
  inicio: { title: "Inicio", subtitle: "Bienvenida y Acceso", icon: "shield" },
  mapa: { title: "Mapa", subtitle: "Mapa en Tiempo Real", icon: "explore" },
  emergencias: { title: "Emergencias", subtitle: "Alertas y Historial", icon: "notifications" },
  comunidad: { title: "Comunidad", subtitle: "Miembros de la Red", icon: "hub" },
  configuracion: { title: "Configuración", subtitle: "Perfil y Preferencias", icon: "account_circle" },
};

export default function SafeNetApp() {
  const { screen } = useNavigation();

  switch (screen) {
    case "inicio":
      return <BienvenidaAcceso />;
    case "mapa":
      return <MapaTiempoReal />;
    case "emergencias":
      return (
        <div className="flex flex-col relative w-full min-h-screen bg-surface pt-16 pb-28">
          <Header title="Emergencias" subtitle="Alertas y Historial" />
          <main className="flex-1 p-4">
            <PlaceholderScreen title="Emergencias" icon="notifications" />
          </main>
          <BottomNav activeScreen="emergencias" />
        </div>
      );
    case "comunidad":
      return (
        <div className="flex flex-col relative w-full min-h-screen bg-surface pt-16 pb-28">
          <Header title="Comunidad" subtitle="Miembros de la Red" />
          <main className="flex-1 p-4">
            <PlaceholderScreen title="Comunidad" icon="hub" />
          </main>
          <BottomNav activeScreen="comunidad" />
        </div>
      );
    case "configuracion":
      return (
        <div className="flex flex-col relative w-full min-h-screen bg-surface pt-16 pb-28">
          <Header title="Configuración" subtitle="Perfil y Preferencias" />
          <main className="flex-1 p-4">
            <PlaceholderScreen title="Configuración" icon="account_circle" />
          </main>
          <BottomNav activeScreen="configuracion" />
        </div>
      );
    default:
      return <BienvenidaAcceso />;
  }
}
