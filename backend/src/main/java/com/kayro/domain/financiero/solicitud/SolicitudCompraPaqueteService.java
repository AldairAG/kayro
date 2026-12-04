package com.kayro.domain.financiero.solicitud;

import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import com.kayro.domain.financiero.solicitud.enums.EstadoSolicitud;
import com.kayro.domain.financiero.solicitud.error.SolicitudCompraPaqueteErrors;
import com.kayro.middleware.AppException;

import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class SolicitudCompraPaqueteService {

    private final SolicitudCompraPaqueteRepository repository;

    public SolicitudCompraPaquete save(SolicitudCompraPaquete solicitud) {
        return repository.save(solicitud);
    }

    public SolicitudCompraPaquete findById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new AppException(SolicitudCompraPaqueteErrors.SOLICITUD_NO_ENCONTRADA));
    }

    public List<SolicitudCompraPaquete> findByUsuarioId(Long usuarioId) {
        return repository.findByUsuarioIdOrderByFechaSolicitudDescIdDesc(usuarioId);
    }

    public Page<SolicitudCompraPaquete> findAllForAdmin(Pageable pageable) {
        return repository.findAllForAdmin(EstadoSolicitud.PENDIENTE, pageable);
    }
}
