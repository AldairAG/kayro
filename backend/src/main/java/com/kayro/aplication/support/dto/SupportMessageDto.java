package com.kayro.aplication.support.dto;

import java.time.LocalDateTime;
import java.util.List;

import com.kayro.domain.support.enums.MessageType;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

@Data
@AllArgsConstructor
@Builder
public class SupportMessageDto {

    private Long id;
    private Long ticketId;
    private Long senderId;
    private String content;
    private MessageType type;
    private LocalDateTime createdAt;
    private LocalDateTime readAt;
    private List<SupportAttachmentDto> attachments;
}
