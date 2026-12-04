package com.kayro.aplication.kyc.dto;

import java.time.LocalDateTime;

import com.kayro.domain.kyc.enums.EstadoKyc;
import com.kayro.domain.kyc.enums.TipoKycFile;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

@Data
@AllArgsConstructor
@Builder
public class KycFileDto {

    private Long id;

    private String fileName;

    private String motivoRechazo;

    private TipoKycFile tipoKycFile;

    private EstadoKyc estadoKyc;

    private LocalDateTime fechaSubida;
}
