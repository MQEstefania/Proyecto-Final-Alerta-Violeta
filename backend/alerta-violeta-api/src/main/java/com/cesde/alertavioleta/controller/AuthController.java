package com.cesde.alertavioleta.controller;

import com.cesde.alertavioleta.dto.ApiResponse;
import com.cesde.alertavioleta.dto.AuthResponse;
import com.cesde.alertavioleta.dto.LoginRequest;
import com.cesde.alertavioleta.dto.RegistroUsuariaRequest;
import com.cesde.alertavioleta.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/registro")
    public ResponseEntity<ApiResponse<AuthResponse>> registro(@Valid @RequestBody RegistroUsuariaRequest body) {
        try {
            AuthResponse auth = authService.registrarUsuaria(body);
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(ApiResponse.ok("Registro exitoso. Bienvenida a Alerta Violeta.", auth));
        } catch (IllegalArgumentException ex) {
            return ResponseEntity.badRequest().body(ApiResponse.error(ex.getMessage()));
        }
    }

    @PostMapping("/login")
    public ResponseEntity<ApiResponse<AuthResponse>> login(@Valid @RequestBody LoginRequest body) {
        try {
            AuthResponse auth = authService.login(body);
            return ResponseEntity.ok(ApiResponse.ok("Inicio de sesión exitoso", auth));
        } catch (IllegalArgumentException ex) {
            return ResponseEntity.badRequest().body(ApiResponse.error(ex.getMessage()));
        }
    }
}
