package com.digitalheroes.leaddesk.dto;

/**
 * Aggregate lead counts by status, surfaced on the admin dashboard.
 */
public record LeadStatsResponse(
        long total,
        long newLeads,
        long contacted,
        long closed
) {
}
