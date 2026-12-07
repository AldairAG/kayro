package com.kayro.aplication.financiero.controller;

import java.util.List;
import java.util.Locale;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.kayro.aplication.financiero.dto.CrearFacturaRequest;
import com.kayro.aplication.financiero.dto.FacturaDto;
import com.kayro.aplication.financiero.dto.PagarFacturaRequest;
import com.kayro.aplication.financiero.query.GetMisFacturasQuery;
import com.kayro.aplication.financiero.usecase.CrearFacturaUseCase;
import com.kayro.aplication.financiero.usecase.PagarFacturaUseCase;
import com.kayro.helpers.ApiResponseWrapper;

import jakarta.validation.Valid;
import lombok.AllArgsConstructor;

@RestController
@RequestMapping("/api/financiero/facturas")
@AllArgsConstructor
public class FacturaController {

    private final CrearFacturaUseCase crearFacturaUseCase;
    private final PagarFacturaUseCase pagarFacturaUseCase;
    private final GetMisFacturasQuery getMisFacturasQuery;

    @PostMapping
    public ResponseEntity<ApiResponseWrapper<FacturaDto>> crearFactura(
            @Valid @RequestBody CrearFacturaRequest request) {
        FacturaDto factura = crearFacturaUseCase.execute(request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(new ApiResponseWrapper<>(true, factura, "Factura creada", null));
    }

    @PostMapping("/pagar")
    public ResponseEntity<ApiResponseWrapper<FacturaDto>> pagarFactura(
            @Valid @RequestBody PagarFacturaRequest request,
            @RequestHeader(value = "Accept-Language", required = false) String acceptLanguage) {
        Locale locale = resolveLocale(acceptLanguage);
        FacturaDto factura = pagarFacturaUseCase.execute(request, locale);
        return ResponseEntity.ok(new ApiResponseWrapper<>(true, factura, "Factura pagada", null));
    }

    @GetMapping("/mias")
    public ResponseEntity<ApiResponseWrapper<List<FacturaDto>>> obtenerMisFacturas() {
        List<FacturaDto> facturas = getMisFacturasQuery.execute();
        return ResponseEntity.ok(new ApiResponseWrapper<>(true, facturas, "Facturas obtenidas", null));
    }

    private Locale resolveLocale(String acceptLanguage) {
        if (acceptLanguage == null || acceptLanguage.isBlank()) {
            return Locale.ENGLISH;
        }
        String primary = acceptLanguage.split(",")[0].trim();
        if (primary.isEmpty()) {
            return Locale.ENGLISH;
        }
        Locale locale = Locale.forLanguageTag(primary.replace('_', '-'));
        if ("es".equalsIgnoreCase(locale.getLanguage())) {
            return new Locale("es");
        }
        return Locale.ENGLISH;
    }
}
