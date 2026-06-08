package com.cesde.alertavioleta.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;

public class ReporteRequest {

    @NotBlank
    private String tipoViolencia;
    private String otraViolencia;

    @NotBlank
    private String descripcion;

    @NotBlank
    private String ubicacion;

    @NotBlank
    private String ciudad;

    @NotNull
    private LocalDate fechaIncidente;

    @NotBlank
    private String nivelUrgencia;

    public String getTipoViolencia() { return tipoViolencia; }
    public void setTipoViolencia(String tipoViolencia) { this.tipoViolencia = tipoViolencia; }
    public String getOtraViolencia() { return otraViolencia; }
    public void setOtraViolencia(String otraViolencia) { this.otraViolencia = otraViolencia; }
    public String getDescripcion() { return descripcion; }
    public void setDescripcion(String descripcion) { this.descripcion = descripcion; }
    public String getUbicacion() { return ubicacion; }
    public void setUbicacion(String ubicacion) { this.ubicacion = ubicacion; }
    public String getCiudad() { return ciudad; }
    public void setCiudad(String ciudad) { this.ciudad = ciudad; }
    public LocalDate getFechaIncidente() { return fechaIncidente; }
    public void setFechaIncidente(LocalDate fechaIncidente) { this.fechaIncidente = fechaIncidente; }
    public String getNivelUrgencia() { return nivelUrgencia; }
    public void setNivelUrgencia(String nivelUrgencia) { this.nivelUrgencia = nivelUrgencia; }
}
