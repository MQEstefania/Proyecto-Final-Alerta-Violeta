-- Ver contactos duplicados (mismo teléfono y usuaria)
USE Alerta_Violeta_Final;
GO

SELECT id_usuariaAVF, telefono, nombre_completo, COUNT(*) AS cantidad
FROM ContactoEmergenciaAVF
GROUP BY id_usuariaAVF, telefono, nombre_completo
HAVING COUNT(*) > 1;
GO

-- Eliminar duplicados dejando el ID más bajo (revisa antes de ejecutar el DELETE)
/*
WITH duplicados AS (
    SELECT id_contactoAVF,
           ROW_NUMBER() OVER (
               PARTITION BY id_usuariaAVF, telefono, nombre_completo
               ORDER BY id_contactoAVF
           ) AS rn
    FROM ContactoEmergenciaAVF
)
DELETE FROM ContactoEmergenciaAVF
WHERE id_contactoAVF IN (SELECT id_contactoAVF FROM duplicados WHERE rn > 1);
*/
