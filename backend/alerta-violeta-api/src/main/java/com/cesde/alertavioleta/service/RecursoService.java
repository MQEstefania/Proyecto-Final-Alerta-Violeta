package com.cesde.alertavioleta.service;

import com.cesde.alertavioleta.model.RecursoApoyo;
import com.cesde.alertavioleta.repository.RecursoApoyoRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class RecursoService {

    private final RecursoApoyoRepository recursoRepository;

    public RecursoService(RecursoApoyoRepository recursoRepository) {
        this.recursoRepository = recursoRepository;
    }

    public List<RecursoApoyo> listar(String tipo) {
        if (tipo != null && !tipo.isBlank()) {
            return recursoRepository.findByTipoRecurso(tipo);
        }
        return recursoRepository.findAll();
    }

    public RecursoApoyo guardar(RecursoApoyo recurso) {
        if (recurso.getFechaRegistro() == null) recurso.setFechaRegistro(LocalDateTime.now());
        return recursoRepository.save(recurso);
    }

    public void eliminar(Integer id) {
        recursoRepository.deleteById(id);
    }
}
