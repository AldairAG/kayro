package com.kayro.aplication.financiero.query;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.kayro.aplication.financiero.dto.SolicitudRetiroDto;
import com.kayro.aplication.financiero.mapper.SolicitudRetiroMapper;
import com.kayro.domain.financiero.solicitud.SolicitudRetiroService;

import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class GetSolicitudesRetiroQuery {

    private final SolicitudRetiroService solicitudService;

    @Transactional(readOnly = true)
    public Page<SolicitudRetiroDto> execute(int pagina, int tamanio) {
        int paginaValida = Math.max(pagina, 0);
        int tamanioValido = Math.min(Math.max(tamanio, 1), 100);
        Pageable pageable = PageRequest.of(paginaValida, tamanioValido);

        return solicitudService.findAllForAdmin(pageable)
                .map(SolicitudRetiroMapper::toDto);
    }
}
