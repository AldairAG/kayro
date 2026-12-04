package com.kayro.aplication.financiero.usecase;

import java.time.LocalDateTime;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.kayro.aplication.financiero.dto.SolicitudCompraPaqueteDto;
import com.kayro.aplication.financiero.mapper.SolicitudCompraPaqueteMapper;
import com.kayro.domain.financiero.paquetes.Paquete;
import com.kayro.domain.financiero.solicitud.SolicitudCompraPaquete;
import com.kayro.domain.financiero.solicitud.SolicitudCompraPaqueteService;
import com.kayro.domain.financiero.solicitud.enums.EstadoSolicitud;
import com.kayro.domain.financiero.solicitud.error.SolicitudCompraPaqueteErrors;
import com.kayro.domain.identidad.usuario.Usuario;
import com.kayro.domain.identidad.usuario.UsuarioService;
import com.kayro.middleware.AppException;

import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class AprobarSolicitudCompraPaqueteUseCase {

    private final SolicitudCompraPaqueteService solicitudService;
    private final UsuarioService usuarioService;

    @Transactional
    public SolicitudCompraPaqueteDto execute(Long solicitudId) {
        SolicitudCompraPaquete solicitud = solicitudService.findById(solicitudId);
        validarPendiente(solicitud);

        Usuario usuario = solicitud.getUsuario();
        Paquete paquete = usuario.getPaquete();
        if (paquete == null) {
            paquete = Paquete.builder()
                    .usuario(usuario)
                    .build();
            usuario.setPaquete(paquete);
        }

        paquete.setTipoPaquete(solicitud.getTipoPaquete());
        paquete.setFechaAdquisicion(LocalDateTime.now());
        paquete.setActivo(true);
        usuarioService.save(usuario);

        solicitud.setEstadoSolicitud(EstadoSolicitud.APROBADA);
        return SolicitudCompraPaqueteMapper.toDto(solicitudService.save(solicitud));
    }

    private void validarPendiente(SolicitudCompraPaquete solicitud) {
        if (solicitud.getEstadoSolicitud() != EstadoSolicitud.PENDIENTE) {
            throw new AppException(SolicitudCompraPaqueteErrors.SOLICITUD_NO_PENDIENTE);
        }
    }
}
