package com.kayro.aplication.financiero.controller;

import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.kayro.aplication.financiero.dto.SolicitudCompraPaqueteDto;
import com.kayro.aplication.financiero.dto.SolicitudCompraPaqueteRequest;
import com.kayro.aplication.financiero.query.GetSolicitudesCompraPaqueteByCurrentUserQuery;
import com.kayro.aplication.financiero.query.GetSolicitudesCompraPaqueteQuery;
import com.kayro.aplication.financiero.usecase.AprobarSolicitudCompraPaqueteUseCase;
import com.kayro.aplication.financiero.usecase.CrearSolicitudCompraPaqueteUseCase;
import com.kayro.aplication.financiero.usecase.RechazarSolicitudCompraPaqueteUseCase;
import com.kayro.helpers.ApiResponseWrapper;

import jakarta.validation.Valid;
import lombok.AllArgsConstructor;

@RestController
@RequestMapping("/api/financiero/solicitudes/compra-paquete")
@AllArgsConstructor
public class SolicitudCompraPaqueteController {

    private final CrearSolicitudCompraPaqueteUseCase crearSolicitudUseCase;
    private final AprobarSolicitudCompraPaqueteUseCase aprobarSolicitudUseCase;
    private final RechazarSolicitudCompraPaqueteUseCase rechazarSolicitudUseCase;
    private final GetSolicitudesCompraPaqueteByCurrentUserQuery solicitudesCurrentUserQuery;
    private final GetSolicitudesCompraPaqueteQuery solicitudesQuery;

    @PostMapping
    public ResponseEntity<ApiResponseWrapper<SolicitudCompraPaqueteDto>> crearSolicitud(
            @Valid @RequestBody SolicitudCompraPaqueteRequest request) {
        SolicitudCompraPaqueteDto solicitud = crearSolicitudUseCase.execute(request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(new ApiResponseWrapper<>(true, solicitud, "Solicitud creada", null));
    }

    @GetMapping("/mias")
    public ResponseEntity<ApiResponseWrapper<List<SolicitudCompraPaqueteDto>>> obtenerMisSolicitudes() {
        List<SolicitudCompraPaqueteDto> solicitudes = solicitudesCurrentUserQuery.execute();
        return ResponseEntity.ok(new ApiResponseWrapper<>(true, solicitudes, "Solicitudes obtenidas", null));
    }

    @GetMapping
    @PreAuthorize("hasRole('ADMINISTRADOR')")
    public ResponseEntity<ApiResponseWrapper<Page<SolicitudCompraPaqueteDto>>> obtenerSolicitudes(
            @RequestParam(defaultValue = "0") int pagina,
            @RequestParam(defaultValue = "10") int tamanio) {
        var solicitudes = solicitudesQuery.execute(pagina, tamanio);
        return ResponseEntity.ok(new ApiResponseWrapper<>(true, solicitudes, "Solicitudes obtenidas", null));
    }

    @PatchMapping("/{solicitudId}/aprobar")
    @PreAuthorize("hasRole('ADMINISTRADOR')")
    public ResponseEntity<ApiResponseWrapper<SolicitudCompraPaqueteDto>> aprobarSolicitud(
            @PathVariable Long solicitudId) {
        SolicitudCompraPaqueteDto solicitud = aprobarSolicitudUseCase.execute(solicitudId);
        return ResponseEntity.ok(new ApiResponseWrapper<>(true, solicitud, "Solicitud aprobada", null));
    }

    @PatchMapping("/{solicitudId}/rechazar")
    @PreAuthorize("hasRole('ADMINISTRADOR')")
    public ResponseEntity<ApiResponseWrapper<SolicitudCompraPaqueteDto>> rechazarSolicitud(
            @PathVariable Long solicitudId) {
        SolicitudCompraPaqueteDto solicitud = rechazarSolicitudUseCase.execute(solicitudId);
        return ResponseEntity.ok(new ApiResponseWrapper<>(true, solicitud, "Solicitud rechazada", null));
    }
}
