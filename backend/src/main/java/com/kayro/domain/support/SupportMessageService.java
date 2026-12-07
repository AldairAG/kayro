package com.kayro.domain.support;

import org.springframework.stereotype.Service;

import com.kayro.domain.support.error.SupportErrors;
import com.kayro.middleware.AppException;

import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class SupportMessageService {

    private final SupportMessageRepository repository;

    public SupportMessage save(SupportMessage message) {
        return repository.save(message);
    }

    public SupportMessage findById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new AppException(SupportErrors.MENSAJE_NO_ENCONTRADO));
    }
}
