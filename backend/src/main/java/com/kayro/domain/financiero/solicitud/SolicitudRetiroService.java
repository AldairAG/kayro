package com.kayro.domain.financiero.solicitud;

import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import com.kayro.domain.financiero.solicitud.enums.EstadoSolicitud;
import com.kayro.domain.financiero.solicitud.error.SolicitudRetiroErrors;
import com.kayro.middleware.AppException;

import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class SolicitudRetiroService {

    private final SolicitudRetiroRepository repository;

    public SolicitudRetiro save(SolicitudRetiro solicitud) {
        return repository.save(solicitud);
    }

    public SolicitudRetiro findById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new AppException(SolicitudRetiroErrors.SOLICITUD_NO_ENCONTRADA));
    }

    public List<SolicitudRetiro> findByUsuarioId(Long usuarioId) {
        return repository.findByUsuarioIdOrderByFechaSolicitudDescIdDesc(usuarioId);
    }

    public Page<SolicitudRetiro> findAllForAdmin(Pageable pageable) {
        return repository.findAllForAdmin(EstadoSolicitud.PENDIENTE, pageable);
    }
}
