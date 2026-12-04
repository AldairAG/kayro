package com.kayro.aplication.financiero.usecase;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.kayro.aplication.financiero.dto.SolicitudCompraPaqueteDto;
import com.kayro.aplication.financiero.mapper.SolicitudCompraPaqueteMapper;
import com.kayro.domain.financiero.solicitud.SolicitudCompraPaquete;
import com.kayro.domain.financiero.solicitud.SolicitudCompraPaqueteService;
import com.kayro.domain.financiero.solicitud.enums.EstadoSolicitud;
import com.kayro.domain.financiero.solicitud.error.SolicitudCompraPaqueteErrors;
import com.kayro.middleware.AppException;

import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class RechazarSolicitudCompraPaqueteUseCase {

    private final SolicitudCompraPaqueteService solicitudService;

    @Transactional
    public SolicitudCompraPaqueteDto execute(Long solicitudId) {
        SolicitudCompraPaquete solicitud = solicitudService.findById(solicitudId);
        if (solicitud.getEstadoSolicitud() != EstadoSolicitud.PENDIENTE) {
            throw new AppException(SolicitudCompraPaqueteErrors.SOLICITUD_NO_PENDIENTE);
        }

        solicitud.setEstadoSolicitud(EstadoSolicitud.RECHAZADA);
        return SolicitudCompraPaqueteMapper.toDto(solicitudService.save(solicitud));
    }
}
