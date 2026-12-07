package com.kayro.domain.financiero.facturas;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.Locale;

import com.kayro.domain.financiero.paquetes.enums.TipoPaquete;
import com.kayro.domain.financiero.solicitud.enums.EstadoSolicitud;
import com.kayro.domain.identidad.perfil.Perfil;
import com.kayro.domain.identidad.usuario.Usuario;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "facturas", uniqueConstraints = {
        @UniqueConstraint(name = "uk_factura_codigo", columnNames = "codigo")
})
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Data
public class Factura {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true)
    private String codigo;

    private BigDecimal monto;

    @Enumerated(EnumType.STRING)
    private TipoPaquete tipoPaquete;

    @Enumerated(EnumType.STRING)
    private EstadoSolicitud estadoSolicitud;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "usuario_id")
    private Usuario usuario;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "pagador_id")
    private Usuario pagador;

    public static String generarCodigo(Long id) {
        return String.format("fac-%04d", id);
    }

    public static String generarDescripcionPago(String codigo, Usuario beneficiario, Locale locale) {
        String nombre = nombreBeneficiario(beneficiario);
        String lang = locale != null ? locale.getLanguage() : "en";
        if ("es".equalsIgnoreCase(lang)) {
            return "pago factura " + codigo + " para " + nombre;
        }
        return "invoice payment " + codigo + " for " + nombre;
    }

    private static String nombreBeneficiario(Usuario beneficiario) {
        if (beneficiario == null) {
            return "";
        }
        Perfil perfil = beneficiario.getPerfil();
        if (perfil != null) {
            String nombre = safe(perfil.getNombre());
            String apellidos = safe(perfil.getApellidos());
            String completo = (nombre + " " + apellidos).trim();
            if (!completo.isEmpty()) {
                return completo.toLowerCase(Locale.ROOT);
            }
        }
        return beneficiario.getUsername() != null ? beneficiario.getUsername().toLowerCase(Locale.ROOT) : "";
    }

    private static String safe(String value) {
        return value == null ? "" : value.trim();
    }
}
