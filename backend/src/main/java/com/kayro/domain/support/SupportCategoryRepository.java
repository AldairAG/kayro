package com.kayro.domain.support;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

public interface SupportCategoryRepository extends JpaRepository<SupportCategory, Long> {

    List<SupportCategory> findByActiveTrueOrderByNameAsc();
}
