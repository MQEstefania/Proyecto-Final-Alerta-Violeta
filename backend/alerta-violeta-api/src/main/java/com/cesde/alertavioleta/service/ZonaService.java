package com.cesde.alertavioleta.service;

import com.cesde.alertavioleta.model.ZonaInsegura;
import com.cesde.alertavioleta.model.ZonaSegura;
import com.cesde.alertavioleta.repository.ZonaInseguraRepository;
import com.cesde.alertavioleta.repository.ZonaSeguraRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class ZonaService {

    private final ZonaSeguraRepository zonaSeguraRepository;
    private final ZonaInseguraRepository zonaInseguraRepository;

    public ZonaService(ZonaSeguraRepository zonaSeguraRepository, ZonaInseguraRepository zonaInseguraRepository) {
        this.zonaSeguraRepository = zonaSeguraRepository;
        this.zonaInseguraRepository = zonaInseguraRepository;
    }

    public List<ZonaSegura> listarZonasSeguras(String ciudad) {
        if (ciudad != null && !ciudad.isBlank()) {
            return zonaSeguraRepository.findByCiudadContainingIgnoreCase(ciudad);
        }
        return zonaSeguraRepository.findAll();
    }

    public ZonaSegura guardarZonaSegura(ZonaSegura zona) {
        if (zona.getFechaRegistro() == null) zona.setFechaRegistro(LocalDateTime.now());
        return zonaSeguraRepository.save(zona);
    }

    public void eliminarZonaSegura(Integer id) {
        zonaSeguraRepository.deleteById(id);
    }

    public List<ZonaInsegura> listarZonasInseguras() {
        return zonaInseguraRepository.findAllByOrderByTotalReportesDesc();
    }

    public ZonaInsegura guardarZonaInsegura(ZonaInsegura zona) {
        if (zona.getFechaRegistro() == null) zona.setFechaRegistro(LocalDateTime.now());
        return zonaInseguraRepository.save(zona);
    }

    public void eliminarZonaInsegura(Integer id) {
        zonaInseguraRepository.deleteById(id);
    }
}
