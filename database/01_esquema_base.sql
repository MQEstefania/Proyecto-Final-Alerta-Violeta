-- ============================================================
-- Alerta Violeta — Esquema base + extensiones académicas
-- Base de datos: Alerta_Violeta_Final (SQL Server)
-- Ejecutar en SSMS o sqlcmd con permisos de creación
-- ============================================================

USE master;
GO

IF NOT EXISTS (SELECT name FROM sys.databases WHERE name = N'Alerta_Violeta_Final')
BEGIN
    CREATE DATABASE Alerta_Violeta_Final;
END
GO

USE Alerta_Violeta_Final;
GO

-- ------------------------------------------------------------
-- Tabla: UsuariaAVF
-- ------------------------------------------------------------
IF OBJECT_ID('dbo.UsuariaAVF', 'U') IS NULL
BEGIN
    CREATE TABLE UsuariaAVF (
        id_usuariaAVF INT PRIMARY KEY IDENTITY(1,1),
        nombre VARCHAR(120) NOT NULL,
        email VARCHAR(150) UNIQUE NOT NULL,
        telefono VARCHAR(20) NOT NULL,
        ciudad VARCHAR(100) NOT NULL,
        fecha_nacimiento DATE NOT NULL,
        password VARCHAR(255) NOT NULL,
        fecha_registro DATETIME DEFAULT GETDATE()
    );
END
GO

-- ------------------------------------------------------------
-- Tabla: AdministradorAVF
-- ------------------------------------------------------------
IF OBJECT_ID('dbo.AdministradorAVF', 'U') IS NULL
BEGIN
    CREATE TABLE AdministradorAVF (
        id_adminAVF INT PRIMARY KEY IDENTITY(1,1),
        nombre VARCHAR(120) NOT NULL,
        email VARCHAR(150) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        fecha_creacion DATETIME DEFAULT GETDATE()
    );
END
GO

-- ------------------------------------------------------------
-- Tabla: ProfesionalAVF (+ password para login JWT)
-- ------------------------------------------------------------
IF OBJECT_ID('dbo.ProfesionalAVF', 'U') IS NULL
BEGIN
    CREATE TABLE ProfesionalAVF (
        id_profesionalAVF INT PRIMARY KEY IDENTITY(1,1),
        nombre_completo VARCHAR(120) NOT NULL,
        profesion VARCHAR(100) NOT NULL,
        email VARCHAR(150) UNIQUE NOT NULL,
        telefono VARCHAR(20),
        especialidad VARCHAR(150),
        disponibilidad VARCHAR(100),
        password VARCHAR(255) NULL,
        fecha_registro DATETIME DEFAULT GETDATE()
    );
END
ELSE
BEGIN
    IF COL_LENGTH('ProfesionalAVF', 'password') IS NULL
        ALTER TABLE ProfesionalAVF ADD password VARCHAR(255) NULL;
END
GO

-- ------------------------------------------------------------
-- Tabla: ReporteAVF (+ es_emergencia para botón de pánico)
-- ------------------------------------------------------------
IF OBJECT_ID('dbo.ReporteAVF', 'U') IS NULL
BEGIN
    CREATE TABLE ReporteAVF (
        id_reporteAVF INT PRIMARY KEY IDENTITY(1,1),
        id_usuariaAVF INT NOT NULL,
        nombre VARCHAR(120) NOT NULL,
        telefono VARCHAR(20) NOT NULL,
        email VARCHAR(150),
        tipo_violencia VARCHAR(100) NOT NULL
            CHECK (tipo_violencia IN ('Fisica','Psicologica','Sexual','Economica','Acoso','Otra')),
        otra_violencia VARCHAR(300),
        descripcion VARCHAR(1500) NOT NULL,
        ubicacion VARCHAR(250) NOT NULL,
        ciudad VARCHAR(100) NOT NULL,
        fecha_incidente DATE NOT NULL,
        nivel_urgencia VARCHAR(30) NOT NULL
            CHECK (nivel_urgencia IN ('Baja','Media','Alta','Critica')),
        estado VARCHAR(40) DEFAULT 'Pendiente'
            CHECK (estado IN ('Pendiente','Atendida','Cerrado')),
        es_emergencia BIT NOT NULL DEFAULT 0,
        fecha_reporte DATETIME DEFAULT GETDATE(),
        CONSTRAINT FK_reporte_usuaria FOREIGN KEY (id_usuariaAVF)
            REFERENCES UsuariaAVF(id_usuariaAVF) ON DELETE CASCADE
    );
END
ELSE
BEGIN
    IF COL_LENGTH('ReporteAVF', 'es_emergencia') IS NULL
        ALTER TABLE ReporteAVF ADD es_emergencia BIT NOT NULL DEFAULT 0;
END
GO

-- ------------------------------------------------------------
-- Tabla: CitaAVF
-- ------------------------------------------------------------
IF OBJECT_ID('dbo.CitaAVF', 'U') IS NULL
BEGIN
    CREATE TABLE CitaAVF (
        id_citaAVF INT PRIMARY KEY IDENTITY(1,1),
        id_usuariaAVF INT NOT NULL,
        id_profesionalAVF INT NOT NULL,
        motivo VARCHAR(1000) NOT NULL,
        modalidad VARCHAR(40) NOT NULL
            CHECK (modalidad IN ('Virtual','Presencial')),
        fecha DATE NOT NULL,
        hora TIME NOT NULL,
        estado VARCHAR(40) DEFAULT 'Pendiente'
            CHECK (estado IN ('Pendiente','Confirmada','Cancelada','Finalizada')),
        fecha_creacion DATETIME DEFAULT GETDATE(),
        CONSTRAINT FK_cita_usuaria FOREIGN KEY (id_usuariaAVF)
            REFERENCES UsuariaAVF(id_usuariaAVF) ON DELETE CASCADE,
        CONSTRAINT FK_cita_profesional FOREIGN KEY (id_profesionalAVF)
            REFERENCES ProfesionalAVF(id_profesionalAVF) ON DELETE NO ACTION
    );
END
GO

-- ------------------------------------------------------------
-- Tabla: ZonaSeguraAVF
-- ------------------------------------------------------------
IF OBJECT_ID('dbo.ZonaSeguraAVF', 'U') IS NULL
BEGIN
    CREATE TABLE ZonaSeguraAVF (
        id_zonaSeguraAVF INT PRIMARY KEY IDENTITY(1,1),
        nombre_lugar VARCHAR(150) NOT NULL,
        direccion VARCHAR(250) NOT NULL,
        ciudad VARCHAR(100) NOT NULL,
        descripcion VARCHAR(1000),
        telefono VARCHAR(20),
        fecha_registro DATETIME DEFAULT GETDATE()
    );
END
GO

-- ------------------------------------------------------------
-- Tabla: ZonaInseguraAVF (extensión proyecto)
-- ------------------------------------------------------------
IF OBJECT_ID('dbo.ZonaInseguraAVF', 'U') IS NULL
BEGIN
    CREATE TABLE ZonaInseguraAVF (
        id_zonaInseguraAVF INT PRIMARY KEY IDENTITY(1,1),
        nombre_zona VARCHAR(150) NOT NULL,
        comuna VARCHAR(100) NOT NULL,
        ciudad VARCHAR(100) NOT NULL,
        nivel_riesgo INT NOT NULL DEFAULT 1
            CHECK (nivel_riesgo BETWEEN 1 AND 5),
        total_reportes INT NOT NULL DEFAULT 0,
        descripcion VARCHAR(1000),
        fecha_registro DATETIME DEFAULT GETDATE()
    );
END
GO

-- ------------------------------------------------------------
-- Tabla: ContactoEmergenciaAVF
-- ------------------------------------------------------------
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
END
GO

-- ------------------------------------------------------------
-- Tabla: RecursoApoyoAVF
-- ------------------------------------------------------------
IF OBJECT_ID('dbo.RecursoApoyoAVF', 'U') IS NULL
BEGIN
    CREATE TABLE RecursoApoyoAVF (
        id_recursoAVF INT PRIMARY KEY IDENTITY(1,1),
        nombre VARCHAR(150) NOT NULL,
        tipo_recurso VARCHAR(100)
            CHECK (tipo_recurso IN ('Psicologico','Social','Legal','Educativo')),
        descripcion VARCHAR(1200),
        enlace VARCHAR(300),
        fecha_registro DATETIME DEFAULT GETDATE()
    );
END
GO

PRINT 'Esquema Alerta Violeta aplicado correctamente.';
GO
