package com.kayro.aplication.hisotrial.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import com.kayro.domain.financiero.wallet.enums.TipoWallet;
import com.kayro.domain.hisotrial.enums.ConceptoTransaccion;
import com.kayro.domain.hisotrial.enums.TipoTransaccion;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class TransaccionHistorialDto {

    private Long id;
    private ConceptoTransaccion concepto;
    private TipoTransaccion tipo;
    private BigDecimal monto;
    private BigDecimal saldoAnterior;
    private BigDecimal saldoPosterior;
    private String descripcion;
    private LocalDateTime createdAt;
    private Long walletId;
    private String walletNombre;
    private TipoWallet walletTipo;
}
