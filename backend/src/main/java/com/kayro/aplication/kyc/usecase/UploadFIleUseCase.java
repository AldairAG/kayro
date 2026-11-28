package com.kayro.aplication.kyc.usecase;

import java.io.IOException;

import org.springframework.stereotype.Service;

import com.kayro.aplication.kyc.dto.SaveFile;
import com.kayro.domain.identidad.auth.AuthService;
import com.kayro.domain.identidad.usuario.Usuario;
import com.kayro.domain.kyc.FileStorageService;
import com.kayro.domain.kyc.KycFile;
import com.kayro.domain.kyc.KycService;
import com.kayro.domain.kyc.enums.EstadoKyc;

import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class UploadFIleUseCase {

    private final AuthService authService;

    private final FileStorageService fileStorageService;

    private final KycService kycService;

    public void execute(SaveFile guardarKycFile) throws IOException {
        Usuario usuario = authService.getCurrentUser();

        String fileName = fileStorageService.storeFile(guardarKycFile.getFile(), usuario.getUsername(),
                guardarKycFile.getFileType().name(), "KYC");

        KycFile kycFile = KycFile.builder()
                .fileName(fileName)
                .tipoKycFile(guardarKycFile.getFileType())
                .estadoKyc(EstadoKyc.PENDIENTE)
                .filePath("uploads/kyc/" + fileName)
                .usuario(usuario)
                .build();

        kycService.save(kycFile);
    }

}
