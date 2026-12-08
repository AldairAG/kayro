package com.kayro.domain.hisotrial;

import java.time.LocalDateTime;

import com.kayro.domain.hisotrial.enums.ConceptoTransaccion;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface TransaccionRepository extends JpaRepository<Transaccion, Long> {

    @Query("""
            SELECT transaccion
            FROM Transaccion transaccion
            WHERE transaccion.usuario.id = :usuarioId
              AND (:fechaInicio IS NULL OR transaccion.createdAt >= :fechaInicio)
              AND (:fechaFinExclusiva IS NULL OR transaccion.createdAt < :fechaFinExclusiva)
              AND (:concepto IS NULL OR transaccion.concepto = :concepto)
            """)
    @EntityGraph(attributePaths = "wallet")
    Page<Transaccion> findHistorialByUsuario(
            @Param("usuarioId") Long usuarioId,
            @Param("fechaInicio") LocalDateTime fechaInicio,
            @Param("fechaFinExclusiva") LocalDateTime fechaFinExclusiva,
            @Param("concepto") ConceptoTransaccion concepto,
            Pageable pageable);
}
