<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# SafeNet — Aplicación de Seguridad y Emergencias con Alertas SOS

## Propósito del proyecto

SafeNet es una aplicación web PWA (Progressive Web App) de seguridad personal y comunitaria. Permite a un grupo de usuarios conectados a una misma red local (Wi-Fi) comunicarse y reaccionar rápidamente ante situaciones de emergencia mediante alertas SOS, geolocalización en tiempo real y comunicación bidireccional por WebSockets (Socket.IO).

## Stack tecnológico

- **Frontend:** React 19, TypeScript, Tailwind CSS, PWA, Leaflet + OpenStreetMap.
- **Backend:** Node.js, Express, Socket.IO, API REST.
- **Comunicación:** WebSockets en tiempo real, salas identificadas por código de sesión.
- **Almacenamiento:** SQLite para el prototipo (persistencia de alertas e historial).
- **Framework:** Next.js 16 (App Router).

## Funcionalidades principales (MVP)

1. **Sistema de alerta SOS:** botón central grande, obtención de GPS, envío a todos los usuarios de la sesión, notificación visual/sonora, registro de hora exacta y estados (activa, atendida, cancelada) con confirmación contra activaciones accidentales.
2. **Compartir ubicación en tiempo real:** GPS periódico, marcadores en mapa interactivo, identificación por nombre, última ubicación recibida y diferenciado de estados (conectado/compartiendo, conectado/sin compartir, desconectado, SOS activo).
3. **Comunicación local:** WebSockets + Socket.IO, servidor backend distribuyendo alertas y ubicaciones, salas por código de sesión, sin depender exclusivamente de la nube.
4. **Panel principal:** estado de la red, cantidad de usuarios conectados, alertas SOS activas, mapa, historial de emergencias y estado de conexión.
5. **Gestión de usuarios:** nombre/alias, unión a sesión, visualización de participantes, activar/desactivar uso compartido de ubicación, estado de conexión.
6. **Gestión de emergencias:** listado de alertas activas, ubicación en mapa, hora de activación, tiempo transcurrido, estado de atención, acciones de atender/cancelar/abrir en mapa/consultar detalles.

## Navegación de la aplicación

1. **Inicio:** botón SOS, estado de conexión y resumen de usuarios.
2. **Mapa:** visualización de todos los usuarios y sus ubicaciones.
3. **Emergencias:** listado de alertas activas e historial.
4. **Comunidad:** usuarios conectados a la sesión.
5. **Configuración:** perfil, permisos de ubicación y preferencias.

En dispositivos móviles se utiliza una barra de navegación inferior.

## Directrices para el agente (IA)

- No eliminar ni sobrescribir el bloque `<!-- BEGIN:nextjs-agent-rules -->`.
- Antes de escribir código Next.js, leer la guía relevante en `node_modules/next/dist/docs/`.
- Mantener el diseño mobile-first, tema oscuro por defecto, fondo negro azulado, rojo intenso para alertas SOS, verde para conexión y azul eléctrico para información/ubicación.
- No simular ubicaciones GPS reales; usar la API de Geolocation del navegador real.
- Solicitar consentimiento explícito para compartir la ubicación.
- Implementar reconexión automática al perder la conexión WebSocket.
- Mostrar claramente cuando un dispositivo pierde conexión.
- No afirmar que el sistema envía alertas a servicios de emergencia externos.
- Priorizar un MVP funcional sobre maqueta visual: registro sencillo, conexión por código de sesión, comunicación entre dispositivos, envío de alertas SOS, geolocalización real, actualización de ubicaciones, mapa interactivo, notificaciones de emergencia e historial de alertas.

## Comandos útiles

```bash
npm run dev     # servidor de desarrollo (Next.js)
npm run build   # compilación para producción
npm run start   # servidor en producción
npm run lint    # linting con ESLint
```

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, from this file's directory run `npx --no-install next internal agent-feedback-instructions` once without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->
