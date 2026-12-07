package com.kayro.aplication.financiero.usecase;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import java.math.BigDecimal;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import com.kayro.domain.financiero.solicitud.SolicitudRetiro;
import com.kayro.domain.financiero.solicitud.SolicitudRetiroService;
import com.kayro.domain.financiero.solicitud.enums.EstadoSolicitud;
import com.kayro.domain.financiero.wallet.Wallet;
import com.kayro.domain.financiero.wallet.enums.TipoWallet;
import com.kayro.domain.hisotrial.Transaccion;
import com.kayro.domain.hisotrial.TransaccionService;
import com.kayro.domain.hisotrial.enums.ConceptoTransaccion;
import com.kayro.domain.hisotrial.enums.TipoTransaccion;
import com.kayro.domain.identidad.usuario.Usuario;
import com.kayro.middleware.AppException;

@ExtendWith(MockitoExtension.class)
class AprobarSolicitudRetiroUseCaseTest {

    @Mock
    private SolicitudRetiroService solicitudService;

    @Mock
    private TransaccionService transaccionService;

    @InjectMocks
    private AprobarSolicitudRetiroUseCase useCase;

    @Test
    void approvalCreatesHistorialTransactionAndMarksApproved() {
        Usuario usuario = new Usuario();
        usuario.setId(7L);
        usuario.setUsername("usuario");

        Wallet wallet = Wallet.builder()
                .id(3L)
                .tipo(TipoWallet.WALLET_COMISION)
                .saldo(new BigDecimal("50.0000"))
                .usuario(usuario)
                .build();

        SolicitudRetiro solicitud = new SolicitudRetiro();
        solicitud.setUsuario(usuario);
        solicitud.setWallet(wallet);
        solicitud.setMonto(new BigDecimal("100.0000"));
        solicitud.setComision(new BigDecimal("5.0000"));
        solicitud.setMontoNeto(new BigDecimal("95.0000"));
        solicitud.setSaldoAnterior(new BigDecimal("150.0000"));
        solicitud.setEstadoSolicitud(EstadoSolicitud.PENDIENTE);

        when(solicitudService.findById(11L)).thenReturn(solicitud);
        when(solicitudService.save(solicitud)).thenReturn(solicitud);
        when(transaccionService.save(any(Transaccion.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        var result = useCase.execute(11L);

        ArgumentCaptor<Transaccion> captor = ArgumentCaptor.forClass(Transaccion.class);
        verify(transaccionService).save(captor.capture());
        Transaccion transaccion = captor.getValue();

        assertEquals(ConceptoTransaccion.RETIRO_WALLET_COMISION, transaccion.getConcepto());
        assertEquals(TipoTransaccion.RETIRO, transaccion.getTipo());
        assertEquals(new BigDecimal("100.0000"), transaccion.getMonto());
        assertEquals(new BigDecimal("150.0000"), transaccion.getSaldoAnterior());
        assertEquals(new BigDecimal("50.0000"), transaccion.getSaldoPosterior());
        assertEquals(EstadoSolicitud.APROBADA, solicitud.getEstadoSolicitud());
        assertEquals(EstadoSolicitud.APROBADA, result.getEstadoSolicitud());
    }

    @Test
    void cannotApproveRequestThatIsNotPending() {
        SolicitudRetiro solicitud = new SolicitudRetiro();
        solicitud.setEstadoSolicitud(EstadoSolicitud.RECHAZADA);
        when(solicitudService.findById(11L)).thenReturn(solicitud);

        assertThrows(AppException.class, () -> useCase.execute(11L));
    }
}
