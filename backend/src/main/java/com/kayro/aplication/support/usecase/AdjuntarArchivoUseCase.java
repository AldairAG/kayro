package com.kayro.aplication.support.usecase;

import java.io.IOException;
import java.time.LocalDateTime;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import com.kayro.aplication.support.dto.SupportAttachmentDto;
import com.kayro.aplication.support.mapper.SupportMapper;
import com.kayro.domain.identidad.auth.AuthService;
import com.kayro.domain.identidad.usuario.Usuario;
import com.kayro.domain.identidad.usuario.enums.Rol;
import com.kayro.domain.support.SupportAttachment;
import com.kayro.domain.support.SupportMessage;
import com.kayro.domain.support.SupportMessageService;
import com.kayro.domain.support.SupportTicket;
import com.kayro.domain.support.SupportTicketService;
import com.kayro.domain.support.enums.TicketStatus;
import com.kayro.domain.support.error.SupportErrors;
import com.kayro.helpers.FileStorageService;
import com.kayro.middleware.AppException;

import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class AdjuntarArchivoUseCase {

    private static final String SUPPORT_DIR = "support";

    private final SupportMessageService messageService;
    private final SupportTicketService ticketService;
    private final FileStorageService fileStorageService;
    private final AuthService authService;

    @Transactional
    public SupportAttachmentDto execute(Long messageId, MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw new AppException(SupportErrors.ARCHIVO_INVALIDO);
        }

        Usuario currentUser = authService.getCurrentUser();
        SupportMessage message = messageService.findById(messageId);
        SupportTicket ticket = message.getTicket();

        boolean isAdmin = currentUser.getRol() == Rol.ADMINISTRADOR;
        boolean isSender = message.getSenderId().equals(currentUser.getId());
        boolean isOwner = ticket.getUserId().equals(currentUser.getId());

        if (!isAdmin && !isSender && !isOwner) {
            throw new AppException(SupportErrors.ACCESO_DENEGADO);
        }

        if (ticket.getStatus() == TicketStatus.CLOSED || ticket.getStatus() == TicketStatus.RESOLVED) {
            throw new AppException(SupportErrors.TICKET_CERRADO);
        }

        String storedFileName;
        try {
            storedFileName = fileStorageService.storeFile(
                    file,
                    currentUser.getUsername(),
                    "attachment",
                    SUPPORT_DIR);
        } catch (IOException ex) {
            throw new AppException(SupportErrors.ARCHIVO_INVALIDO);
        }

        String contentType = file.getContentType() != null ? file.getContentType() : "application/octet-stream";
        String originalName = file.getOriginalFilename() != null ? file.getOriginalFilename() : storedFileName;
        String fileUrl = SUPPORT_DIR + "/" + storedFileName;

        LocalDateTime now = LocalDateTime.now();
        SupportAttachment attachment = SupportAttachment.builder()
                .fileName(originalName)
                .fileUrl(fileUrl)
                .contentType(contentType)
                .uploadedAt(now)
                .build();
        message.addAttachment(attachment);
        ticket.setUpdatedAt(now);

        messageService.save(message);
        ticketService.save(ticket);

        return SupportMapper.toAttachmentDto(attachment);
    }
}
