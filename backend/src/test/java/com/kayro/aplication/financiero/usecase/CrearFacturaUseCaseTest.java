package com.kayro.aplication.financiero.usecase;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

import java.math.BigDecimal;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import com.kayro.aplication.financiero.dto.CrearFacturaRequest;
import com.kayro.domain.financiero.facturas.Factura;
import com.kayro.domain.financiero.facturas.FacturaService;
import com.kayro.domain.financiero.paquetes.enums.TipoPaquete;
import com.kayro.domain.financiero.solicitud.enums.EstadoSolicitud;
import com.kayro.domain.identidad.auth.AuthService;
import com.kayro.domain.identidad.usuario.Usuario;

@ExtendWith(MockitoExtension.class)
class CrearFacturaUseCaseTest {

    @Mock
    private FacturaService facturaService;

    @Mock
    private AuthService authService;

    @InjectMocks
    private CrearFacturaUseCase useCase;

    @Test
    void createsPendingInvoiceWithCostPlusFivePercentCommission() {
        Usuario usuario = new Usuario();
        usuario.setId(7L);
        usuario.setUsername("usuario");
        when(authService.getCurrentUser()).thenReturn(usuario);
        when(facturaService.save(any(Factura.class))).thenAnswer(invocation -> {
            Factura factura = invocation.getArgument(0);
            if (factura.getId() == null) {
                factura.setId(105L);
            }
            return factura;
        });

        var result = useCase.execute(new CrearFacturaRequest(TipoPaquete.TIPO2));

        assertEquals("fac-0105", result.getCodigo());
        assertEquals(TipoPaquete.TIPO2, result.getTipoPaquete());
        assertEquals(new BigDecimal("735.0000"), result.getMonto());
        assertEquals(EstadoSolicitud.PENDIENTE, result.getEstadoSolicitud());
        assertEquals(7L, result.getBeneficiarioId());
        assertEquals("usuario", result.getBeneficiarioUsername());
    }
}
