package com.kayro.aplication.sistema;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import lombok.AllArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;


@RestController 
@RequestMapping ("/api")
@AllArgsConstructor 
public class SistemaController {
    
    @GetMapping("/health")
    public String apiHealth() {
        return "API is running";
    }

    @GetMapping("/v")
    public String getVersion() {
        return "1.0.0";
    }
    
    

}
