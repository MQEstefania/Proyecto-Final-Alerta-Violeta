-- ============================================================
-- Alerta Violeta — Datos de ejemplo para pruebas académicas
-- Contraseñas: texto "Alerta123" hasheado con BCrypt en backend
-- Para desarrollo rápido se usa hash de ejemplo (reemplazar en prod)
-- ============================================================

USE Alerta_Violeta_Final;
GO

-- Hash BCrypt de "Alerta123" (generar desde Spring en despliegue real)
DECLARE @clave VARCHAR(255) = '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy';

-- Administrador
IF NOT EXISTS (SELECT 1 FROM AdministradorAVF WHERE email = 'admin@alertavioleta.edu')
INSERT INTO AdministradorAVF (nombre, email, password)
VALUES ('Administradora Principal', 'admin@alertavioleta.edu', @clave);

-- Usuarias (un INSERT por email para poder re-ejecutar el script sin error)
IF NOT EXISTS (SELECT 1 FROM UsuariaAVF WHERE email = 'maria@gmail.com')
INSERT INTO UsuariaAVF (nombre, email, telefono, ciudad, fecha_nacimiento, password)
VALUES ('María López', 'maria@gmail.com', '3001112233', 'Medellín', '1998-03-15', @clave);

IF NOT EXISTS (SELECT 1 FROM UsuariaAVF WHERE email = 'ana@correo.com')
INSERT INTO UsuariaAVF (nombre, email, telefono, ciudad, fecha_nacimiento, password)
VALUES ('Ana Torres', 'ana@correo.com', '3004445566', 'Bello', '1995-07-22', @clave);

-- Profesionales
IF NOT EXISTS (SELECT 1 FROM ProfesionalAVF WHERE email = 'psicologa@alerta.com')
INSERT INTO ProfesionalAVF (nombre_completo, profesion, email, telefono, especialidad, disponibilidad, password)
VALUES ('Dra. Laura Gómez', 'Psicología', 'psicologa@alerta.com', '6041112233', 'Trauma y género', 'Lun-Vie 8:00-17:00', @clave);

IF NOT EXISTS (SELECT 1 FROM ProfesionalAVF WHERE email = 'abogada@alerta.com')
INSERT INTO ProfesionalAVF (nombre_completo, profesion, email, telefono, especialidad, disponibilidad, password)
VALUES ('Abg. Carolina Ruiz', 'Derecho', 'abogada@alerta.com', '6042223344', 'Derecho de familia', 'Mar-Jue 9:00-18:00', @clave);

IF NOT EXISTS (SELECT 1 FROM ProfesionalAVF WHERE email = 'social@alerta.com')
INSERT INTO ProfesionalAVF (nombre_completo, profesion, email, telefono, especialidad, disponibilidad, password)
VALUES ('Trab. Social Patricia M.', 'Trabajo Social', 'social@alerta.com', '6043334455', 'Rutas de atención', 'Lun-Sab 8:00-14:00', @clave);

-- Zonas seguras (organizaciones reales de referencia)
IF NOT EXISTS (SELECT 1 FROM ZonaSeguraAVF WHERE nombre_lugar LIKE '%Fiscalía%')
INSERT INTO ZonaSeguraAVF (nombre_lugar, direccion, ciudad, descripcion, telefono)
VALUES
('Fiscalía General de la Nación - Seccional Antioquia', 'Calle 42 #52-15, Medellín', 'Medellín',
 'Atención a víctimas de violencia de género y orientación jurídica.', '6044441234'),
('Línea 123 Mujer', 'Atención telefónica nacional', 'Colombia',
 'Línea gratuita 24/7 para mujeres víctimas de violencia.', '123'),
('Ruta Pacífica de las Mujeres', 'Sede regional Antioquia', 'Medellín',
 'Organización feminista de derechos humanos y construcción de paz.', '6045108899'),
('Corporación Mujeres que Crean', 'Centro de acompañamiento', 'Medellín',
 'Apoyo psicosocial, artístico y comunitario a mujeres.', '6042667788'),
('Centro de Apoyo Psicosocial y Legal - Comuna 13', 'San Javier, Medellín', 'Medellín',
 'Atención integral: psicología, trabajo social y derivación legal.', '6043889900');

-- Zonas inseguras (datos simulados para analítica)
IF NOT EXISTS (SELECT 1 FROM ZonaInseguraAVF WHERE nombre_zona = 'Comuna 13 - Sector alto')
INSERT INTO ZonaInseguraAVF (nombre_zona, comuna, ciudad, nivel_riesgo, total_reportes, descripcion)
VALUES
('Comuna 13 - Sector alto', 'Comuna 13', 'Medellín', 5, 18, 'Alta concentración de reportes nocturnos'),
('Centro - Parque Berrío', 'Comuna 10', 'Medellín', 4, 11, 'Reportes de acoso en horas pico'),
('Bello - Norte', 'Bello', 'Bello', 3, 7, 'Incidentes económicos y psicológicos'),
('Envigado - La Magnolia', 'Envigado', 'Envigado', 2, 4, 'Riesgo medio según denuncias');

-- Recursos de apoyo
IF NOT EXISTS (SELECT 1 FROM RecursoApoyoAVF WHERE nombre LIKE '%Guía%')
INSERT INTO RecursoApoyoAVF (nombre, tipo_recurso, descripcion, enlace)
VALUES
('Guía de autocuidado emocional', 'Psicologico', 'Material PDF sobre técnicas de grounding y respiración.', '#'),
('Rutas de protección local', 'Social', 'Directorio de instituciones en el área metropolitana.', '#'),
('Marco legal Ley 1257', 'Legal', 'Resumen de la Ley de violencia intrafamiliar.', '#'),
('Curso: Prevención y redes de apoyo', 'Educativo', 'Módulo introductorio de formación comunitaria.', '#');

-- Reportes de ejemplo
DECLARE @idMaria INT = (SELECT TOP 1 id_usuariaAVF FROM UsuariaAVF WHERE email = 'maria@gmail.com');

IF @idMaria IS NOT NULL AND NOT EXISTS (SELECT 1 FROM ReporteAVF WHERE id_usuariaAVF = @idMaria)
INSERT INTO ReporteAVF (id_usuariaAVF, nombre, telefono, email, tipo_violencia, descripcion, ubicacion, ciudad, fecha_incidente, nivel_urgencia, estado, es_emergencia)
VALUES
(@idMaria, 'María López', '3001112233', 'maria@gmail.com', 'Psicologica',
 'Situación de control y amenazas recurrentes en el hogar.', 'Barrio Santa Cruz', 'Medellín', '2026-05-10', 'Alta', 'Pendiente', 0),
(@idMaria, 'María López', '3001112233', 'maria@gmail.com', 'Acoso',
 'Alerta activada desde botón de emergencia.', 'Ubicación no especificada', 'Medellín', CAST(GETDATE() AS DATE), 'Critica', 'Pendiente', 1);

-- Citas de ejemplo
DECLARE @idProf INT = (SELECT TOP 1 id_profesionalAVF FROM ProfesionalAVF WHERE email = 'psicologa@alerta.com');

IF @idMaria IS NOT NULL AND @idProf IS NOT NULL
AND NOT EXISTS (SELECT 1 FROM CitaAVF WHERE id_usuariaAVF = @idMaria)
INSERT INTO CitaAVF (id_usuariaAVF, id_profesionalAVF, motivo, modalidad, fecha, hora, estado)
VALUES
(@idMaria, @idProf, 'Primera sesión de contención emocional', 'Virtual', DATEADD(day, 3, CAST(GETDATE() AS DATE)), '10:00', 'Confirmada');

PRINT 'Datos de ejemplo insertados.';
GO
