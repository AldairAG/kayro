package com.kayro.aplication.financiero.usecase;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import com.kayro.domain.financiero.paquetes.Paquete;
import com.kayro.domain.financiero.paquetes.enums.TipoPaquete;
import com.kayro.domain.financiero.solicitud.SolicitudCompraPaquete;
import com.kayro.domain.financiero.solicitud.SolicitudCompraPaqueteService;
import com.kayro.domain.financiero.solicitud.enums.EstadoSolicitud;
import com.kayro.domain.identidad.usuario.Usuario;
import com.kayro.domain.identidad.usuario.UsuarioService;
import com.kayro.middleware.AppException;

@ExtendWith(MockitoExtension.class)
class AprobarSolicitudCompraPaqueteUseCaseTest {

    @Mock
    private SolicitudCompraPaqueteService solicitudService;

    @Mock
    private UsuarioService usuarioService;

    @InjectMocks
    private AprobarSolicitudCompraPaqueteUseCase useCase;

    @Test
    void approvalReplacesCurrentPackageAndMarksRequestApproved() {
        Usuario usuario = new Usuario();
        usuario.setId(7L);
        usuario.setUsername("usuario");
        Paquete paqueteActual = Paquete.builder().tipoPaquete(TipoPaquete.TIPO1).activo(true).build();
        usuario.setPaquete(paqueteActual);

        SolicitudCompraPaquete solicitud = new SolicitudCompraPaquete();
        solicitud.setUsuario(usuario);
        solicitud.setTipoPaquete(TipoPaquete.TIPO2);
        solicitud.setEstadoSolicitud(EstadoSolicitud.PENDIENTE);

        when(solicitudService.findById(11L)).thenReturn(solicitud);
        when(solicitudService.save(solicitud)).thenReturn(solicitud);
        when(usuarioService.save(usuario)).thenReturn(usuario);

        var result = useCase.execute(11L);

        assertSame(paqueteActual, usuario.getPaquete());
        assertEquals(TipoPaquete.TIPO2, paqueteActual.getTipoPaquete());
        assertTrue(paqueteActual.getActivo());
        assertEquals(EstadoSolicitud.APROBADA, solicitud.getEstadoSolicitud());
        assertEquals(EstadoSolicitud.APROBADA, result.getEstadoSolicitud());
        verify(usuarioService).save(usuario);
    }

    @Test
    void cannotApproveRequestThatIsNotPending() {
        SolicitudCompraPaquete solicitud = new SolicitudCompraPaquete();
        solicitud.setEstadoSolicitud(EstadoSolicitud.RECHAZADA);
        when(solicitudService.findById(11L)).thenReturn(solicitud);

        assertThrows(AppException.class, () -> useCase.execute(11L));
    }
}
