# SafeNet — Aplicación de Seguridad y Emergencias con Alertas SOS

Aplicación web PWA de seguridad personal y comunitaria que permite a un grupo de usuarios conectados a una misma red local (Wi-Fi) comunicarse y reaccionar rápidamente ante situaciones de emergencia. Permite enviar una alerta SOS con un solo toque, compartir la ubicación geográfica en tiempo real y notificar inmediatamente a los demás usuarios conectados al sistema.

## 📱 Características principales

- **Botón SOS central:** alerta de emergencia inmediata con un solo toque, confirmación contra activaciones accidentales y notificación visual y sonora a los demás usuarios.
- **Geolocalización en tiempo real:** obtención de coordenadas GPS mediante la API del navegador, actualización periódica de la posición y marcadores en mapa interactivo con el nombre de cada usuario.
- **Comunicación local:** WebSockets con Socket.IO, servidor backend que distribuye alertas y ubicaciones, salas identificadas por código de sesión, sin depender exclusivamente de la nube.
- **Panel principal:** estado de la red, cantidad de usuarios conectados, alertas SOS activas, mapa de participantes, historial de emergencias y estado de conexión del dispositivo.
- **Gestión de emergencias:** listado de alertas activas con ubicación, hora de activación, tiempo transcurrido y estado de atención; acciones de marcar como atendida, cancelar, abrir en mapa y consultar detalles.
- **Gestión de usuarios:** ingreso con nombre o alias, unión a sesión compartida, visualización de participantes, activar/desactivar uso compartido de ubicación y consulta del estado de conexión.

## 🎨 Diseño y experiencia de usuario

- Diseño mobile-first con apariencia de aplicación móvil nativa.
- Tema oscuro por defecto (fondo negro azulado / azul marino profundo).
- Elementos de interfaz en tonos gris oscuro.
- Rojo intenso para alertas SOS, verde para estados de conexión, azul eléctrico para información y ubicación.
- Tipografía moderna y altamente legible, iconografía minimalista y animaciones sutiles para alertas.
- Barra de navegación inferior en dispositivos móviles.

## 🧱 Arquitectura tecnológica

| Capa | Tecnología |
|------|------------|
| Frontend | React 19, TypeScript, Tailwind CSS, PWA |
| Mapas | Leaflet + OpenStreetMap |
| Backend | Node.js, Express |
| Comunicación en tiempo real | Socket.IO (WebSockets) |
| API | REST para operaciones administrativas |
| Almacenamiento | SQLite (prototipo) |
| Framework | Next.js 16 (App Router) |

## 🚀 Puesta en marcha

### Requisitos previos

- Node.js (v20 o superior)
- npm (o yarn / pnpm / bun)

### Instalación

```bash
# Clonar el repositorio
git clone <url-del-repositorio>
cd red-mesh

# Instalar dependencias
npm install
```

### Desarrollo

```bash
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000) en el navegador.

### Producción

```bash
npm run build
npm run start
```

### Linting

```bash
npm run lint
```

## 🗺️ Navegación de la aplicación

1. **Inicio:** botón SOS, estado de conexión y resumen de usuarios.
2. **Mapa:** visualización de todos los usuarios y sus ubicaciones.
3. **Emergencias:** listado de alertas activas e historial.
4. **Comunidad:** usuarios conectados a la sesión.
5. **Configuración:** perfil, permisos de ubicación y preferencias.

## ⚠️ Consideraciones técnicas importantes

- Funciona en navegadores móviles y de escritorio.
- La ubicación se actualiza en tiempo real mientras la aplicación tenga los permisos y condiciones necesarios.
- Reconexión automática cuando se pierda temporalmente la conexión.
- Muestra claramente cuando un dispositivo pierde conexión.
- No simula ubicaciones GPS reales en la versión funcional.
- Solicita consentimiento explícito para compartir la ubicación.
- Protege las salas mediante códigos de acceso.
- Permite detener el seguimiento de ubicación.
- No afirma que el sistema envíe alertas a servicios de emergencia externos.

## 📦 Alcance del prototipo (MVP)

- Registro sencillo de usuarios.
- Conexión mediante código de sesión.
- Comunicación entre dispositivos.
- Envío de alertas SOS.
- Geolocalización real.
- Actualización de ubicaciones.
- Mapa interactivo.
- Notificaciones de emergencia.
- Historial de alertas.

La prioridad es demostrar que varios dispositivos conectados al mismo sistema pueden compartir sus ubicaciones y recibir alertas SOS en tiempo real.

## 📄 Licencia

Este proyecto está bajo la licencia MIT.

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor, abre un issue o envía un pull request con tus mejoras.
