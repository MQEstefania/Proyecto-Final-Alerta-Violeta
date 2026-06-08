# El frontend dice «Backend no disponible»

Eso significa que **Spring Boot no está corriendo** en el puerto **8080**. El frontend (`npm run dev`) sí funciona; falta encender la API.

## Pasos en IntelliJ (obligatorio)

1. Abre el proyecto **`backend/alerta-violeta-api`** (no solo la carpeta `appcursor`).
2. Espera a que Maven/Gradle descargue dependencias (barra de progreso abajo).
3. Busca el archivo:
   ```
   src/main/java/com/cesde/alertavioleta/AlertaVioletaApplication.java
   ```
4. Clic derecho → **Run 'AlertaVioletaApplication'** (o el botón verde ▶).
5. En la consola **Run** debe aparecer al final:
   ```
   Tomcat started on port(s): 8080
   Started AlertaVioletaApplication
   ```
6. **Deja esa ventana abierta** — si la cierras, el backend se apaga.

## Comprobar en el navegador

Abre:

```
http://localhost:8080/api/health
```

Debe verse JSON con `"success": true`. Si no carga, el backend sigue apagado.

## Errores frecuentes al iniciar

| Mensaje | Qué hacer |
|---------|-----------|
| **Port 8080 already in use** | Ejecuta `liberar-puerto-8080.ps1` o cierra la otra instancia de la API |
| **Cannot open database** | Ejecuta `database/INSTALAR_BASE_DATOS.sql` en SSMS |
| **Login failed for user 'alerta_api'** | Ejecuta `database/CREAR_USUARIO_SQL_API.sql` y activa modo mixto en SQL Server (ver `SOLUCION_AUTENTICACION_SQL.md`) |
| **integratedSecurity** / DLL | El proyecto ya usa usuario SQL `alerta_api`. Si ves este error, quita `integratedSecurity=true` de `application.properties` |

## Orden correcto cada día

1. SQL Server encendido (servicio Windows).
2. **IntelliJ** → Run `AlertaVioletaApplication`.
3. **Terminal** → `cd c:\xampp\htdocs\appcursor` → `npm run dev`.
4. Navegador → `http://localhost:5173` → login **maria@gmail.com** / **Alerta123**.

## Sin IntelliJ (solo frontend demo)

En `.env.local` pon:

```
VITE_USAR_API=false
```

Reinicia `npm run dev`. La app usará datos en el navegador (sin SQL).
