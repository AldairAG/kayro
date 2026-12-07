package com.kayro.aplication.support.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.kayro.aplication.support.dto.SupportAttachmentDto;
import com.kayro.aplication.support.usecase.AdjuntarArchivoUseCase;
import com.kayro.helpers.ApiResponseWrapper;

import lombok.AllArgsConstructor;

@RestController
@RequestMapping("/api/support/messages")
@AllArgsConstructor
public class SupportMessageController {

    private final AdjuntarArchivoUseCase adjuntarArchivoUseCase;

    @PostMapping(path = "/{messageId}/attachments", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<ApiResponseWrapper<SupportAttachmentDto>> adjuntarArchivo(
            @PathVariable Long messageId,
            @RequestPart("file") MultipartFile file) {
        SupportAttachmentDto attachment = adjuntarArchivoUseCase.execute(messageId, file);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(new ApiResponseWrapper<>(true, attachment, "Archivo adjunto", null));
    }
}
