package com.kayro.aplication.financiero.mapper;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import com.kayro.aplication.financiero.dto.TransferenciaDto;
import com.kayro.domain.financiero.wallet.Wallet;
import com.kayro.domain.hisotrial.Transaccion;
import com.kayro.domain.identidad.usuario.Usuario;

public final class TransferenciaMapper {

    private TransferenciaMapper() {
    }

    public static TransferenciaDto toDto(
            BigDecimal monto,
            LocalDateTime fecha,
            Usuario remitente,
            Wallet walletOrigen,
            BigDecimal saldoAnteriorOrigen,
            BigDecimal saldoPosteriorOrigen,
            Transaccion egreso,
            Usuario destinatario,
            Wallet walletDestino,
            BigDecimal saldoAnteriorDestino,
            BigDecimal saldoPosteriorDestino,
            Transaccion ingreso) {
        return TransferenciaDto.builder()
                .monto(monto)
                .fecha(fecha)
                .remitenteId(remitente.getId())
                .remitenteUsername(remitente.getUsername())
                .walletOrigenId(walletOrigen.getId())
                .tipoWalletOrigen(walletOrigen.getTipo())
                .saldoAnteriorOrigen(saldoAnteriorOrigen)
                .saldoPosteriorOrigen(saldoPosteriorOrigen)
                .transaccionEgresoId(egreso.getId())
                .destinatarioId(destinatario.getId())
                .destinatarioUsername(destinatario.getUsername())
                .walletDestinoId(walletDestino.getId())
                .tipoWalletDestino(walletDestino.getTipo())
                .saldoAnteriorDestino(saldoAnteriorDestino)
                .saldoPosteriorDestino(saldoPosteriorDestino)
                .transaccionIngresoId(ingreso.getId())
                .build();
    }
}
