package com.kayro.aplication.identidad.dto;

import java.time.LocalDateTime;
import java.util.List;

import com.kayro.aplication.financiero.dto.PaqueteDto;
import com.kayro.domain.financiero.paquetes.enums.TipoPaquete;
import com.kayro.domain.identidad.usuario.enums.Rol;
import com.kayro.domain.identidad.usuario.enums.TipoRango;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

@Data
@AllArgsConstructor
@Builder
public class UsuarioActualDto {
    private Long id;
    private String username;
    private String email;
    private LocalDateTime fechaRegistro;
    private boolean visible;
    private TipoRango rango;
    private Rol rol;
    private LocalDateTime createdAt;
    private PerfilActualDto perfil;
    private List<WalletDto> wallets;
    private TipoPaquete paquete;

}
