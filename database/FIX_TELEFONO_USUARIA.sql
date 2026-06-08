-- Corrige teléfonos que quedaron con contraseña o hash BCrypt por error
USE Alerta_Violeta_Final;
GO

SELECT id_usuariaAVF, email, telefono, nombre
FROM UsuariaAVF
WHERE telefono LIKE '$2a$%'
   OR telefono LIKE '$2b$%'
   OR telefono = 'Alerta123'
   OR LEN(telefono) > 20;
GO

-- María de ejemplo (ajusta el número si el tuyo es otro)
UPDATE UsuariaAVF
SET telefono = '3001112233'
WHERE email = 'maria@gmail.com'
  AND (telefono LIKE '$2a$%' OR telefono = 'Alerta123' OR LEN(telefono) > 20);
GO

PRINT 'Revisa la tabla UsuariaAVF. Corrige manualmente otros emails si hace falta.';
GO
