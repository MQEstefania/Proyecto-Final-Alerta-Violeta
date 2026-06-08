# Guía de pruebas MVP — Login, Registro y Reportes

Para estudiantes (nivel 3). Objetivo: confirmar que los datos van a **SQL Server**, no al navegador.

---

## Antes de empezar (cada sesión)

1. **SQL Server (MSSQLSERVER)** → En ejecución.
2. **IntelliJ** → `AlertaVioletaApplication` → consola: `Started AlertaVioletaApplication`.
3. **Terminal** → `npm run dev` en la carpeta del frontend.
4. **`.env.local`** → `VITE_USAR_API=true` y reiniciar `npm run dev` si lo cambiaste.
5. En el dashboard, arriba debe verse: **Backend conectado** (verde).  
   Si dice **Modo demo** o **Backend no disponible** → no estás probando SQL.

---

## Cómo saber si usas API o mock (F12)

1. En el navegador: **F12** → pestaña **Red** (Network).
2. Filtra por `8080` o `api`.
3. Debe aparecer: `http://localhost:8080/api/auth/login` (o registro, reportes).
4. Si **no** hay peticiones a `8080` y en consola dice "usando demo local" → es mock, no SQL.

---

## Prueba 1 — Login (usuaria María)

### En la web

1. Ir a http://localhost:5173/login
2. Rol: **Usuaria**
3. Email: `maria@gmail.com`
4. Contraseña: `Alerta123`
5. Entrar al dashboard.

### En Red (F12)

- `POST .../api/auth/login` → estado **200**.

### En SSMS

Ejecutar `VERIFICAR_MVP.sql` (consulta 1) o:

```sql
USE Alerta_Violeta_Final;
SELECT id_usuariaAVF, nombre, email FROM UsuariaAVF WHERE email = 'maria@gmail.com';
```

Debe existir al menos una fila.

---

## Prueba 2 — Registro (usuaria nueva)

### En la web

1. Cerrar sesión.
2. Ir a **Registro**.
3. Usar un email **único**, por ejemplo:  
   `prueba.mvp.2026@correo.com`
4. Completar todos los campos y contraseña: `Alerta123`.
5. Debe entrar al dashboard sin error.

### En Red (F12)

- `POST .../api/auth/registro` → **201** o **200**.

### En SSMS

```sql
SELECT id_usuariaAVF, nombre, email, fecha_registro
FROM UsuariaAVF
WHERE email = 'prueba.mvp.2026@correo.com';
```

Debe aparecer **1 fila nueva** (la que acabas de crear).

### Prueba extra

1. Cerrar sesión.
2. Login con el email que registraste y `Alerta123`.
3. Si entra → registro y login guardados en SQL.

---

## Prueba 3 — Reportes (guardar en base)

### En la web

1. Login como **maria@gmail.com** / `Alerta123`.
2. Menú → **Reportes**.
3. Crear un reporte con descripción única, por ejemplo:  
   `PRUEBA MVP 24 MAYO 2026 - CESDE`
4. Debe mostrarse en el historial y un mensaje de éxito.

### En Red (F12)

- `POST .../api/reportes` → **200**.
- `GET .../api/reportes/mis-reportes` → lista con tu reporte.

### En SSMS

```sql
SELECT TOP 10 id_reporteAVF, id_usuariaAVF, descripcion, ciudad, estado, fecha_registro
FROM ReporteAVF
ORDER BY id_reporteAVF DESC;
```

Debe verse tu texto `PRUEBA MVP 24 MAYO 2026` (o el que escribiste).

---

## Prueba 4 — Login administrador (opcional)

- Email: `admin@alertavioleta.edu`
- Contraseña: `Alerta123`
- Rol: **Administrador**

En SSMS:

```sql
SELECT * FROM AdministradorAVF WHERE email = 'admin@alertavioleta.edu';
```

---

## Errores frecuentes

| Síntoma | Causa | Qué hacer |
|---------|--------|-----------|
| "Credenciales incorrectas" con maria | Backend apagado o mock | Encender Spring; badge "Backend conectado" |
| Registro OK pero no hay fila en SQL | Modo demo | `VITE_USAR_API=true` y reiniciar npm |
| Reporte no aparece en SSMS | No guardó en API | Ver POST /api/reportes en F12 |
| Email ya registrado | Normal | Usar otro email en registro |

---

## Checklist final MVP

- [ ] Badge **Backend conectado**
- [ ] Login maria → 200 en Red
- [ ] Registro email nuevo → fila en `UsuariaAVF`
- [ ] Reporte nuevo → fila en `ReporteAVF`
- [ ] Consultas SSMS coinciden con lo hecho en la web

Cuando los 5 ítems estén marcados, Login + Registro + Reportes quedan validados en SQL Server.
