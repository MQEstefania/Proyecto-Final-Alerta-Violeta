# Alerta Violeta — Wireframes (baja fidelidad)

Representación en **ASCII** para sustentación académica.  
Resolución de referencia: **mobile 375px** y **desktop 1280px** (dashboard con sidebar).

---

## Convenciones

- `[ ]` campo de formulario  
- `( )` botón  
- `══` barra fija  
- `│` sidebar  

---

## 1. Inicio (landing pública)

### Desktop

```text
╔══════════════════════════════════════════════════════════════════════════╗
║  🟣 Alerta Violeta          Inicio  Nosotras  Servicios  Contacto  Login ║
╠══════════════════════════════════════════════════════════════════════════╣
║                                                                          ║
║     ┌────────────────────────────────────────────────────────────────┐   ║
║     │  HERO — degradado violeta                                      │   ║
║     │  Tu red de apoyo contra la violencia de género                 │   ║
║     │  ( Registrarme )    ( Conocer servicios )                      │   ║
║     └────────────────────────────────────────────────────────────────┘   ║
║                                                                          ║
║   ┌──────────────┐  ┌──────────────┐  ┌──────────────┐                   ║
║   │ 🛡️ Seguridad │  │ 📋 Reportes  │  │ 💜 Citas     │  tarjetas glass   ║
║   └──────────────┘  └──────────────┘  └──────────────┘                   ║
║                                                                          ║
║   ( 🚨 BOTÓN EMERGENCIA — acceso rápido flotante esquina inferior )       ║
╚══════════════════════════════════════════════════════════════════════════╝
```

### Mobile

```text
┌─────────────────────────┐
│ ☰  Alerta Violeta       │
├─────────────────────────┤
│   HERO compacto         │
│   ( Registro )          │
│   Tarjetas en columna   │
│   [ EMERGENCIA 🚨 ]     │
└─────────────────────────┘
```

---

## 2. Login / Registro

```text
┌─────────────────────────────────────┐
│         💜 Iniciar sesión           │
│  Tipo: ( Usuaria ) ( Profesional )  │
│         ( Admin )                   │
│  [ Email________________ ]          │
│  [ Contraseña___________ ]          │
│  ( Ingresar )                       │
│  ¿No tienes cuenta? Regístrate      │
└─────────────────────────────────────┘

Registro usuaria:
  [ Nombre ] [ Email ] [ Teléfono ] [ Ciudad ]
  [ Fecha nacimiento ] [ Contraseña ] [ Confirmar ]
  ( Crear cuenta )
```

---

## 3. Layout Dashboard (usuaria / admin)

```text
╔════════╦═══════════════════════════════════════════════════════════════╗
║ SIDEBAR║  Navbar: Hola, María · 🔔 · Perfil · Cerrar sesión              ║
║        ╠═══════════════════════════════════════════════════════════════╣
║ 🏠 Inicio      │  CONTENIDO PRINCIPAL                                    ║
║ 📊 Dashboard   │  ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐      ║
║ 🚨 Emergencia  │  │ KPI 12  │ │ KPI 5   │ │ KPI 3   │ │ KPI 8   │      ║
║ 📋 Reportes    │  └─────────┘ └─────────┘ └─────────┘ └─────────┘      ║
║ 📅 Citas       │  ┌──────────────────────┐ ┌──────────────────────┐    ║
║ 🛡️ Zonas       │  │ Gráfica violencia    │ │ Gráfica edades       │    ║
║ 📚 Recursos    │  └──────────────────────┘ └──────────────────────┘    ║
║ ⚙️ Admin *     │                                                         ║
╚════════╩═══════════════════════════════════════════════════════════════╝
  * ítems admin solo visibles con rol ADMINISTRADOR
```

---

## 4. Botón de emergencia

```text
┌──────────────────────────────────────────────┐
│  ⚠️  ¿Necesitas ayuda inmediata?             │
│                                              │
│  Al activar se registrará una alerta en     │
│  el sistema y se simulará el envío de       │
│  notificación a tus contactos de confianza. │
│                                              │
│  [ Ubicación aproximada (opcional)____ ]     │
│                                              │
│  ( Cancelar )     ( 🚨 ACTIVAR EMERGENCIA )  │
└──────────────────────────────────────────────┘

Después de activar:
┌──────────────────────────────────────────────┐
│  ✅ Alerta registrada — 24/05/2026 14:32     │
│  Estado: Pendiente · Nivel: Crítica          │
│  Mensaje simulado enviado a contactos.       │
│  Línea 123 Mujer: 123                        │
│  ( Ver historial )  ( Volver al inicio )     │
└──────────────────────────────────────────────┘
```

---

## 5. Reporte de violencia (formulario)

```text
┌────────────────────────────────────────────────┐
│  Nuevo reporte                                 │
│  Tipo violencia: [ Select ▼ ]                  │
│  Si Otra: [ _______________________ ]          │
│  Descripción: [ textarea________________ ]     │
│  Ubicación: [____]  Ciudad: [____]             │
│  Fecha incidente: [____]  Urgencia: [▼]        │
│  ( Guardar reporte )                           │
└────────────────────────────────────────────────┘

Historial — tabla responsive:
| Fecha | Tipo | Urgencia | Estado | Acciones |
```

---

## 6. Servicios (tarjetas)

```text
┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐
│ 🧠 Psicológ │ │ 🤝 Social   │ │ ⚖️ Legal    │ │ 📖 Educativo│
│ Ver más →   │ │ Ver más →   │ │ Ver más →   │ │ Ver más →   │
└─────────────┘ └─────────────┘ └─────────────┘ └─────────────┘
```

---

## 7. Zonas seguras (sin mapa)

```text
[Filtro ciudad ▼]  [Buscar________]

Vista tarjetas:                    Vista tabla:
┌─────────────────────┐           | Lugar | Dir | Tel | Ciudad |
│ Fiscalía Seccional  │           | ...   | ... | ... | Medellín|
│ 📍 Calle …          │           └────────────────────────────┘
│ ☎ 604…              │
└─────────────────────┘

Mini estadísticas:  Total: 12  |  Medellín: 8  |  [Gráfica barras por ciudad]
```

---

## 8. Zonas inseguras (admin + consulta usuaria)

```text
Mapa de calor textual / ranking:

  1. Comuna 13 — 18 reportes  ████████████
  2. Centro   — 11 reportes  ███████
  3. …

Tabla CRUD (solo admin): Crear | Editar | Eliminar
```

---

## 9. Citas (usuaria)

```text
( + Agendar cita )

| Profesional | Fecha | Hora | Modalidad | Estado | Acción |
| Dra. Ana    | 26/05 | 10:00| Virtual   | Pend.  | Cancelar |

Modal agendar:
  Profesional [▼]  Fecha [ ]  Hora [ ]  Modalidad (V)(P)
  Motivo [ textarea ]
  ( Confirmar )
```

---

## 10. Panel administrador (CRUD)

```text
Tabs: [ Usuarias ] [ Profesionales ] [ Reportes ] [ Citas ]
      [ Servicios ] [ Zonas seguras ] [ Zonas inseguras ]

Tabla con paginación + ( + Nuevo ) + iconos editar/eliminar
Formulario lateral o modal para crear/editar
```

---

## 11. Dashboard analítico

```text
Fila 1: 5 tarjetas KPI (reportes, emergencias, citas, zonas, usuarias)
Fila 2: [ Pie tipos violencia ] [ Barras edades ]
Fila 3: [ Línea horarios emergencias ] [ Barras zonas inseguras ]
Fila 4: [ Donut citas por profesional ]
Fuente: datos API + JSON generado por Python
```

---

## 12. Nosotras / Contacto

```text
Nosotras: misión, visión, enfoque feminista, equipo (cards)
Contacto: formulario nombre, email, mensaje + datos institucionales
```

---

## Flujo de navegación (simplificado)

```mermaid
flowchart TD
    A[Inicio público] --> B[Login/Registro]
    B --> C{rol?}
    C -->|USUARIA| D[Dashboard usuaria]
    C -->|PROFESIONAL| E[Panel profesional]
    C -->|ADMIN| F[Panel admin]
    D --> G[Emergencia]
    D --> H[Reportes/Citas/Zonas]
    F --> I[CRUD + Analítica]
```

---

*Wireframes listos para trasladar a Figma o prototipo HTML en fase de diseño UI.*
