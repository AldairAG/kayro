package com.kayro.aplication.financiero.query;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.kayro.aplication.financiero.dto.SolicitudCompraPaqueteDto;
import com.kayro.aplication.financiero.mapper.SolicitudCompraPaqueteMapper;
import com.kayro.domain.financiero.solicitud.SolicitudCompraPaqueteService;
import com.kayro.domain.identidad.auth.AuthService;

import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class GetSolicitudesCompraPaqueteByCurrentUserQuery {

    private final SolicitudCompraPaqueteService solicitudService;
    private final AuthService authService;

    @Transactional(readOnly = true)
    public List<SolicitudCompraPaqueteDto> execute() {
        return solicitudService.findByUsuarioId(authService.getCurrentUserId())
                .stream()
                .map(SolicitudCompraPaqueteMapper::toDto)
                .toList();
    }
}
