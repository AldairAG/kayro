package com.kayro.aplication.financiero.usecase;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.when;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import com.kayro.domain.financiero.paquetes.enums.TipoPaquete;
import com.kayro.domain.financiero.solicitud.SolicitudCompraPaquete;
import com.kayro.domain.financiero.solicitud.SolicitudCompraPaqueteService;
import com.kayro.domain.financiero.solicitud.enums.EstadoSolicitud;
import com.kayro.domain.identidad.usuario.Usuario;

@ExtendWith(MockitoExtension.class)
class RechazarSolicitudCompraPaqueteUseCaseTest {

    @Mock
    private SolicitudCompraPaqueteService solicitudService;

    @InjectMocks
    private RechazarSolicitudCompraPaqueteUseCase useCase;

    @Test
    void marksPendingRequestAsRejected() {
        Usuario usuario = new Usuario();
        usuario.setId(7L);
        usuario.setUsername("usuario");

        SolicitudCompraPaquete solicitud = new SolicitudCompraPaquete();
        solicitud.setUsuario(usuario);
        solicitud.setTipoPaquete(TipoPaquete.TIPO1);
        solicitud.setEstadoSolicitud(EstadoSolicitud.PENDIENTE);

        when(solicitudService.findById(11L)).thenReturn(solicitud);
        when(solicitudService.save(solicitud)).thenReturn(solicitud);

        var result = useCase.execute(11L);

        assertEquals(EstadoSolicitud.RECHAZADA, solicitud.getEstadoSolicitud());
        assertEquals(EstadoSolicitud.RECHAZADA, result.getEstadoSolicitud());
    }
}
