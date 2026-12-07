package com.kayro.aplication.financiero.query;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.kayro.aplication.financiero.dto.FacturaDto;
import com.kayro.aplication.financiero.mapper.FacturaMapper;
import com.kayro.domain.financiero.facturas.FacturaService;
import com.kayro.domain.identidad.auth.AuthService;

import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class GetMisFacturasQuery {

    private final FacturaService facturaService;
    private final AuthService authService;

    @Transactional(readOnly = true)
    public List<FacturaDto> execute() {
        return facturaService.findByUsuarioId(authService.getCurrentUserId())
                .stream()
                .map(FacturaMapper::toDto)
                .toList();
    }
}
