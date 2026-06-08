# Por qué la API no conecta (diagnóstico en tu PC)

## Causa real (ya verificada en tu equipo)

**SQL Server (MSSQLSERVER)** no arranca porque el **puerto 1433 ya está en uso** por la otra instancia (**SQLEXPRESS**).

Mensaje en el Visor de eventos:

> `Server TCP provider failed to listen on port 1433. Tcp port is already in use.`

Por eso:
- **SQLEXPRESS** está en ejecución y ocupa el 1433
- **MSSQLSERVER** queda **Detenido**
- El **Agent** falla con error 1068 (depende del motor que no está arriba)

`application.properties` usa `localhost` → instancia predeterminada **MSSQLSERVER**. Ese motor debe estar **En ejecución**.

**SQL Server Agent** no hace falta para la API.

---

## Paso 1 — Liberar el puerto 1433 y arrancar MSSQLSERVER

**Orden importante** (services.msc **como administrador**):

1. Clic derecho en **SQL Server (SQLEXPRESS)** → **Detener**
2. Espera 5 segundos
3. Clic derecho en **SQL Server (MSSQLSERVER)** → **Iniciar**
4. Debe quedar **En ejecución**

> SQLEXPRESS y MSSQLSERVER no pueden compartir el mismo puerto 1433. Para tu proyecto necesitas **MSSQLSERVER** (como en SSMS: `DESKTOP-B5HJQNR` sin `\SQLEXPRESS`).

### Si MSSQLSERVER inicia bien

- Abre SSMS → conectar a **DESKTOP-B5HJQNR**
- Expande **Bases de datos** → debe aparecer **Alerta_Violeta_Final**
- Sigue al **Paso 2**

### Si MSSQLSERVER sigue sin iniciar

Visor de eventos → Aplicación → error **MSSQLSERVER** → copia el mensaje.

Log:

```
C:\Program Files\Microsoft SQL Server\MSSQL16.MSSQLSERVER\MSSQL\Log\ERRORLOG
```

### Después de que todo funcione (opcional)

Para volver a usar SQLEXPRESS en otro proyecto, configúralo con **otro puerto** (no 1433) en **SQL Server Configuration Manager** → SQLEXPRESS → Protocolos → TCP/IP → Propiedades → IPAll.

---

## Paso 2 — Confirmar en SSMS qué instancia usas

1. Abre SSMS.
2. Conéctate a: **DESKTOP-B5HJQNR** (sin `\SQLEXPRESS`).
3. Abre y ejecuta: **`database/VERIFICAR_INSTANCIA.sql`**
4. En **Mensajes** mira la columna **instancia**:
   - **MSSQLSERVER** → configuración actual del backend es correcta.
   - **SQLEXPRESS** → la base está en Express; avisa para cambiar la URL del backend.

---

## Paso 3 — Usuario SQL para Java (una vez)

1. Servidor → Propiedades → **Seguridad** → **Modo SQL Server y Windows** → Aceptar.
2. Si cambiaste eso: reinicia **SQL Server (MSSQLSERVER)** (Paso 1).
3. Ejecuta en SSMS: **`database/CREAR_USUARIO_SQL_API.sql`**
4. Debe decir: `Login alerta_api creado` o `ya existe`.

Prueba manual en SSMS:

- **Conectar al servidor** → Autenticación **SQL Server**
- Login: `alerta_api` / Contraseña: `AlertaApi2026`
- Si conecta → Java también podrá.

---

## Paso 4 — Backend y frontend

1. IntelliJ → Run **AlertaVioletaApplication** → consola: `Started AlertaVioletaApplication`
2. Navegador: http://localhost:8080/api/health → JSON con success
3. Terminal: `npm run dev` (con `VITE_USAR_API=true` en `.env.local`)
4. Login: **maria@gmail.com** / **Alerta123**

---

## Mientras MSSQLSERVER no arranque (solo frontend)

En `.env.local`:

```
VITE_USAR_API=false
```

Reinicia `npm run dev`. La app funciona sin base de datos (datos en el navegador).

---

## Resumen

| Problema | Solución |
|----------|----------|
| Agent error 1068 | Ignorar Agent; iniciar **SQL Server (MSSQLSERVER)** |
| API no conecta | MSSQLSERVER debe estar **En ejecución** |
| DLL integratedSecurity | Ya no se usa; usuario `alerta_api` en properties |
| Login web | maria@gmail.com / Alerta123 (distinto de alerta_api) |
