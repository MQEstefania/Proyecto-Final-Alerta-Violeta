package com.cesde.alertavioleta.controller;

import com.cesde.alertavioleta.config.SeguridadUtil;
import com.cesde.alertavioleta.dto.ApiResponse;
import com.cesde.alertavioleta.model.Usuaria;
import com.cesde.alertavioleta.service.UsuariaService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/usuarias")
public class UsuariaController {

    private final UsuariaService usuariaService;

    public UsuariaController(UsuariaService usuariaService) {
        this.usuariaService = usuariaService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<Usuaria>>> listar() {
        if (!SeguridadUtil.esAdmin()) {
            return ResponseEntity.status(403).body(ApiResponse.error("Solo administrador"));
        }
        return ResponseEntity.ok(ApiResponse.ok(usuariaService.listar()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Usuaria>> obtener(@PathVariable Integer id) {
        Integer idSesion = SeguridadUtil.obtenerIdUsuario();
        if (!SeguridadUtil.esAdmin() && !id.equals(idSesion)) {
            return ResponseEntity.status(403).body(ApiResponse.error("No autorizado"));
        }
        Usuaria u = usuariaService.obtener(id);
        u.setPassword(null);
        return ResponseEntity.ok(ApiResponse.ok(u));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<Usuaria>> actualizar(@PathVariable Integer id, @RequestBody Usuaria body) {
        Integer idSesion = SeguridadUtil.obtenerIdUsuario();
        if (!SeguridadUtil.esAdmin() && !id.equals(idSesion)) {
            return ResponseEntity.status(403).body(ApiResponse.error("No autorizado"));
        }
        Usuaria actualizada = usuariaService.actualizar(id, body);
        actualizada.setPassword(null);
        return ResponseEntity.ok(ApiResponse.ok(actualizada));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> eliminar(@PathVariable Integer id) {
        if (!SeguridadUtil.esAdmin()) {
            return ResponseEntity.status(403).body(ApiResponse.error("Solo administrador"));
        }
        usuariaService.eliminar(id);
        return ResponseEntity.ok(ApiResponse.ok("Eliminada", null));
    }
}
