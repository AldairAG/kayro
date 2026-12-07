package com.kayro.aplication.financiero.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import com.kayro.domain.financiero.solicitud.enums.EstadoSolicitud;
import com.kayro.domain.financiero.solicitud.enums.TipoSolicitud;
import com.kayro.domain.financiero.wallet.enums.TipoWallet;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

@Data
@AllArgsConstructor
@Builder
public class SolicitudRetiroDto {

    private Long id;
    private TipoSolicitud tipoSolicitud;
    private BigDecimal monto;
    private BigDecimal comision;
    private BigDecimal montoNeto;
    private EstadoSolicitud estadoSolicitud;
    private String descripcion;
    private LocalDateTime fechaSolicitud;
    private Long walletId;
    private TipoWallet tipoWallet;
    private Long usuarioId;
    private String username;
}
