package com.kayro.aplication.support.controller;

import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.kayro.aplication.support.dto.AgregarMensajeRequest;
import com.kayro.aplication.support.dto.CambiarEstadoTicketRequest;
import com.kayro.aplication.support.dto.CrearTicketRequest;
import com.kayro.aplication.support.dto.SupportMessageDto;
import com.kayro.aplication.support.dto.SupportTicketDto;
import com.kayro.aplication.support.query.GetMisTicketsQuery;
import com.kayro.aplication.support.query.GetTicketDetalleQuery;
import com.kayro.aplication.support.query.GetTicketsAdminQuery;
import com.kayro.aplication.support.usecase.AgregarMensajeUseCase;
import com.kayro.aplication.support.usecase.CambiarEstadoTicketUseCase;
import com.kayro.aplication.support.usecase.CrearTicketUseCase;
import com.kayro.domain.support.enums.TicketStatus;
import com.kayro.helpers.ApiResponseWrapper;

import jakarta.validation.Valid;
import lombok.AllArgsConstructor;

@RestController
@RequestMapping("/api/support/tickets")
@AllArgsConstructor
public class SupportTicketController {

    private final CrearTicketUseCase crearTicketUseCase;
    private final CambiarEstadoTicketUseCase cambiarEstadoTicketUseCase;
    private final AgregarMensajeUseCase agregarMensajeUseCase;
    private final GetMisTicketsQuery getMisTicketsQuery;
    private final GetTicketDetalleQuery getTicketDetalleQuery;
    private final GetTicketsAdminQuery getTicketsAdminQuery;

    @PostMapping
    public ResponseEntity<ApiResponseWrapper<SupportTicketDto>> crearTicket(
            @Valid @RequestBody CrearTicketRequest request) {
        SupportTicketDto ticket = crearTicketUseCase.execute(request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(new ApiResponseWrapper<>(true, ticket, "Ticket de soporte creado", null));
    }

    @GetMapping("/mios")
    public ResponseEntity<ApiResponseWrapper<List<SupportTicketDto>>> obtenerMisTickets() {
        List<SupportTicketDto> tickets = getMisTicketsQuery.execute();
        return ResponseEntity.ok(new ApiResponseWrapper<>(true, tickets, "Tickets obtenidos", null));
    }

    @GetMapping
    @PreAuthorize("hasRole('ADMINISTRADOR')")
    public ResponseEntity<ApiResponseWrapper<Page<SupportTicketDto>>> obtenerTickets(
            @RequestParam(required = false) TicketStatus status,
            @RequestParam(defaultValue = "0") int pagina,
            @RequestParam(defaultValue = "10") int tamanio) {
        Page<SupportTicketDto> tickets = getTicketsAdminQuery.execute(status, pagina, tamanio);
        return ResponseEntity.ok(new ApiResponseWrapper<>(true, tickets, "Tickets obtenidos", null));
    }

    @GetMapping("/{ticketId}")
    public ResponseEntity<ApiResponseWrapper<SupportTicketDto>> obtenerTicket(
            @PathVariable Long ticketId) {
        SupportTicketDto ticket = getTicketDetalleQuery.execute(ticketId);
        return ResponseEntity.ok(new ApiResponseWrapper<>(true, ticket, "Ticket obtenido", null));
    }

    @PatchMapping("/{ticketId}/status")
    @PreAuthorize("hasRole('ADMINISTRADOR')")
    public ResponseEntity<ApiResponseWrapper<SupportTicketDto>> cambiarEstado(
            @PathVariable Long ticketId,
            @Valid @RequestBody CambiarEstadoTicketRequest request) {
        SupportTicketDto ticket = cambiarEstadoTicketUseCase.execute(ticketId, request);
        return ResponseEntity.ok(new ApiResponseWrapper<>(true, ticket, "Estado del ticket actualizado", null));
    }

    @PostMapping("/{ticketId}/messages")
    public ResponseEntity<ApiResponseWrapper<SupportMessageDto>> agregarMensaje(
            @PathVariable Long ticketId,
            @Valid @RequestBody AgregarMensajeRequest request) {
        SupportMessageDto message = agregarMensajeUseCase.execute(ticketId, request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(new ApiResponseWrapper<>(true, message, "Mensaje agregado", null));
    }
}
