package com.kayro.aplication.financiero.usecase;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import java.math.BigDecimal;
import java.util.Locale;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import com.kayro.aplication.financiero.dto.PagarFacturaRequest;
import com.kayro.domain.financiero.facturas.Factura;
import com.kayro.domain.financiero.facturas.FacturaService;
import com.kayro.domain.financiero.paquetes.enums.TipoPaquete;
import com.kayro.domain.financiero.solicitud.enums.EstadoSolicitud;
import com.kayro.domain.financiero.wallet.Wallet;
import com.kayro.domain.financiero.wallet.WalletService;
import com.kayro.domain.financiero.wallet.enums.TipoWallet;
import com.kayro.domain.hisotrial.Transaccion;
import com.kayro.domain.hisotrial.TransaccionService;
import com.kayro.domain.hisotrial.enums.ConceptoTransaccion;
import com.kayro.domain.hisotrial.enums.TipoTransaccion;
import com.kayro.domain.identidad.auth.AuthService;
import com.kayro.domain.identidad.perfil.Perfil;
import com.kayro.domain.identidad.usuario.Usuario;
import com.kayro.domain.identidad.usuario.UsuarioService;
import com.kayro.middleware.AppException;

@ExtendWith(MockitoExtension.class)
class PagarFacturaUseCaseTest {

    @Mock
    private FacturaService facturaService;

    @Mock
    private WalletService walletService;

    @Mock
    private TransaccionService transaccionService;

    @Mock
    private UsuarioService usuarioService;

    @Mock
    private AuthService authService;

    @InjectMocks
    private PagarFacturaUseCase useCase;

    @Test
    void paysPendingInvoiceDebitsWalletUpdatesPackageAndCreatesHistorialInSpanish() {
        Usuario beneficiario = new Usuario();
        beneficiario.setId(1L);
        beneficiario.setUsername("luis");
        beneficiario.setPerfil(Perfil.builder().nombre("Luis").apellidos("Luna").build());

        Usuario pagador = new Usuario();
        pagador.setId(2L);
        pagador.setUsername("pagador");

        Factura factura = Factura.builder()
                .id(105L)
                .codigo("fac-0105")
                .monto(new BigDecimal("315.0000"))
                .tipoPaquete(TipoPaquete.TIPO1)
                .estadoSolicitud(EstadoSolicitud.PENDIENTE)
                .usuario(beneficiario)
                .build();

        Wallet wallet = Wallet.builder()
                .id(10L)
                .tipo(TipoWallet.WALLET_COMISION)
                .saldo(new BigDecimal("500.0000"))
                .usuario(pagador)
                .build();

        when(authService.getCurrentUser()).thenReturn(pagador);
        when(facturaService.findByCodigo("fac-0105")).thenReturn(factura);
        when(walletService.findByIdForUsuario(10L, pagador)).thenReturn(wallet);
        when(walletService.save(any(Wallet.class))).thenAnswer(invocation -> invocation.getArgument(0));
        when(usuarioService.save(any(Usuario.class))).thenAnswer(invocation -> invocation.getArgument(0));
        when(transaccionService.save(any(Transaccion.class))).thenAnswer(invocation -> invocation.getArgument(0));
        when(facturaService.save(any(Factura.class))).thenAnswer(invocation -> invocation.getArgument(0));

        var result = useCase.execute(new PagarFacturaRequest("fac-0105", 10L), new Locale("es"));

        assertEquals(EstadoSolicitud.APROBADA, result.getEstadoSolicitud());
        assertEquals(2L, result.getPagadorId());
        assertEquals(new BigDecimal("185.0000"), wallet.getSaldo());
        assertEquals(TipoPaquete.TIPO1, beneficiario.getPaquete().getTipoPaquete());
        assertTrue(beneficiario.getPaquete().getActivo());

        ArgumentCaptor<Transaccion> txCaptor = ArgumentCaptor.forClass(Transaccion.class);
        verify(transaccionService).save(txCaptor.capture());
        Transaccion tx = txCaptor.getValue();
        assertEquals(ConceptoTransaccion.PAGO_FACTURA, tx.getConcepto());
        assertEquals(TipoTransaccion.RETIRO, tx.getTipo());
        assertEquals("pago factura fac-0105 para luis luna", tx.getDescripcion());
        assertEquals(new BigDecimal("315.0000"), tx.getMonto());
    }

    @Test
    void paysPendingInvoiceCreatesHistorialInEnglishByDefault() {
        Usuario beneficiario = new Usuario();
        beneficiario.setId(1L);
        beneficiario.setUsername("luis");
        beneficiario.setPerfil(Perfil.builder().nombre("Luis").apellidos("Luna").build());

        Usuario pagador = new Usuario();
        pagador.setId(2L);
        pagador.setUsername("pagador");

        Factura factura = Factura.builder()
                .id(105L)
                .codigo("fac-0105")
                .monto(new BigDecimal("315.0000"))
                .tipoPaquete(TipoPaquete.TIPO1)
                .estadoSolicitud(EstadoSolicitud.PENDIENTE)
                .usuario(beneficiario)
                .build();

        Wallet wallet = Wallet.builder()
                .id(10L)
                .tipo(TipoWallet.WALLET_DIVIDENDO)
                .saldo(new BigDecimal("400.0000"))
                .usuario(pagador)
                .build();

        when(authService.getCurrentUser()).thenReturn(pagador);
        when(facturaService.findByCodigo("fac-0105")).thenReturn(factura);
        when(walletService.findByIdForUsuario(10L, pagador)).thenReturn(wallet);
        when(walletService.save(any(Wallet.class))).thenAnswer(invocation -> invocation.getArgument(0));
        when(usuarioService.save(any(Usuario.class))).thenAnswer(invocation -> invocation.getArgument(0));
        when(transaccionService.save(any(Transaccion.class))).thenAnswer(invocation -> invocation.getArgument(0));
        when(facturaService.save(any(Factura.class))).thenAnswer(invocation -> invocation.getArgument(0));

        useCase.execute(new PagarFacturaRequest("fac-0105", 10L), null);

        ArgumentCaptor<Transaccion> txCaptor = ArgumentCaptor.forClass(Transaccion.class);
        verify(transaccionService).save(txCaptor.capture());
        assertEquals("invoice payment fac-0105 for luis luna", txCaptor.getValue().getDescripcion());
    }

    @Test
    void failsWhenPayingOwnInvoice() {
        Usuario usuario = new Usuario();
        usuario.setId(1L);

        Factura factura = Factura.builder()
                .codigo("fac-0001")
                .estadoSolicitud(EstadoSolicitud.PENDIENTE)
                .usuario(usuario)
                .monto(new BigDecimal("100.0000"))
                .build();

        when(authService.getCurrentUser()).thenReturn(usuario);
        when(facturaService.findByCodigo("fac-0001")).thenReturn(factura);

        assertThrows(AppException.class,
                () -> useCase.execute(new PagarFacturaRequest("fac-0001", 10L), Locale.ENGLISH));
        verify(walletService, never()).findByIdForUsuario(any(), any());
    }

    @Test
    void failsWhenInvoiceIsNotPending() {
        Usuario beneficiario = new Usuario();
        beneficiario.setId(1L);
        Usuario pagador = new Usuario();
        pagador.setId(2L);

        Factura factura = Factura.builder()
                .codigo("fac-0001")
                .estadoSolicitud(EstadoSolicitud.APROBADA)
                .usuario(beneficiario)
                .monto(new BigDecimal("100.0000"))
                .build();

        when(authService.getCurrentUser()).thenReturn(pagador);
        when(facturaService.findByCodigo("fac-0001")).thenReturn(factura);

        assertThrows(AppException.class,
                () -> useCase.execute(new PagarFacturaRequest("fac-0001", 10L), Locale.ENGLISH));
    }

    @Test
    void failsWhenWalletBalanceIsInsufficient() {
        Usuario beneficiario = new Usuario();
        beneficiario.setId(1L);
        Usuario pagador = new Usuario();
        pagador.setId(2L);

        Factura factura = Factura.builder()
                .codigo("fac-0001")
                .estadoSolicitud(EstadoSolicitud.PENDIENTE)
                .usuario(beneficiario)
                .monto(new BigDecimal("315.0000"))
                .tipoPaquete(TipoPaquete.TIPO1)
                .build();

        Wallet wallet = Wallet.builder()
                .id(10L)
                .saldo(new BigDecimal("10.0000"))
                .usuario(pagador)
                .build();

        when(authService.getCurrentUser()).thenReturn(pagador);
        when(facturaService.findByCodigo("fac-0001")).thenReturn(factura);
        when(walletService.findByIdForUsuario(10L, pagador)).thenReturn(wallet);

        assertThrows(AppException.class,
                () -> useCase.execute(new PagarFacturaRequest("fac-0001", 10L), Locale.ENGLISH));
        verify(transaccionService, never()).save(any());
    }
}
