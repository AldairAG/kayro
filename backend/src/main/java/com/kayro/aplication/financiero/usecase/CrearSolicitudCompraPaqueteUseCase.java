package com.kayro.aplication.financiero.usecase;

import java.time.LocalDateTime;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.kayro.aplication.financiero.dto.SolicitudCompraPaqueteDto;
import com.kayro.aplication.financiero.dto.SolicitudCompraPaqueteRequest;
import com.kayro.aplication.financiero.mapper.SolicitudCompraPaqueteMapper;
import com.kayro.domain.financiero.solicitud.SolicitudCompraPaquete;
import com.kayro.domain.financiero.solicitud.SolicitudCompraPaqueteService;
import com.kayro.domain.financiero.solicitud.enums.EstadoSolicitud;
import com.kayro.domain.financiero.solicitud.enums.TipoSolicitud;
import com.kayro.domain.identidad.auth.AuthService;
import com.kayro.domain.identidad.usuario.Usuario;

import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class CrearSolicitudCompraPaqueteUseCase {

    private final SolicitudCompraPaqueteService solicitudService;
    private final AuthService authService;

    @Transactional
    public SolicitudCompraPaqueteDto execute(SolicitudCompraPaqueteRequest request) {
        Usuario usuario = authService.getCurrentUser();
        SolicitudCompraPaquete solicitud = new SolicitudCompraPaquete();
        solicitud.setUsuario(usuario);
        solicitud.setTipoSolicitud(TipoSolicitud.COMPRA_PAQUETE);
        solicitud.setTipoPaquete(request.getTipoPaquete());
        solicitud.setMonto(request.getTipoPaquete().getCosto().doubleValue());
        solicitud.setEstadoSolicitud(EstadoSolicitud.PENDIENTE);
        solicitud.setFechaSolicitud(LocalDateTime.now());
        solicitud.setDescripcion(SolicitudCompraPaquete.generarDescripcion(request.getTipoPaquete()));

        return SolicitudCompraPaqueteMapper.toDto(solicitudService.save(solicitud));
    }
}
