package com.kayro.aplication.identidad.mapper;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;

import java.math.BigDecimal;
import java.util.Arrays;
import java.util.List;

import org.junit.jupiter.api.Test;

import com.kayro.aplication.identidad.dto.UsuarioActualDto;
import com.kayro.domain.financiero.wallet.Wallet;
import com.kayro.domain.financiero.wallet.enums.TipoWallet;
import com.kayro.domain.identidad.perfil.Perfil;
import com.kayro.domain.identidad.usuario.Usuario;

class UsuarioMapperTest {

    @Test
    void toCurrentUserDtoIncludesProfileAndWalletsWithoutPassword() {
        Usuario usuario = Usuario.builder()
                .id(17L)
                .username("ana")
                .email("ana@example.test")
                .password("hashed-password")
                .perfil(Perfil.builder()
                        .id(3L)
                        .nombre("Ana")
                        .apellidos("López")
                        .telefono("5550100")
                        .fotoPerfilName("ana.png")
                        .build())
                .wallets(List.of(Wallet.builder()
                        .id(9L)
                        .nombre("Dividendo")
                        .tipo(TipoWallet.WALLET_DIVIDENDO)
                        .saldo(new BigDecimal("125.50"))
                        .activo(true)
                        .build()))
                .build();

        UsuarioActualDto result = UsuarioMapper.toCurrentUserDto(usuario);

        assertEquals(17L, result.getId());
        assertEquals("Ana", result.getPerfil().getNombre());
        assertEquals("ana.png", result.getPerfil().getFotoPerfilName());
        assertEquals(1, result.getWallets().size());
        assertEquals(TipoWallet.WALLET_DIVIDENDO, result.getWallets().get(0).getTipo());
        assertEquals(new BigDecimal("125.50"), result.getWallets().get(0).getSaldo());
        assertFalse(Arrays.stream(UsuarioActualDto.class.getDeclaredFields())
                .anyMatch(field -> field.getName().equals("password")));
    }
}
