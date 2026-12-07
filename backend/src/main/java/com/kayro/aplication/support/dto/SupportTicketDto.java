package com.kayro.aplication.support.dto;

import java.time.LocalDateTime;
import java.util.List;

import com.kayro.domain.support.enums.TicketPriority;
import com.kayro.domain.support.enums.TicketStatus;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

@Data
@AllArgsConstructor
@Builder
public class SupportTicketDto {

    private Long id;
    private Long userId;
    private String subject;
    private TicketStatus status;
    private TicketPriority priority;
    private Long categoryId;
    private String categoryName;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private LocalDateTime resolvedAt;
    private List<SupportMessageDto> messages;
    private List<SupportAssignmentDto> assignments;
}
