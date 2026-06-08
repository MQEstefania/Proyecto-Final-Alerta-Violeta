package com.cesde.alertavioleta.repository;

import com.cesde.alertavioleta.model.Reporte;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ReporteRepository extends JpaRepository<Reporte, Integer> {
    List<Reporte> findByIdUsuariaOrderByFechaReporteDesc(Integer idUsuaria);
    List<Reporte> findByEsEmergenciaTrue();
    long countByEsEmergenciaTrue();
}
