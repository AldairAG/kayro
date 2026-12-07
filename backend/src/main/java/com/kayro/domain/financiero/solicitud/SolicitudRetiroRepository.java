package com.kayro.domain.financiero.solicitud;

import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.kayro.domain.financiero.solicitud.enums.EstadoSolicitud;

public interface SolicitudRetiroRepository extends JpaRepository<SolicitudRetiro, Long> {

    List<SolicitudRetiro> findByUsuarioIdOrderByFechaSolicitudDescIdDesc(Long usuarioId);

    @Query(
            value = """
                    SELECT solicitud
                    FROM SolicitudRetiro solicitud
                    ORDER BY CASE WHEN solicitud.estadoSolicitud = :estadoPendiente THEN 0 ELSE 1 END,
                             solicitud.fechaSolicitud ASC,
                             solicitud.id ASC
                    """,
            countQuery = "SELECT COUNT(solicitud) FROM SolicitudRetiro solicitud")
    Page<SolicitudRetiro> findAllForAdmin(
            @Param("estadoPendiente") EstadoSolicitud estadoPendiente,
            Pageable pageable);
}
