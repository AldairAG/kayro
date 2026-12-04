package com.kayro.aplication.kyc.dto;

import org.springframework.web.multipart.MultipartFile;

import com.kayro.domain.kyc.enums.TipoKycFile;

import lombok.Data;

@Data 
public class SaveFile {
    private TipoKycFile fileType;
    private MultipartFile file;
}
