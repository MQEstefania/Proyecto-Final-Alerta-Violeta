package com.cesde.alertavioleta.repository;

import com.cesde.alertavioleta.model.ZonaInsegura;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ZonaInseguraRepository extends JpaRepository<ZonaInsegura, Integer> {
    List<ZonaInsegura> findAllByOrderByTotalReportesDesc();
}
