package com.digitalheroes.leaddesk.dto;

import com.digitalheroes.leaddesk.model.LeadStatus;
import jakarta.validation.constraints.NotNull;

/**
 * Payload for the admin status toggle (New / Contacted / Closed).
 */
public record StatusUpdateRequest(
        @NotNull(message = "Status is required")
        LeadStatus status
) {
}
