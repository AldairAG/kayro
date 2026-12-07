package com.kayro.aplication.financiero.query;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.kayro.aplication.financiero.dto.SolicitudRetiroDto;
import com.kayro.aplication.financiero.mapper.SolicitudRetiroMapper;
import com.kayro.domain.financiero.solicitud.SolicitudRetiroService;
import com.kayro.domain.identidad.auth.AuthService;

import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class GetSolicitudesRetiroByCurrentUserQuery {

    private final SolicitudRetiroService solicitudService;
    private final AuthService authService;

    @Transactional(readOnly = true)
    public List<SolicitudRetiroDto> execute() {
        return solicitudService.findByUsuarioId(authService.getCurrentUserId())
                .stream()
                .map(SolicitudRetiroMapper::toDto)
                .toList();
    }
}
