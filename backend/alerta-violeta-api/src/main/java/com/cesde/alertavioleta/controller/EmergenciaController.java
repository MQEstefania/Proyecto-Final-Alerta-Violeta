package com.cesde.alertavioleta.controller;

import com.cesde.alertavioleta.config.SeguridadUtil;
import com.cesde.alertavioleta.dto.ApiResponse;
import com.cesde.alertavioleta.dto.EmergenciaRequest;
import com.cesde.alertavioleta.model.Reporte;
import com.cesde.alertavioleta.service.ReporteService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/emergencias")
public class EmergenciaController {

    private final ReporteService reporteService;

    public EmergenciaController(ReporteService reporteService) {
        this.reporteService = reporteService;
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Map<String, Object>>> activar(@RequestBody EmergenciaRequest body) {
        Integer idUsuaria = SeguridadUtil.obtenerIdUsuario();
        Reporte reporte = reporteService.crearEmergencia(idUsuaria, body.getUbicacion());

        Map<String, Object> resultado = new HashMap<>();
        resultado.put("reporte", reporte);
        resultado.put("mensajeSimulado", "Se simuló el envío de alerta a tus contactos de confianza y líneas de apoyo.");
        resultado.put("linea123", "123");

        return ResponseEntity.ok(ApiResponse.ok("Emergencia registrada correctamente", resultado));
    }

    @GetMapping("/mis-emergencias")
    public ResponseEntity<ApiResponse<List<Reporte>>> misEmergencias() {
        Integer id = SeguridadUtil.obtenerIdUsuario();
        List<Reporte> lista = reporteService.listarPorUsuaria(id).stream()
                .filter(r -> Boolean.TRUE.equals(r.getEsEmergencia()))
                .collect(Collectors.toList());
        return ResponseEntity.ok(ApiResponse.ok(lista));
    }
}
