package com.kayro.aplication.kyc.controller;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.kayro.aplication.kyc.dto.SaveFile;
import com.kayro.domain.kyc.KycFile;
import com.kayro.helpers.ApiResponseWrapper;

import lombok.AllArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.apache.tomcat.util.file.ConfigurationSource.Resource;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;

@RestController
@RequestMapping("/api/kyc")
@AllArgsConstructor
public class KycFileController {

    /**
     * Endpoint para subir un archivo KYC
     * 
     * @param guardarKycFile DTO con el archivo y tipo de archivo
     * @param idUsuario      ID del usuario
     * @return KycFile guardado
     */
    @PostMapping("/upload/")
    @PreAuthorize("hasRole('USUARIO')")
    public ResponseEntity<ApiResponseWrapper<KycFile>> uploadKycFile(
            @ModelAttribute SaveFile guardarKycFile) {
        return null;
    }

    @PutMapping
    public String ActualizarFile(@PathVariable String id, @RequestBody String entity) {
        // TODO: process PUT request

        return entity;
    } 

    /**
     * Endpoint para descargar/visualizar un archivo KYC
     * 
     * @param fileName Nombre del archivo
     * @return Archivo como Resource
     */
    @GetMapping("/file/{fileName}")
    @PreAuthorize("hasRole('ADMINISTRADOR') or hasRole('USUARIO')")
    public ResponseEntity<Resource> findKycFile(@PathVariable String fileName) {
        /* try {
            Resource resource = fileStorageService.loadFileAsResource("kyc/" + fileName);

            // Detectar el tipo de contenido basándose en la extensión del archivo
            String contentType = new FileHelper().determineContentType(fileName);

            // Para archivos visualizables (imágenes y PDFs), usar "inline" en lugar de
            // "attachment"
            String disposition = contentType.startsWith("image/") || contentType.equals("application/pdf")
                    ? "inline; filename=\"" + resource.getFilename() + "\""
                    : "attachment; filename=\"" + resource.getFilename() + "\"";

            return ResponseEntity.ok()
                    .contentType(MediaType.parseMediaType(contentType))
                    .header(HttpHeaders.CONTENT_DISPOSITION, disposition)
                    .header(HttpHeaders.CACHE_CONTROL, "max-age=3600")
                    .body(resource);
        } catch (IOException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        } */
       return null;
    }

    @GetMapping("/findByEstado/{estado}")
    public String findKycFilesByEstado(@PathVariable String estado) {
        return new String();
    }

}
