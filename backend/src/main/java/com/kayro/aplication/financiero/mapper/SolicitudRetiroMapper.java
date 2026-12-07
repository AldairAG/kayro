package com.kayro.aplication.financiero.mapper;

import com.kayro.aplication.financiero.dto.SolicitudRetiroDto;
import com.kayro.domain.financiero.solicitud.SolicitudRetiro;

public final class SolicitudRetiroMapper {

    private SolicitudRetiroMapper() {
    }

    public static SolicitudRetiroDto toDto(SolicitudRetiro solicitud) {
        return SolicitudRetiroDto.builder()
                .id(solicitud.getId())
                .tipoSolicitud(solicitud.getTipoSolicitud())
                .monto(solicitud.getMonto())
                .comision(solicitud.getComision())
                .montoNeto(solicitud.getMontoNeto())
                .estadoSolicitud(solicitud.getEstadoSolicitud())
                .descripcion(solicitud.getDescripcion())
                .fechaSolicitud(solicitud.getFechaSolicitud())
                .walletId(solicitud.getWallet().getId())
                .tipoWallet(solicitud.getWallet().getTipo())
                .usuarioId(solicitud.getUsuario().getId())
                .username(solicitud.getUsuario().getUsername())
                .build();
    }
}
