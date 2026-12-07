package com.kayro.aplication.financiero.usecase;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDateTime;
import java.util.Locale;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.kayro.aplication.financiero.dto.FacturaDto;
import com.kayro.aplication.financiero.dto.PagarFacturaRequest;
import com.kayro.aplication.financiero.mapper.FacturaMapper;
import com.kayro.domain.financiero.facturas.Factura;
import com.kayro.domain.financiero.facturas.FacturaService;
import com.kayro.domain.financiero.facturas.error.FacturaErrors;
import com.kayro.domain.financiero.paquetes.Paquete;
import com.kayro.domain.financiero.solicitud.enums.EstadoSolicitud;
import com.kayro.domain.financiero.wallet.Wallet;
import com.kayro.domain.financiero.wallet.WalletService;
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
public class PagarFacturaUseCase {

    private final FacturaService facturaService;
    private final WalletService walletService;
    private final TransaccionService transaccionService;
    private final UsuarioService usuarioService;
    private final AuthService authService;

    @Transactional
    public FacturaDto execute(PagarFacturaRequest request, Locale locale) {
        Usuario pagador = authService.getCurrentUser();
        Factura factura = facturaService.findByCodigo(request.getCodigo());

        if (factura.getEstadoSolicitud() != EstadoSolicitud.PENDIENTE) {
            throw new AppException(FacturaErrors.FACTURA_NO_PENDIENTE);
        }

        Usuario beneficiario = factura.getUsuario();
        if (beneficiario.getId().equals(pagador.getId())) {
            throw new AppException(FacturaErrors.PAGO_PROPIA_FACTURA);
        }

        Wallet wallet = walletService.findByIdForUsuario(request.getWalletId(), pagador);
        BigDecimal monto = factura.getMonto().setScale(4, RoundingMode.HALF_UP);
        BigDecimal saldoAnterior = wallet.getSaldo() == null ? BigDecimal.ZERO : wallet.getSaldo();
        if (saldoAnterior.compareTo(monto) < 0) {
            throw new AppException(FacturaErrors.SALDO_INSUFICIENTE);
        }

        LocalDateTime ahora = LocalDateTime.now();
        BigDecimal saldoPosterior = saldoAnterior.subtract(monto);

        wallet.setSaldo(saldoPosterior);
        wallet.setUpdatedAt(ahora);
        walletService.save(wallet);

        Paquete paquete = beneficiario.getPaquete();
        if (paquete == null) {
            paquete = Paquete.builder()
                    .usuario(beneficiario)
                    .build();
            beneficiario.setPaquete(paquete);
        }
        paquete.setTipoPaquete(factura.getTipoPaquete());
        paquete.setFechaAdquisicion(ahora);
        paquete.setActivo(true);
        usuarioService.save(beneficiario);

        Locale resolvedLocale = resolveLocale(locale);
        String descripcion = Factura.generarDescripcionPago(factura.getCodigo(), beneficiario, resolvedLocale);

        Transaccion transaccion = Transaccion.builder()
                .concepto(ConceptoTransaccion.PAGO_FACTURA)
                .tipo(TipoTransaccion.RETIRO)
                .monto(monto)
                .saldoAnterior(saldoAnterior)
                .saldoPosterior(saldoPosterior)
                .descripcion(descripcion)
                .usuario(pagador)
                .wallet(wallet)
                .createdAt(ahora)
                .updatedAt(ahora)
                .build();
        transaccionService.save(transaccion);

        factura.setPagador(pagador);
        factura.setEstadoSolicitud(EstadoSolicitud.APROBADA);
        factura.setUpdatedAt(ahora);
        return FacturaMapper.toDto(facturaService.save(factura));
    }

    private Locale resolveLocale(Locale locale) {
        if (locale == null) {
            return Locale.ENGLISH;
        }
        String lang = locale.getLanguage();
        if ("es".equalsIgnoreCase(lang)) {
            return new Locale("es");
        }
        return Locale.ENGLISH;
    }
}
