package com.kayro.aplication.financiero.mapper;

import com.kayro.aplication.financiero.dto.FacturaDto;
import com.kayro.domain.financiero.facturas.Factura;

public final class FacturaMapper {

    private FacturaMapper() {
    }

    public static FacturaDto toDto(Factura factura) {
        return FacturaDto.builder()
                .id(factura.getId())
                .codigo(factura.getCodigo())
                .monto(factura.getMonto())
                .tipoPaquete(factura.getTipoPaquete())
                .estadoSolicitud(factura.getEstadoSolicitud())
                .createdAt(factura.getCreatedAt())
                .updatedAt(factura.getUpdatedAt())
                .beneficiarioId(factura.getUsuario() != null ? factura.getUsuario().getId() : null)
                .beneficiarioUsername(factura.getUsuario() != null ? factura.getUsuario().getUsername() : null)
                .pagadorId(factura.getPagador() != null ? factura.getPagador().getId() : null)
                .pagadorUsername(factura.getPagador() != null ? factura.getPagador().getUsername() : null)
                .build();
    }
}
