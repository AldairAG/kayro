package com.kayro.aplication.support.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.kayro.aplication.support.dto.ActualizarCategoriaRequest;
import com.kayro.aplication.support.dto.CrearCategoriaRequest;
import com.kayro.aplication.support.dto.SupportCategoryDto;
import com.kayro.aplication.support.query.GetCategoriasActivasQuery;
import com.kayro.aplication.support.query.GetCategoriasAdminQuery;
import com.kayro.aplication.support.usecase.ActualizarCategoriaUseCase;
import com.kayro.aplication.support.usecase.CrearCategoriaUseCase;
import com.kayro.helpers.ApiResponseWrapper;

import jakarta.validation.Valid;
import lombok.AllArgsConstructor;

@RestController
@RequestMapping("/api/support/categories")
@AllArgsConstructor
public class SupportCategoryController {

    private final CrearCategoriaUseCase crearCategoriaUseCase;
    private final ActualizarCategoriaUseCase actualizarCategoriaUseCase;
    private final GetCategoriasActivasQuery getCategoriasActivasQuery;
    private final GetCategoriasAdminQuery getCategoriasAdminQuery;

    @GetMapping
    public ResponseEntity<ApiResponseWrapper<List<SupportCategoryDto>>> obtenerCategoriasActivas() {
        List<SupportCategoryDto> categories = getCategoriasActivasQuery.execute();
        return ResponseEntity.ok(new ApiResponseWrapper<>(true, categories, "Categorías obtenidas", null));
    }

    @GetMapping("/admin")
    @PreAuthorize("hasRole('ADMINISTRADOR')")
    public ResponseEntity<ApiResponseWrapper<List<SupportCategoryDto>>> obtenerCategoriasAdmin() {
        List<SupportCategoryDto> categories = getCategoriasAdminQuery.execute();
        return ResponseEntity.ok(new ApiResponseWrapper<>(true, categories, "Categorías obtenidas", null));
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMINISTRADOR')")
    public ResponseEntity<ApiResponseWrapper<SupportCategoryDto>> crearCategoria(
            @Valid @RequestBody CrearCategoriaRequest request) {
        SupportCategoryDto category = crearCategoriaUseCase.execute(request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(new ApiResponseWrapper<>(true, category, "Categoría creada", null));
    }

    @PatchMapping("/{categoryId}")
    @PreAuthorize("hasRole('ADMINISTRADOR')")
    public ResponseEntity<ApiResponseWrapper<SupportCategoryDto>> actualizarCategoria(
            @PathVariable Long categoryId,
            @Valid @RequestBody ActualizarCategoriaRequest request) {
        SupportCategoryDto category = actualizarCategoriaUseCase.execute(categoryId, request);
        return ResponseEntity.ok(new ApiResponseWrapper<>(true, category, "Categoría actualizada", null));
    }
}
