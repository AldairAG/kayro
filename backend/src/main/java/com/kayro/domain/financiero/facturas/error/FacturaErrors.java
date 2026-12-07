package com.kayro.domain.financiero.facturas.error;

import org.springframework.http.HttpStatus;

import com.kayro.middleware.AppError;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public enum FacturaErrors implements AppError {

    FACTURA_NO_ENCONTRADA(
            "FACTURA_NO_ENCONTRADA",
            "La factura no fue encontrada",
            HttpStatus.NOT_FOUND),
    FACTURA_NO_PENDIENTE(
            "FACTURA_NO_PENDIENTE",
            "Solo se pueden pagar facturas pendientes",
            HttpStatus.CONFLICT),
    PAGO_PROPIA_FACTURA(
            "PAGO_PROPIA_FACTURA",
            "No se puede pagar una factura propia",
            HttpStatus.BAD_REQUEST),
    SALDO_INSUFICIENTE(
            "FACTURA_SALDO_INSUFICIENTE",
            "El saldo de la wallet es insuficiente para pagar la factura",
            HttpStatus.BAD_REQUEST);

    private final String code;
    private final String message;
    private final HttpStatus status;
}
