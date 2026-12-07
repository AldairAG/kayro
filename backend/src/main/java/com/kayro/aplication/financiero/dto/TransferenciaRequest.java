package com.kayro.aplication.financiero.dto;

import java.math.BigDecimal;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class TransferenciaRequest {

    @NotBlank
    private String username;

    @NotNull
    private Long walletId;

    @NotNull
    @DecimalMin(value = "0.01", inclusive = true)
    private BigDecimal monto;
}
