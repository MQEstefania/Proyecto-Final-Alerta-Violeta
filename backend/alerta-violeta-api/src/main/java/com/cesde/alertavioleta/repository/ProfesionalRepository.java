package com.cesde.alertavioleta.repository;

import com.cesde.alertavioleta.model.Profesional;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface ProfesionalRepository extends JpaRepository<Profesional, Integer> {
    Optional<Profesional> findByEmail(String email);
}
