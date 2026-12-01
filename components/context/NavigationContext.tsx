"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

type ScreenName = "inicio" | "mapa" | "emergencias" | "comunidad" | "configuracion";

interface NavigationContextType {
  screen: ScreenName;
  setScreen: (screen: ScreenName) => void;
}

const NavigationContext = createContext<NavigationContextType | undefined>(undefined);

export function NavigationProvider({ children }: { children: ReactNode }) {
  const [screen, setScreen] = useState<ScreenName>("inicio");

  return (
    <NavigationContext.Provider value={{ screen, setScreen }}>
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigation() {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error("useNavigation must be used within a NavigationProvider");
  }
  return context;
}
