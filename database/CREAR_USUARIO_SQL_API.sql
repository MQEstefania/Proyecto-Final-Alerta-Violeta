-- ============================================================
-- Usuario SQL para Spring Boot (JDBC) — ejecutar en SSMS
-- Servidor: DESKTOP-B5HJQNR (instancia MSSQLSERVER)
-- ============================================================
-- ANTES (una sola vez): Propiedades del servidor → Seguridad
--   → "Modo de autenticación de SQL Server y Windows"
--   → Aceptar → reiniciar SQL Server (MSSQLSERVER)
-- ============================================================

USE master;
GO

-- 0 = modo mixto OK | 1 = solo Windows (hay que cambiar y reiniciar)
IF SERVERPROPERTY('IsIntegratedSecurityOnly') = 1
BEGIN
    RAISERROR('El servidor está en modo SOLO Windows. Activa modo mixto en Propiedades → Seguridad y reinicia MSSQLSERVER.', 16, 1);
    RETURN;
END
GO

-- Crear o actualizar login (misma clave que application.properties)
IF EXISTS (SELECT 1 FROM sys.server_principals WHERE name = N'alerta_api')
BEGIN
    ALTER LOGIN alerta_api WITH PASSWORD = N'AlertaApi2026', CHECK_POLICY = OFF, CHECK_EXPIRATION = OFF;
    ALTER LOGIN alerta_api ENABLE;
    PRINT 'Login alerta_api actualizado y habilitado.';
END
ELSE
BEGIN
    CREATE LOGIN alerta_api
        WITH PASSWORD = N'AlertaApi2026',
             CHECK_POLICY = OFF,
             CHECK_EXPIRATION = OFF;
    PRINT 'Login alerta_api creado.';
END
GO

USE Alerta_Violeta_Final;
GO

IF NOT EXISTS (SELECT 1 FROM sys.database_principals WHERE name = N'alerta_api')
BEGIN
    CREATE USER alerta_api FOR LOGIN alerta_api;
    PRINT 'Usuario alerta_api creado en la base.';
END
ELSE
    PRINT 'Usuario alerta_api ya existe en la base.';
GO

ALTER ROLE db_datareader ADD MEMBER alerta_api;
ALTER ROLE db_datawriter ADD MEMBER alerta_api;
GO

PRINT '>>> Listo. Prueba en SSMS: Autenticación SQL Server, login alerta_api, clave AlertaApi2026';
PRINT '>>> Luego reinicia AlertaVioletaApplication en IntelliJ.';
GO
