package com.kayro.domain.financiero.solicitud.error;

import org.springframework.http.HttpStatus;

import com.kayro.middleware.AppError;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public enum SolicitudRetiroErrors implements AppError {

    SOLICITUD_NO_ENCONTRADA(
            "SOLICITUD_RETIRO_NO_ENCONTRADA",
            "La solicitud de retiro no fue encontrada",
            HttpStatus.NOT_FOUND),
    SOLICITUD_NO_PENDIENTE(
            "SOLICITUD_RETIRO_NO_PENDIENTE",
            "Solo se pueden aprobar o rechazar solicitudes de retiro pendientes",
            HttpStatus.CONFLICT),
    SALDO_INSUFICIENTE(
            "SALDO_INSUFICIENTE",
            "El saldo de la wallet es insuficiente para el retiro solicitado",
            HttpStatus.BAD_REQUEST);

    private final String code;
    private final String message;
    private final HttpStatus status;
}
