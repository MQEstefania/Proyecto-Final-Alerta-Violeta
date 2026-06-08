# Alerta Violeta — Endpoints REST (API)

**Base URL:** `http://localhost:8080/api`  
**Autenticación:** Header `Authorization: Bearer <token_jwt>`

---

## Autenticación

| Método | Ruta | Rol | Descripción |
|--------|------|-----|-------------|
| POST | `/auth/registro` | Público | Registro usuaria |
| POST | `/auth/login` | Público | Login (body: email, password, tipoUsuario) |
| GET | `/auth/perfil` | Autenticado | Perfil según token |

---

## Usuarias

| Método | Ruta | Rol | Descripción |
|--------|------|-----|-------------|
| GET | `/usuarias` | Admin | Listar todas |
| GET | `/usuarias/{id}` | Admin / propia | Detalle |
| PUT | `/usuarias/{id}` | Admin / propia | Actualizar perfil |
| DELETE | `/usuarias/{id}` | Admin | Eliminar |

---

## Profesionales

| Método | Ruta | Rol | Descripción |
|--------|------|-----|-------------|
| GET | `/profesionales` | Usuaria, Admin | Listar (filtro especialidad) |
| POST | `/profesionales` | Admin | Crear |
| PUT | `/profesionales/{id}` | Admin, Profesional | Editar |
| DELETE | `/profesionales/{id}` | Admin | Eliminar |
| PATCH | `/profesionales/{id}/disponibilidad` | Profesional | Actualizar horario |

---

## Reportes

| Método | Ruta | Rol | Descripción |
|--------|------|-----|-------------|
| GET | `/reportes` | Admin | Todos los reportes |
| GET | `/reportes/mis-reportes` | Usuaria | Historial propio |
| GET | `/reportes/{id}` | Admin, dueña | Detalle |
| POST | `/reportes` | Usuaria | Crear reporte |
| PUT | `/reportes/{id}` | Admin | Actualizar estado |
| DELETE | `/reportes/{id}` | Admin | Eliminar |

---

## Emergencias (botón de pánico)

| Método | Ruta | Rol | Descripción |
|--------|------|-----|-------------|
| POST | `/emergencias` | Usuaria | Crea reporte con `es_emergencia=true`, urgencia Crítica |
| GET | `/emergencias/mis-emergencias` | Usuaria | Historial de alertas |
| PATCH | `/emergencias/{id}/estado` | Admin | Cambiar estado |

---

## Citas

| Método | Ruta | Rol | Descripción |
|--------|------|-----|-------------|
| GET | `/citas` | Admin | Todas |
| GET | `/citas/mis-citas` | Usuaria | Citas de la usuaria |
| GET | `/citas/profesional` | Profesional | Citas asignadas |
| POST | `/citas` | Usuaria | Agendar |
| PUT | `/citas/{id}` | Usuaria, Profesional, Admin | Editar |
| PATCH | `/citas/{id}/cancelar` | Usuaria, Profesional | Cancelar |
| DELETE | `/citas/{id}` | Admin | Eliminar |

---

## Zonas seguras

| Método | Ruta | Rol | Descripción |
|--------|------|-----|-------------|
| GET | `/zonas-seguras` | Todos autenticados | Listar |
| POST | `/zonas-seguras` | Admin | Crear |
| PUT | `/zonas-seguras/{id}` | Admin | Editar |
| DELETE | `/zonas-seguras/{id}` | Admin | Eliminar |

---

## Zonas inseguras

| Método | Ruta | Rol | Descripción |
|--------|------|-----|-------------|
| GET | `/zonas-inseguras` | Autenticado | Listar + estadísticas |
| POST | `/zonas-inseguras` | Admin | Crear |
| PUT | `/zonas-inseguras/{id}` | Admin | Editar |
| DELETE | `/zonas-inseguras/{id}` | Admin | Eliminar |

---

## Recursos / Servicios

| Método | Ruta | Rol | Descripción |
|--------|------|-----|-------------|
| GET | `/recursos` | Público o autenticado | Listar por `tipo_recurso` |
| POST | `/recursos` | Admin | Crear |
| PUT | `/recursos/{id}` | Admin | Editar |
| DELETE | `/recursos/{id}` | Admin | Eliminar |

---

## Contactos de emergencia

| Método | Ruta | Rol | Descripción |
|--------|------|-----|-------------|
| GET | `/contactos` | Usuaria | Mis contactos |
| POST | `/contactos` | Usuaria | Agregar |
| PUT | `/contactos/{id}` | Usuaria | Editar |
| DELETE | `/contactos/{id}` | Usuaria | Eliminar |

---

## Administradores

| Método | Ruta | Rol | Descripción |
|--------|------|-----|-------------|
| GET | `/administradores` | Admin | Listar |
| POST | `/administradores` | Admin | Crear |

---

## Analítica (integración dashboard)

| Método | Ruta | Rol | Descripción |
|--------|------|-----|-------------|
| GET | `/analitica/resumen` | Admin | KPIs agregados desde BD |
| GET | `/analitica/reportes-por-tipo` | Admin | JSON para gráficas |

*Alternativa académica:* el frontend consume `/public/analytics/resumen.json` generado por Python.

---

## Códigos de respuesta

| Código | Uso |
|--------|-----|
| 200 | OK |
| 201 | Creado |
| 400 | Validación fallida |
| 401 | No autenticado |
| 403 | Rol no autorizado |
| 404 | No encontrado |
| 500 | Error interno |

---

## Ejemplo de cuerpo — Login

```json
{
  "email": "maria@gmail.com",
  "password": "MiClave123",
  "tipoUsuario": "USUARIA"
}
```

## Ejemplo de respuesta — Login

```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "rol": "USUARIA",
  "id": 1,
  "nombre": "María López"
}
```
