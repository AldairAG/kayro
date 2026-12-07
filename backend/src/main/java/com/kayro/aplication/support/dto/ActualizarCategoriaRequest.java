package com.kayro.aplication.support.dto;

import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ActualizarCategoriaRequest {

    @Size(max = 120)
    private String name;

    @Size(max = 500)
    private String description;

    private Boolean active;
}
