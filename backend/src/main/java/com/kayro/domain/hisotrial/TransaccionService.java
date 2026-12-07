package com.kayro.domain.hisotrial;

import org.springframework.stereotype.Service;

import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class TransaccionService {

    private final TransaccionRepository repository;

    public Transaccion save(Transaccion transaccion) {
        return repository.save(transaccion);
    }
}
