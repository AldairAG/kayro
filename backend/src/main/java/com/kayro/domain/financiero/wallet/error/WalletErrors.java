package com.kayro.domain.financiero.wallet.error;

import org.springframework.http.HttpStatus;

import com.kayro.middleware.AppError;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public enum WalletErrors implements AppError {

    WALLET_NO_ENCONTRADA(
            "WALLET_NO_ENCONTRADA",
            "La wallet no fue encontrada",
            HttpStatus.NOT_FOUND),
    WALLET_NO_PERTENECE_AL_USUARIO(
            "WALLET_NO_PERTENECE_AL_USUARIO",
            "La wallet no pertenece al usuario autenticado",
            HttpStatus.FORBIDDEN);

    private final String code;
    private final String message;
    private final HttpStatus status;
}
