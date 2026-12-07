package com.kayro.aplication.support.dto;

import java.time.LocalDateTime;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

@Data
@AllArgsConstructor
@Builder
public class SupportAttachmentDto {

    private Long id;
    private Long messageId;
    private String fileName;
    private String fileUrl;
    private String contentType;
    private LocalDateTime uploadedAt;
}
