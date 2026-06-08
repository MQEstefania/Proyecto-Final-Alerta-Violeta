# Alerta Violeta

Plataforma web académica para apoyar a mujeres víctimas de violencia basada en género (VBG).  
**CESDE Medellín** · Tercer nivel · Desarrollo de Software

## Enfoque

Feminista, social, educativo y preventivo.

## Stack

| Capa | Tecnología |
|------|------------|
| Frontend | React, Vite, TailwindCSS, React Router, Axios, Recharts |
| Backend | Spring Boot 3, JPA, JWT, SQL Server |
| Analítica | Python, Pandas, NumPy, Matplotlib |

## Estructura

```text
docs/          → Arquitectura, wireframes, ER, endpoints
database/      → Scripts SQL Server
backend/       → API REST Spring Boot
analytics/     → Gráficas y JSON para dashboard
src/           → Frontend React
public/        → Assets + analytics/resumen.json
```

## Inicio rápido

### 1. Base de datos

Ejecutar en SQL Server Management Studio:

1. `database/01_esquema_base.sql`
2. `database/02_datos_ejemplo.sql`
3. `database/03_vistas_consultas.sql`

### 2. Backend

Editar `backend/alerta-violeta-api/src/main/resources/application.properties` (usuario y contraseña SQL).

```bash
cd backend/alerta-violeta-api
mvn spring-boot:run
```

API: `http://localhost:8080/api`

### 3. Frontend

```bash
npm install
npm run dev
```

App: `http://localhost:5173`

### 4. Analítica Python

```bash
cd analytics
pip install -r requirements.txt
python generar_graficas.py
```

Regenera `public/analytics/resumen.json` y las imágenes en `analytics/output/`.

## Credenciales de prueba (datos ejemplo)

| Rol | Email | Contraseña |
|-----|-------|------------|
| Admin | admin@alertavioleta.edu | Alerta123 |
| Usuaria | maria@gmail.com | Alerta123 |
| Profesional | psicologa@alerta.com | Alerta123 |

> Las contraseñas deben coincidir con el hash BCrypt en BD. Regenerar desde Spring si es necesario.

## Documentación

**Empieza aquí:** [Guía de lectura — mapa de toda la documentación](docs/00-GUIA-DE-LECTURA.md) (arquitectura, pruebas MVP, SQL, backend, qué es API vs mock).

- [Arquitectura](docs/01-arquitectura-general.md)
- [Wireframes](docs/02-wireframes.md)
- [Estructura de carpetas](docs/03-estructura-carpetas.md)
- [Modelo de datos](docs/04-modelo-datos.md)
- [Endpoints API](docs/05-endpoints-api.md)
- [Módulos explicados](docs/06-modulos-explicados.md) — ideal para sustentación
- [Pruebas MVP (login, registro, reportes)](database/GUIA_PRUEBAS_MVP.md)
- [Instalación SQL Server](database/LEEME_INSTALACION.md)
- [Iniciar backend](backend/alerta-violeta-api/INICIAR_BACKEND.md)

## Fase 2 (implementada)

- CRUD REST: reportes, emergencias, citas, zonas, recursos, contactos, usuarias, profesionales
- Login multi-rol: USUARIA, PROFESIONAL, ADMINISTRADOR
- Sidebar dashboard + páginas: Nosotras, Servicios, Contacto, Zonas, Citas
- Botón de emergencia conectado a `POST /api/emergencias`
- Servicios React con Axios (respaldo mock si `VITE_USAR_API=false`)

## Estado MVP (cerrado)

Funcional con API + SQL Server: login, registro, reportes, emergencia, perfil, contactos, citas, zonas, recursos, panel admin parcial.  
Pendiente opcional: solicitudes profesionales en backend, analítica desde SQL real, CRUD completo de profesionales en admin.  
Detalle: [docs/00-GUIA-DE-LECTURA.md](docs/00-GUIA-DE-LECTURA.md).

---

*Proyecto académico — código comentado y variables en español para sustentación.*
