package com.kayro.aplication.identidad.query;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.kayro.aplication.identidad.dto.UsuarioActualDto;
import com.kayro.aplication.identidad.mapper.UsuarioMapper;
import com.kayro.domain.identidad.auth.AuthService;
import com.kayro.domain.identidad.usuario.UsuarioService;

import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class GetUsuarioActualQuery {

    private final AuthService authService;
    private final UsuarioService usuarioService;

    @Transactional(readOnly = true)
    public UsuarioActualDto execute() {
        return UsuarioMapper.toCurrentUserDto(
                usuarioService.findById(authService.getCurrentUserId()));
    }
}
