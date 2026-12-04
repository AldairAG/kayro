package com.kayro.domain.financiero.solicitud;

import com.kayro.domain.financiero.paquetes.enums.TipoPaquete;
import com.kayro.domain.identidad.usuario.Usuario;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.Data;
import lombok.EqualsAndHashCode;

@Entity
@Table(name = "solicitudes_compra_paquete")
@Data 
@EqualsAndHashCode(callSuper = true)
public class SolicitudCompraPaquete extends Solicitud {
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private TipoPaquete tipoPaquete;

    @Column(nullable = false)
    private Double monto;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "usuario_id", nullable = false)
    private Usuario usuario;

    public static String generarDescripcion(TipoPaquete tipoPaquete) {
        return "Solicitud de compra de licencia " + tipoPaquete.name()
                + " por $" + tipoPaquete.getCosto();
    }

}
