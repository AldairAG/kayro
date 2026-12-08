package com.kayro.aplication.hisotrial.query;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeParseException;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.kayro.aplication.hisotrial.dto.TransaccionHistorialDto;
import com.kayro.aplication.hisotrial.mapper.TransaccionHistorialMapper;
import com.kayro.domain.hisotrial.TransaccionService;
import com.kayro.domain.hisotrial.enums.ConceptoTransaccion;
import com.kayro.domain.hisotrial.error.HistorialErrors;
import com.kayro.domain.identidad.auth.AuthService;
import com.kayro.middleware.AppException;

import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class GetHistorialTransaccionesByCurrentUserQuery {

    private static final int MAX_TAMANIO = 100;

    private final TransaccionService transaccionService;
    private final AuthService authService;

    @Transactional(readOnly = true)
    public Page<TransaccionHistorialDto> execute(
            String fechaInicio,
            String fechaFin,
            String concepto,
            int pagina,
            int tamanio) {
        LocalDate inicio = parseDate(fechaInicio);
        LocalDate fin = parseDate(fechaFin);
        ConceptoTransaccion conceptoTransaccion = parseConcepto(concepto);

        if (inicio != null && fin != null && inicio.isAfter(fin)) {
            throw new AppException(HistorialErrors.FILTRO_INVALIDO);
        }

        LocalDateTime fechaInicioInclusive = inicio == null ? null : inicio.atStartOfDay();
        LocalDateTime fechaFinExclusiva = fin == null ? null : fin.plusDays(1).atStartOfDay();
        int paginaValida = Math.max(pagina, 0);
        int tamanioValido = Math.min(Math.max(tamanio, 1), MAX_TAMANIO);

        return transaccionService.findHistorialByUsuario(
                        authService.getCurrentUserId(),
                        fechaInicioInclusive,
                        fechaFinExclusiva,
                        conceptoTransaccion,
                        PageRequest.of(
                                paginaValida,
                                tamanioValido,
                                Sort.by(Sort.Direction.DESC, "createdAt", "id")))
                .map(TransaccionHistorialMapper::toDto);
    }

    private LocalDate parseDate(String value) {
        if (value == null || value.isBlank()) {
            return null;
        }
        try {
            return LocalDate.parse(value);
        } catch (DateTimeParseException exception) {
            throw new AppException(HistorialErrors.FILTRO_INVALIDO);
        }
    }

    private ConceptoTransaccion parseConcepto(String value) {
        if (value == null || value.isBlank()) {
            return null;
        }
        try {
            return ConceptoTransaccion.valueOf(value);
        } catch (IllegalArgumentException exception) {
            throw new AppException(HistorialErrors.FILTRO_INVALIDO);
        }
    }
}
