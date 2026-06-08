# Alerta Violeta — Arquitectura General del Sistema

**Proyecto académico** · CESDE Medellín · Desarrollo de Software (tercer nivel)  
**Enfoque:** feminista, social, educativo y preventivo · Apoyo a mujeres víctimas de VBG

---

## 1. Visión del sistema

**Alerta Violeta** es una plataforma web responsiva que centraliza:

- Registro y autenticación de **usuarias**, **profesionales** y **administradores**
- **Reportes** y **botón de emergencia** (simulación de alerta + persistencia en BD)
- **Citas** con profesionales de apoyo psicológico, social y legal
- **Zonas seguras** e **inseguras** (tarjetas, tablas y estadísticas — sin mapas en esta fase)
- **Recursos** de apoyo y material educativo
- **Dashboard analítico** con gráficas generadas por un módulo Python

---

## 2. Arquitectura de alto nivel (3 capas + analítica)

```text
┌─────────────────────────────────────────────────────────────────────────┐
│                         CAPA DE PRESENTACIÓN                             │
│  React 18 + Vite + TailwindCSS + React Router + Axios + Recharts         │
│  Roles: USUARIA | PROFESIONAL | ADMINISTRADOR                            │
│  JWT en localStorage · Rutas protegidas · Toast · Loaders · Formularios  │
└───────────────────────────────┬─────────────────────────────────────────┘
                                │ HTTP/JSON  (REST)
                                ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                         CAPA DE APLICACIÓN                               │
│  Spring Boot 3 · API REST · Seguridad JWT · Validaciones                 │
│  controller → service → repository → model (JPA/Hibernate)             │
│  DTOs para entrada/salida · Sin Lombok                                   │
└───────────────────────────────┬─────────────────────────────────────────┘
                                │ JDBC / JPA
                                ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                         CAPA DE DATOS                                    │
│  Microsoft SQL Server · Base: Alerta_Violeta_Final                       │
│  Tablas con sufijo AVF (UsuariaAVF, ReporteAVF, CitaAVF, …)              │
└───────────────────────────────┬─────────────────────────────────────────┘
                                │ export CSV / JSON estático
                                ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                    MÓDULO DE ANALÍTICA (offline)                         │
│  Python · Pandas · NumPy · Matplotlib                                    │
│  Simulación · Limpieza · Transformación · 5+ gráficas PNG/JSON           │
│  Integración al dashboard vía archivos en /public/analytics              │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 3. Principios de diseño

| Principio | Aplicación |
|-----------|------------|
| **Separación de responsabilidades** | Frontend solo UI y consumo API; lógica de negocio en Spring `service` |
| **API-first** | Contratos REST documentados; el frontend no accede directamente a SQL |
| **Seguridad por roles** | JWT con claim `rol`; `@PreAuthorize` o filtros por ruta en backend |
| **Código legible académico** | Sin Lombok, comentarios en español, complejidad intermedia |
| **Accesibilidad** | Contraste, labels, `aria-*`, modo alto contraste opcional |
| **Enfoque feminista** | Lenguaje inclusivo, botón de emergencia visible, datos sensibles protegidos |

---

## 4. Flujos principales

### 4.1 Autenticación (JWT simple)

```text
Usuario → POST /api/auth/login { email, password, tipoUsuario }
       ← { token, rol, id, nombre }
Frontend guarda token → Header: Authorization: Bearer <token>
Rutas privadas validan token y rol antes de renderizar vistas
```

### 4.2 Botón de emergencia (usuaria)

```text
Usuaria pulsa "Emergencia" → confirmación modal
→ POST /api/emergencias (id_usuaria, ubicacion opcional)
→ Backend: INSERT ReporteAVF (nivel Critica, es_emergencia=1) + estado Pendiente
→ Frontend: toast + pantalla de alerta visual + historial actualizado
(Simulación SMS: mensaje en UI, sin API externa)
```

### 4.3 Agendar cita

```text
Usuaria elige profesional, fecha, hora, modalidad, motivo
→ POST /api/citas → validación disponibilidad en service
→ Profesional/Admin pueden confirmar, cancelar o finalizar
```

### 4.4 Analítica

```text
Script Python lee/exporta datos (simulados o desde CSV exportado de BD)
→ genera 5 gráficas + resumen JSON en analytics/output/
→ Frontend Dashboard carga /analytics/resumen.json y muestra Recharts
```

---

## 5. Stack tecnológico obligatorio

| Capa | Tecnologías |
|------|-------------|
| Frontend | React, TailwindCSS, React Router DOM, Axios, Recharts |
| Backend | Java Spring Boot, Spring Data JPA, Hibernate, REST, JWT |
| BD | SQL Server |
| Analítica | Python, Pandas, NumPy, Matplotlib |

---

## 6. Despliegue local (desarrollo)

| Servicio | Puerto sugerido | Notas |
|----------|-----------------|-------|
| SQL Server | 1433 | Base `Alerta_Violeta_Final` |
| Spring Boot API | 8080 | `application.properties` con JDBC |
| Vite (React) | 5173 | Proxy `/api` → `localhost:8080` |
| Python analytics | — | Ejecución manual: `python analytics/generar_graficas.py` |

---

## 7. Seguridad

- Contraseñas hasheadas con **BCrypt** en backend (nunca texto plano en BD)
- CORS configurado solo para origen del frontend en desarrollo
- Validación `@Valid` en DTOs + mensajes de error estructurados
- Rutas admin solo con rol `ADMINISTRADOR`
- Datos de reportes/emergencias: acceso restringido por usuaria o admin

---

## 8. Módulos funcionales (mapa)

```text
Públicos:     Inicio | Nosotras | Servicios | Contacto | Login | Registro
Usuaria:      Perfil | Emergencia | Reportes | Citas | Zonas | Recursos educativos
Profesional:  Citas | Disponibilidad | Reportes de atención
Administrador: CRUD completo + Dashboard analítico global
```

---

## 9. Evolución del repositorio actual

El proyecto ya contiene un **frontend React con mocks y Bootstrap**. La arquitectura objetivo:

1. Migrar estilos a **TailwindCSS** manteniendo paleta violeta
2. Conectar **Axios** al backend Spring (reemplazo gradual de mocks)
3. Añadir carpetas `backend/`, `analytics/`, `database/`, `docs/`
4. Mantener `front/` legacy solo como referencia histórica (opcional)

---

## 10. Entregables académicos sugeridos

1. Documento de arquitectura (este archivo)
2. Wireframes (`02-wireframes.md`)
3. Modelo ER y scripts SQL (`04-modelo-datos.md`, `database/`)
4. Manual de endpoints (`05-endpoints-api.md`)
5. Demo en vivo: registro → emergencia → cita → dashboard admin
6. Notebook o script Python con capturas de gráficas generadas

---

*Alerta Violeta — Construido con enfoque de cuidado, prevención y acompañamiento.*
