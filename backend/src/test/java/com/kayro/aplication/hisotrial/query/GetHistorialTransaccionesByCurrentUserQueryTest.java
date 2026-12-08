package com.kayro.aplication.hisotrial.query;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.verifyNoInteractions;
import static org.mockito.Mockito.when;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

import com.kayro.aplication.hisotrial.dto.TransaccionHistorialDto;
import com.kayro.domain.financiero.wallet.Wallet;
import com.kayro.domain.hisotrial.Transaccion;
import com.kayro.domain.hisotrial.TransaccionService;
import com.kayro.domain.hisotrial.enums.ConceptoTransaccion;
import com.kayro.domain.hisotrial.enums.TipoTransaccion;
import com.kayro.domain.identidad.auth.AuthService;
import com.kayro.middleware.AppException;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.Pageable;

@ExtendWith(MockitoExtension.class)
class GetHistorialTransaccionesByCurrentUserQueryTest {

    @Mock
    private TransaccionService transaccionService;

    @Mock
    private AuthService authService;

    @InjectMocks
    private GetHistorialTransaccionesByCurrentUserQuery query;

    @Test
    void execute_filtersByAuthenticatedUserAndInclusiveDatesAndMapsPage() {
        LocalDateTime fechaInicio = LocalDate.of(2026, 12, 1).atStartOfDay();
        LocalDateTime fechaFinExclusiva = LocalDate.of(2026, 12, 8).plusDays(1).atStartOfDay();
        Wallet wallet = Wallet.builder().id(21L).nombre("Dividendos").build();
        Transaccion transaccion = Transaccion.builder()
                .id(9L)
                .concepto(ConceptoTransaccion.TRANSFERENCIA_INTERNA)
                .tipo(TipoTransaccion.INGRESO_TRANSFERENCIA)
                .wallet(wallet)
                .createdAt(LocalDateTime.of(2026, 12, 8, 10, 30))
                .build();
        Page<Transaccion> transacciones = new PageImpl<>(List.of(transaccion));

        when(authService.getCurrentUserId()).thenReturn(7L);
        when(transaccionService.findHistorialByUsuario(
                org.mockito.ArgumentMatchers.eq(7L),
                org.mockito.ArgumentMatchers.eq(fechaInicio),
                org.mockito.ArgumentMatchers.eq(fechaFinExclusiva),
                org.mockito.ArgumentMatchers.eq(ConceptoTransaccion.TRANSFERENCIA_INTERNA),
                org.mockito.ArgumentMatchers.any(Pageable.class)))
                .thenReturn(transacciones);

        Page<TransaccionHistorialDto> result = query.execute(
                "2026-12-01",
                "2026-12-08",
                "TRANSFERENCIA_INTERNA",
                2,
                25);

        ArgumentCaptor<Pageable> pageableCaptor = ArgumentCaptor.forClass(Pageable.class);
        verify(authService).getCurrentUserId();
        verify(transaccionService).findHistorialByUsuario(
                org.mockito.ArgumentMatchers.eq(7L),
                org.mockito.ArgumentMatchers.eq(fechaInicio),
                org.mockito.ArgumentMatchers.eq(fechaFinExclusiva),
                org.mockito.ArgumentMatchers.eq(ConceptoTransaccion.TRANSFERENCIA_INTERNA),
                pageableCaptor.capture());
        assertEquals(2, pageableCaptor.getValue().getPageNumber());
        assertEquals(25, pageableCaptor.getValue().getPageSize());
        assertEquals(9L, result.getContent().get(0).getId());
        assertEquals(21L, result.getContent().get(0).getWalletId());
    }

    @Test
    void executeUsesNoOptionalFiltersAndBoundsPageSize() {
        when(authService.getCurrentUserId()).thenReturn(4L);
        when(transaccionService.findHistorialByUsuario(
                org.mockito.ArgumentMatchers.eq(4L),
                org.mockito.ArgumentMatchers.isNull(),
                org.mockito.ArgumentMatchers.isNull(),
                org.mockito.ArgumentMatchers.isNull(),
                org.mockito.ArgumentMatchers.any(Pageable.class)))
                .thenReturn(Page.empty());

        query.execute(null, null, null, -1, 500);

        ArgumentCaptor<Pageable> pageableCaptor = ArgumentCaptor.forClass(Pageable.class);
        verify(transaccionService).findHistorialByUsuario(
                org.mockito.ArgumentMatchers.eq(4L),
                org.mockito.ArgumentMatchers.isNull(),
                org.mockito.ArgumentMatchers.isNull(),
                org.mockito.ArgumentMatchers.isNull(),
                pageableCaptor.capture());
        assertEquals(0, pageableCaptor.getValue().getPageNumber());
        assertEquals(100, pageableCaptor.getValue().getPageSize());
    }

    @Test
    void executeRejectsInvalidDateRangeBeforeQueryingRepository() {
        AppException exception = assertThrows(
                AppException.class,
                () -> query.execute("2026-12-09", "2026-12-08", null, 0, 10));

        assertEquals("HISTORIAL_FILTRO_INVALIDO", exception.getErrorCode().getCode());
        verifyNoInteractions(authService, transaccionService);
    }
}
