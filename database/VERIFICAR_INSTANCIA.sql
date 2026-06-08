-- Ejecutar en SSMS (conectado como ahora) y revisar la ventana "Mensajes"
SELECT
    @@SERVERNAME     AS nombre_servidor,
    @@SERVICENAME    AS instancia,
    SERVERPROPERTY('InstanceName') AS instance_name,
    SERVERPROPERTY('ProductVersion') AS version;

SELECT name, state_desc
FROM sys.databases
WHERE name = N'Alerta_Violeta_Final';

-- Si instancia = MSSQLSERVER → application.properties con localhost (actual)
-- Si instancia = SQLEXPRESS → hay que cambiar la URL a localhost\SQLEXPRESS
