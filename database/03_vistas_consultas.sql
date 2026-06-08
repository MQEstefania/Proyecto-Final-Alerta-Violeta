-- ============================================================
-- Vistas útiles para reportes y exportación a Python
-- ============================================================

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
