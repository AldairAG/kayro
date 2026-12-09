package com.kayro.aplication.identidad.mapper;

import com.kayro.aplication.identidad.dto.UsuarioActualDto;
import com.kayro.aplication.identidad.dto.WalletDto;
import com.kayro.aplication.identidad.dto.UsuarioDto;
import com.kayro.domain.identidad.usuario.Usuario;

public class UsuarioMapper {
    
    public static UsuarioDto toDto(Usuario usuario) {
        if (usuario == null) {
            return null;
        }
        return UsuarioDto.builder()
                .id(usuario.getId())
                .username(usuario.getUsername())
                .email(usuario.getEmail())
                .perfil(PerfilMapper.toDto(usuario.getPerfil()))
                .build();
    }

    public static UsuarioDto toDtoWithNivel(Usuario usuario, Integer nivel) {
        if (usuario == null) {
            return null;
        }
        return UsuarioDto.builder()
                .id(usuario.getId())
                .username(usuario.getUsername())
                .perfil(PerfilMapper.toDto(usuario.getPerfil()))
                .nivel(nivel)
                .build();
    }

    public static UsuarioActualDto toCurrentUserDto(Usuario usuario) {
        if (usuario == null) {
            return null;
        }

        return UsuarioActualDto.builder()
                .id(usuario.getId())
                .username(usuario.getUsername())
                .email(usuario.getEmail())
                .fechaRegistro(usuario.getFechaRegistro())
                .visible(usuario.isVisible())
                .rango(usuario.getRango())
                .rol(usuario.getRol())
                .createdAt(usuario.getCreatedAt())
                .perfil(PerfilMapper.toCurrentUserDto(usuario.getPerfil()))
                .paquete(usuario.getPaquete().getTipoPaquete())
                .wallets(usuario.getWallets().stream()
                        .map(wallet -> WalletDto.builder()
                                .id(wallet.getId())
                                .nombre(wallet.getNombre())
                                .tipo(wallet.getTipo())
                                .saldo(wallet.getSaldo())
                                .activo(wallet.getActivo())
                                .esInteresCompuesto(wallet.getEsInteresCompuesto())
                                .updatedAt(wallet.getUpdatedAt())
                                .createdAt(wallet.getCreatedAt())
                                .build())
                        .toList())
                .build();
    }

}
