-- ============================================================
-- Reparar tabla de contactos de emergencia
-- El backend espera: ContactoEmergenciaAVF
-- ============================================================

USE Alerta_Violeta_Final;
GO

-- Si existe con nombre viejo (sin F final), renombrar
IF OBJECT_ID('dbo.ContactoEmergenciaAVF', 'U') IS NULL
   AND OBJECT_ID('dbo.ContactoEmergenciaAV', 'U') IS NOT NULL
BEGIN
    EXEC sp_rename 'dbo.ContactoEmergenciaAV', 'ContactoEmergenciaAVF';
    PRINT 'Tabla renombrada: ContactoEmergenciaAV -> ContactoEmergenciaAVF';
END
GO

-- Si no existe ninguna, crearla
IF OBJECT_ID('dbo.ContactoEmergenciaAVF', 'U') IS NULL
BEGIN
    CREATE TABLE ContactoEmergenciaAVF (
        id_contactoAVF INT PRIMARY KEY IDENTITY(1,1),
        id_usuariaAVF INT NOT NULL,
        nombre_completo VARCHAR(120) NOT NULL,
        telefono VARCHAR(20) NOT NULL,
        parentesco VARCHAR(100),
        fecha_registro DATETIME DEFAULT GETDATE(),
        CONSTRAINT FK_contacto_usuaria FOREIGN KEY (id_usuariaAVF)
            REFERENCES UsuariaAVF(id_usuariaAVF) ON DELETE CASCADE
    );
    PRINT 'Tabla ContactoEmergenciaAVF creada.';
END
ELSE
    PRINT 'Tabla ContactoEmergenciaAVF ya existe.';
GO

SELECT TABLE_NAME
FROM INFORMATION_SCHEMA.TABLES
WHERE TABLE_NAME LIKE 'ContactoEmergencia%';
GO
