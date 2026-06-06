package com.tienda.productos_backend.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.Data;

@Data
@Entity
@Table(name = "productos")
public class Producto {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false)
    @NotBlank(message = "El código no puede estar vacío")
    private String codigo;

    @NotBlank(message = "El nombre no puede estar vacío")
    private String nombre;

    private String descripcion;

    @PositiveOrZero(message = "El precio no puede ser negativo")
    private Double precio;

    @PositiveOrZero(message = "La cantidad no puede ser negativa")
    private Integer cantidad;

    private String estado;
}