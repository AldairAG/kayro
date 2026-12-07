package com.kayro.domain.support;

import java.time.LocalDateTime;
import java.util.Optional;

import org.springframework.stereotype.Service;

import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class SupportAssignmentService {

    private final SupportAssignmentRepository repository;

    public SupportAssignment save(SupportAssignment assignment) {
        return repository.save(assignment);
    }

    public Optional<SupportAssignment> findActiveByTicketId(Long ticketId) {
        return repository.findFirstByTicketIdAndEndedAtIsNullOrderByAssignedAtDescIdDesc(ticketId);
    }

    public void endActiveAssignment(SupportTicket ticket, LocalDateTime endedAt) {
        findActiveByTicketId(ticket.getId()).ifPresent(active -> {
            active.setEndedAt(endedAt);
            repository.save(active);
        });
    }
}
