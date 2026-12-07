package com.kayro.aplication.financiero.usecase;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDateTime;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.kayro.aplication.financiero.dto.CrearFacturaRequest;
import com.kayro.aplication.financiero.dto.FacturaDto;
import com.kayro.aplication.financiero.mapper.FacturaMapper;
import com.kayro.domain.financiero.facturas.Factura;
import com.kayro.domain.financiero.facturas.FacturaService;
import com.kayro.domain.financiero.paquetes.enums.TipoPaquete;
import com.kayro.domain.financiero.solicitud.enums.EstadoSolicitud;
import com.kayro.domain.identidad.auth.AuthService;
import com.kayro.domain.identidad.usuario.Usuario;

import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class CrearFacturaUseCase {

    private static final BigDecimal COMISION = new BigDecimal("0.05");

    private final FacturaService facturaService;
    private final AuthService authService;

    @Transactional
    public FacturaDto execute(CrearFacturaRequest request) {
        Usuario usuario = authService.getCurrentUser();
        TipoPaquete tipoPaquete = request.getTipoPaquete();
        BigDecimal costo = BigDecimal.valueOf(tipoPaquete.getCosto());
        BigDecimal comision = costo.multiply(COMISION);
        BigDecimal monto = costo.add(comision).setScale(4, RoundingMode.HALF_UP);

        LocalDateTime ahora = LocalDateTime.now();
        Factura factura = Factura.builder()
                .usuario(usuario)
                .tipoPaquete(tipoPaquete)
                .monto(monto)
                .estadoSolicitud(EstadoSolicitud.PENDIENTE)
                .createdAt(ahora)
                .updatedAt(ahora)
                .build();

        factura = facturaService.save(factura);
        factura.setCodigo(Factura.generarCodigo(factura.getId()));
        factura.setUpdatedAt(LocalDateTime.now());
        return FacturaMapper.toDto(facturaService.save(factura));
    }
}
