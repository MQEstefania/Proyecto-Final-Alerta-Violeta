# Alerta Violeta — Estructura de Carpetas del Monorepo

```text
appcursor/                          # Raíz del proyecto (monorepo académico)
│
├── docs/                           # Documentación de sustentación
│   ├── 01-arquitectura-general.md
│   ├── 02-wireframes.md
│   ├── 03-estructura-carpetas.md   # Este archivo
│   ├── 04-modelo-datos.md
│   ├── 05-endpoints-api.md
│   └── 06-modulos-explicados.md
│
├── database/                       # Scripts SQL Server
│   ├── 01_esquema_base.sql         # Esquema del usuario + extensiones
│   ├── 02_datos_ejemplo.sql        # INSERTs de prueba
│   └── 03_vistas_consultas.sql     # Vistas útiles para reportes
│
├── backend/                        # API Spring Boot
│   └── alerta-violeta-api/
│       ├── pom.xml
│       └── src/main/java/com/cesde/alertavioleta/
│           ├── AlertaVioletaApplication.java
│           ├── config/             # Security, CORS, JWT
│           ├── controller/         # REST controllers
│           ├── service/            # Lógica de negocio
│           ├── repository/         # Spring Data JPA
│           ├── model/              # Entidades JPA (@Entity)
│           ├── dto/                # Request/Response
│           └── exception/          # Manejo global de errores
│       └── src/main/resources/
│           └── application.properties
│
├── analytics/                      # Módulo Python (offline)
│   ├── requirements.txt
│   ├── generar_graficas.py         # Pipeline completo
│   ├── datos/                      # CSV simulados o exportados
│   └── output/                     # PNG + resumen.json
│
├── public/                         # Assets estáticos Vite
│   └── analytics/                  # Copia de output para el dashboard
│       └── resumen.json
│
├── src/                            # Frontend React (Vite)
│   ├── main.jsx
│   ├── App.jsx
│   ├── assets/
│   ├── components/
│   │   ├── Layout/
│   │   │   ├── MainLayout.jsx
│   │   │   ├── DashboardLayout.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   └── Navbar.jsx
│   │   ├── ui/
│   │   │   ├── Button.jsx
│   │   │   ├── Card.jsx
│   │   │   ├── Loader.jsx
│   │   │   ├── Toast.jsx
│   │   │   └── Modal.jsx
│   │   ├── charts/
│   │   │   └── GraficasDashboard.jsx
│   │   └── emergencia/
│   │       └── BotonEmergencia.jsx
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── hooks/
│   │   └── useToast.js
│   ├── pages/
│   │   ├── Home/
│   │   ├── Nosotras/
│   │   ├── Servicios/
│   │   ├── Contacto/
│   │   ├── Login/
│   │   ├── Register/
│   │   ├── Dashboard/
│   │   ├── Emergencia/
│   │   ├── Reportes/
│   │   ├── Citas/
│   │   ├── ZonasSeguras/
│   │   ├── ZonasInseguras/
│   │   ├── Recursos/
│   │   ├── Perfil/
│   │   ├── Profesional/
│   │   └── Admin/
│   ├── routes/
│   │   ├── AppRouter.jsx
│   │   ├── PrivateRoute.jsx
│   │   └── AdminRoute.jsx
│   ├── services/
│   │   ├── apiClient.js            # Instancia Axios + interceptores
│   │   ├── authService.js
│   │   ├── reporteService.js
│   │   ├── citaService.js
│   │   └── ...
│   ├── utils/
│   │   ├── constants.js
│   │   └── validators.js
│   └── styles/
│       └── globals.css             # Tailwind + variables violeta
│
├── front/                          # Legacy HTML/JS (referencia, opcional)
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

---

## Responsabilidad por carpeta

| Carpeta | Responsabilidad |
|---------|-----------------|
| `docs/` | Arquitectura, wireframes, ER, guía de módulos para la sustentación |
| `database/` | Creación de BD, datos semilla, vistas SQL |
| `backend/.../controller` | Exponer endpoints REST, validar entrada |
| `backend/.../service` | Reglas de negocio, transacciones, autorización |
| `backend/.../repository` | Acceso a datos con JPA |
| `backend/.../model` | Mapeo tablas ↔ entidades |
| `backend/.../dto` | Objetos de transferencia (sin exponer entidades) |
| `backend/.../config` | JWT, CORS, BCrypt, filtros de seguridad |
| `analytics/` | Procesamiento y gráficas para el dashboard |
| `src/pages/` | Una página por módulo funcional |
| `src/services/` | Llamadas HTTP centralizadas |
| `src/components/ui/` | Componentes reutilizables de interfaz |

---

## Convenciones de nombres

- **Variables y funciones en frontend:** español (`obtenerReportes`, `idUsuaria`)
- **Paquetes Java:** inglés estándar (`controller`, `service`)
- **Tablas BD:** sufijo `AVF` como en el script del curso
- **Endpoints:** plural en español o inglés consistente: `/api/usuarias`, `/api/reportes`
