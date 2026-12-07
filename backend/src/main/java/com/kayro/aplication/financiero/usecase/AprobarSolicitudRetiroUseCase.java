package com.kayro.aplication.financiero.usecase;

import java.time.LocalDateTime;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.kayro.aplication.financiero.dto.SolicitudRetiroDto;
import com.kayro.aplication.financiero.mapper.SolicitudRetiroMapper;
import com.kayro.domain.financiero.solicitud.SolicitudRetiro;
import com.kayro.domain.financiero.solicitud.SolicitudRetiroService;
import com.kayro.domain.financiero.solicitud.enums.EstadoSolicitud;
import com.kayro.domain.financiero.solicitud.error.SolicitudRetiroErrors;
import com.kayro.domain.financiero.wallet.enums.TipoWallet;
import com.kayro.domain.hisotrial.Transaccion;
import com.kayro.domain.hisotrial.TransaccionService;
import com.kayro.domain.hisotrial.enums.ConceptoTransaccion;
import com.kayro.domain.hisotrial.enums.TipoTransaccion;
import com.kayro.middleware.AppException;

import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class AprobarSolicitudRetiroUseCase {

    private final SolicitudRetiroService solicitudService;
    private final TransaccionService transaccionService;

    @Transactional
    public SolicitudRetiroDto execute(Long solicitudId) {
        SolicitudRetiro solicitud = solicitudService.findById(solicitudId);
        validarPendiente(solicitud);

        LocalDateTime ahora = LocalDateTime.now();
        Transaccion transaccion = Transaccion.builder()
                .concepto(resolverConcepto(solicitud.getWallet().getTipo()))
                .tipo(TipoTransaccion.RETIRO)
                .monto(solicitud.getMonto())
                .saldoAnterior(solicitud.getSaldoAnterior())
                .saldoPosterior(solicitud.getSaldoAnterior().subtract(solicitud.getMonto()))
                .usuario(solicitud.getUsuario())
                .wallet(solicitud.getWallet())
                .createdAt(ahora)
                .updatedAt(ahora)
                .build();
        transaccionService.save(transaccion);

        solicitud.setEstadoSolicitud(EstadoSolicitud.APROBADA);
        return SolicitudRetiroMapper.toDto(solicitudService.save(solicitud));
    }

    private void validarPendiente(SolicitudRetiro solicitud) {
        if (solicitud.getEstadoSolicitud() != EstadoSolicitud.PENDIENTE) {
            throw new AppException(SolicitudRetiroErrors.SOLICITUD_NO_PENDIENTE);
        }
    }

    private ConceptoTransaccion resolverConcepto(TipoWallet tipoWallet) {
        if (tipoWallet == TipoWallet.WALLET_COMISION) {
            return ConceptoTransaccion.RETIRO_WALLET_COMISION;
        }
        return ConceptoTransaccion.RETIRO_WALLET_DIVIDENDO;
    }
}
