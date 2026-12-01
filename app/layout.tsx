import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { NavigationProvider } from "@/components/context/NavigationContext";
import { EmergencyProvider } from "@/components/context/EmergencyContext";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SafeNet — Seguridad y Alertas SOS",
  description: "Aplicación de seguridad comunitaria con alertas SOS y geolocalización en tiempo real.",
  keywords: ["seguridad", "emergencia", "SOS", "geolocalizacion", "comunidad", "SafeNet"],
};

export const viewport: Viewport = {
  themeColor: [{ media: "(prefers-color-scheme: dark)", color: "#051424" }],
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${inter.variable} h-full antialiased`}>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
        />
      </head>
      <body className="min-h-full flex flex-col antialiased text-on-surface bg-surface">
        <NavigationProvider>
          <EmergencyProvider>{children}</EmergencyProvider>
        </NavigationProvider>
      </body>
    </html>
  );
}
