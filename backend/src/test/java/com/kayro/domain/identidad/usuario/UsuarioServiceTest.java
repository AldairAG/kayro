package com.kayro.domain.identidad.usuario;

import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

@ExtendWith(MockitoExtension.class)
class UsuarioServiceTest {

    @Mock
    private UsuarioRepository repository;

    @InjectMocks
    private UsuarioService usuarioService;

    @Test
    void existsByUsernameChecksUsernameInsteadOfEmail() {
        when(repository.existsByUsername("ana")).thenReturn(true);

        assertTrue(usuarioService.existsByUsername("ana"));

        verify(repository).existsByUsername("ana");
    }
}
