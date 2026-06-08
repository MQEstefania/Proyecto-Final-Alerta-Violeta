# Ejecutar Alerta Violeta API (Spring Boot)

## Error: «Port 8080 was already in use»

Eso significa que **otra aplicación** (a menudo otra instancia de esta misma API que quedó abierta) ya usa el puerto 8080.

### Opción A — Liberar el puerto 8080 (recomendado)

En **PowerShell** o **CMD**:

```powershell
netstat -ano | findstr :8080
```

Verás una línea con un **PID** al final (ej. `12345`). Luego:

```powershell
taskkill /PID 12345 /F
```

Sustituye `12345` por el PID que te salga. Después vuelve a ejecutar `AlertaVioletaApplication` en IntelliJ.

### Opción B — Usar otro puerto (8081)

1. En IntelliJ: **Run → Edit Configurations → AlertaVioletaApplication**
2. En **Environment variables** o **VM options**, añade:
   ```
   -Dserver.port=8081
   ```
3. En el frontend, crea o edita `c:\xampp\htdocs\appcursor\.env.local`:
   ```
   VITE_USAR_API=true
   VITE_API_URL=http://localhost:8081/api
   ```
4. Reinicia `npm run dev`.

---

## Antes de arrancar

1. **SQL Server** en ejecución y base `Alerta_Violeta_Final` creada (`database/INSTALAR_BASE_DATOS.sql`).
2. **Conexión a la base** en `application.properties`:
   - Si en SSMS usas **Autenticación de Windows** (como `DESKTOP-B5HJQNR\USUARIO`): **no hace falta contraseña**. El proyecto ya está configurado con `integratedSecurity=true` y el servidor `DESKTOP-B5HJQNR`.
   - Solo si usas **Autenticación de SQL Server** con usuario `sa`, descomenta `username`/`password` y pon tu clave de `sa`.

## Arrancar desde IntelliJ

1. Abrir proyecto: `backend/alerta-violeta-api`
2. Run → **AlertaVioletaApplication**
3. Si arranca bien verás: `Tomcat started on port(s): 8080`

## Arrancar desde terminal (si tienes Maven)

```powershell
cd c:\xampp\htdocs\appcursor\backend\alerta-violeta-api
mvn spring-boot:run
```

## Probar que responde

Navegador o PowerShell:

```
http://localhost:8080/api/zonas-seguras
```

(Con JWT puede pedir login; sin auth algunos endpoints pueden devolver 401 — es normal.)

## Frontend

```powershell
cd c:\xampp\htdocs\appcursor
npm run dev
```

El proxy de Vite envía `/api` → `http://localhost:8080`.
