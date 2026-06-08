package com.cesde.alertavioleta.controller;

import com.cesde.alertavioleta.config.SeguridadUtil;
import com.cesde.alertavioleta.dto.ApiResponse;
import com.cesde.alertavioleta.dto.CitaRequest;
import com.cesde.alertavioleta.model.Cita;
import com.cesde.alertavioleta.service.CitaService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/citas")
public class CitaController {

    private final CitaService citaService;

    public CitaController(CitaService citaService) {
        this.citaService = citaService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<Cita>>> todas() {
        if (!SeguridadUtil.esAdmin()) {
            return ResponseEntity.status(403).body(ApiResponse.error("Solo administrador"));
        }
        return ResponseEntity.ok(ApiResponse.ok(citaService.listarTodas()));
    }

    @GetMapping("/mis-citas")
    public ResponseEntity<ApiResponse<List<Cita>>> misCitas() {
        Integer id = SeguridadUtil.obtenerIdUsuario();
        if (SeguridadUtil.esProfesional()) {
            return ResponseEntity.ok(ApiResponse.ok(citaService.listarPorProfesional(id)));
        }
        return ResponseEntity.ok(ApiResponse.ok(citaService.listarPorUsuaria(id)));
    }

    @GetMapping("/profesional")
    public ResponseEntity<ApiResponse<List<Cita>>> citasProfesional() {
        Integer id = SeguridadUtil.obtenerIdUsuario();
        return ResponseEntity.ok(ApiResponse.ok(citaService.listarPorProfesional(id)));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Cita>> agendar(@Valid @RequestBody CitaRequest body) {
        Integer id = SeguridadUtil.obtenerIdUsuario();
        return ResponseEntity.ok(ApiResponse.ok("Cita agendada", citaService.agendar(id, body)));
    }

    @PatchMapping("/{id}/cancelar")
    public ResponseEntity<ApiResponse<Cita>> cancelar(@PathVariable Integer id) {
        return ResponseEntity.ok(ApiResponse.ok(citaService.cancelar(id)));
    }

    @PatchMapping("/{id}/estado")
    public ResponseEntity<ApiResponse<Cita>> estado(@PathVariable Integer id, @RequestBody Map<String, String> body) {
        try {
            Integer idActor = SeguridadUtil.obtenerIdUsuario();
            String rol = SeguridadUtil.obtenerRol();
            Cita actualizada = citaService.actualizarEstado(id, body.get("estado"), idActor, rol);
            return ResponseEntity.ok(ApiResponse.ok("Estado actualizado", actualizada));
        } catch (IllegalArgumentException ex) {
            return ResponseEntity.badRequest().body(ApiResponse.error(ex.getMessage()));
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> eliminar(@PathVariable Integer id) {
        if (!SeguridadUtil.esAdmin()) {
            return ResponseEntity.status(403).body(ApiResponse.error("Solo administrador"));
        }
        citaService.eliminar(id);
        return ResponseEntity.ok(ApiResponse.ok("Eliminada", null));
    }
}
