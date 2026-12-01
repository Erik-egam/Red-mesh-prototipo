"use client";

import Link from "next/link";
import { useNavigation } from "@/components/context/NavigationContext";

type NavItem = {
  href: string;
  label: string;
  icon: string;
  badge?: boolean;
  screen: string;
};

const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "Inicio", icon: "shield", screen: "inicio" },
  { href: "/mapa", label: "Mapa", icon: "explore", screen: "mapa" },
  { href: "/emergencias", label: "Alertas", icon: "notifications", badge: true, screen: "emergencias" },
  { href: "/comunidad", label: "Comunidad", icon: "hub", screen: "comunidad" },
  { href: "/configuracion", label: "Configuración", icon: "settings", screen: "configuracion" },
];

type BottomNavProps = {
  activeScreen?: string;
};

export default function BottomNav({ activeScreen }: BottomNavProps) {
  const { setScreen } = useNavigation();
  const currentScreen = activeScreen ?? "inicio";

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 pb-safe pointer-events-none">
      <div className="px-4 pb-2 max-w-md mx-auto">
        <div className="pointer-events-auto flex items-center justify-around h-16 rounded-[28px] bg-surface-container/95 backdrop-blur-2xl shadow-[0_20px_40px_rgba(0,0,0,0.6)] px-3 border border-outline-variant/40">
          {NAV_ITEMS.map((item) => {
            const isActive = currentScreen === item.screen;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  setScreen(item.screen as any);
                }}
                className={`flex flex-col items-center justify-center min-w-[56px] min-h-[44px] gap-1 transition-all duration-200 ${
                  isActive
                    ? "bg-primary-container/20 rounded-xl px-2 py-1 shadow-[0_0_15px_rgba(74,142,255,0.3)]"
                    : ""
                }`}
              >
                <span
                  className={`material-symbols-outlined text-[18px] transition-all duration-200 ${
                    isActive ? "text-primary" : "text-on-surface-variant/60 hover:text-on-surface"
                  }`}
                >
                  {item.icon}
                </span>
                {item.badge && (
                  <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-secondary-container text-on-secondary flex items-center justify-center font-bold text-[8px]">
                    1
                  </span>
                )}
                <span
                  className={`text-[9px] font-bold uppercase tracking-wider transition-all duration-200 leading-none ${
                    isActive ? "text-primary" : "text-on-surface-variant/50"
                  }`}
                >
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
