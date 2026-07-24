package com.digitalheroes.leaddesk.dto;

import org.springframework.data.domain.Page;

import java.util.List;

/**
 * Stable, framework-agnostic pagination envelope so the API does not leak
 * Spring's internal {@code Page} JSON structure to clients.
 */
public record PagedResponse<T>(
        List<T> content,
        int page,
        int size,
        long totalElements,
        int totalPages,
        boolean last
) {
    public static <E, T> PagedResponse<T> of(Page<E> page, List<T> content) {
        return new PagedResponse<>(
                content,
                page.getNumber(),
                page.getSize(),
                page.getTotalElements(),
                page.getTotalPages(),
                page.isLast()
        );
    }
}
