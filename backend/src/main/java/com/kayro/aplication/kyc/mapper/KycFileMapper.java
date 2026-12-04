package com.kayro.aplication.kyc.mapper;

import com.kayro.aplication.kyc.dto.KycFileDto;
import com.kayro.domain.kyc.KycFile;

public class KycFileMapper {

    public static KycFileDto toDto(KycFile kycFile) {
        if (kycFile == null) {
            return null;
        }

        return KycFileDto.builder()
                .id(kycFile.getId())
                .fileName(kycFile.getFileName())
                .motivoRechazo(kycFile.getMotivoRechazo())
                .tipoKycFile(kycFile.getTipoKycFile())
                .estadoKyc(kycFile.getEstadoKyc())
                .fechaSubida(kycFile.getFechaSubida())
                .build();
    }

    public static KycFile toEntity(KycFileDto kycFileDto) {
        if (kycFileDto == null) {
            return null;
        }

        return KycFile.builder()
                .id(kycFileDto.getId())
                .fileName(kycFileDto.getFileName())
                .motivoRechazo(kycFileDto.getMotivoRechazo())
                .tipoKycFile(kycFileDto.getTipoKycFile())
                .estadoKyc(kycFileDto.getEstadoKyc())
                .fechaSubida(kycFileDto.getFechaSubida())
                .build();
    }
}
