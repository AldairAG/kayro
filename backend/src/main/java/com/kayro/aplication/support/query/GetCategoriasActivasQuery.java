package com.kayro.aplication.support.query;

import java.util.List;

import org.springframework.stereotype.Service;

import com.kayro.aplication.support.dto.SupportCategoryDto;
import com.kayro.aplication.support.mapper.SupportMapper;
import com.kayro.domain.support.SupportCategoryService;

import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class GetCategoriasActivasQuery {

    private final SupportCategoryService categoryService;

    public List<SupportCategoryDto> execute() {
        return categoryService.findActive().stream()
                .map(SupportMapper::toCategoryDto)
                .toList();
    }
}
