package com.kayro.domain.support;

import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import com.kayro.domain.support.enums.TicketStatus;
import com.kayro.domain.support.error.SupportErrors;
import com.kayro.middleware.AppException;

import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class SupportTicketService {

    private final SupportTicketRepository repository;

    public SupportTicket save(SupportTicket ticket) {
        return repository.save(ticket);
    }

    public SupportTicket findById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new AppException(SupportErrors.TICKET_NO_ENCONTRADO));
    }

    public SupportTicket findWithDetailsById(Long id) {
        SupportTicket ticket = repository.findWithDetailsById(id)
                .orElseThrow(() -> new AppException(SupportErrors.TICKET_NO_ENCONTRADO));
        // Carga diferida en transacción (evita MultipleBagFetchException con messages)
        ticket.getAssignments().size();
        return ticket;
    }

    public List<SupportTicket> findByUserId(Long userId) {
        return repository.findByUserIdOrderByCreatedAtDescIdDesc(userId);
    }

    public Page<SupportTicket> findAllForAdmin(TicketStatus status, Pageable pageable) {
        if (status == null) {
            return repository.findAllByOrderByCreatedAtDescIdDesc(pageable);
        }
        return repository.findByStatusOrderByCreatedAtDescIdDesc(status, pageable);
    }
}
