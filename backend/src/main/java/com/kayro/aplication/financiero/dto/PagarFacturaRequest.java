package com.kayro.aplication.financiero.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class PagarFacturaRequest {

    @NotBlank
    private String codigo;

    @NotNull
    private Long walletId;
}
