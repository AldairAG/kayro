package com.kayro.aplication.financiero.usecase;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import java.math.BigDecimal;
import java.util.List;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import com.kayro.aplication.financiero.dto.TransferenciaRequest;
import com.kayro.domain.financiero.wallet.Wallet;
import com.kayro.domain.financiero.wallet.WalletService;
import com.kayro.domain.financiero.wallet.enums.TipoWallet;
import com.kayro.domain.hisotrial.Transaccion;
import com.kayro.domain.hisotrial.TransaccionService;
import com.kayro.domain.hisotrial.enums.ConceptoTransaccion;
import com.kayro.domain.hisotrial.enums.TipoTransaccion;
import com.kayro.domain.identidad.auth.AuthService;
import com.kayro.domain.identidad.usuario.Usuario;
import com.kayro.domain.identidad.usuario.UsuarioService;
import com.kayro.middleware.AppException;

@ExtendWith(MockitoExtension.class)
class TransferirInternoUseCaseTest {

    @Mock
    private AuthService authService;

    @Mock
    private UsuarioService usuarioService;

    @Mock
    private WalletService walletService;

    @Mock
    private TransaccionService transaccionService;

    @InjectMocks
    private TransferirInternoUseCase useCase;

    @Test
    void transfersDebitsOriginCreditsDividendAndCreatesTwoHistorials() {
        Usuario remitente = new Usuario();
        remitente.setId(1L);
        remitente.setUsername("remitente");

        Usuario destinatario = new Usuario();
        destinatario.setId(2L);
        destinatario.setUsername("destinatario");

        Wallet walletOrigen = Wallet.builder()
                .id(10L)
                .tipo(TipoWallet.WALLET_COMISION)
                .saldo(new BigDecimal("200.0000"))
                .usuario(remitente)
                .build();

        Wallet walletDestino = Wallet.builder()
                .id(20L)
                .tipo(TipoWallet.WALLET_DIVIDENDO)
                .saldo(new BigDecimal("50.0000"))
                .usuario(destinatario)
                .build();

        when(authService.getCurrentUser()).thenReturn(remitente);
        when(walletService.findByIdForUsuario(10L, remitente)).thenReturn(walletOrigen);
        when(usuarioService.findByUsername("destinatario")).thenReturn(destinatario);
        when(walletService.findByUsuarioAndTipo(destinatario, TipoWallet.WALLET_DIVIDENDO))
                .thenReturn(walletDestino);
        when(walletService.save(any(Wallet.class))).thenAnswer(invocation -> invocation.getArgument(0));
        when(transaccionService.save(any(Transaccion.class))).thenAnswer(invocation -> {
            Transaccion tx = invocation.getArgument(0);
            if (tx.getTipo() == TipoTransaccion.EGRESO_TRANSFERENCIA) {
                tx.setId(100L);
            } else {
                tx.setId(101L);
            }
            return tx;
        });

        var result = useCase.execute(new TransferenciaRequest("destinatario", 10L, new BigDecimal("100")));

        assertEquals(new BigDecimal("100.0000"), result.getMonto());
        assertEquals(1L, result.getRemitenteId());
        assertEquals(2L, result.getDestinatarioId());
        assertEquals(10L, result.getWalletOrigenId());
        assertEquals(20L, result.getWalletDestinoId());
        assertEquals(TipoWallet.WALLET_DIVIDENDO, result.getTipoWalletDestino());
        assertEquals(new BigDecimal("200.0000"), result.getSaldoAnteriorOrigen());
        assertEquals(new BigDecimal("100.0000"), result.getSaldoPosteriorOrigen());
        assertEquals(new BigDecimal("50.0000"), result.getSaldoAnteriorDestino());
        assertEquals(new BigDecimal("150.0000"), result.getSaldoPosteriorDestino());
        assertEquals(new BigDecimal("100.0000"), walletOrigen.getSaldo());
        assertEquals(new BigDecimal("150.0000"), walletDestino.getSaldo());

        ArgumentCaptor<Transaccion> captor = ArgumentCaptor.forClass(Transaccion.class);
        verify(transaccionService, times(2)).save(captor.capture());
        List<Transaccion> transacciones = captor.getAllValues();

        Transaccion egreso = transacciones.get(0);
        assertEquals(ConceptoTransaccion.TRANSFERENCIA_INTERNA, egreso.getConcepto());
        assertEquals(TipoTransaccion.EGRESO_TRANSFERENCIA, egreso.getTipo());
        assertEquals(remitente, egreso.getUsuario());
        assertEquals(walletOrigen, egreso.getWallet());

        Transaccion ingreso = transacciones.get(1);
        assertEquals(ConceptoTransaccion.TRANSFERENCIA_INTERNA, ingreso.getConcepto());
        assertEquals(TipoTransaccion.INGRESO_TRANSFERENCIA, ingreso.getTipo());
        assertEquals(destinatario, ingreso.getUsuario());
        assertEquals(walletDestino, ingreso.getWallet());
    }

    @Test
    void failsWhenWalletBalanceIsInsufficient() {
        Usuario remitente = new Usuario();
        remitente.setId(1L);
        remitente.setUsername("remitente");

        Usuario destinatario = new Usuario();
        destinatario.setId(2L);
        destinatario.setUsername("destinatario");

        Wallet walletOrigen = Wallet.builder()
                .id(10L)
                .tipo(TipoWallet.WALLET_COMISION)
                .saldo(new BigDecimal("10.0000"))
                .usuario(remitente)
                .build();

        Wallet walletDestino = Wallet.builder()
                .id(20L)
                .tipo(TipoWallet.WALLET_DIVIDENDO)
                .saldo(BigDecimal.ZERO)
                .usuario(destinatario)
                .build();

        when(authService.getCurrentUser()).thenReturn(remitente);
        when(walletService.findByIdForUsuario(10L, remitente)).thenReturn(walletOrigen);
        when(usuarioService.findByUsername("destinatario")).thenReturn(destinatario);
        when(walletService.findByUsuarioAndTipo(destinatario, TipoWallet.WALLET_DIVIDENDO))
                .thenReturn(walletDestino);

        assertThrows(AppException.class,
                () -> useCase.execute(new TransferenciaRequest("destinatario", 10L, new BigDecimal("100"))));

        verify(walletService, never()).save(any(Wallet.class));
        verify(transaccionService, never()).save(any(Transaccion.class));
    }

    @Test
    void failsWhenTransferringToSelf() {
        Usuario remitente = new Usuario();
        remitente.setId(1L);
        remitente.setUsername("mismo");

        Wallet walletOrigen = Wallet.builder()
                .id(10L)
                .tipo(TipoWallet.WALLET_COMISION)
                .saldo(new BigDecimal("200.0000"))
                .usuario(remitente)
                .build();

        when(authService.getCurrentUser()).thenReturn(remitente);
        when(walletService.findByIdForUsuario(10L, remitente)).thenReturn(walletOrigen);
        when(usuarioService.findByUsername("mismo")).thenReturn(remitente);

        assertThrows(AppException.class,
                () -> useCase.execute(new TransferenciaRequest("mismo", 10L, new BigDecimal("50"))));

        verify(walletService, never()).save(any(Wallet.class));
        verify(transaccionService, never()).save(any(Transaccion.class));
    }
}
