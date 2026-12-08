package com.kayro.aplication.hisotrial.controller;

import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.kayro.aplication.hisotrial.dto.TransaccionHistorialDto;
import com.kayro.aplication.hisotrial.query.GetHistorialTransaccionesByCurrentUserQuery;
import com.kayro.helpers.ApiResponseWrapper;

import lombok.AllArgsConstructor;

@RestController
@RequestMapping("/api/historial")
@AllArgsConstructor
public class HistorialController {

    private final GetHistorialTransaccionesByCurrentUserQuery historialQuery;

    @GetMapping("/mis-transacciones")
    public ResponseEntity<ApiResponseWrapper<Page<TransaccionHistorialDto>>> obtenerMisTransacciones(
            @RequestParam(required = false) String fechaInicio,
            @RequestParam(required = false) String fechaFin,
            @RequestParam(required = false) String concepto,
            @RequestParam(defaultValue = "0") int pagina,
            @RequestParam(defaultValue = "10") int tamanio) {
        Page<TransaccionHistorialDto> historial = historialQuery.execute(
                fechaInicio,
                fechaFin,
                concepto,
                pagina,
                tamanio);
        return ResponseEntity.ok(
                new ApiResponseWrapper<>(true, historial, "Historial de transacciones obtenido", null));
    }
}
