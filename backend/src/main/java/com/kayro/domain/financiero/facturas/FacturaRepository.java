package com.kayro.domain.financiero.facturas;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

public interface FacturaRepository extends JpaRepository<Factura, Long> {

    Optional<Factura> findByCodigo(String codigo);

    List<Factura> findByUsuarioIdOrderByCreatedAtDescIdDesc(Long usuarioId);
}
