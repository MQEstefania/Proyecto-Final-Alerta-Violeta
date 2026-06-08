-- Cambiar email de prueba de maria@correo.com a maria@gmail.com
-- Ejecutar en SSMS si ya instalaste la base antes con el correo antiguo

USE Alerta_Violeta_Final;
GO

UPDATE UsuariaAVF SET email = 'maria@gmail.com' WHERE email = 'maria@correo.com';

UPDATE ReporteAVF SET email = 'maria@gmail.com' WHERE email = 'maria@correo.com';

PRINT 'Email actualizado a maria@gmail.com donde aplicaba.';
