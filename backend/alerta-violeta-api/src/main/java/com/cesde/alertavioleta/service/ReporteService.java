package com.cesde.alertavioleta.service;

import com.cesde.alertavioleta.dto.ReporteRequest;
import com.cesde.alertavioleta.model.Reporte;
import com.cesde.alertavioleta.model.Usuaria;
import com.cesde.alertavioleta.repository.ReporteRepository;
import com.cesde.alertavioleta.repository.UsuariaRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class ReporteService {

    private final ReporteRepository reporteRepository;
    private final UsuariaRepository usuariaRepository;

    public ReporteService(ReporteRepository reporteRepository, UsuariaRepository usuariaRepository) {
        this.reporteRepository = reporteRepository;
        this.usuariaRepository = usuariaRepository;
    }

    public List<Reporte> listarTodos() {
        return reporteRepository.findAll();
    }

    public List<Reporte> listarPorUsuaria(Integer idUsuaria) {
        return reporteRepository.findByIdUsuariaOrderByFechaReporteDesc(idUsuaria);
    }

    /** Registra alerta del botón de emergencia. */
    public Reporte crearEmergencia(Integer idUsuaria, String ubicacion) {
        Usuaria usuaria = usuariaRepository.findById(idUsuaria)
                .orElseThrow(() -> new IllegalArgumentException("Usuaria no encontrada"));

        Reporte reporte = new Reporte();
        reporte.setIdUsuaria(idUsuaria);
        reporte.setNombre(usuaria.getNombre());
        reporte.setTelefono(usuaria.getTelefono());
        reporte.setEmail(usuaria.getEmail());
        reporte.setTipoViolencia("Acoso");
        reporte.setDescripcion("Alerta de emergencia activada desde el botón de pánico.");
        reporte.setUbicacion(ubicacion != null && !ubicacion.isBlank() ? ubicacion : "No especificada");
        reporte.setCiudad(usuaria.getCiudad());
        reporte.setFechaIncidente(LocalDate.now());
        reporte.setNivelUrgencia("Critica");
        reporte.setEsEmergencia(true);
        reporte.setEstado("Pendiente");
        reporte.setFechaReporte(LocalDateTime.now());
        return reporteRepository.save(reporte);
    }

    public Reporte crear(Integer idUsuaria, ReporteRequest req) {
        Usuaria usuaria = usuariaRepository.findById(idUsuaria)
                .orElseThrow(() -> new IllegalArgumentException("Usuaria no encontrada"));

        Reporte reporte = new Reporte();
        reporte.setIdUsuaria(idUsuaria);
        reporte.setNombre(usuaria.getNombre());
        reporte.setTelefono(usuaria.getTelefono());
        reporte.setEmail(usuaria.getEmail());

        reporte.setTipoViolencia(req.getTipoViolencia());
        reporte.setOtraViolencia(req.getOtraViolencia());
        reporte.setDescripcion(req.getDescripcion());
        reporte.setUbicacion(req.getUbicacion());
        reporte.setCiudad(req.getCiudad());
        reporte.setFechaIncidente(req.getFechaIncidente());
        reporte.setNivelUrgencia(req.getNivelUrgencia());
        reporte.setEsEmergencia(false);

        reporte.setEstado("Pendiente");
        reporte.setFechaReporte(LocalDateTime.now());
        return reporteRepository.save(reporte);
    }

    public Reporte actualizarEstado(Integer id, String estado) {
        Reporte reporte = reporteRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Reporte no encontrado"));
        reporte.setEstado(estado);
        return reporteRepository.save(reporte);
    }

    public void eliminar(Integer id) {
        reporteRepository.deleteById(id);
    }
}
