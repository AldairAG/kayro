package com.kayro.aplication.support.query;

import java.util.List;

import org.springframework.stereotype.Service;

import com.kayro.aplication.support.dto.SupportTicketDto;
import com.kayro.aplication.support.mapper.SupportMapper;
import com.kayro.domain.identidad.auth.AuthService;
import com.kayro.domain.support.SupportTicketService;

import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class GetMisTicketsQuery {

    private final SupportTicketService ticketService;
    private final AuthService authService;

    public List<SupportTicketDto> execute() {
        Long userId = authService.getCurrentUserId();
        return ticketService.findByUserId(userId).stream()
                .map(SupportMapper::toTicketSummaryDto)
                .toList();
    }
}
