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

import com.kayro.aplication.financiero.dto.SolicitudRetiroDto;
import com.kayro.aplication.financiero.dto.SolicitudRetiroRequest;
import com.kayro.aplication.financiero.query.GetSolicitudesRetiroByCurrentUserQuery;
import com.kayro.aplication.financiero.query.GetSolicitudesRetiroQuery;
import com.kayro.aplication.financiero.usecase.AprobarSolicitudRetiroUseCase;
import com.kayro.aplication.financiero.usecase.CrearSolicitudRetiroUseCase;
import com.kayro.aplication.financiero.usecase.RechazarSolicitudRetiroUseCase;
import com.kayro.helpers.ApiResponseWrapper;

import jakarta.validation.Valid;
import lombok.AllArgsConstructor;

@RestController
@RequestMapping("/api/financiero/solicitudes/retiro")
@AllArgsConstructor
public class SolicitudRetiroController {

    private final CrearSolicitudRetiroUseCase crearSolicitudUseCase;
    private final AprobarSolicitudRetiroUseCase aprobarSolicitudUseCase;
    private final RechazarSolicitudRetiroUseCase rechazarSolicitudUseCase;
    private final GetSolicitudesRetiroByCurrentUserQuery solicitudesCurrentUserQuery;
    private final GetSolicitudesRetiroQuery solicitudesQuery;

    @PostMapping
    public ResponseEntity<ApiResponseWrapper<SolicitudRetiroDto>> crearSolicitud(
            @Valid @RequestBody SolicitudRetiroRequest request) {
        SolicitudRetiroDto solicitud = crearSolicitudUseCase.execute(request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(new ApiResponseWrapper<>(true, solicitud, "Solicitud de retiro creada", null));
    }

    @GetMapping("/mias")
    public ResponseEntity<ApiResponseWrapper<List<SolicitudRetiroDto>>> obtenerMisSolicitudes() {
        List<SolicitudRetiroDto> solicitudes = solicitudesCurrentUserQuery.execute();
        return ResponseEntity.ok(new ApiResponseWrapper<>(true, solicitudes, "Solicitudes obtenidas", null));
    }

    @GetMapping
    @PreAuthorize("hasRole('ADMINISTRADOR')")
    public ResponseEntity<ApiResponseWrapper<Page<SolicitudRetiroDto>>> obtenerSolicitudes(
            @RequestParam(defaultValue = "0") int pagina,
            @RequestParam(defaultValue = "10") int tamanio) {
        Page<SolicitudRetiroDto> solicitudes = solicitudesQuery.execute(pagina, tamanio);
        return ResponseEntity.ok(new ApiResponseWrapper<>(true, solicitudes, "Solicitudes obtenidas", null));
    }

    @PatchMapping("/{solicitudId}/aprobar")
    @PreAuthorize("hasRole('ADMINISTRADOR')")
    public ResponseEntity<ApiResponseWrapper<SolicitudRetiroDto>> aprobarSolicitud(
            @PathVariable Long solicitudId) {
        SolicitudRetiroDto solicitud = aprobarSolicitudUseCase.execute(solicitudId);
        return ResponseEntity.ok(new ApiResponseWrapper<>(true, solicitud, "Solicitud de retiro aprobada", null));
    }

    @PatchMapping("/{solicitudId}/rechazar")
    @PreAuthorize("hasRole('ADMINISTRADOR')")
    public ResponseEntity<ApiResponseWrapper<SolicitudRetiroDto>> rechazarSolicitud(
            @PathVariable Long solicitudId) {
        SolicitudRetiroDto solicitud = rechazarSolicitudUseCase.execute(solicitudId);
        return ResponseEntity.ok(new ApiResponseWrapper<>(true, solicitud, "Solicitud de retiro rechazada", null));
    }
}
