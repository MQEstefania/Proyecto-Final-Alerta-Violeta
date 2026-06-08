package com.cesde.alertavioleta.repository;

import com.cesde.alertavioleta.model.ZonaSegura;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ZonaSeguraRepository extends JpaRepository<ZonaSegura, Integer> {
    List<ZonaSegura> findByCiudadContainingIgnoreCase(String ciudad);
}
