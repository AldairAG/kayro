package com.kayro.aplication.support.dto;

import java.time.LocalDateTime;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

@Data
@AllArgsConstructor
@Builder
public class SupportAssignmentDto {

    private Long id;
    private Long ticketId;
    private Long adminId;
    private LocalDateTime assignedAt;
    private LocalDateTime endedAt;
}
