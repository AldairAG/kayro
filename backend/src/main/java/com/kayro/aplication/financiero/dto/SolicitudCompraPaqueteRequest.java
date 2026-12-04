package com.kayro.aplication.financiero.dto;

import com.kayro.domain.financiero.paquetes.enums.TipoPaquete;

import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SolicitudCompraPaqueteRequest {

    @NotNull
    private TipoPaquete tipoPaquete;
}
