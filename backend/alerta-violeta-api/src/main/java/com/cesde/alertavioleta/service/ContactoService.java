package com.cesde.alertavioleta.service;

import com.cesde.alertavioleta.model.ContactoEmergencia;
import com.cesde.alertavioleta.repository.ContactoEmergenciaRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class ContactoService {

    private final ContactoEmergenciaRepository contactoRepository;

    public ContactoService(ContactoEmergenciaRepository contactoRepository) {
        this.contactoRepository = contactoRepository;
    }

    public List<ContactoEmergencia> listarPorUsuaria(Integer idUsuaria) {
        return contactoRepository.findByIdUsuaria(idUsuaria);
    }

    public ContactoEmergencia crear(Integer idUsuaria, ContactoEmergencia contacto) {
        contacto.setIdUsuaria(idUsuaria);
        contacto.setFechaRegistro(LocalDateTime.now());
        return contactoRepository.save(contacto);
    }

    public ContactoEmergencia actualizar(Integer id, ContactoEmergencia datos) {
        ContactoEmergencia existente = contactoRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Contacto no encontrado"));
        existente.setNombreCompleto(datos.getNombreCompleto());
        existente.setTelefono(datos.getTelefono());
        existente.setParentesco(datos.getParentesco());
        return contactoRepository.save(existente);
    }

    public void eliminar(Integer id) {
        contactoRepository.deleteById(id);
    }
}
