package com.kayro.domain.financiero.transferencia.error;

import org.springframework.http.HttpStatus;

import com.kayro.middleware.AppError;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public enum TransferenciaErrors implements AppError {

    SALDO_INSUFICIENTE(
            "TRANSFERENCIA_SALDO_INSUFICIENTE",
            "El saldo de la wallet es insuficiente para la transferencia",
            HttpStatus.BAD_REQUEST),
    TRANSFERENCIA_A_SI_MISMO(
            "TRANSFERENCIA_A_SI_MISMO",
            "No se puede transferir a la misma cuenta",
            HttpStatus.BAD_REQUEST);

    private final String code;
    private final String message;
    private final HttpStatus status;
}
