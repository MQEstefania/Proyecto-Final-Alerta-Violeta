# Error: autenticación integrada / DLL mssql-jdbc_auth

## Qué significa el error

```
Este controlador no está configurado para la autenticación integrada.
UnsatisfiedLinkError: No se pueden cargar los DLL mssql-jdbc_auth-12.4.2.x64
```

SSMS puede usar **Autenticación de Windows** sin problemas. El driver JDBC, en cambio, necesita una **DLL nativa** (`mssql-jdbc_auth-12.4.2.x64.dll`) en el `PATH` o en `java.library.path`. IntelliJ/Java no la encuentran → falla HikariPool y Spring no arranca.

**No es un error de instancia** (MSSQLSERVER vs SQLEXPRESS). El TCP ya responde; solo falla el modo `integratedSecurity=true`.

---

## Solución recomendada: usuario SQL (sin DLL)

### 1. Habilitar modo mixto en SQL Server (una vez)

1. SSMS → clic derecho en **DESKTOP-B5HJQNR** (tu servidor) → **Propiedades**.
2. **Seguridad** → **Modo de autenticación de SQL Server y Windows**.
3. **Aceptar** → reinicia el servicio **SQL Server (MSSQLSERVER)** en `services.msc`.

### 2. Crear el login de la API

En SSMS, abre y ejecuta:

```
database/CREAR_USUARIO_SQL_API.sql
```

Crea o repara el login `alerta_api` con contraseña `AlertaApi2026` en la base `Alerta_Violeta_Final`.

### 3. `application.properties` (ya configurado)

Debe tener **usuario y contraseña**, **sin** `integratedSecurity`:

```properties
spring.datasource.url=jdbc:sqlserver://localhost;databaseName=Alerta_Violeta_Final;encrypt=false;trustServerCertificate=true;loginTimeout=30
spring.datasource.username=alerta_api
spring.datasource.password=AlertaApi2026
```

Si tu instancia es **SQLEXPRESS**, cambia la URL a:

```properties
spring.datasource.url=jdbc:sqlserver://localhost\\SQLEXPRESS;databaseName=Alerta_Violeta_Final;encrypt=false;trustServerCertificate=true;loginTimeout=30
```

### 4. Volver a ejecutar en IntelliJ

Run → `AlertaVioletaApplication` → debe aparecer `Started AlertaVioletaApplication`.

Prueba: http://localhost:8080/api/health

---

## Alternativa: seguir con Windows Auth

Solo si insistes en `integratedSecurity=true`:

1. En IntelliJ: **Run → Edit Configurations → AlertaVioletaApplication → VM options**:

   ```
   -Djava.library.path=C:\xampp\htdocs\appcursor\backend\alerta-violeta-api\target\native-libs
   ```

2. Maven (desde IntelliJ: pestaña Maven → Lifecycle → **package** o botón Reload) copia la DLL con el plugin del `pom.xml`.

3. La DLL debe llamarse exactamente `mssql-jdbc_auth-12.4.2.x64.dll` dentro de `target/native-libs`.

4. Restaura en `application.properties` la URL con `integratedSecurity=true` y **quita** `username` / `password`.

---

## Login web (maria@gmail.com)

Eso es **otro** sistema: contraseña `Alerta123` en la tabla de usuarios de la app, no la del login SQL `alerta_api`.
