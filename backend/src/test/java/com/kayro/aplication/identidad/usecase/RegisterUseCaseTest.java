package com.kayro.aplication.identidad.usecase;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.kayro.aplication.identidad.dto.AuthRequest;
import com.kayro.aplication.identidad.dto.JwtResponse;
import com.kayro.domain.identidad.red.RedService;
import com.kayro.domain.identidad.usuario.Usuario;
import com.kayro.domain.identidad.usuario.UsuarioService;
import com.kayro.domain.identidad.usuario.enums.Rol;
import com.kayro.helpers.JwtHelper;

@ExtendWith(MockitoExtension.class)
class RegisterUseCaseTest {

    @Mock
    private UsuarioService usuarioService;

    @Mock
    private RedService redService;

    @Mock
    private PasswordEncoder passwordEncoder;

    @Mock
    private JwtHelper jwtHelper;

    @InjectMocks
    private RegisterUseCase registerUseCase;

    @Test
    void executeCreatesRegularUserAndUsesPersistedUserForSponsorRelations() {
        AuthRequest request = new AuthRequest();
        request.setNombre("Ana");
        request.setUsername("ana");
        request.setEmail("ana@example.test");
        request.setPassword("password");
        request.setPatrocinador("sponsor");

        Usuario patrocinador = Usuario.builder().id(3L).username("sponsor").build();
        Usuario guardado = Usuario.builder().id(12L).username("ana").email("ana@example.test").build();

        when(usuarioService.existsByEmail(request.getEmail())).thenReturn(false);
        when(usuarioService.existsByUsername(request.getUsername())).thenReturn(false);
        when(usuarioService.findByUsername(request.getPatrocinador())).thenReturn(patrocinador);
        when(passwordEncoder.encode(request.getPassword())).thenReturn("encoded-password");
        when(usuarioService.save(any(Usuario.class))).thenReturn(guardado);
        when(jwtHelper.generateToken(guardado)).thenReturn("jwt-token");

        JwtResponse response = registerUseCase.execute(request);

        ArgumentCaptor<Usuario> usuarioCaptor = ArgumentCaptor.forClass(Usuario.class);
        verify(usuarioService).save(usuarioCaptor.capture());
        assertEquals(Rol.USUARIO, usuarioCaptor.getValue().getRol());
        verify(redService).CrearRelacionPropia(guardado);
        verify(redService).registrarAncestros(patrocinador, guardado);
        verify(jwtHelper).generateToken(guardado);
        assertEquals("jwt-token", response.getToken());
        assertEquals(12L, response.getId());
    }
}
