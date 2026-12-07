package com.kayro.domain.financiero.interescompuesto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Builder
@NoArgsConstructor
@AllArgsConstructor
@Data
public class InteresCompuesto {

    private Long id;
    private BigDecimal saldo;
    private LocalDateTime fechaInicio;
    private LocalDateTime fechaFin;
    private BigDecimal interes;
    private BigDecimal acumulado;
    private Boolean activo;
    private LocalDateTime updatedAt;
    private LocalDateTime createdAt;
}
