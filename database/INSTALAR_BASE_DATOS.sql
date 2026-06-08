-- ============================================================
-- ALERTA VIOLETA — INSTALACIÓN COMPLETA (UN SOLO ARCHIVO)
-- Abrir este archivo en SQL Server Management Studio (SSMS)
-- y presionar F5 o clic en "Ejecutar"
-- ============================================================
-- Incluye: crear BD, tablas corregidas, datos de ejemplo y vistas
-- Base de datos: Alerta_Violeta_Final
-- ============================================================

/* ==================== PARTE 1: ESQUEMA ==================== */

USE master;
GO

IF NOT EXISTS (SELECT name FROM sys.databases WHERE name = N'Alerta_Violeta_Final')
BEGIN
    CREATE DATABASE Alerta_Violeta_Final;
    PRINT 'Base de datos Alerta_Violeta_Final creada.';
END
ELSE
    PRINT 'La base de datos Alerta_Violeta_Final ya existe.';
GO

USE Alerta_Violeta_Final;
GO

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

PRINT '>>> Parte 1 completada: tablas listas.';
GO

/* ==================== PARTE 2: DATOS DE EJEMPLO ==================== */

USE Alerta_Violeta_Final;
GO

DECLARE @clave VARCHAR(255) = '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy';

IF NOT EXISTS (SELECT 1 FROM AdministradorAVF WHERE email = 'admin@alertavioleta.edu')
INSERT INTO AdministradorAVF (nombre, email, password)
VALUES ('Administradora Principal', 'admin@alertavioleta.edu', @clave);

IF NOT EXISTS (SELECT 1 FROM UsuariaAVF WHERE email = 'maria@gmail.com')
INSERT INTO UsuariaAVF (nombre, email, telefono, ciudad, fecha_nacimiento, password)
VALUES ('María López', 'maria@gmail.com', '3001112233', 'Medellín', '1998-03-15', @clave);

IF NOT EXISTS (SELECT 1 FROM UsuariaAVF WHERE email = 'ana@correo.com')
INSERT INTO UsuariaAVF (nombre, email, telefono, ciudad, fecha_nacimiento, password)
VALUES ('Ana Torres', 'ana@correo.com', '3004445566', 'Bello', '1995-07-22', @clave);

IF NOT EXISTS (SELECT 1 FROM ProfesionalAVF WHERE email = 'psicologa@alerta.com')
INSERT INTO ProfesionalAVF (nombre_completo, profesion, email, telefono, especialidad, disponibilidad, password)
VALUES ('Dra. Laura Gómez', 'Psicología', 'psicologa@alerta.com', '6041112233', 'Trauma y género', 'Lun-Vie 8:00-17:00', @clave);

IF NOT EXISTS (SELECT 1 FROM ProfesionalAVF WHERE email = 'abogada@alerta.com')
INSERT INTO ProfesionalAVF (nombre_completo, profesion, email, telefono, especialidad, disponibilidad, password)
VALUES ('Abg. Carolina Ruiz', 'Derecho', 'abogada@alerta.com', '6042223344', 'Derecho de familia', 'Mar-Jue 9:00-18:00', @clave);

IF NOT EXISTS (SELECT 1 FROM ProfesionalAVF WHERE email = 'social@alerta.com')
INSERT INTO ProfesionalAVF (nombre_completo, profesion, email, telefono, especialidad, disponibilidad, password)
VALUES ('Trab. Social Patricia M.', 'Trabajo Social', 'social@alerta.com', '6043334455', 'Rutas de atención', 'Lun-Sab 8:00-14:00', @clave);

IF NOT EXISTS (SELECT 1 FROM ZonaSeguraAVF WHERE nombre_lugar LIKE '%Fiscalía%')
INSERT INTO ZonaSeguraAVF (nombre_lugar, direccion, ciudad, descripcion, telefono)
VALUES
('Fiscalía General de la Nación - Seccional Antioquia', 'Calle 42 #52-15, Medellín', 'Medellín',
 'Atención a víctimas de violencia de género.', '6044441234'),
('Línea 123 Mujer', 'Atención telefónica nacional', 'Colombia',
 'Línea gratuita 24/7.', '123'),
('Ruta Pacífica de las Mujeres', 'Sede regional Antioquia', 'Medellín',
 'Organización feminista.', '6045108899'),
('Corporación Mujeres que Crean', 'Centro de acompañamiento', 'Medellín',
 'Apoyo psicosocial y comunitario.', '6042667788'),
('Centro de Apoyo Psicosocial y Legal - Comuna 13', 'San Javier, Medellín', 'Medellín',
 'Atención integral.', '6043889900');

IF NOT EXISTS (SELECT 1 FROM ZonaInseguraAVF WHERE nombre_zona = 'Comuna 13 - Sector alto')
INSERT INTO ZonaInseguraAVF (nombre_zona, comuna, ciudad, nivel_riesgo, total_reportes, descripcion)
VALUES
('Comuna 13 - Sector alto', 'Comuna 13', 'Medellín', 5, 18, 'Alta concentración de reportes'),
('Centro - Parque Berrío', 'Comuna 10', 'Medellín', 4, 11, 'Reportes de acoso'),
('Bello - Norte', 'Bello', 'Bello', 3, 7, 'Incidentes varios'),
('Envigado - La Magnolia', 'Envigado', 'Envigado', 2, 4, 'Riesgo medio');

IF NOT EXISTS (SELECT 1 FROM RecursoApoyoAVF WHERE nombre LIKE '%Guía%')
INSERT INTO RecursoApoyoAVF (nombre, tipo_recurso, descripcion, enlace)
VALUES
('Guía de autocuidado emocional', 'Psicologico', 'Técnicas de grounding.', '#'),
('Rutas de protección local', 'Social', 'Directorio institucional.', '#'),
('Marco legal Ley 1257', 'Legal', 'Resumen legal.', '#'),
('Curso: Prevención y redes de apoyo', 'Educativo', 'Formación comunitaria.', '#');

DECLARE @idMaria INT = (SELECT TOP 1 id_usuariaAVF FROM UsuariaAVF WHERE email = 'maria@gmail.com');
DECLARE @idProf INT = (SELECT TOP 1 id_profesionalAVF FROM ProfesionalAVF WHERE email = 'psicologa@alerta.com');

IF @idMaria IS NOT NULL AND NOT EXISTS (SELECT 1 FROM ReporteAVF WHERE id_usuariaAVF = @idMaria)
INSERT INTO ReporteAVF (id_usuariaAVF, nombre, telefono, email, tipo_violencia, descripcion, ubicacion, ciudad, fecha_incidente, nivel_urgencia, estado, es_emergencia)
VALUES
(@idMaria, 'María López', '3001112233', 'maria@gmail.com', 'Psicologica',
 'Situación de control y amenazas.', 'Barrio Santa Cruz', 'Medellín', '2026-05-10', 'Alta', 'Pendiente', 0),
(@idMaria, 'María López', '3001112233', 'maria@gmail.com', 'Acoso',
 'Alerta de emergencia.', 'Medellín', 'Medellín', CAST(GETDATE() AS DATE), 'Critica', 'Pendiente', 1);

IF @idMaria IS NOT NULL AND @idProf IS NOT NULL AND NOT EXISTS (SELECT 1 FROM CitaAVF WHERE id_usuariaAVF = @idMaria)
INSERT INTO CitaAVF (id_usuariaAVF, id_profesionalAVF, motivo, modalidad, fecha, hora, estado)
VALUES
(@idMaria, @idProf, 'Primera sesión de contención', 'Virtual', DATEADD(day, 3, CAST(GETDATE() AS DATE)), '10:00', 'Confirmada');

PRINT '>>> Parte 2 completada: datos de ejemplo insertados.';
PRINT '>>> Login prueba: maria@gmail.com / Alerta123 (el backend actualiza la clave al iniciar).';
GO

/* ==================== PARTE 3: VISTAS ==================== */

USE Alerta_Violeta_Final;
GO

CREATE OR ALTER VIEW vw_reportes_analitica AS
SELECT
    r.id_reporteAVF,
    r.tipo_violencia,
    r.nivel_urgencia,
    r.estado,
    r.es_emergencia,
    r.ciudad,
    r.fecha_reporte,
    DATEPART(HOUR, r.fecha_reporte) AS hora_reporte,
    u.id_usuariaAVF,
    DATEDIFF(YEAR, u.fecha_nacimiento, GETDATE()) AS edad_usuaria
FROM ReporteAVF r
INNER JOIN UsuariaAVF u ON r.id_usuariaAVF = u.id_usuariaAVF;
GO

CREATE OR ALTER VIEW vw_citas_por_profesional AS
SELECT
    p.nombre_completo AS profesional,
    p.especialidad,
    c.estado,
    COUNT(*) AS total_citas
FROM CitaAVF c
INNER JOIN ProfesionalAVF p ON c.id_profesionalAVF = p.id_profesionalAVF
GROUP BY p.nombre_completo, p.especialidad, c.estado;
GO

CREATE OR ALTER VIEW vw_zonas_inseguras_ranking AS
SELECT
    nombre_zona,
    comuna,
    ciudad,
    nivel_riesgo,
    total_reportes
FROM ZonaInseguraAVF;
GO

PRINT '>>> Parte 3 completada: vistas creadas.';
PRINT '>>> INSTALACIÓN FINALIZADA — Base: Alerta_Violeta_Final';
GO
