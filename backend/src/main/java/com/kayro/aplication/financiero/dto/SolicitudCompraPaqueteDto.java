package com.kayro.aplication.financiero.dto;

import java.time.LocalDateTime;

import com.kayro.domain.financiero.paquetes.enums.TipoPaquete;
import com.kayro.domain.financiero.solicitud.enums.EstadoSolicitud;
import com.kayro.domain.financiero.solicitud.enums.TipoSolicitud;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

@Data
@AllArgsConstructor
@Builder
public class SolicitudCompraPaqueteDto {

    private Long id;
    private TipoSolicitud tipoSolicitud;
    private TipoPaquete tipoPaquete;
    private Double monto;
    private EstadoSolicitud estadoSolicitud;
    private String descripcion;
    private LocalDateTime fechaSolicitud;
    private Long usuarioId;
    private String username;
}
