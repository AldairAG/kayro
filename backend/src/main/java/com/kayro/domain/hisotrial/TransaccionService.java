package com.kayro.domain.hisotrial;

import java.time.LocalDateTime;

import com.kayro.domain.hisotrial.enums.ConceptoTransaccion;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class TransaccionService {

    private final TransaccionRepository repository;

    public Transaccion save(Transaccion transaccion) {
        return repository.save(transaccion);
    }

    public Page<Transaccion> findHistorialByUsuario(
            Long usuarioId,
            LocalDateTime fechaInicio,
            LocalDateTime fechaFinExclusiva,
            ConceptoTransaccion concepto,
            Pageable pageable) {
        return repository.findHistorialByUsuario(
                usuarioId,
                fechaInicio,
                fechaFinExclusiva,
                concepto,
                pageable);
    }
}
