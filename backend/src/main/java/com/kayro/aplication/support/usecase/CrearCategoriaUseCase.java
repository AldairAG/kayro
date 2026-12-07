package com.kayro.aplication.support.usecase;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.kayro.aplication.support.dto.CrearCategoriaRequest;
import com.kayro.aplication.support.dto.SupportCategoryDto;
import com.kayro.aplication.support.mapper.SupportMapper;
import com.kayro.domain.support.SupportCategory;
import com.kayro.domain.support.SupportCategoryService;

import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class CrearCategoriaUseCase {

    private final SupportCategoryService categoryService;

    @Transactional
    public SupportCategoryDto execute(CrearCategoriaRequest request) {
        SupportCategory category = SupportCategory.builder()
                .name(request.getName().trim())
                .description(request.getDescription() != null ? request.getDescription().trim() : null)
                .active(true)
                .build();
        return SupportMapper.toCategoryDto(categoryService.save(category));
    }
}
