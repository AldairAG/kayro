package com.kayro.domain.hisotrial;

import java.time.LocalDateTime;

import com.kayro.domain.hisotrial.enums.ConceptoTransaccion;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

public interface TransaccionRepository
        extends JpaRepository<Transaccion, Long>, JpaSpecificationExecutor<Transaccion> {
}
