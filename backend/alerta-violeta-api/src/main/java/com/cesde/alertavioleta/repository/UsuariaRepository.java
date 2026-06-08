package com.cesde.alertavioleta.repository;

import com.cesde.alertavioleta.model.Usuaria;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

/** Repositorio Spring Data JPA para usuarias. */
public interface UsuariaRepository extends JpaRepository<Usuaria, Integer> {
    Optional<Usuaria> findByEmail(String email);
    boolean existsByEmail(String email);
}
