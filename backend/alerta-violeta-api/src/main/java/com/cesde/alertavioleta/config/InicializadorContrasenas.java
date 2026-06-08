package com.cesde.alertavioleta.config;

import com.cesde.alertavioleta.model.Administrador;
import com.cesde.alertavioleta.model.Profesional;
import com.cesde.alertavioleta.model.Usuaria;
import com.cesde.alertavioleta.repository.AdministradorRepository;
import com.cesde.alertavioleta.repository.ProfesionalRepository;
import com.cesde.alertavioleta.repository.UsuariaRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

/**
 * Asegura que las cuentas de ejemplo tengan contraseña BCrypt "Alerta123".
 * Útil cuando el script SQL trae un hash de ejemplo que no coincide.
 */
@Component
public class InicializadorContrasenas implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(InicializadorContrasenas.class);

    private final UsuariaRepository usuariaRepository;
    private final AdministradorRepository administradorRepository;
    private final ProfesionalRepository profesionalRepository;
    private final PasswordEncoder passwordEncoder;

    public InicializadorContrasenas(
            UsuariaRepository usuariaRepository,
            AdministradorRepository administradorRepository,
            ProfesionalRepository profesionalRepository,
            PasswordEncoder passwordEncoder) {
        this.usuariaRepository = usuariaRepository;
        this.administradorRepository = administradorRepository;
        this.profesionalRepository = profesionalRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        try {
            String hash = passwordEncoder.encode("Alerta123");
            usuariaRepository.findAll().forEach(u -> actualizarSiNecesario(u, hash));
            administradorRepository.findAll().forEach(a -> actualizarAdminSiNecesario(a, hash));
            profesionalRepository.findAll().forEach(p -> actualizarProfSiNecesario(p, hash));
            log.info("Contraseñas de demo sincronizadas (Alerta123)");
        } catch (Exception ex) {
            log.warn("No se pudo conectar a SQL Server al iniciar: {}. Ejecuta database/CREAR_USUARIO_SQL_API.sql en SSMS (modo mixto + login alerta_api).", ex.getMessage());
        }
    }

    private void actualizarSiNecesario(Usuaria u, String hash) {
        if (u.getPassword() == null || !passwordEncoder.matches("Alerta123", u.getPassword())) {
            u.setPassword(hash);
            usuariaRepository.save(u);
        }
    }

    private void actualizarAdminSiNecesario(Administrador a, String hash) {
        if (a.getPassword() == null || !passwordEncoder.matches("Alerta123", a.getPassword())) {
            a.setPassword(hash);
            administradorRepository.save(a);
        }
    }

    private void actualizarProfSiNecesario(Profesional p, String hash) {
        if (p.getPassword() == null || !passwordEncoder.matches("Alerta123", p.getPassword())) {
            p.setPassword(hash);
            profesionalRepository.save(p);
        }
    }
}
