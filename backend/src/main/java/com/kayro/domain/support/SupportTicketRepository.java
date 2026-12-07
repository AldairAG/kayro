package com.kayro.domain.support;

import java.util.List;
import java.util.Optional;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.kayro.domain.support.enums.TicketStatus;

public interface SupportTicketRepository extends JpaRepository<SupportTicket, Long> {

    List<SupportTicket> findByUserIdOrderByCreatedAtDescIdDesc(Long userId);

    @EntityGraph(attributePaths = { "category", "messages", "messages.attachments" })
    @Query("SELECT ticket FROM SupportTicket ticket WHERE ticket.id = :id")
    Optional<SupportTicket> findWithDetailsById(@Param("id") Long id);

    Page<SupportTicket> findAllByOrderByCreatedAtDescIdDesc(Pageable pageable);

    Page<SupportTicket> findByStatusOrderByCreatedAtDescIdDesc(TicketStatus status, Pageable pageable);
}
