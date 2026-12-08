package com.kayro.aplication.hisotrial.mapper;

import com.kayro.aplication.hisotrial.dto.TransaccionHistorialDto;
import com.kayro.domain.hisotrial.Transaccion;

public final class TransaccionHistorialMapper {

    private TransaccionHistorialMapper() {
    }

    public static TransaccionHistorialDto toDto(Transaccion transaccion) {
        return TransaccionHistorialDto.builder()
                .id(transaccion.getId())
                .concepto(transaccion.getConcepto())
                .tipo(transaccion.getTipo())
                .monto(transaccion.getMonto())
                .saldoAnterior(transaccion.getSaldoAnterior())
                .saldoPosterior(transaccion.getSaldoPosterior())
                .descripcion(transaccion.getDescripcion())
                .createdAt(transaccion.getCreatedAt())
                .walletId(transaccion.getWallet() == null ? null : transaccion.getWallet().getId())
                .walletNombre(transaccion.getWallet() == null ? null : transaccion.getWallet().getNombre())
                .walletTipo(transaccion.getWallet() == null ? null : transaccion.getWallet().getTipo())
                .build();
    }
}
