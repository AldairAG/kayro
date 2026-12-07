package com.kayro.domain.support;

import org.springframework.stereotype.Service;

import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class SupportAttachmentService {

    private final SupportAttachmentRepository repository;

    public SupportAttachment save(SupportAttachment attachment) {
        return repository.save(attachment);
    }
}
