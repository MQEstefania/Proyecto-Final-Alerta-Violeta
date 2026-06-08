# Alerta Violeta — Modelo Entidad-Relación

Base de datos: **`Alerta_Violeta_Final`** · Motor: **SQL Server**

El esquema base fue definido en clase; este documento lo **documenta**, **complementa** extensiones mínimas para cumplir requisitos del proyecto y muestra el diagrama ER.

---

## 1. Diagrama ER (Mermaid)

```mermaid
erDiagram
    UsuariaAVF ||--o{ ReporteAVF : registra
    UsuariaAVF ||--o{ CitaAVF : agenda
    UsuariaAVF ||--o{ ContactoEmergenciaAVF : tiene
    ProfesionalAVF ||--o{ CitaAVF : atiende
    AdministradorAVF ||..o{ ReporteAVF : gestiona

    UsuariaAVF {
        int id_usuariaAVF PK
        varchar nombre
        varchar email UK
        varchar telefono
        varchar ciudad
        date fecha_nacimiento
        varchar password
        datetime fecha_registro
    }

    AdministradorAVF {
        int id_adminAVF PK
        varchar nombre
        varchar email UK
        varchar password
        datetime fecha_creacion
    }

    ProfesionalAVF {
        int id_profesionalAVF PK
        varchar nombre_completo
        varchar profesion
        varchar email UK
        varchar telefono
        varchar especialidad
        varchar disponibilidad
        varchar password
        datetime fecha_registro
    }

    ReporteAVF {
        int id_reporteAVF PK
        int id_usuariaAVF FK
        varchar tipo_violencia
        varchar nivel_urgencia
        varchar estado
        bit es_emergencia
        datetime fecha_reporte
    }

    CitaAVF {
        int id_citaAVF PK
        int id_usuariaAVF FK
        int id_profesionalAVF FK
        varchar modalidad
        varchar estado
        date fecha
        time hora
    }

    ZonaSeguraAVF {
        int id_zonaSeguraAVF PK
        varchar nombre_lugar
        varchar direccion
        varchar ciudad
    }

    ZonaInseguraAVF {
        int id_zonaInseguraAVF PK
        varchar nombre_zona
        varchar comuna
        varchar ciudad
        int nivel_riesgo
        int total_reportes
    }

    ContactoEmergenciaAVF {
        int id_contactoAVF PK
        int id_usuariaAVF FK
        varchar nombre_completo
        varchar telefono
    }

    RecursoApoyoAVF {
        int id_recursoAVF PK
        varchar nombre
        varchar tipo_recurso
        varchar enlace
    }
```

---

## 2. Tablas del esquema original (resumen)

| Tabla | Descripción |
|-------|-------------|
| **UsuariaAVF** | Personas usuarias de la plataforma |
| **AdministradorAVF** | Personal administrativo con CRUD global |
| **ProfesionalAVF** | Psicólogas, trabajadoras sociales, abogadas, etc. |
| **ReporteAVF** | Denuncias y reportes de incidentes VBG |
| **CitaAVF** | Citas entre usuaria y profesional |
| **ZonaSeguraAVF** | Lugares y organizaciones de apoyo |
| **ContactoEmergenciaAVF** | Contactos de confianza de cada usuaria |
| **RecursoApoyoAVF** | Servicios, enlaces y material (psicológico, social, legal, educativo) |

---

## 3. Extensiones recomendadas (script `01_esquema_base.sql`)

Para cubrir requisitos del enunciado sin romper lo ya creado en SQL Server:

| Extensión | Motivo |
|-----------|--------|
| **`ZonaInseguraAVF`** | Módulo de zonas inseguras y gráfica analítica #4 |
| **`password` en `ProfesionalAVF`** | Login del rol profesional con JWT |
| **`es_emergencia` BIT en `ReporteAVF`** | Diferenciar botón de pánico vs. reporte detallado |
| **`tipo_recurso` CHECK** | Valores: `Psicologico`, `Social`, `Legal`, `Educativo` |

---

## 4. Cardinalidades

- Una **usuaria** tiene muchos **reportes**, **citas** y **contactos de emergencia**
- Un **profesional** tiene muchas **citas**
- **Reportes** y **citas** se eliminan en cascada si se elimina la usuaria (según FK del script)
- **Administrador** no tiene FK directa: gestiona todas las tablas vía aplicación

---

## 5. Diccionario de datos — campos críticos

### ReporteAVF.tipo_violencia
`Fisica` | `Psicologica` | `Sexual` | `Economica` | `Acoso` | `Otra`

### ReporteAVF.nivel_urgencia
`Baja` | `Media` | `Alta` | `Critica` (emergencias usan **Critica**)

### ReporteAVF.estado
`Pendiente` | `Atendida` | `Cerrado`

### CitaAVF.modalidad
`Virtual` | `Presencial`

### CitaAVF.estado
`Pendiente` | `Confirmada` | `Cancelada` | `Finalizada`

---

## 6. Datos semilla (organizaciones — zonas seguras)

Incluidos en `02_datos_ejemplo.sql`:

- Fiscalía General de la Nación  
- Línea 123 Mujer  
- Ruta Pacífica de las Mujeres  
- Corporación Mujeres que Crean  
- Centros de apoyo psicosocial y legal (ejemplos en Medellín)

---

## 7. Relación con el backend JPA

Cada tabla `*AVF` tendrá una entidad en `backend/.../model/`:

- `@Table(name = "UsuariaAVF")`
- Nombres de columna con `@Column(name = "id_usuariaAVF")` si difieren del camelCase Java

---

## 8. Relación con analítica Python

El script Python puede:

1. Leer CSV exportados desde vistas SQL, o  
2. Simular datasets con la misma estructura de columnas  

Columnas clave para las 5 gráficas:

| Gráfica | Campos |
|---------|--------|
| Tipos de violencia | `tipo_violencia` |
| Edades usuarias | `fecha_nacimiento` → edad calculada |
| Horarios emergencias | `fecha_reporte`, `es_emergencia` |
| Zonas inseguras | `nombre_zona`, `total_reportes` |
| Citas/profesionales | `id_profesionalAVF`, `estado` |

---

*Modelo alineado al script SQL del curso y extensiones documentadas en `/database/`.*
