package com.cesde.alertavioleta.controller;

import com.cesde.alertavioleta.config.SeguridadUtil;
import com.cesde.alertavioleta.dto.ApiResponse;
import com.cesde.alertavioleta.model.Profesional;
import com.cesde.alertavioleta.service.ProfesionalService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/profesionales")
public class ProfesionalController {

    private final ProfesionalService profesionalService;

    public ProfesionalController(ProfesionalService profesionalService) {
        this.profesionalService = profesionalService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<Profesional>>> listar() {
        List<Profesional> lista = profesionalService.listar();
        lista.forEach(p -> p.setPassword(null));
        return ResponseEntity.ok(ApiResponse.ok(lista));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Profesional>> crear(@RequestBody Profesional body) {
        if (!SeguridadUtil.esAdmin()) {
            return ResponseEntity.status(403).body(ApiResponse.error("Solo administrador"));
        }
        Profesional guardado = profesionalService.guardar(body);
        guardado.setPassword(null);
        return ResponseEntity.ok(ApiResponse.ok(guardado));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<Profesional>> editar(@PathVariable Integer id, @RequestBody Profesional body) {
        if (!SeguridadUtil.esAdmin() && !id.equals(SeguridadUtil.obtenerIdUsuario())) {
            return ResponseEntity.status(403).body(ApiResponse.error("No autorizado"));
        }
        body.setId(id);
        Profesional guardado = profesionalService.guardar(body);
        guardado.setPassword(null);
        return ResponseEntity.ok(ApiResponse.ok(guardado));
    }

    @PatchMapping("/{id}/disponibilidad")
    public ResponseEntity<ApiResponse<Profesional>> disponibilidad(
            @PathVariable Integer id,
            @RequestBody Map<String, String> body) {
        if (!id.equals(SeguridadUtil.obtenerIdUsuario()) && !SeguridadUtil.esAdmin()) {
            return ResponseEntity.status(403).body(ApiResponse.error("No autorizado"));
        }
        Profesional p = profesionalService.actualizarDisponibilidad(id, body.get("disponibilidad"));
        p.setPassword(null);
        return ResponseEntity.ok(ApiResponse.ok(p));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> eliminar(@PathVariable Integer id) {
        if (!SeguridadUtil.esAdmin()) {
            return ResponseEntity.status(403).body(ApiResponse.error("Solo administrador"));
        }
        profesionalService.eliminar(id);
        return ResponseEntity.ok(ApiResponse.ok("Eliminado", null));
    }
}
