package com.cesde.alertavioleta.repository;

import com.cesde.alertavioleta.model.Cita;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface CitaRepository extends JpaRepository<Cita, Integer> {
    List<Cita> findByIdUsuariaOrderByFechaDesc(Integer idUsuaria);
    List<Cita> findByIdProfesionalOrderByFechaDesc(Integer idProfesional);
}
