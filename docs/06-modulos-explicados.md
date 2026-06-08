# Alerta Violeta — Explicación de Módulos

Guía para sustentación oral del proyecto académico.

---

## Módulo: Inicio

**Propósito:** Presentar la plataforma, valores feministas y accesos rápidos.  
**Usuario:** Público general.  
**Componentes:** Hero con degradado violeta, tarjetas de beneficios, CTA a registro y servicios, botón flotante de emergencia (redirige a login si no hay sesión).

---

## Módulo: Nosotras

**Propósito:** Contexto social, misión, visión y enfoque de género.  
**Contenido:** Texto institucional, imágenes o íconos, enlaces a recursos externos oficiales (123 Mujer, etc.).

---

## Módulo: Servicios

**Propósito:** Centralizar rutas de apoyo.  
**Subrutas (tarjetas):**

1. Atención psicológica → filtro `tipo_recurso = Psicologico` + listado de profesionales  
2. Atención social → `Social`  
3. Atención legal → `Legal`  
4. Material educativo → `Educativo` + enlaces en `RecursoApoyoAVF`

---

## Módulo: Reporte de emergencia

**Propósito:** Botón de pánico y registro inmediato.  
**Flujo:** Confirmación → POST emergencia → alerta visual → actualización de historial.  
**BD:** `ReporteAVF` con `es_emergencia = 1`, `nivel_urgencia = Critica`.  
**Nota académica:** El SMS es **simulado** en interfaz; no se usan APIs externas.

---

## Módulo: Reportes (formulario detallado)

**Propósito:** Denuncia estructurada con tipo de violencia, descripción, ubicación y urgencia.  
**Usuaria:** Crear y ver historial.  
**Admin:** CRUD completo y cambio de estado (`Pendiente` → `Atendida` → `Cerrado`).

---

## Módulo: Dashboard

**Propósito:** Vista analítica con KPIs y gráficas Recharts.  
**Fuentes:** API Spring + archivo JSON de Python (`public/analytics/resumen.json`).  
**Gráficas:** 5 mínimo (tipos violencia, edades, horarios, zonas inseguras, citas por profesional).

---

## Módulo: Zonas seguras

**Propósito:** Mostrar organizaciones de apoyo sin mapa.  
**UI:** Tarjetas, tabla filtrable por ciudad, mini estadísticas.  
**Datos:** Tabla `ZonaSeguraAVF` + datos semilla (Fiscalía, 123 Mujer, etc.).

---

## Módulo: Zonas inseguras

**Propósito:** Visualizar concentración de riesgo por comuna/zona.  
**UI:** Ranking, barras, tabla; CRUD solo administrador.  
**Datos:** Tabla `ZonaInseguraAVF` (extensión del esquema).

---

## Módulo: Citas

**Propósito:** Agendar, cancelar y consultar citas con profesionales.  
**Estados:** Pendiente, Confirmada, Cancelada, Finalizada.  
**Roles:** Usuaria agenda; profesional confirma/atención; admin gestiona todo.

---

## Módulo: Contacto

**Propósito:** Formulario de contacto institucional (puede persistir en tabla futura o enviar solo mensaje simulado).  
**Incluye:** Datos de la institución educativa y horarios de atención.

---

## Módulo: Login y Registro

**Propósito:** Autenticación JWT y alta de usuarias.  
**Validaciones:** Email único, contraseña mínima, campos obligatorios.  
**Registro:** Solo usuarias en flujo público; profesionales y admins los crea el administrador.

---

## Módulo: Perfil (usuaria)

**Propósito:** CRUD básico del perfil propio (nombre, teléfono, ciudad; no email sin verificación admin).

---

## Módulo: Administración

**Propósito:** Panel con pestañas CRUD para todas las entidades del sistema.  
**Seguridad:** Ruta protegida `AdminRoute` + rol en token.

---

## Módulo: Profesional

**Propósito:** Gestión de disponibilidad, citas del día, reportes de atención post-cita.  
**Acceso:** Login con `tipoUsuario = PROFESIONAL`.

---

## Módulo: Analítica Python

**Propósito:** Demostrar competencias de ciencia de datos aplicada al contexto social.  
**Pasos:** simular → limpiar → describir → filtrar → transformar → graficar → exportar JSON.  
**Integración:** Copiar `analytics/output/resumen.json` a `public/analytics/`.

---

*Cada módulo debe explicarse en la sustentación con: problema que resuelve, pantalla, endpoint y tabla involucrada.*
