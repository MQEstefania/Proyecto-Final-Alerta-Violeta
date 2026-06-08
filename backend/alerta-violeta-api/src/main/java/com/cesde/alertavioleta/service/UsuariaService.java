package com.cesde.alertavioleta.service;

import com.cesde.alertavioleta.model.Usuaria;
import com.cesde.alertavioleta.repository.UsuariaRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UsuariaService {

    private final UsuariaRepository usuariaRepository;
    private final PasswordEncoder passwordEncoder;

    public UsuariaService(UsuariaRepository usuariaRepository, PasswordEncoder passwordEncoder) {
        this.usuariaRepository = usuariaRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public List<Usuaria> listar() {
        return usuariaRepository.findAll();
    }

    public Usuaria obtener(Integer id) {
        return usuariaRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Usuaria no encontrada"));
    }

    public Usuaria actualizar(Integer id, Usuaria datos) {
        Usuaria usuaria = obtener(id);
        if (datos.getNombre() != null && !datos.getNombre().isBlank()) {
            usuaria.setNombre(datos.getNombre().trim());
        }
        if (datos.getTelefono() != null && !datos.getTelefono().isBlank()) {
            usuaria.setTelefono(datos.getTelefono().trim());
        }
        if (datos.getCiudad() != null && !datos.getCiudad().isBlank()) {
            usuaria.setCiudad(datos.getCiudad().trim());
        }
        if (datos.getEmail() != null && !datos.getEmail().isBlank()) {
            usuaria.setEmail(datos.getEmail().trim());
        }
        if (datos.getFechaNacimiento() != null) {
            usuaria.setFechaNacimiento(datos.getFechaNacimiento());
        }
        if (datos.getPassword() != null && !datos.getPassword().isBlank()) {
            usuaria.setPassword(passwordEncoder.encode(datos.getPassword()));
        }
        return usuariaRepository.save(usuaria);
    }

    public void eliminar(Integer id) {
        usuariaRepository.deleteById(id);
    }
}
