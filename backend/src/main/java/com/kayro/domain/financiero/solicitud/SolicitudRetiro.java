package com.kayro.domain.financiero.solicitud;

import java.math.BigDecimal;

import com.kayro.domain.financiero.wallet.Wallet;
import com.kayro.domain.identidad.usuario.Usuario;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.Data;
import lombok.EqualsAndHashCode;

@Entity
@Table(name = "solicitudes_retiro")
@Data
@EqualsAndHashCode(callSuper = true)
public class SolicitudRetiro extends Solicitud {

    @Column(nullable = false, precision = 19, scale = 4)
    private BigDecimal monto;

    @Column(nullable = false, precision = 19, scale = 4)
    private BigDecimal comision;

    @Column(nullable = false, precision = 19, scale = 4)
    private BigDecimal montoNeto;

    @Column(nullable = false, precision = 19, scale = 4)
    private BigDecimal saldoAnterior;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "wallet_id", nullable = false)
    private Wallet wallet;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "usuario_id", nullable = false)
    private Usuario usuario;

    public static String generarDescripcion(BigDecimal monto, BigDecimal comision, BigDecimal montoNeto) {
        return "Solicitud de retiro por $" + monto
                + " (comisión $" + comision
                + ", neto $" + montoNeto + ")";
    }
}
