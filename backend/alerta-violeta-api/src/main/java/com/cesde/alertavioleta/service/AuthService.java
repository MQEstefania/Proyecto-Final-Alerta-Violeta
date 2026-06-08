package com.cesde.alertavioleta.service;

import com.cesde.alertavioleta.config.JwtUtil;
import com.cesde.alertavioleta.dto.AuthResponse;
import com.cesde.alertavioleta.dto.LoginRequest;
import com.cesde.alertavioleta.dto.RegistroUsuariaRequest;
import com.cesde.alertavioleta.model.Administrador;
import com.cesde.alertavioleta.model.Profesional;
import com.cesde.alertavioleta.model.Usuaria;
import com.cesde.alertavioleta.repository.AdministradorRepository;
import com.cesde.alertavioleta.repository.ProfesionalRepository;
import com.cesde.alertavioleta.repository.UsuariaRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
public class AuthService {

    private final UsuariaRepository usuariaRepository;
    private final AdministradorRepository administradorRepository;
    private final ProfesionalRepository profesionalRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    public AuthService(
            UsuariaRepository usuariaRepository,
            AdministradorRepository administradorRepository,
            ProfesionalRepository profesionalRepository,
            PasswordEncoder passwordEncoder,
            JwtUtil jwtUtil) {
        this.usuariaRepository = usuariaRepository;
        this.administradorRepository = administradorRepository;
        this.profesionalRepository = profesionalRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtil = jwtUtil;
    }

    public AuthResponse registrarUsuaria(RegistroUsuariaRequest req) {
        if (usuariaRepository.existsByEmail(req.getEmail())) {
            throw new IllegalArgumentException("El email ya está registrado");
        }

        Usuaria usuaria = new Usuaria();
        usuaria.setNombre(req.getNombre());
        usuaria.setEmail(req.getEmail());
        usuaria.setTelefono(req.getTelefono());
        usuaria.setCiudad(req.getCiudad());
        usuaria.setFechaNacimiento(req.getFechaNacimiento());
        usuaria.setPassword(passwordEncoder.encode(req.getPassword()));
        usuaria.setFechaRegistro(LocalDateTime.now());
        usuaria = usuariaRepository.save(usuaria);

        String token = jwtUtil.generarToken(usuaria.getId(), "USUARIA", usuaria.getNombre());
        return new AuthResponse(token, "USUARIA", usuaria.getId(), usuaria.getNombre());
    }

    public AuthResponse login(LoginRequest req) {
        String tipo = req.getTipoUsuario().toUpperCase();

        switch (tipo) {
            case "USUARIA":
                return loginUsuaria(req);
            case "ADMINISTRADOR":
                return loginAdministrador(req);
            case "PROFESIONAL":
                return loginProfesional(req);
            default:
                throw new IllegalArgumentException("Tipo de usuario no válido");
        }
    }

    private AuthResponse loginUsuaria(LoginRequest req) {
        Usuaria usuaria = usuariaRepository.findByEmail(req.getEmail())
                .orElseThrow(() -> new IllegalArgumentException("Credenciales incorrectas"));
        validarPassword(req.getPassword(), usuaria.getPassword());
        String token = jwtUtil.generarToken(usuaria.getId(), "USUARIA", usuaria.getNombre());
        return new AuthResponse(token, "USUARIA", usuaria.getId(), usuaria.getNombre());
    }

    private AuthResponse loginAdministrador(LoginRequest req) {
        Administrador admin = administradorRepository.findByEmail(req.getEmail())
                .orElseThrow(() -> new IllegalArgumentException("Credenciales incorrectas"));
        validarPassword(req.getPassword(), admin.getPassword());
        String token = jwtUtil.generarToken(admin.getId(), "ADMINISTRADOR", admin.getNombre());
        return new AuthResponse(token, "ADMINISTRADOR", admin.getId(), admin.getNombre());
    }

    private AuthResponse loginProfesional(LoginRequest req) {
        Profesional profesional = profesionalRepository.findByEmail(req.getEmail())
                .orElseThrow(() -> new IllegalArgumentException("Credenciales incorrectas"));
        if (profesional.getPassword() == null) {
            throw new IllegalArgumentException("Este profesional no tiene contraseña configurada");
        }
        validarPassword(req.getPassword(), profesional.getPassword());
        String token = jwtUtil.generarToken(profesional.getId(), "PROFESIONAL", profesional.getNombreCompleto());
        return new AuthResponse(token, "PROFESIONAL", profesional.getId(), profesional.getNombreCompleto());
    }

    private void validarPassword(String ingresada, String hashGuardado) {
        if (!passwordEncoder.matches(ingresada, hashGuardado)) {
            throw new IllegalArgumentException("Credenciales incorrectas");
        }
    }
}
