package com.kayro.aplication.financiero.usecase;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDateTime;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.kayro.aplication.financiero.dto.SolicitudRetiroDto;
import com.kayro.aplication.financiero.dto.SolicitudRetiroRequest;
import com.kayro.aplication.financiero.mapper.SolicitudRetiroMapper;
import com.kayro.domain.financiero.solicitud.SolicitudRetiro;
import com.kayro.domain.financiero.solicitud.SolicitudRetiroService;
import com.kayro.domain.financiero.solicitud.enums.EstadoSolicitud;
import com.kayro.domain.financiero.solicitud.enums.TipoSolicitud;
import com.kayro.domain.financiero.solicitud.error.SolicitudRetiroErrors;
import com.kayro.domain.financiero.wallet.Wallet;
import com.kayro.domain.financiero.wallet.WalletService;
import com.kayro.domain.identidad.auth.AuthService;
import com.kayro.domain.identidad.usuario.Usuario;
import com.kayro.middleware.AppException;

import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class CrearSolicitudRetiroUseCase {

    private static final BigDecimal COMISION = new BigDecimal("0.05");

    private final SolicitudRetiroService solicitudService;
    private final WalletService walletService;
    private final AuthService authService;

    @Transactional
    public SolicitudRetiroDto execute(SolicitudRetiroRequest request) {
        Usuario usuario = authService.getCurrentUser();
        Wallet wallet = walletService.findByIdForUsuario(request.getWalletId(), usuario);

        BigDecimal monto = request.getMonto().setScale(4, RoundingMode.HALF_UP);
        BigDecimal comisionMonto = monto.multiply(COMISION).setScale(4, RoundingMode.HALF_UP);
        BigDecimal montoNeto = monto.subtract(comisionMonto).setScale(4, RoundingMode.HALF_UP);

        BigDecimal saldoActual = wallet.getSaldo() == null ? BigDecimal.ZERO : wallet.getSaldo();
        if (saldoActual.compareTo(monto) < 0) {
            throw new AppException(SolicitudRetiroErrors.SALDO_INSUFICIENTE);
        }

        BigDecimal saldoPosterior = saldoActual.subtract(monto);
        wallet.setSaldo(saldoPosterior);
        wallet.setUpdatedAt(LocalDateTime.now());
        walletService.save(wallet);

        SolicitudRetiro solicitud = new SolicitudRetiro();
        solicitud.setUsuario(usuario);
        solicitud.setWallet(wallet);
        solicitud.setTipoSolicitud(TipoSolicitud.RETIRO);
        solicitud.setMonto(monto);
        solicitud.setComision(comisionMonto);
        solicitud.setMontoNeto(montoNeto);
        solicitud.setSaldoAnterior(saldoActual);
        solicitud.setEstadoSolicitud(EstadoSolicitud.PENDIENTE);
        solicitud.setFechaSolicitud(LocalDateTime.now());
        solicitud.setDescripcion(SolicitudRetiro.generarDescripcion(monto, comisionMonto, montoNeto));

        return SolicitudRetiroMapper.toDto(solicitudService.save(solicitud));
    }
}
