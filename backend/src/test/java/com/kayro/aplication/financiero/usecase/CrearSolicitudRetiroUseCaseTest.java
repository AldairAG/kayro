package com.kayro.aplication.financiero.usecase;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import java.math.BigDecimal;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import com.kayro.aplication.financiero.dto.SolicitudRetiroRequest;
import com.kayro.domain.financiero.solicitud.SolicitudRetiro;
import com.kayro.domain.financiero.solicitud.SolicitudRetiroService;
import com.kayro.domain.financiero.solicitud.enums.EstadoSolicitud;
import com.kayro.domain.financiero.solicitud.enums.TipoSolicitud;
import com.kayro.domain.financiero.wallet.Wallet;
import com.kayro.domain.financiero.wallet.WalletService;
import com.kayro.domain.financiero.wallet.enums.TipoWallet;
import com.kayro.domain.identidad.auth.AuthService;
import com.kayro.domain.identidad.usuario.Usuario;
import com.kayro.middleware.AppException;

@ExtendWith(MockitoExtension.class)
class CrearSolicitudRetiroUseCaseTest {

    @Mock
    private SolicitudRetiroService solicitudService;

    @Mock
    private WalletService walletService;

    @Mock
    private AuthService authService;

    @InjectMocks
    private CrearSolicitudRetiroUseCase useCase;

    @Test
    void createsPendingRequestDebitsWalletAndAppliesCommission() {
        Usuario usuario = new Usuario();
        usuario.setId(7L);
        usuario.setUsername("usuario");

        Wallet wallet = Wallet.builder()
                .id(3L)
                .tipo(TipoWallet.WALLET_DIVIDENDO)
                .saldo(new BigDecimal("200.0000"))
                .usuario(usuario)
                .build();

        when(authService.getCurrentUser()).thenReturn(usuario);
        when(walletService.findByIdForUsuario(3L, usuario)).thenReturn(wallet);
        when(walletService.save(wallet)).thenReturn(wallet);
        when(solicitudService.save(any(SolicitudRetiro.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        var result = useCase.execute(new SolicitudRetiroRequest(3L, new BigDecimal("100")));

        assertEquals(TipoSolicitud.RETIRO, result.getTipoSolicitud());
        assertEquals(new BigDecimal("100.0000"), result.getMonto());
        assertEquals(new BigDecimal("5.0000"), result.getComision());
        assertEquals(new BigDecimal("95.0000"), result.getMontoNeto());
        assertEquals(EstadoSolicitud.PENDIENTE, result.getEstadoSolicitud());
        assertEquals(3L, result.getWalletId());
        assertEquals(7L, result.getUsuarioId());
        assertEquals(new BigDecimal("100.0000"), wallet.getSaldo());
        verify(walletService).save(wallet);
    }

    @Test
    void failsWhenWalletBalanceIsInsufficient() {
        Usuario usuario = new Usuario();
        usuario.setId(7L);

        Wallet wallet = Wallet.builder()
                .id(3L)
                .tipo(TipoWallet.WALLET_DIVIDENDO)
                .saldo(new BigDecimal("10.0000"))
                .usuario(usuario)
                .build();

        when(authService.getCurrentUser()).thenReturn(usuario);
        when(walletService.findByIdForUsuario(3L, usuario)).thenReturn(wallet);

        assertThrows(AppException.class,
                () -> useCase.execute(new SolicitudRetiroRequest(3L, new BigDecimal("100"))));
    }
}
