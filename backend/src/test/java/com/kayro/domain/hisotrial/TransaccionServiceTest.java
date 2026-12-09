package com.kayro.domain.hisotrial;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import java.time.LocalDateTime;

import com.kayro.domain.hisotrial.enums.ConceptoTransaccion;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Path;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;

@ExtendWith(MockitoExtension.class)
class TransaccionServiceTest {

    @Mock
    private TransaccionRepository repository;

    @InjectMocks
    private TransaccionService service;

    @Test
    void findHistorialByUsuarioBuildsOnlyTheUserPredicateWhenOptionalFiltersAreAbsent() {
        Pageable pageable = PageRequest.of(0, 10);

        service.findHistorialByUsuario(7L, null, null, null, pageable);

        ArgumentCaptor<Specification<Transaccion>> specificationCaptor =
                ArgumentCaptor.forClass(Specification.class);
        verify(repository).findAll(specificationCaptor.capture(), org.mockito.ArgumentMatchers.same(pageable));

        Root<Transaccion> root = mock(Root.class);
        CriteriaQuery<Transaccion> query = mock(CriteriaQuery.class);
        CriteriaBuilder criteriaBuilder = mock(CriteriaBuilder.class);
        Path<Object> usuarioPath = mock(Path.class);
        Path<Object> usuarioIdPath = mock(Path.class);
        Predicate userPredicate = mock(Predicate.class);
        Predicate combinedPredicate = mock(Predicate.class);

        when(root.get("usuario")).thenReturn(usuarioPath);
        when(usuarioPath.get("id")).thenReturn(usuarioIdPath);
        when(query.getResultType()).thenReturn(Transaccion.class);
        when(criteriaBuilder.equal(usuarioIdPath, 7L)).thenReturn(userPredicate);
        when(criteriaBuilder.and(userPredicate)).thenReturn(combinedPredicate);

        Predicate result = specificationCaptor.getValue().toPredicate(root, query, criteriaBuilder);

        assertEquals(combinedPredicate, result);
        verify(criteriaBuilder).and(userPredicate);
        verify(root).fetch("wallet", jakarta.persistence.criteria.JoinType.LEFT);
    }
}
