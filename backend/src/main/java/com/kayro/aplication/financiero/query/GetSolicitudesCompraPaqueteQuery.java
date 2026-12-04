package com.kayro.aplication.financiero.query;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.kayro.aplication.financiero.dto.SolicitudCompraPaqueteDto;
import com.kayro.aplication.financiero.mapper.SolicitudCompraPaqueteMapper;
import com.kayro.domain.financiero.solicitud.SolicitudCompraPaqueteService;

import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class GetSolicitudesCompraPaqueteQuery {

    private final SolicitudCompraPaqueteService solicitudService;

    @Transactional(readOnly = true)
    public Page<SolicitudCompraPaqueteDto> execute(int pagina, int tamanio) {
        int paginaValida = Math.max(pagina, 0);
        int tamanioValido = Math.min(Math.max(tamanio, 1), 100);
        Pageable pageable = PageRequest.of(paginaValida, tamanioValido);

        Page<SolicitudCompraPaqueteDto> solicitudes = solicitudService.findAllForAdmin(pageable)
                .map(SolicitudCompraPaqueteMapper::toDto);
        return solicitudes;
    }
}
