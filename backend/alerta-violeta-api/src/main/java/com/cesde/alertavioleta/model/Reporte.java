package com.cesde.alertavioleta.model;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

/**
 * Entidad de reportes y emergencias (tabla ReporteAVF).
 */
@Entity
@Table(name = "ReporteAVF")
public class Reporte {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_reporteAVF")
    private Integer id;

    @Column(name = "id_usuariaAVF", nullable = false)
    private Integer idUsuaria;

    @Column(nullable = false, length = 120)
    private String nombre;

    @Column(nullable = false, length = 20)
    private String telefono;

    @Column(length = 150)
    private String email;

    @Column(name = "tipo_violencia", nullable = false, length = 100)
    private String tipoViolencia;

    @Column(name = "otra_violencia", length = 300)
    private String otraViolencia;

    @Column(nullable = false, length = 1500)
    private String descripcion;

    @Column(nullable = false, length = 250)
    private String ubicacion;

    @Column(nullable = false, length = 100)
    private String ciudad;

    @Column(name = "fecha_incidente", nullable = false)
    private LocalDate fechaIncidente;

    @Column(name = "nivel_urgencia", nullable = false, length = 30)
    private String nivelUrgencia;

    @Column(length = 40)
    private String estado;

    @Column(name = "es_emergencia", nullable = false)
    private Boolean esEmergencia = false;

    @Column(name = "fecha_reporte")
    private LocalDateTime fechaReporte;

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public Integer getIdUsuaria() {
        return idUsuaria;
    }

    public void setIdUsuaria(Integer idUsuaria) {
        this.idUsuaria = idUsuaria;
    }

    public String getNombre() {
        return nombre;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public String getTelefono() {
        return telefono;
    }

    public void setTelefono(String telefono) {
        this.telefono = telefono;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getTipoViolencia() {
        return tipoViolencia;
    }

    public void setTipoViolencia(String tipoViolencia) {
        this.tipoViolencia = tipoViolencia;
    }

    public String getOtraViolencia() {
        return otraViolencia;
    }

    public void setOtraViolencia(String otraViolencia) {
        this.otraViolencia = otraViolencia;
    }

    public String getDescripcion() {
        return descripcion;
    }

    public void setDescripcion(String descripcion) {
        this.descripcion = descripcion;
    }

    public String getUbicacion() {
        return ubicacion;
    }

    public void setUbicacion(String ubicacion) {
        this.ubicacion = ubicacion;
    }

    public String getCiudad() {
        return ciudad;
    }

    public void setCiudad(String ciudad) {
        this.ciudad = ciudad;
    }

    public LocalDate getFechaIncidente() {
        return fechaIncidente;
    }

    public void setFechaIncidente(LocalDate fechaIncidente) {
        this.fechaIncidente = fechaIncidente;
    }

    public String getNivelUrgencia() {
        return nivelUrgencia;
    }

    public void setNivelUrgencia(String nivelUrgencia) {
        this.nivelUrgencia = nivelUrgencia;
    }

    public String getEstado() {
        return estado;
    }

    public void setEstado(String estado) {
        this.estado = estado;
    }

    public Boolean getEsEmergencia() {
        return esEmergencia;
    }

    public void setEsEmergencia(Boolean esEmergencia) {
        this.esEmergencia = esEmergencia;
    }

    public LocalDateTime getFechaReporte() {
        return fechaReporte;
    }

    public void setFechaReporte(LocalDateTime fechaReporte) {
        this.fechaReporte = fechaReporte;
    }
}
