# Error: «Connect timed out» puerto 1433

SSMS te conecta bien, pero **Spring Boot usa otra vía (TCP/IP puerto 1433)**. Si TCP está desactivado en SQL Server, SSMS sigue funcionando y el backend no.

## Solución recomendada (5 minutos)

### 1. Abrir «SQL Server Configuration Manager»
- Menú Inicio → busca **SQL Server Configuration Manager**
- Si no aparece: está en `C:\Windows\SysWOW64\SQLServerManager*.msc`

### 2. Activar TCP/IP
1. **SQL Server Network Configuration** → **Protocols for MSSQLSERVER**  
   (si solo tienes Express: **Protocols for SQLEXPRESS**)
2. Clic derecho en **TCP/IP** → **Enable** (Habilitar)
3. Doble clic en **TCP/IP** → pestaña **IP Addresses**
4. Baja hasta **IPAll** → **TCP Port** = `1433` (si está vacío)
5. **Aceptar**

### 3. Reiniciar SQL Server
1. En el mismo administrador: **SQL Server Services**
2. Clic derecho en **SQL Server (MSSQLSERVER)** o **SQL Server (SQLEXPRESS)** → **Restart**

### 4. Volver a ejecutar en IntelliJ
**Run** → `AlertaVioletaApplication`

Debe terminar con:
```text
Started AlertaVioletaApplication
```
sin `Application run failed`.

---

## Si usas SQL Server Express

En `application.properties` comenta la URL actual y descomenta:

```properties
spring.datasource.url=jdbc:sqlserver://localhost\\SQLEXPRESS;databaseName=Alerta_Violeta_Final;integratedSecurity=true;encrypt=false;trustServerCertificate=true;loginTimeout=15
```

En SSMS, al conectar, mira si el nombre del servidor es `DESKTOP-B5HJQNR\SQLEXPRESS` — si sí, usa Express en la URL.

---

## Comprobar que TCP responde

PowerShell:

```powershell
Test-NetConnection -ComputerName localhost -Port 1433
```

`TcpTestSucceeded : True` = listo para el backend.

---

## Mientras arreglas SQL (solo frontend)

En `.env.local`:

```env
VITE_USAR_API=false
```

Reinicia `npm run dev` y entra con **maria@gmail.com** / **Alerta123** (datos en el navegador).
