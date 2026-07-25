package com.digitalheroes.leaddesk.controller;

import com.digitalheroes.leaddesk.dto.LeadRequest;
import com.digitalheroes.leaddesk.dto.LeadResponse;
import com.digitalheroes.leaddesk.dto.LeadStatsResponse;
import com.digitalheroes.leaddesk.dto.PagedResponse;
import com.digitalheroes.leaddesk.dto.StatusUpdateRequest;
import com.digitalheroes.leaddesk.exception.TooManyRequestsException;
import com.digitalheroes.leaddesk.model.LeadStatus;
import com.digitalheroes.leaddesk.security.RateLimiter;
import com.digitalheroes.leaddesk.service.LeadService;
import com.digitalheroes.leaddesk.util.ClientIp;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

/**
 * REST API for leads.
 *
 * <ul>
 *   <li>{@code POST /api/leads} is public (the landing-page form).</li>
 *   <li>{@code GET /api/leads}, {@code GET /api/leads/stats} and
 *       {@code PATCH /api/leads/{id}/status} are admin-only, enforced by
 *       Spring Security in {@code SecurityConfig}.</li>
 * </ul>
 */
@RestController
@RequestMapping("/api/leads")
public class LeadController {

    private static final int MAX_SUBMISSIONS = 5;
    private static final long SUBMISSION_WINDOW_SECONDS = 60;

    private final LeadService leadService;
    private final RateLimiter rateLimiter;

    public LeadController(LeadService leadService, RateLimiter rateLimiter) {
        this.leadService = leadService;
        this.rateLimiter = rateLimiter;
    }

    /**
     * Public: capture a new lead from the landing-page form. Rate-limited per
     * IP since this endpoint has no auth and would otherwise be an open door
     * for scripted spam or a database-filling DoS.
     */
    @PostMapping
    public ResponseEntity<LeadResponse> createLead(
            @Valid @RequestBody LeadRequest request,
            HttpServletRequest httpRequest) {
        String key = "lead-submit:" + ClientIp.resolve(httpRequest);
        if (!rateLimiter.allow(key, MAX_SUBMISSIONS, SUBMISSION_WINDOW_SECONDS)) {
            throw new TooManyRequestsException("Too many submissions. Please try again in a minute.");
        }
        LeadResponse created = leadService.createLead(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    /** Admin: list leads with optional search term and status filter. */
    @GetMapping
    public PagedResponse<LeadResponse> listLeads(
            @RequestParam(name = "q", required = false) String query,
            @RequestParam(name = "status", required = false) LeadStatus status,
            @RequestParam(name = "page", defaultValue = "0") int page,
            @RequestParam(name = "size", defaultValue = "50") int size) {
        return leadService.getLeads(query, status, page, size);
    }

    /** Admin: aggregate counts by status for the dashboard cards. */
    @GetMapping("/stats")
    public LeadStatsResponse stats() {
        return leadService.getStats();
    }

    /** Admin: toggle a lead's pipeline status. */
    @PatchMapping("/{id}/status")
    public LeadResponse updateStatus(
            @PathVariable Long id,
            @Valid @RequestBody StatusUpdateRequest request) {
        return leadService.updateStatus(id, request.status());
    }
}
