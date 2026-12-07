package com.kayro.aplication.support.mapper;

import java.util.Collections;
import java.util.List;

import com.kayro.aplication.support.dto.SupportAssignmentDto;
import com.kayro.aplication.support.dto.SupportAttachmentDto;
import com.kayro.aplication.support.dto.SupportCategoryDto;
import com.kayro.aplication.support.dto.SupportMessageDto;
import com.kayro.aplication.support.dto.SupportTicketDto;
import com.kayro.domain.support.SupportAssignment;
import com.kayro.domain.support.SupportAttachment;
import com.kayro.domain.support.SupportCategory;
import com.kayro.domain.support.SupportMessage;
import com.kayro.domain.support.SupportTicket;

public final class SupportMapper {

    private SupportMapper() {
    }

    public static SupportCategoryDto toCategoryDto(SupportCategory category) {
        return SupportCategoryDto.builder()
                .id(category.getId())
                .name(category.getName())
                .description(category.getDescription())
                .active(category.isActive())
                .build();
    }

    public static SupportAttachmentDto toAttachmentDto(SupportAttachment attachment) {
        return SupportAttachmentDto.builder()
                .id(attachment.getId())
                .messageId(attachment.getMessage() != null ? attachment.getMessage().getId() : null)
                .fileName(attachment.getFileName())
                .fileUrl(attachment.getFileUrl())
                .contentType(attachment.getContentType())
                .uploadedAt(attachment.getUploadedAt())
                .build();
    }

    public static SupportMessageDto toMessageDto(SupportMessage message) {
        List<SupportAttachmentDto> attachments = message.getAttachments() == null
                ? Collections.emptyList()
                : message.getAttachments().stream().map(SupportMapper::toAttachmentDto).toList();

        return SupportMessageDto.builder()
                .id(message.getId())
                .ticketId(message.getTicket() != null ? message.getTicket().getId() : null)
                .senderId(message.getSenderId())
                .content(message.getContent())
                .type(message.getType())
                .createdAt(message.getCreatedAt())
                .readAt(message.getReadAt())
                .attachments(attachments)
                .build();
    }

    public static SupportAssignmentDto toAssignmentDto(SupportAssignment assignment) {
        return SupportAssignmentDto.builder()
                .id(assignment.getId())
                .ticketId(assignment.getTicket() != null ? assignment.getTicket().getId() : null)
                .adminId(assignment.getAdminId())
                .assignedAt(assignment.getAssignedAt())
                .endedAt(assignment.getEndedAt())
                .build();
    }

    public static SupportTicketDto toTicketSummaryDto(SupportTicket ticket) {
        return SupportTicketDto.builder()
                .id(ticket.getId())
                .userId(ticket.getUserId())
                .subject(ticket.getSubject())
                .status(ticket.getStatus())
                .priority(ticket.getPriority())
                .categoryId(ticket.getCategory() != null ? ticket.getCategory().getId() : null)
                .categoryName(ticket.getCategory() != null ? ticket.getCategory().getName() : null)
                .createdAt(ticket.getCreatedAt())
                .updatedAt(ticket.getUpdatedAt())
                .resolvedAt(ticket.getResolvedAt())
                .messages(null)
                .assignments(null)
                .build();
    }

    public static SupportTicketDto toTicketDetailDto(SupportTicket ticket) {
        List<SupportMessageDto> messages = ticket.getMessages() == null
                ? Collections.emptyList()
                : ticket.getMessages().stream().map(SupportMapper::toMessageDto).toList();
        List<SupportAssignmentDto> assignments = ticket.getAssignments() == null
                ? Collections.emptyList()
                : ticket.getAssignments().stream().map(SupportMapper::toAssignmentDto).toList();

        SupportTicketDto dto = toTicketSummaryDto(ticket);
        dto.setMessages(messages);
        dto.setAssignments(assignments);
        return dto;
    }
}
