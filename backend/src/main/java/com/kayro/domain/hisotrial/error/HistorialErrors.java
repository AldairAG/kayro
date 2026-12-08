package com.kayro.domain.hisotrial.error;

import org.springframework.http.HttpStatus;

import com.kayro.middleware.AppError;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public enum HistorialErrors implements AppError {

    FILTRO_INVALIDO(
            "HISTORIAL_FILTRO_INVALIDO",
            "Los filtros del historial no son válidos",
            HttpStatus.BAD_REQUEST);

    private final String code;
    private final String message;
    private final HttpStatus status;
}
