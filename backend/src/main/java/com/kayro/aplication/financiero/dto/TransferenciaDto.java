package com.kayro.aplication.financiero.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import com.kayro.domain.financiero.wallet.enums.TipoWallet;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

@Data
@AllArgsConstructor
@Builder
public class TransferenciaDto {

    private BigDecimal monto;
    private LocalDateTime fecha;

    private Long remitenteId;
    private String remitenteUsername;
    private Long walletOrigenId;
    private TipoWallet tipoWalletOrigen;
    private BigDecimal saldoAnteriorOrigen;
    private BigDecimal saldoPosteriorOrigen;
    private Long transaccionEgresoId;

    private Long destinatarioId;
    private String destinatarioUsername;
    private Long walletDestinoId;
    private TipoWallet tipoWalletDestino;
    private BigDecimal saldoAnteriorDestino;
    private BigDecimal saldoPosteriorDestino;
    private Long transaccionIngresoId;
}
