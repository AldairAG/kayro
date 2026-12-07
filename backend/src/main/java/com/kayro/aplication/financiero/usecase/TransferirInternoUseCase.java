package com.kayro.aplication.financiero.usecase;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDateTime;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.kayro.aplication.financiero.dto.TransferenciaDto;
import com.kayro.aplication.financiero.dto.TransferenciaRequest;
import com.kayro.aplication.financiero.mapper.TransferenciaMapper;
import com.kayro.domain.financiero.transferencia.error.TransferenciaErrors;
import com.kayro.domain.financiero.wallet.Wallet;
import com.kayro.domain.financiero.wallet.WalletService;
import com.kayro.domain.financiero.wallet.enums.TipoWallet;
import com.kayro.domain.hisotrial.Transaccion;
import com.kayro.domain.hisotrial.TransaccionService;
import com.kayro.domain.hisotrial.enums.ConceptoTransaccion;
import com.kayro.domain.hisotrial.enums.TipoTransaccion;
import com.kayro.domain.identidad.auth.AuthService;
import com.kayro.domain.identidad.usuario.Usuario;
import com.kayro.domain.identidad.usuario.UsuarioService;
import com.kayro.middleware.AppException;

import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class TransferirInternoUseCase {

    private final AuthService authService;
    private final UsuarioService usuarioService;
    private final WalletService walletService;
    private final TransaccionService transaccionService;

    @Transactional
    public TransferenciaDto execute(TransferenciaRequest request) {
        Usuario remitente = authService.getCurrentUser();
        Wallet walletOrigen = walletService.findByIdForUsuario(request.getWalletId(), remitente);

        Usuario destinatario = usuarioService.findByUsername(request.getUsername());
        if (remitente.getId().equals(destinatario.getId())) {
            throw new AppException(TransferenciaErrors.TRANSFERENCIA_A_SI_MISMO);
        }

        Wallet walletDestino = walletService.findByUsuarioAndTipo(destinatario, TipoWallet.WALLET_DIVIDENDO);

        BigDecimal monto = request.getMonto().setScale(4, RoundingMode.HALF_UP);
        BigDecimal saldoAnteriorOrigen = walletOrigen.getSaldo() == null ? BigDecimal.ZERO : walletOrigen.getSaldo();
        if (saldoAnteriorOrigen.compareTo(monto) < 0) {
            throw new AppException(TransferenciaErrors.SALDO_INSUFICIENTE);
        }

        BigDecimal saldoAnteriorDestino = walletDestino.getSaldo() == null ? BigDecimal.ZERO : walletDestino.getSaldo();
        BigDecimal saldoPosteriorOrigen = saldoAnteriorOrigen.subtract(monto);
        BigDecimal saldoPosteriorDestino = saldoAnteriorDestino.add(monto);

        LocalDateTime ahora = LocalDateTime.now();

        walletOrigen.setSaldo(saldoPosteriorOrigen);
        walletOrigen.setUpdatedAt(ahora);
        walletService.save(walletOrigen);

        walletDestino.setSaldo(saldoPosteriorDestino);
        walletDestino.setUpdatedAt(ahora);
        walletService.save(walletDestino);

        Transaccion egreso = Transaccion.builder()
                .concepto(ConceptoTransaccion.TRANSFERENCIA_INTERNA)
                .tipo(TipoTransaccion.EGRESO_TRANSFERENCIA)
                .monto(monto)
                .saldoAnterior(saldoAnteriorOrigen)
                .saldoPosterior(saldoPosteriorOrigen)
                .usuario(remitente)
                .wallet(walletOrigen)
                .createdAt(ahora)
                .updatedAt(ahora)
                .build();
        egreso = transaccionService.save(egreso);

        Transaccion ingreso = Transaccion.builder()
                .concepto(ConceptoTransaccion.TRANSFERENCIA_INTERNA)
                .tipo(TipoTransaccion.INGRESO_TRANSFERENCIA)
                .monto(monto)
                .saldoAnterior(saldoAnteriorDestino)
                .saldoPosterior(saldoPosteriorDestino)
                .usuario(destinatario)
                .wallet(walletDestino)
                .createdAt(ahora)
                .updatedAt(ahora)
                .build();
        ingreso = transaccionService.save(ingreso);

        return TransferenciaMapper.toDto(
                monto,
                ahora,
                remitente,
                walletOrigen,
                saldoAnteriorOrigen,
                saldoPosteriorOrigen,
                egreso,
                destinatario,
                walletDestino,
                saldoAnteriorDestino,
                saldoPosteriorDestino,
                ingreso);
    }
}
