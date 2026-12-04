package com.kayro.domain.financiero.solicitud.error;

import org.springframework.http.HttpStatus;

import com.kayro.middleware.AppError;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public enum SolicitudCompraPaqueteErrors implements AppError {

    SOLICITUD_NO_ENCONTRADA(
            "SOLICITUD_NO_ENCONTRADA",
            "La solicitud de compra de licencia no fue encontrada",
            HttpStatus.NOT_FOUND),
    SOLICITUD_NO_PENDIENTE(
            "SOLICITUD_NO_PENDIENTE",
            "Solo se pueden aprobar o rechazar solicitudes pendientes",
            HttpStatus.CONFLICT);

    private final String code;
    private final String message;
    private final HttpStatus status;
}
