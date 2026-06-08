package com.cesde.alertavioleta.controller;

import com.cesde.alertavioleta.config.SeguridadUtil;
import com.cesde.alertavioleta.dto.ApiResponse;
import com.cesde.alertavioleta.dto.ReporteRequest;
import com.cesde.alertavioleta.model.Reporte;
import com.cesde.alertavioleta.service.ReporteService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/reportes")
public class ReporteController {

    private final ReporteService reporteService;

    public ReporteController(ReporteService reporteService) {
        this.reporteService = reporteService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<Reporte>>> listarTodos() {
        if (!SeguridadUtil.esAdmin()) {
            return ResponseEntity.status(403).body(ApiResponse.error("Solo administrador"));
        }
        return ResponseEntity.ok(ApiResponse.ok(reporteService.listarTodos()));
    }

    @GetMapping("/mis-reportes")
    public ResponseEntity<ApiResponse<List<Reporte>>> misReportes() {
        Integer id = SeguridadUtil.obtenerIdUsuario();
        return ResponseEntity.ok(ApiResponse.ok(reporteService.listarPorUsuaria(id)));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Reporte>> crear(@Valid @RequestBody ReporteRequest body) {
        Integer id = SeguridadUtil.obtenerIdUsuario();
        Reporte creado = reporteService.crear(id, body);
        return ResponseEntity.ok(ApiResponse.ok("Reporte registrado", creado));
    }

    @PatchMapping("/{id}/estado")
    public ResponseEntity<ApiResponse<Reporte>> cambiarEstado(
            @PathVariable Integer id,
            @RequestBody Map<String, String> body) {
        if (!SeguridadUtil.esAdmin()) {
            return ResponseEntity.status(403).body(ApiResponse.error("Solo administrador"));
        }
        Reporte actualizado = reporteService.actualizarEstado(id, body.get("estado"));
        return ResponseEntity.ok(ApiResponse.ok(actualizado));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> eliminar(@PathVariable Integer id) {
        if (!SeguridadUtil.esAdmin()) {
            return ResponseEntity.status(403).body(ApiResponse.error("Solo administrador"));
        }
        reporteService.eliminar(id);
        return ResponseEntity.ok(ApiResponse.ok("Eliminado", null));
    }
}
