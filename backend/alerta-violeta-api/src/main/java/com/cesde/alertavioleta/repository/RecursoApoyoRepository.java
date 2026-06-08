package com.cesde.alertavioleta.repository;

import com.cesde.alertavioleta.model.RecursoApoyo;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface RecursoApoyoRepository extends JpaRepository<RecursoApoyo, Integer> {
    List<RecursoApoyo> findByTipoRecurso(String tipoRecurso);
}
