package com.kayro.domain.hisotrial;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import com.kayro.domain.hisotrial.enums.ConceptoTransaccion;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import jakarta.persistence.criteria.JoinType;
import jakarta.persistence.criteria.Predicate;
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
        Specification<Transaccion> specification = (root, query, criteriaBuilder) -> {
            List<Predicate> predicates = new ArrayList<>();
            predicates.add(criteriaBuilder.equal(root.get("usuario").get("id"), usuarioId));

            if (fechaInicio != null) {
                predicates.add(criteriaBuilder.greaterThanOrEqualTo(
                        root.<LocalDateTime>get("createdAt"),
                        fechaInicio));
            }
            if (fechaFinExclusiva != null) {
                predicates.add(criteriaBuilder.lessThan(
                        root.<LocalDateTime>get("createdAt"),
                        fechaFinExclusiva));
            }
            if (concepto != null) {
                predicates.add(criteriaBuilder.equal(root.get("concepto"), concepto));
            }

            if (query.getResultType() == Transaccion.class) {
                root.fetch("wallet", JoinType.LEFT);
            }

            return criteriaBuilder.and(predicates.toArray(new Predicate[0]));
        };

        return repository.findAll(specification, pageable);
    }
}
