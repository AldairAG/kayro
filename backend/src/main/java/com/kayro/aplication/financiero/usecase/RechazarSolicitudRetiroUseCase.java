package com.kayro.aplication.financiero.usecase;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.kayro.aplication.financiero.dto.SolicitudRetiroDto;
import com.kayro.aplication.financiero.mapper.SolicitudRetiroMapper;
import com.kayro.domain.financiero.solicitud.SolicitudRetiro;
import com.kayro.domain.financiero.solicitud.SolicitudRetiroService;
import com.kayro.domain.financiero.solicitud.enums.EstadoSolicitud;
import com.kayro.domain.financiero.solicitud.error.SolicitudRetiroErrors;
import com.kayro.domain.financiero.wallet.Wallet;
import com.kayro.domain.financiero.wallet.WalletService;
import com.kayro.middleware.AppException;

import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class RechazarSolicitudRetiroUseCase {

    private final SolicitudRetiroService solicitudService;
    private final WalletService walletService;

    @Transactional
    public SolicitudRetiroDto execute(Long solicitudId) {
        SolicitudRetiro solicitud = solicitudService.findById(solicitudId);
        if (solicitud.getEstadoSolicitud() != EstadoSolicitud.PENDIENTE) {
            throw new AppException(SolicitudRetiroErrors.SOLICITUD_NO_PENDIENTE);
        }

        Wallet wallet = solicitud.getWallet();
        BigDecimal saldoActual = wallet.getSaldo() == null ? BigDecimal.ZERO : wallet.getSaldo();
        wallet.setSaldo(saldoActual.add(solicitud.getMonto()));
        wallet.setUpdatedAt(LocalDateTime.now());
        walletService.save(wallet);

        solicitud.setEstadoSolicitud(EstadoSolicitud.RECHAZADA);
        return SolicitudRetiroMapper.toDto(solicitudService.save(solicitud));
    }
}
