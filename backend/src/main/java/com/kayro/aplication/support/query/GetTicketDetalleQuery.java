package com.kayro.aplication.support.query;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.kayro.aplication.support.dto.SupportTicketDto;
import com.kayro.aplication.support.mapper.SupportMapper;
import com.kayro.domain.identidad.auth.AuthService;
import com.kayro.domain.identidad.usuario.Usuario;
import com.kayro.domain.identidad.usuario.enums.Rol;
import com.kayro.domain.support.SupportTicket;
import com.kayro.domain.support.SupportTicketService;
import com.kayro.domain.support.error.SupportErrors;
import com.kayro.middleware.AppException;

import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class GetTicketDetalleQuery {

    private final SupportTicketService ticketService;
    private final AuthService authService;

    @Transactional(readOnly = true)
    public SupportTicketDto execute(Long ticketId) {
        Usuario currentUser = authService.getCurrentUser();
        SupportTicket ticket = ticketService.findWithDetailsById(ticketId);

        boolean isAdmin = currentUser.getRol() == Rol.ADMINISTRADOR;
        boolean isOwner = ticket.getUserId().equals(currentUser.getId());
        if (!isAdmin && !isOwner) {
            throw new AppException(SupportErrors.ACCESO_DENEGADO);
        }

        return SupportMapper.toTicketDetailDto(ticket);
    }
}
