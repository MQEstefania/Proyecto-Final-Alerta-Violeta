package com.cesde.alertavioleta.service;

import com.cesde.alertavioleta.model.Profesional;
import com.cesde.alertavioleta.repository.ProfesionalRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class ProfesionalService {

    private final ProfesionalRepository profesionalRepository;
    private final PasswordEncoder passwordEncoder;

    public ProfesionalService(ProfesionalRepository profesionalRepository, PasswordEncoder passwordEncoder) {
        this.profesionalRepository = profesionalRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public List<Profesional> listar() {
        return profesionalRepository.findAll();
    }

    public Profesional guardar(Profesional profesional) {
        if (profesional.getId() == null) {
            profesional.setFechaRegistro(LocalDateTime.now());
            if (profesional.getPassword() != null) {
                profesional.setPassword(passwordEncoder.encode(profesional.getPassword()));
            }
        } else {
            profesionalRepository.findById(profesional.getId()).ifPresent(existente -> {
                if (profesional.getPassword() == null || profesional.getPassword().isBlank()) {
                    profesional.setPassword(existente.getPassword());
                } else {
                    profesional.setPassword(passwordEncoder.encode(profesional.getPassword()));
                }
            });
        }
        return profesionalRepository.save(profesional);
    }

    public void eliminar(Integer id) {
        profesionalRepository.deleteById(id);
    }

    public Profesional actualizarDisponibilidad(Integer id, String disponibilidad) {
        Profesional p = profesionalRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Profesional no encontrado"));
        p.setDisponibilidad(disponibilidad);
        return profesionalRepository.save(p);
    }
}
