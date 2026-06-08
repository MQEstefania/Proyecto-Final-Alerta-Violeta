# Guía de lectura — Cómo está documentado el proyecto

**Alerta Violeta** · CESDE Medellín · MVP cerrado

Este archivo es el **punto de entrada** si quieres entender todo lo construido sin recorrer el código. El resto de la documentación está repartida por carpetas; aquí tienes el mapa y el orden sugerido para estudiar o sustentar.

---

## Orden sugerido (de lo general a lo operativo)

| Paso | Archivo | Para qué sirve |
|------|---------|----------------|
| 1 | [README.md](../README.md) | Visión, stack, inicio rápido, enlaces |
| 2 | [01-arquitectura-general.md](01-arquitectura-general.md) | Capas (React → Spring → SQL), roles, flujos |
| 3 | [03-estructura-carpetas.md](03-estructura-carpetas.md) | Dónde está cada cosa en el repo |
| 4 | [04-modelo-datos.md](04-modelo-datos.md) | Tablas, relaciones, vistas SQL |
| 5 | [05-endpoints-api.md](05-endpoints-api.md) | REST: rutas, métodos, cuerpos |
| 6 | [06-modulos-explicados.md](06-modulos-explicados.md) | **Sustentación:** qué hace cada pantalla/módulo |
| 7 | [database/GUIA_PRUEBAS_MVP.md](../database/GUIA_PRUEBAS_MVP.md) | **Pruebas reales:** login, registro, reportes contra SQL |
| 8 | [database/LEEME_INSTALACION.md](../database/LEEME_INSTALACION.md) | Instalar BD, datos demo, scripts |
| 9 | [backend/.../INICIAR_BACKEND.md](../backend/alerta-violeta-api/INICIAR_BACKEND.md) | Arrancar API en IntelliJ |
| 10 | [02-wireframes.md](02-wireframes.md) | Diseño de pantallas (referencia visual) |

---

## Documentación por carpeta

### `docs/` — Diseño y sustentación académica

- **Arquitectura, ER, endpoints, módulos:** pensado para explicar el *qué* y el *por qué* del sistema.
- Empieza por **06-modulos-explicados.md** si vas a presentar pantalla por pantalla.

### `database/` — SQL Server y pruebas

| Archivo | Contenido |
|---------|-----------|
| `LEEME_INSTALACION.md` | Instalación de `Alerta_Violeta_Final`, orden de scripts |
| `GUIA_PRUEBAS_MVP.md` | Checklist: API vs mock, login, registro, reportes |
| `PASOS_URGENTES_SQL.md` | Puerto 1433, MSSQLSERVER vs SQLEXPRESS, servicios |
| `CREAR_USUARIO_SQL_API.sql` | Usuario JDBC `alerta_api` para Spring |
| `INSTALAR_BASE_DATOS.sql` | Esquema + datos (re-ejecutar con cuidado en inserts) |
| `VERIFICAR_MVP.sql` | Consultas rápidas para validar datos |

### `backend/alerta-violeta-api/` — API Spring Boot

| Archivo | Contenido |
|---------|-----------|
| `INICIAR_BACKEND.md` | Ejecutar `AlertaVioletaApplication` |
| `LEEME_EJECUCION.md` | Maven, puerto 8080, variables |
| `SOLUCION_AUTENTICACION_SQL.md` | SQL login vs Windows (`integratedSecurity`) |
| `SOLUCION_SQL_TCP.md` | TCP, firewall, conexión remota |
| `CUAL_INSTANCIA_SQL.md` | MSSQLSERVER vs SQLEXPRESS |
| `application.properties` | URL JDBC, usuario `alerta_api`, naming JPA |

### `src/` — Frontend React (código + convenciones)

- **Servicios:** `src/services/` — Axios; si `VITE_USAR_API=false` en `.env.local`, muchos usan **mock** en `localStorage`.
- **Mapeo API ↔ UI:** `src/utils/mapearDatos.js` (camelCase backend vs snake_case formularios).
- **Rutas y roles:** `src/App.jsx`, guards `AdminRoute`, etc.
- **Panel admin:** `src/pages/Admin/Admin.jsx` — usuarias, reportes, zonas, recursos, profesionales.

### `analytics/` — Gráficas del dashboard

- `generar_graficas.py` → genera `public/analytics/resumen.json` (datos **simulados** para la demo).
- El dashboard lee ese JSON con Recharts; no consulta SQL directamente hoy.

---

## Cómo se conectan las piezas (resumen)

```text
Navegador (React, :5173)
    │  VITE_USAR_API=true  →  Axios → http://localhost:8080/api
    │  VITE_USAR_API=false →  mock en localStorage (modo demo)
    ▼
Spring Boot (JWT, controllers, JPA)
    ▼
SQL Server — base Alerta_Violeta_Final (instancia MSSQLSERVER)

Dashboard gráficas ← public/analytics/resumen.json ← Python (analytics/)
```

---

## Rutina para usar el sistema (cada día)

1. Servicio **SQL Server (MSSQLSERVER)** en ejecución (si SQLEXPRESS ocupa el 1433, detenerlo).
2. IntelliJ → `AlertaVioletaApplication` hasta ver `Started...`.
3. Raíz del proyecto → `npm run dev`.
4. `.env.local` → `VITE_USAR_API=true` (reiniciar Vite si cambias el archivo).
5. Dashboard → badge **Backend conectado** (verde).

Detalle paso a paso: [GUIA_PRUEBAS_MVP.md](../database/GUIA_PRUEBAS_MVP.md).

---

## Credenciales de prueba (MVP actual)

| Rol | Email | Contraseña |
|-----|-------|------------|
| Usuaria | maria@gmail.com | Alerta123 |
| Admin | admin@alertavioleta.edu | Alerta123 |
| Profesional | psicologa@alerta.com (también abogada@, social@) | Alerta123 |

---

## Qué está conectado a API/SQL vs qué sigue en mock

### Conectado (con backend y BD)

- Login / registro (usuarias)
- Reportes (crear, listar, admin)
- Emergencia (`POST /api/emergencias`)
- Perfil usuaria (`GET/PUT` perfil)
- Contactos de emergencia (CRUD)
- Citas (listar/agendar según endpoints implementados)
- Zonas seguras e inseguras (listado; admin CRUD en panel)
- Recursos (CRUD en página Recursos; admin puede eliminar desde panel)
- Listado de profesionales; admin puede eliminar
- Listado admin de usuarias y reportes

### Parcial o solo mock

- **Solicitudes a profesionales** — `profesionalService.js` usa LocalStorage, sin endpoint dedicado.
- **Bloqueo/cambio de rol de usuarias en admin** — puede no persistir en backend según implementación.
- **Analítica del dashboard** — JSON generado por Python con datos aleatorios, no consulta SQL en tiempo real.
- **Admin profesionales** — listar/eliminar sí; formulario crear/editar completo en panel no.

Para ampliar en el futuro, revisar endpoints en [05-endpoints-api.md](05-endpoints-api.md) y controllers en `backend/.../controller/`.

---

## Archivos de configuración clave

| Archivo | Función |
|---------|---------|
| `.env.local` | `VITE_USAR_API=true|false` — alterna API real vs demo |
| `backend/.../application.properties` | JDBC, usuario SQL, estrategia de nombres JPA |
| `public/analytics/resumen.json` | Datos de gráficas del dashboard |

---

## Para la sustentación oral

1. **Contexto y arquitectura:** `01-arquitectura-general.md` (5–10 min).
2. **Demo en vivo:** `database/GUIA_PRUEBAS_MVP.md` (login → reporte → ver en SSMS).
3. **Módulo por módulo:** `06-modulos-explicados.md` (problema → pantalla → endpoint → tabla).
4. **Limitaciones honestas:** sección “Conectado vs mock” arriba + analítica simulada.

---

*Proyecto académico — MVP funcional cerrado. No hace falta un solo archivo gigante con todo el código; esta guía enlaza la documentación que ya existe.*
