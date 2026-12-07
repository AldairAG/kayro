package com.kayro.aplication.support.query;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;

import com.kayro.aplication.support.dto.SupportTicketDto;
import com.kayro.aplication.support.mapper.SupportMapper;
import com.kayro.domain.support.SupportTicketService;
import com.kayro.domain.support.enums.TicketStatus;

import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class GetTicketsAdminQuery {

    private final SupportTicketService ticketService;

    public Page<SupportTicketDto> execute(TicketStatus status, int pagina, int tamanio) {
        return ticketService.findAllForAdmin(status, PageRequest.of(pagina, tamanio))
                .map(SupportMapper::toTicketSummaryDto);
    }
}
