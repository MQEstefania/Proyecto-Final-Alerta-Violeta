package com.cesde.alertavioleta.dto;

/** Respuesta estándar de autenticación con JWT. */
public class AuthResponse {

    private String token;
    private String rol;
    private Integer id;
    private String nombre;

    public AuthResponse() {}

    public AuthResponse(String token, String rol, Integer id, String nombre) {
        this.token = token;
        this.rol = rol;
        this.id = id;
        this.nombre = nombre;
    }

    public String getToken() { return token; }
    public void setToken(String token) { this.token = token; }
    public String getRol() { return rol; }
    public void setRol(String rol) { this.rol = rol; }
    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }
    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }
}
