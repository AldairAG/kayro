package com.kayro.domain.financiero.facturas;

import java.util.List;

import org.springframework.stereotype.Service;

import com.kayro.domain.financiero.facturas.error.FacturaErrors;
import com.kayro.middleware.AppException;

import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class FacturaService {

    private final FacturaRepository repository;

    public Factura save(Factura factura) {
        return repository.save(factura);
    }

    public Factura findById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new AppException(FacturaErrors.FACTURA_NO_ENCONTRADA));
    }

    public Factura findByCodigo(String codigo) {
        return repository.findByCodigo(codigo)
                .orElseThrow(() -> new AppException(FacturaErrors.FACTURA_NO_ENCONTRADA));
    }

    public List<Factura> findByUsuarioId(Long usuarioId) {
        return repository.findByUsuarioIdOrderByCreatedAtDescIdDesc(usuarioId);
    }
}
