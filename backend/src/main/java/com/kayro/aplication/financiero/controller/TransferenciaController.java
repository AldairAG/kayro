package com.kayro.aplication.financiero.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.kayro.aplication.financiero.dto.TransferenciaDto;
import com.kayro.aplication.financiero.dto.TransferenciaRequest;
import com.kayro.aplication.financiero.usecase.TransferirInternoUseCase;
import com.kayro.helpers.ApiResponseWrapper;

import jakarta.validation.Valid;
import lombok.AllArgsConstructor;

@RestController
@RequestMapping("/api/financiero/transferencias")
@AllArgsConstructor
public class TransferenciaController {

    private final TransferirInternoUseCase transferirInternoUseCase;

    @PostMapping
    public ResponseEntity<ApiResponseWrapper<TransferenciaDto>> transferir(
            @Valid @RequestBody TransferenciaRequest request) {
        TransferenciaDto transferencia = transferirInternoUseCase.execute(request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(new ApiResponseWrapper<>(true, transferencia, "Transferencia realizada", null));
    }
}
