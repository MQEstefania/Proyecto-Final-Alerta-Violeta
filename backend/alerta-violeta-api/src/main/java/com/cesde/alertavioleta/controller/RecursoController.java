package com.cesde.alertavioleta.controller;

import com.cesde.alertavioleta.config.SeguridadUtil;
import com.cesde.alertavioleta.dto.ApiResponse;
import com.cesde.alertavioleta.model.RecursoApoyo;
import com.cesde.alertavioleta.service.RecursoService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/recursos")
public class RecursoController {

    private final RecursoService recursoService;

    public RecursoController(RecursoService recursoService) {
        this.recursoService = recursoService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<RecursoApoyo>>> listar(@RequestParam(required = false) String tipo) {
        return ResponseEntity.ok(ApiResponse.ok(recursoService.listar(tipo)));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<RecursoApoyo>> crear(@RequestBody RecursoApoyo body) {
        if (!SeguridadUtil.esAdmin()) {
            return ResponseEntity.status(403).body(ApiResponse.error("Solo administrador"));
        }
        return ResponseEntity.ok(ApiResponse.ok(recursoService.guardar(body)));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<RecursoApoyo>> editar(@PathVariable Integer id, @RequestBody RecursoApoyo body) {
        if (!SeguridadUtil.esAdmin()) {
            return ResponseEntity.status(403).body(ApiResponse.error("Solo administrador"));
        }
        body.setId(id);
        return ResponseEntity.ok(ApiResponse.ok(recursoService.guardar(body)));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> eliminar(@PathVariable Integer id) {
        if (!SeguridadUtil.esAdmin()) {
            return ResponseEntity.status(403).body(ApiResponse.error("Solo administrador"));
        }
        recursoService.eliminar(id);
        return ResponseEntity.ok(ApiResponse.ok("Eliminado", null));
    }
}
