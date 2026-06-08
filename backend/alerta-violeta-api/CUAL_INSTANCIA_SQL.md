# ¿MSSQLSERVER o SQLEXPRESS? (dos protocolos TCP)

Tener **dos** entradas en el administrador es normal en Windows. No activas “los dos a la vez” para la app: usas **la misma instancia donde creaste la base** `Alerta_Violeta_Final`.

## Cómo saber cuál usas (30 segundos)

### En SSMS, al conectar mira el nombre del servidor:

| Lo que ves al conectar | Instancia | TCP en el administrador |
|------------------------|-----------|-------------------------|
| `DESKTOP-B5HJQNR` (solo eso) | **MSSQLSERVER** (por defecto) | Protocolos for **MSSQLSERVER** |
| `DESKTOP-B5HJQNR\SQLEXPRESS` | **SQLEXPRESS** | Protocolos for **SQLEXPRESS** |

**Tu caso anterior:** `DESKTOP-B5HJQNR` sin `\SQLEXPRESS` → usa **MSSQLSERVER**.

### Comprobar dónde está la base `Alerta_Violeta_Final`

En SSMS, en el panel izquierdo, busca la base bajo:

- `DESKTOP-B5HJQNR` → **Databases** → `Alerta_Violeta_Final`  ✅ usa Prueba 1 en `application.properties`
- O bajo `DESKTOP-B5HJQNR\SQLEXPRESS` → entonces usa Prueba 2

---

## Qué debes habilitar en TCP

Habilita TCP/IP en **la instancia que uses** (la de la tabla de arriba).

Si instalaste la base en la instancia por defecto:

1. **Protocolos for MSSQLSERVER** → TCP/IP → Habilitado → puerto **1433** en IPAll  
2. **Reiniciar** el servicio **SQL Server (MSSQLSERVER)**

Si la base está solo en Express:

1. **Protocolos for SQLEXPRESS** → TCP/IP → Habilitado  
2. **Reiniciar** **SQL Server (SQLEXPRESS)**

Puedes tener TCP habilitado en **ambas**; no pasa nada. La app solo se conecta a **una** URL en `application.properties`.

---

## `application.properties` — cuál línea usar

**Prueba 1** (instancia por defecto, tu caso si SSMS = `DESKTOP-B5HJQNR`):

```properties
spring.datasource.url=jdbc:sqlserver://localhost;databaseName=Alerta_Violeta_Final;integratedSecurity=true;encrypt=false;trustServerCertificate=true;loginTimeout=30
```

**Prueba 2** (solo si en SSMS conectas con `\SQLEXPRESS`):

```properties
spring.datasource.url=jdbc:sqlserver://localhost\\SQLEXPRESS;databaseName=Alerta_Violeta_Final;integratedSecurity=true;encrypt=false;trustServerCertificate=true;loginTimeout=30
```

Deja **solo una** línea `spring.datasource.url` activa (sin `#` al inicio).

---

## Después de cambiar TCP

1. **Reiniciar** el servicio SQL de esa instancia (obligatorio).  
2. IntelliJ → Run `AlertaVioletaApplication`.  
3. Navegador: `http://localhost:8080/api/health`  
4. Si ves JSON con `"success":true`, el backend ya está bien.
