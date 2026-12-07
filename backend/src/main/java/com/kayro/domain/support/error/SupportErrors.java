package com.kayro.domain.support.error;

import org.springframework.http.HttpStatus;

import com.kayro.middleware.AppError;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public enum SupportErrors implements AppError {

    TICKET_NO_ENCONTRADO(
            "SUPPORT_TICKET_NO_ENCONTRADO",
            "El ticket de soporte no fue encontrado",
            HttpStatus.NOT_FOUND),
    MENSAJE_NO_ENCONTRADO(
            "SUPPORT_MENSAJE_NO_ENCONTRADO",
            "El mensaje de soporte no fue encontrado",
            HttpStatus.NOT_FOUND),
    CATEGORIA_NO_ENCONTRADA(
            "SUPPORT_CATEGORIA_NO_ENCONTRADA",
            "La categoría de soporte no fue encontrada",
            HttpStatus.NOT_FOUND),
    CATEGORIA_INACTIVA(
            "SUPPORT_CATEGORIA_INACTIVA",
            "La categoría de soporte no está activa",
            HttpStatus.BAD_REQUEST),
    TICKET_CERRADO(
            "SUPPORT_TICKET_CERRADO",
            "No se pueden agregar mensajes a un ticket cerrado",
            HttpStatus.CONFLICT),
    TRANSICION_ESTADO_INVALIDA(
            "SUPPORT_TRANSICION_ESTADO_INVALIDA",
            "La transición de estado del ticket no es válida",
            HttpStatus.CONFLICT),
    ACCESO_DENEGADO(
            "SUPPORT_ACCESO_DENEGADO",
            "No tienes permiso para acceder a este recurso de soporte",
            HttpStatus.FORBIDDEN),
    ARCHIVO_INVALIDO(
            "SUPPORT_ARCHIVO_INVALIDO",
            "El archivo adjunto es inválido o está vacío",
            HttpStatus.BAD_REQUEST);

    private final String code;
    private final String message;
    private final HttpStatus status;
}
