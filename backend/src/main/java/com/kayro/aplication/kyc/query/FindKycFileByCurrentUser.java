package com.kayro.aplication.kyc.query;

import java.util.List;

import org.springframework.stereotype.Service;

import com.kayro.aplication.kyc.dto.KycFileDto;
import com.kayro.aplication.kyc.mapper.KycFileMapper;
import com.kayro.domain.identidad.auth.AuthService;
import com.kayro.domain.kyc.KycService;

import lombok.AllArgsConstructor;

@Service 
@AllArgsConstructor 
public class FindKycFileByCurrentUser {
    
    private final KycService kycService;

    private final AuthService authService;

    public List<KycFileDto> execute() {
        Long userId = authService.getCurrentUser().getId();
        return kycService.findAllByUserId(userId)
                .stream()
                .map(KycFileMapper::toDto)
                .toList();

    }

}
