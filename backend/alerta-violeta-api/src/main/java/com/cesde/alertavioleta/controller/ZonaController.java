package com.cesde.alertavioleta.controller;

import com.cesde.alertavioleta.config.SeguridadUtil;
import com.cesde.alertavioleta.dto.ApiResponse;
import com.cesde.alertavioleta.model.ZonaInsegura;
import com.cesde.alertavioleta.model.ZonaSegura;
import com.cesde.alertavioleta.service.ZonaService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
public class ZonaController {

    private final ZonaService zonaService;

    public ZonaController(ZonaService zonaService) {
        this.zonaService = zonaService;
    }

    @GetMapping("/api/zonas-seguras")
    public ResponseEntity<ApiResponse<List<ZonaSegura>>> listarSeguras(
            @RequestParam(required = false) String ciudad) {
        return ResponseEntity.ok(ApiResponse.ok(zonaService.listarZonasSeguras(ciudad)));
    }

    @PostMapping("/api/zonas-seguras")
    public ResponseEntity<ApiResponse<ZonaSegura>> crearSegura(@RequestBody ZonaSegura body) {
        if (!SeguridadUtil.esAdmin()) {
            return ResponseEntity.status(403).body(ApiResponse.error("Solo administrador"));
        }
        return ResponseEntity.ok(ApiResponse.ok(zonaService.guardarZonaSegura(body)));
    }

    @PutMapping("/api/zonas-seguras/{id}")
    public ResponseEntity<ApiResponse<ZonaSegura>> editarSegura(@PathVariable Integer id, @RequestBody ZonaSegura body) {
        if (!SeguridadUtil.esAdmin()) {
            return ResponseEntity.status(403).body(ApiResponse.error("Solo administrador"));
        }
        body.setId(id);
        return ResponseEntity.ok(ApiResponse.ok(zonaService.guardarZonaSegura(body)));
    }

    @DeleteMapping("/api/zonas-seguras/{id}")
    public ResponseEntity<ApiResponse<Void>> eliminarSegura(@PathVariable Integer id) {
        if (!SeguridadUtil.esAdmin()) {
            return ResponseEntity.status(403).body(ApiResponse.error("Solo administrador"));
        }
        zonaService.eliminarZonaSegura(id);
        return ResponseEntity.ok(ApiResponse.ok("Eliminada", null));
    }

    @GetMapping("/api/zonas-inseguras")
    public ResponseEntity<ApiResponse<List<ZonaInsegura>>> listarInseguras() {
        return ResponseEntity.ok(ApiResponse.ok(zonaService.listarZonasInseguras()));
    }

    @PostMapping("/api/zonas-inseguras")
    public ResponseEntity<ApiResponse<ZonaInsegura>> crearInsegura(@RequestBody ZonaInsegura body) {
        if (!SeguridadUtil.esAdmin()) {
            return ResponseEntity.status(403).body(ApiResponse.error("Solo administrador"));
        }
        return ResponseEntity.ok(ApiResponse.ok(zonaService.guardarZonaInsegura(body)));
    }

    @PutMapping("/api/zonas-inseguras/{id}")
    public ResponseEntity<ApiResponse<ZonaInsegura>> editarInsegura(@PathVariable Integer id, @RequestBody ZonaInsegura body) {
        if (!SeguridadUtil.esAdmin()) {
            return ResponseEntity.status(403).body(ApiResponse.error("Solo administrador"));
        }
        body.setId(id);
        return ResponseEntity.ok(ApiResponse.ok(zonaService.guardarZonaInsegura(body)));
    }

    @DeleteMapping("/api/zonas-inseguras/{id}")
    public ResponseEntity<ApiResponse<Void>> eliminarInsegura(@PathVariable Integer id) {
        if (!SeguridadUtil.esAdmin()) {
            return ResponseEntity.status(403).body(ApiResponse.error("Solo administrador"));
        }
        zonaService.eliminarZonaInsegura(id);
        return ResponseEntity.ok(ApiResponse.ok("Eliminada", null));
    }
}
