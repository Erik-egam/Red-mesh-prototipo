"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

export type UserStatus = "online" | "sos" | "offline";

interface EmergencyUser {
  id: string;
  name: string;
  documentNumber: string;
  status: UserStatus;
  lastUpdate: string;
  distance?: string;
  battery?: string;
}

interface EmergencyContextType {
  users: EmergencyUser[];
  currentUser: EmergencyUser | null;
  setCurrentUser: (user: EmergencyUser) => void;
  triggerSOS: () => void;
  cancelSOS: () => void;
  isSOSActive: boolean;
  updateUserLocation: (id: string, data: Partial<EmergencyUser>) => void;
}

const EmergencyContext = createContext<EmergencyContextType | undefined>(undefined);

export function EmergencyProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useState<EmergencyUser[]>([
    {
      id: "me",
      name: "Tú (Dispositivo)",
      documentNumber: "00000000",
      status: "online",
      lastUpdate: "Ahora",
      distance: "En este punto",
      battery: "96%",
    },
    {
      id: "carlos",
      name: "Carlos Mendoza",
      documentNumber: "12345678",
      status: "online",
      lastUpdate: "Hace 1 min",
      distance: "1.2 km",
      battery: "84%",
    },
    {
      id: "elena",
      name: "Elena Ramos",
      documentNumber: "87654321",
      status: "online",
      lastUpdate: "Ahora",
      distance: "350 m",
      battery: "92%",
    },
    {
      id: "mateo",
      name: "Mateo Morales",
      documentNumber: "11223344",
      status: "online",
      lastUpdate: "Hace 4 min",
      distance: "3.8 km",
      battery: "58%",
    },
  ]);
  const [currentUser, setCurrentUser] = useState<EmergencyUser | null>(null);
  const [isSOSActive, setIsSOSActive] = useState(false);

  const triggerSOS = () => {
    setIsSOSActive(true);
    setUsers((prev) =>
      prev.map((u) =>
        u.id === "me" ? { ...u, status: "sos" as UserStatus } : u
      )
    );
    if (navigator.vibrate) navigator.vibrate([200, 100, 200, 100, 400]);
  };

  const cancelSOS = () => {
    setIsSOSActive(false);
    setUsers((prev) =>
      prev.map((u) =>
        u.id === "me" ? { ...u, status: "online" as UserStatus } : u
      )
    );
  };

  const updateUserLocation = (id: string, data: Partial<EmergencyUser>) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, ...data } : u))
    );
  };

  return (
    <EmergencyContext.Provider
      value={{
        users,
        currentUser,
        setCurrentUser,
        triggerSOS,
        cancelSOS,
        isSOSActive,
        updateUserLocation,
      }}
    >
      {children}
    </EmergencyContext.Provider>
  );
}

export function useEmergency() {
  const context = useContext(EmergencyContext);
  if (!context) {
    throw new Error("useEmergency must be used within EmergencyProvider");
  }
  return context;
}
