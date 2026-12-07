package com.kayro.domain.financiero.wallet;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.kayro.domain.financiero.wallet.enums.TipoWallet;
import com.kayro.domain.identidad.usuario.Usuario;

public interface WalletRepository extends JpaRepository<Wallet, Long> {

    Optional<Wallet> findByUsuarioAndTipo(Usuario usuario, TipoWallet tipo);
}
