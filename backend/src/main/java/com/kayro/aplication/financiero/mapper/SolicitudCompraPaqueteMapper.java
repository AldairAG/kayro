package com.kayro.aplication.financiero.mapper;

import com.kayro.aplication.financiero.dto.SolicitudCompraPaqueteDto;
import com.kayro.domain.financiero.solicitud.SolicitudCompraPaquete;

public final class SolicitudCompraPaqueteMapper {

    private SolicitudCompraPaqueteMapper() {
    }

    public static SolicitudCompraPaqueteDto toDto(SolicitudCompraPaquete solicitud) {
        return SolicitudCompraPaqueteDto.builder()
                .id(solicitud.getId())
                .tipoSolicitud(solicitud.getTipoSolicitud())
                .tipoPaquete(solicitud.getTipoPaquete())
                .monto(solicitud.getMonto())
                .estadoSolicitud(solicitud.getEstadoSolicitud())
                .descripcion(solicitud.getDescripcion())
                .fechaSolicitud(solicitud.getFechaSolicitud())
                .usuarioId(solicitud.getUsuario().getId())
                .username(solicitud.getUsuario().getUsername())
                .build();
    }
}
