package com.kayro.domain.financiero.wallet;

import org.springframework.stereotype.Service;

import com.kayro.domain.financiero.wallet.enums.TipoWallet;
import com.kayro.domain.financiero.wallet.error.WalletErrors;
import com.kayro.domain.identidad.usuario.Usuario;
import com.kayro.middleware.AppException;

import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class WalletService {

    private final WalletRepository repository;

    public Wallet save(Wallet wallet) {
        return repository.save(wallet);
    }

    public Wallet findById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new AppException(WalletErrors.WALLET_NO_ENCONTRADA));
    }

    public Wallet findByIdForUsuario(Long walletId, Usuario usuario) {
        Wallet wallet = findById(walletId);
        if (wallet.getUsuario() == null || !wallet.getUsuario().getId().equals(usuario.getId())) {
            throw new AppException(WalletErrors.WALLET_NO_PERTENECE_AL_USUARIO);
        }
        return wallet;
    }

    public Wallet findByUsuarioAndTipo(Usuario usuario, TipoWallet tipo) {
        return repository.findByUsuarioAndTipo(usuario, tipo)
                .orElseThrow(() -> new AppException(WalletErrors.WALLET_NO_ENCONTRADA));
    }
}
