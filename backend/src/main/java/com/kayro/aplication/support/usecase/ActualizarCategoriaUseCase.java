package com.kayro.aplication.support.usecase;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.kayro.aplication.support.dto.ActualizarCategoriaRequest;
import com.kayro.aplication.support.dto.SupportCategoryDto;
import com.kayro.aplication.support.mapper.SupportMapper;
import com.kayro.domain.support.SupportCategory;
import com.kayro.domain.support.SupportCategoryService;

import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class ActualizarCategoriaUseCase {

    private final SupportCategoryService categoryService;

    @Transactional
    public SupportCategoryDto execute(Long categoryId, ActualizarCategoriaRequest request) {
        SupportCategory category = categoryService.findById(categoryId);

        if (request.getName() != null && !request.getName().isBlank()) {
            category.setName(request.getName().trim());
        }
        if (request.getDescription() != null) {
            category.setDescription(request.getDescription().trim());
        }
        if (request.getActive() != null) {
            category.setActive(request.getActive());
        }

        return SupportMapper.toCategoryDto(categoryService.save(category));
    }
}
