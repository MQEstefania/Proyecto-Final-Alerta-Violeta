package com.cesde.alertavioleta.service;

import com.cesde.alertavioleta.dto.CitaRequest;
import com.cesde.alertavioleta.model.Cita;
import com.cesde.alertavioleta.repository.CitaRepository;
import com.cesde.alertavioleta.repository.ProfesionalRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class CitaService {

    private final CitaRepository citaRepository;
    private final ProfesionalRepository profesionalRepository;

    public CitaService(CitaRepository citaRepository, ProfesionalRepository profesionalRepository) {
        this.citaRepository = citaRepository;
        this.profesionalRepository = profesionalRepository;
    }

    public List<Cita> listarTodas() {
        return citaRepository.findAll();
    }

    public List<Cita> listarPorUsuaria(Integer idUsuaria) {
        return citaRepository.findByIdUsuariaOrderByFechaDesc(idUsuaria);
    }

    public List<Cita> listarPorProfesional(Integer idProfesional) {
        return citaRepository.findByIdProfesionalOrderByFechaDesc(idProfesional);
    }

    public Cita agendar(Integer idUsuaria, CitaRequest req) {
        profesionalRepository.findById(req.getIdProfesional())
                .orElseThrow(() -> new IllegalArgumentException("Profesional no encontrado"));

        Cita cita = new Cita();
        cita.setIdUsuaria(idUsuaria);
        cita.setIdProfesional(req.getIdProfesional());
        cita.setMotivo(req.getMotivo());
        cita.setModalidad(req.getModalidad());
        cita.setFecha(req.getFecha());
        cita.setHora(req.getHora());
        cita.setEstado("Pendiente");
        cita.setFechaCreacion(LocalDateTime.now());
        return citaRepository.save(cita);
    }

    public Cita cancelar(Integer id) {
        Cita cita = citaRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Cita no encontrada"));
        cita.setEstado("Cancelada");
        return citaRepository.save(cita);
    }

    public Cita actualizarEstado(Integer id, String estado, Integer idActor, String rolActor) {
        Cita cita = citaRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Cita no encontrada"));
        if ("PROFESIONAL".equals(rolActor) && !cita.getIdProfesional().equals(idActor)) {
            throw new IllegalArgumentException("No puedes modificar citas de otro profesional");
        }
        if ("USUARIA".equals(rolActor) && !cita.getIdUsuaria().equals(idActor)) {
            throw new IllegalArgumentException("No puedes modificar citas de otra usuaria");
        }
        cita.setEstado(estado);
        return citaRepository.save(cita);
    }

    public void eliminar(Integer id) {
        citaRepository.deleteById(id);
    }
}
