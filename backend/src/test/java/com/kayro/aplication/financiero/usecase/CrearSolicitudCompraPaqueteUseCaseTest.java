package com.kayro.aplication.financiero.usecase;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import com.kayro.aplication.financiero.dto.SolicitudCompraPaqueteRequest;
import com.kayro.domain.financiero.paquetes.enums.TipoPaquete;
import com.kayro.domain.financiero.solicitud.SolicitudCompraPaquete;
import com.kayro.domain.financiero.solicitud.SolicitudCompraPaqueteService;
import com.kayro.domain.financiero.solicitud.enums.EstadoSolicitud;
import com.kayro.domain.financiero.solicitud.enums.TipoSolicitud;
import com.kayro.domain.identidad.auth.AuthService;
import com.kayro.domain.identidad.usuario.Usuario;

@ExtendWith(MockitoExtension.class)
class CrearSolicitudCompraPaqueteUseCaseTest {

    @Mock
    private SolicitudCompraPaqueteService solicitudService;

    @Mock
    private AuthService authService;

    @InjectMocks
    private CrearSolicitudCompraPaqueteUseCase useCase;

    @Test
    void createsPendingRequestWithCalculatedAmountAndDescription() {
        Usuario usuario = new Usuario();
        usuario.setId(7L);
        usuario.setUsername("usuario");
        when(authService.getCurrentUser()).thenReturn(usuario);
        when(solicitudService.save(any(SolicitudCompraPaquete.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        var result = useCase.execute(new SolicitudCompraPaqueteRequest(TipoPaquete.TIPO2));

        assertEquals(TipoSolicitud.COMPRA_PAQUETE, result.getTipoSolicitud());
        assertEquals(TipoPaquete.TIPO2, result.getTipoPaquete());
        assertEquals(700.0, result.getMonto());
        assertEquals(EstadoSolicitud.PENDIENTE, result.getEstadoSolicitud());
        assertEquals("Solicitud de compra de licencia TIPO2 por $700", result.getDescripcion());
        assertEquals(7L, result.getUsuarioId());
        assertEquals("usuario", result.getUsername());
    }
}
