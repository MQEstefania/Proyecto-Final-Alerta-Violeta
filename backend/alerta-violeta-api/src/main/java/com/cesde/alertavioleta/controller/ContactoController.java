package com.cesde.alertavioleta.controller;

import com.cesde.alertavioleta.config.SeguridadUtil;
import com.cesde.alertavioleta.dto.ApiResponse;
import com.cesde.alertavioleta.model.ContactoEmergencia;
import com.cesde.alertavioleta.service.ContactoService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/contactos")
public class ContactoController {

    private final ContactoService contactoService;

    public ContactoController(ContactoService contactoService) {
        this.contactoService = contactoService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<ContactoEmergencia>>> listar() {
        Integer id = SeguridadUtil.obtenerIdUsuario();
        return ResponseEntity.ok(ApiResponse.ok(contactoService.listarPorUsuaria(id)));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<ContactoEmergencia>> crear(@RequestBody ContactoEmergencia body) {
        Integer id = SeguridadUtil.obtenerIdUsuario();
        return ResponseEntity.ok(ApiResponse.ok(contactoService.crear(id, body)));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<ContactoEmergencia>> editar(@PathVariable Integer id, @RequestBody ContactoEmergencia body) {
        return ResponseEntity.ok(ApiResponse.ok(contactoService.actualizar(id, body)));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> eliminar(@PathVariable Integer id) {
        contactoService.eliminar(id);
        return ResponseEntity.ok(ApiResponse.ok("Eliminado", null));
    }
}
