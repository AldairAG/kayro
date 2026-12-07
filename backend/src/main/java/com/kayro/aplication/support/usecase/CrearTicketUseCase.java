package com.kayro.aplication.support.usecase;

import java.time.LocalDateTime;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.kayro.aplication.support.dto.CrearTicketRequest;
import com.kayro.aplication.support.dto.SupportTicketDto;
import com.kayro.aplication.support.mapper.SupportMapper;
import com.kayro.domain.identidad.auth.AuthService;
import com.kayro.domain.support.SupportCategory;
import com.kayro.domain.support.SupportCategoryService;
import com.kayro.domain.support.SupportMessage;
import com.kayro.domain.support.SupportTicket;
import com.kayro.domain.support.SupportTicketService;
import com.kayro.domain.support.enums.MessageType;
import com.kayro.domain.support.enums.TicketPriority;
import com.kayro.domain.support.enums.TicketStatus;

import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class CrearTicketUseCase {

    private final SupportTicketService ticketService;
    private final SupportCategoryService categoryService;
    private final AuthService authService;

    @Transactional
    public SupportTicketDto execute(CrearTicketRequest request) {
        Long userId = authService.getCurrentUserId();
        SupportCategory category = categoryService.findActiveById(request.getCategoryId());
        LocalDateTime now = LocalDateTime.now();

        SupportTicket ticket = SupportTicket.builder()
                .userId(userId)
                .subject(request.getSubject().trim())
                .status(TicketStatus.OPEN)
                .priority(request.getPriority() != null ? request.getPriority() : TicketPriority.MEDIUM)
                .category(category)
                .createdAt(now)
                .updatedAt(now)
                .build();

        SupportMessage initialMessage = SupportMessage.builder()
                .senderId(userId)
                .content(request.getDescription().trim())
                .type(MessageType.TEXT)
                .createdAt(now)
                .build();
        ticket.addMessage(initialMessage);

        SupportTicket saved = ticketService.save(ticket);
        return SupportMapper.toTicketDetailDto(ticketService.findWithDetailsById(saved.getId()));
    }
}
