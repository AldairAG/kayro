package com.kayro.aplication.kyc.query;

import java.util.List;

import org.springframework.stereotype.Service;

import com.kayro.aplication.kyc.dto.KycFileDto;
import com.kayro.aplication.kyc.mapper.KycFileMapper;
import com.kayro.domain.kyc.KycService;
import com.kayro.domain.kyc.enums.EstadoKyc;

import lombok.AllArgsConstructor;

@Service 
@AllArgsConstructor 
public class FindKycFileByEstado {

    private final KycService kycService;
    
    public List<KycFileDto> execute(EstadoKyc estadoKyc ) {
        return kycService.findAllByEstadoKyc(estadoKyc.name())
                .stream()
                .map(KycFileMapper::toDto)
                .toList();
    }

}
