package com.kayro.aplication.financiero.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import com.kayro.domain.financiero.paquetes.enums.TipoPaquete;
import com.kayro.domain.financiero.solicitud.enums.EstadoSolicitud;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

@Data
@AllArgsConstructor
@Builder
public class FacturaDto {

    private Long id;
    private String codigo;
    private BigDecimal monto;
    private TipoPaquete tipoPaquete;
    private EstadoSolicitud estadoSolicitud;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private Long beneficiarioId;
    private String beneficiarioUsername;
    private Long pagadorId;
    private String pagadorUsername;
}
