package com.kayro.aplication.identidad.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

@Data
@AllArgsConstructor
@Builder
public class PerfilActualDto {
    private Long id;
    private String nombre;
    private String apellidos;
    private String telefono;
    private String pais;
    private String lada;
    private String fotoPerfilName;
}
