package com.kayro.aplication.support.dto;

import com.kayro.domain.support.enums.TicketPriority;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CrearTicketRequest {

    @NotBlank
    @Size(max = 200)
    private String subject;

    @NotNull
    private Long categoryId;

    @NotBlank
    @Size(max = 5000)
    private String description;

    private TicketPriority priority;
}
