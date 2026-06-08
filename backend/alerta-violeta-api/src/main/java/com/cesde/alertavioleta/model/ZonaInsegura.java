package com.cesde.alertavioleta.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "ZonaInseguraAVF")
public class ZonaInsegura {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_zonaInseguraAVF")
    private Integer id;

    @Column(name = "nombre_zona", nullable = false, length = 150)
    private String nombreZona;

    @Column(nullable = false, length = 100)
    private String comuna;

    @Column(nullable = false, length = 100)
    private String ciudad;

    @Column(name = "nivel_riesgo", nullable = false)
    private Integer nivelRiesgo;

    @Column(name = "total_reportes", nullable = false)
    private Integer totalReportes;

    @Column(length = 1000)
    private String descripcion;

    @Column(name = "fecha_registro")
    private LocalDateTime fechaRegistro;

    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }
    public String getNombreZona() { return nombreZona; }
    public void setNombreZona(String nombreZona) { this.nombreZona = nombreZona; }
    public String getComuna() { return comuna; }
    public void setComuna(String comuna) { this.comuna = comuna; }
    public String getCiudad() { return ciudad; }
    public void setCiudad(String ciudad) { this.ciudad = ciudad; }
    public Integer getNivelRiesgo() { return nivelRiesgo; }
    public void setNivelRiesgo(Integer nivelRiesgo) { this.nivelRiesgo = nivelRiesgo; }
    public Integer getTotalReportes() { return totalReportes; }
    public void setTotalReportes(Integer totalReportes) { this.totalReportes = totalReportes; }
    public String getDescripcion() { return descripcion; }
    public void setDescripcion(String descripcion) { this.descripcion = descripcion; }
    public LocalDateTime getFechaRegistro() { return fechaRegistro; }
    public void setFechaRegistro(LocalDateTime fechaRegistro) { this.fechaRegistro = fechaRegistro; }
}
