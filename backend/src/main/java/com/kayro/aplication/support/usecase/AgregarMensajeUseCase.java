package com.kayro.aplication.support.usecase;

import java.time.LocalDateTime;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.kayro.aplication.support.dto.AgregarMensajeRequest;
import com.kayro.aplication.support.dto.SupportMessageDto;
import com.kayro.aplication.support.mapper.SupportMapper;
import com.kayro.domain.identidad.auth.AuthService;
import com.kayro.domain.identidad.usuario.Usuario;
import com.kayro.domain.identidad.usuario.enums.Rol;
import com.kayro.domain.support.SupportMessage;
import com.kayro.domain.support.SupportTicket;
import com.kayro.domain.support.SupportTicketService;
import com.kayro.domain.support.enums.MessageType;
import com.kayro.domain.support.enums.TicketStatus;
import com.kayro.domain.support.error.SupportErrors;
import com.kayro.middleware.AppException;

import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class AgregarMensajeUseCase {

    private final SupportTicketService ticketService;
    private final AuthService authService;

    @Transactional
    public SupportMessageDto execute(Long ticketId, AgregarMensajeRequest request) {
        Usuario currentUser = authService.getCurrentUser();
        SupportTicket ticket = ticketService.findById(ticketId);

        boolean isAdmin = currentUser.getRol() == Rol.ADMINISTRADOR;
        boolean isOwner = ticket.getUserId().equals(currentUser.getId());

        if (!isAdmin && !isOwner) {
            throw new AppException(SupportErrors.ACCESO_DENEGADO);
        }

        if (ticket.getStatus() == TicketStatus.CLOSED || ticket.getStatus() == TicketStatus.RESOLVED) {
            throw new AppException(SupportErrors.TICKET_CERRADO);
        }

        LocalDateTime now = LocalDateTime.now();
        SupportMessage message = SupportMessage.builder()
                .senderId(currentUser.getId())
                .content(request.getContent().trim())
                .type(MessageType.TEXT)
                .createdAt(now)
                .build();
        ticket.addMessage(message);
        ticket.setUpdatedAt(now);

        if (!isAdmin && isOwner && ticket.getStatus() == TicketStatus.WAITING_USER) {
            ticket.setStatus(TicketStatus.IN_PROGRESS);
        }

        SupportTicket saved = ticketService.save(ticket);
        SupportMessage persisted = saved.getMessages().get(saved.getMessages().size() - 1);
        return SupportMapper.toMessageDto(persisted);
    }
}
