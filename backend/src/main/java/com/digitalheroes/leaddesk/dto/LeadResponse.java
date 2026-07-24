package com.digitalheroes.leaddesk.dto;

import com.digitalheroes.leaddesk.model.BudgetRange;
import com.digitalheroes.leaddesk.model.Lead;
import com.digitalheroes.leaddesk.model.LeadStatus;

import java.time.Instant;

/**
 * Representation of a lead returned to clients. Includes the human-readable
 * budget label so the frontend does not need to duplicate enum-to-text mapping.
 */
public record LeadResponse(
        Long id,
        String name,
        String email,
        BudgetRange budgetRange,
        String budgetRangeLabel,
        String message,
        LeadStatus status,
        Instant createdAt,
        Instant updatedAt
) {
    public static LeadResponse from(Lead lead) {
        return new LeadResponse(
                lead.getId(),
                lead.getName(),
                lead.getEmail(),
                lead.getBudgetRange(),
                lead.getBudgetRange().getLabel(),
                lead.getMessage(),
                lead.getStatus(),
                lead.getCreatedAt(),
                lead.getUpdatedAt()
        );
    }
}
