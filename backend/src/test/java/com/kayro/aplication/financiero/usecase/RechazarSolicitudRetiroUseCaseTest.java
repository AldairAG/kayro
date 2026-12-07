package com.kayro.aplication.financiero.usecase;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import java.math.BigDecimal;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import com.kayro.domain.financiero.solicitud.SolicitudRetiro;
import com.kayro.domain.financiero.solicitud.SolicitudRetiroService;
import com.kayro.domain.financiero.solicitud.enums.EstadoSolicitud;
import com.kayro.domain.financiero.wallet.Wallet;
import com.kayro.domain.financiero.wallet.WalletService;
import com.kayro.domain.financiero.wallet.enums.TipoWallet;
import com.kayro.domain.identidad.usuario.Usuario;

@ExtendWith(MockitoExtension.class)
class RechazarSolicitudRetiroUseCaseTest {

    @Mock
    private SolicitudRetiroService solicitudService;

    @Mock
    private WalletService walletService;

    @InjectMocks
    private RechazarSolicitudRetiroUseCase useCase;

    @Test
    void rejectsPendingRequestAndRestoresWalletBalance() {
        Usuario usuario = new Usuario();
        usuario.setId(7L);
        usuario.setUsername("usuario");

        Wallet wallet = Wallet.builder()
                .id(3L)
                .tipo(TipoWallet.WALLET_DIVIDENDO)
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
        when(walletService.save(wallet)).thenReturn(wallet);

        var result = useCase.execute(11L);

        assertEquals(new BigDecimal("150.0000"), wallet.getSaldo());
        assertEquals(EstadoSolicitud.RECHAZADA, solicitud.getEstadoSolicitud());
        assertEquals(EstadoSolicitud.RECHAZADA, result.getEstadoSolicitud());
        verify(walletService).save(wallet);
    }
}
