package com.kayro.aplication.support.usecase;

import java.time.LocalDateTime;
import java.util.EnumSet;
import java.util.Map;
import java.util.Set;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.kayro.aplication.support.dto.CambiarEstadoTicketRequest;
import com.kayro.aplication.support.dto.SupportTicketDto;
import com.kayro.aplication.support.mapper.SupportMapper;
import com.kayro.domain.identidad.auth.AuthService;
import com.kayro.domain.support.SupportAssignment;
import com.kayro.domain.support.SupportAssignmentService;
import com.kayro.domain.support.SupportTicket;
import com.kayro.domain.support.SupportTicketService;
import com.kayro.domain.support.enums.TicketStatus;
import com.kayro.domain.support.error.SupportErrors;
import com.kayro.middleware.AppException;

import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class CambiarEstadoTicketUseCase {

    private static final Map<TicketStatus, Set<TicketStatus>> TRANSICIONES = Map.of(
            TicketStatus.OPEN, EnumSet.of(TicketStatus.IN_PROGRESS),
            TicketStatus.IN_PROGRESS, EnumSet.of(TicketStatus.WAITING_USER, TicketStatus.RESOLVED),
            TicketStatus.WAITING_USER, EnumSet.of(TicketStatus.IN_PROGRESS, TicketStatus.RESOLVED),
            TicketStatus.RESOLVED, EnumSet.of(TicketStatus.CLOSED),
            TicketStatus.CLOSED, EnumSet.noneOf(TicketStatus.class));

    private final SupportTicketService ticketService;
    private final SupportAssignmentService assignmentService;
    private final AuthService authService;

    @Transactional
    public SupportTicketDto execute(Long ticketId, CambiarEstadoTicketRequest request) {
        SupportTicket ticket = ticketService.findById(ticketId);
        TicketStatus nuevoEstado = request.getStatus();
        Set<TicketStatus> permitidos = TRANSICIONES.getOrDefault(ticket.getStatus(), EnumSet.noneOf(TicketStatus.class));

        if (!permitidos.contains(nuevoEstado)) {
            throw new AppException(SupportErrors.TRANSICION_ESTADO_INVALIDA);
        }

        LocalDateTime now = LocalDateTime.now();
        ticket.setStatus(nuevoEstado);
        ticket.setUpdatedAt(now);

        if (nuevoEstado == TicketStatus.IN_PROGRESS) {
            assignmentService.endActiveAssignment(ticket, now);
            SupportAssignment assignment = SupportAssignment.builder()
                    .adminId(authService.getCurrentUserId())
                    .assignedAt(now)
                    .build();
            ticket.addAssignment(assignment);
        }

        if (nuevoEstado == TicketStatus.RESOLVED) {
            ticket.setResolvedAt(now);
        }

        if (nuevoEstado == TicketStatus.CLOSED) {
            assignmentService.endActiveAssignment(ticket, now);
        }

        ticketService.save(ticket);
        return SupportMapper.toTicketDetailDto(ticketService.findWithDetailsById(ticketId));
    }
}
