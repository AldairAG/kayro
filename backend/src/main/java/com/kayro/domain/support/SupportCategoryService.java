package com.kayro.domain.support;

import java.util.List;

import org.springframework.stereotype.Service;

import com.kayro.domain.support.error.SupportErrors;
import com.kayro.middleware.AppException;

import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class SupportCategoryService {

    private final SupportCategoryRepository repository;

    public SupportCategory save(SupportCategory category) {
        return repository.save(category);
    }

    public SupportCategory findById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new AppException(SupportErrors.CATEGORIA_NO_ENCONTRADA));
    }

    public SupportCategory findActiveById(Long id) {
        SupportCategory category = findById(id);
        if (!category.isActive()) {
            throw new AppException(SupportErrors.CATEGORIA_INACTIVA);
        }
        return category;
    }

    public List<SupportCategory> findActive() {
        return repository.findByActiveTrueOrderByNameAsc();
    }

    public List<SupportCategory> findAll() {
        return repository.findAll();
    }
}
