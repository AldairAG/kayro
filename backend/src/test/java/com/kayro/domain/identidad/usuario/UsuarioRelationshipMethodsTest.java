package com.kayro.domain.identidad.usuario;

import static org.junit.jupiter.api.Assertions.assertDoesNotThrow;

import org.junit.jupiter.api.Test;

import com.kayro.domain.financiero.paquetes.Paquete;
import com.kayro.domain.financiero.wallet.Wallet;
import com.kayro.domain.identidad.perfil.Perfil;
import com.kayro.domain.identidad.red.RelacionRed;

class UsuarioRelationshipMethodsTest {

    @Test
    void generatedMethodsDoNotRecurseThroughRegistrationRelationships() {
        Usuario usuario = Usuario.builder()
                .id(1L)
                .username("ana")
                .email("ana@example.test")
                .password("encoded-password")
                .build();
        Perfil perfil = Perfil.builder().nombre("Ana").build();
        Wallet wallet = Wallet.builder().nombre("Dividendo").build();
        Paquete paquete = Paquete.builder().build();

        usuario.setPerfil(perfil);
        usuario.addWallet(wallet);
        usuario.setPaquete(paquete);
        RelacionRed relacionPropia = new RelacionRed(usuario, usuario, 0);

        assertDoesNotThrow(usuario::toString);
        assertDoesNotThrow(usuario::hashCode);
        assertDoesNotThrow(perfil::toString);
        assertDoesNotThrow(perfil::hashCode);
        assertDoesNotThrow(wallet::toString);
        assertDoesNotThrow(wallet::hashCode);
        assertDoesNotThrow(paquete::toString);
        assertDoesNotThrow(paquete::hashCode);
        assertDoesNotThrow(relacionPropia::toString);
        assertDoesNotThrow(relacionPropia::hashCode);
    }
}
