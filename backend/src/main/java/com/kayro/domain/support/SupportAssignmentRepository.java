package com.kayro.domain.support;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

public interface SupportAssignmentRepository extends JpaRepository<SupportAssignment, Long> {

    Optional<SupportAssignment> findFirstByTicketIdAndEndedAtIsNullOrderByAssignedAtDescIdDesc(Long ticketId);
}
