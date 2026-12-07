package com.kayro.aplication.support.dto;

import com.kayro.domain.support.enums.TicketStatus;

import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CambiarEstadoTicketRequest {

    @NotNull
    private TicketStatus status;
}
