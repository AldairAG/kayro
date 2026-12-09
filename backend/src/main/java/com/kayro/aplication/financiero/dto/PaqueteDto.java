package com.kayro.aplication.financiero.dto;

import com.kayro.domain.financiero.paquetes.enums.TipoPaquete;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

@Data
@AllArgsConstructor
@Builder
public class PaqueteDto {
    private Long id;
    private String nombre;
    private String descripcion;
    private Double precio;
    private Boolean activo;
    private TipoPaquete tipoPaquete;
}