-- ============================================================
-- Verificación rápida MVP — ejecutar en SSMS después de probar
-- Base: Alerta_Violeta_Final
-- ============================================================

USE Alerta_Violeta_Final;
GO

PRINT '--- 1) Usuaria de prueba (login maria) ---';
SELECT id_usuariaAVF, nombre, email, ciudad, fecha_registro
FROM UsuariaAVF
WHERE email = 'maria@gmail.com';
GO

PRINT '--- 2) Últimas usuarias registradas (revisa tu email de registro) ---';
SELECT TOP 5 id_usuariaAVF, nombre, email, fecha_registro
FROM UsuariaAVF
ORDER BY id_usuariaAVF DESC;
GO

PRINT '--- 3) Últimos reportes (busca tu descripción de prueba) ---';
SELECT TOP 10
    r.id_reporteAVF,
    r.id_usuariaAVF,
    u.email,
    r.descripcion,
    r.tipo_violencia,
    r.ciudad,
    r.estado,
    r.fecha_registro
FROM ReporteAVF r
LEFT JOIN UsuariaAVF u ON u.id_usuariaAVF = r.id_usuariaAVF
ORDER BY r.id_reporteAVF DESC;
GO

PRINT '--- 4) Conteo general ---';
SELECT
    (SELECT COUNT(*) FROM UsuariaAVF) AS total_usuarias,
    (SELECT COUNT(*) FROM ReporteAVF) AS total_reportes;
GO
