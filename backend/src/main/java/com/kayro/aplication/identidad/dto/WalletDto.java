package com.kayro.aplication.identidad.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import com.kayro.domain.financiero.wallet.enums.TipoWallet;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

@Data
@AllArgsConstructor
@Builder
public class WalletDto {
    private Long id;
    private String nombre;
    private TipoWallet tipo;
    private BigDecimal saldo;
    private Boolean activo;
    private Boolean esInteresCompuesto;
    private LocalDateTime updatedAt;
    private LocalDateTime createdAt;
}
