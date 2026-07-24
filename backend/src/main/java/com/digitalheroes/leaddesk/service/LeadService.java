package com.digitalheroes.leaddesk.service;

import com.digitalheroes.leaddesk.dto.LeadRequest;
import com.digitalheroes.leaddesk.dto.LeadResponse;
import com.digitalheroes.leaddesk.dto.LeadStatsResponse;
import com.digitalheroes.leaddesk.dto.PagedResponse;
import com.digitalheroes.leaddesk.model.Lead;
import com.digitalheroes.leaddesk.model.LeadStatus;
import com.digitalheroes.leaddesk.exception.ResourceNotFoundException;
import com.digitalheroes.leaddesk.repository.LeadRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * Business logic for capturing and managing leads. Keeps controllers thin and
 * centralises entity &lt;-&gt; DTO mapping and transaction boundaries.
 */
@Service
@Transactional(readOnly = true)
public class LeadService {

    private static final int MAX_PAGE_SIZE = 100;

    private final LeadRepository leadRepository;

    public LeadService(LeadRepository leadRepository) {
        this.leadRepository = leadRepository;
    }

    /** Persist a new lead submitted from the public form. */
    @Transactional
    public LeadResponse createLead(LeadRequest request) {
        Lead lead = Lead.builder()
                .name(request.name().trim())
                .email(request.email().trim().toLowerCase())
                .budgetRange(request.budgetRange())
                .message(request.message().trim())
                .status(LeadStatus.NEW)
                .build();
        Lead saved = leadRepository.save(lead);
        return LeadResponse.from(saved);
    }

    /** Paginated admin listing with optional search term and status filter. */
    public PagedResponse<LeadResponse> getLeads(String query, LeadStatus status, int page, int size) {
        String normalizedQuery = (query == null || query.isBlank()) ? null : query.trim();
        int safeSize = Math.min(Math.max(size, 1), MAX_PAGE_SIZE);
        int safePage = Math.max(page, 0);

        Pageable pageable = PageRequest.of(safePage, safeSize, Sort.by(Sort.Direction.DESC, "createdAt"));
        Page<Lead> results = leadRepository.search(normalizedQuery, status, pageable);

        List<LeadResponse> content = results.getContent().stream()
                .map(LeadResponse::from)
                .toList();

        return PagedResponse.of(results, content);
    }

    /** Move a lead to a new pipeline status (New / Contacted / Closed). */
    @Transactional
    public LeadResponse updateStatus(Long id, LeadStatus status) {
        Lead lead = leadRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Lead not found with id " + id));
        lead.setStatus(status);
        return LeadResponse.from(leadRepository.save(lead));
    }

    /** Aggregate counts for the admin dashboard cards. */
    public LeadStatsResponse getStats() {
        long total = leadRepository.count();
        long newLeads = leadRepository.countByStatus(LeadStatus.NEW);
        long contacted = leadRepository.countByStatus(LeadStatus.CONTACTED);
        long closed = leadRepository.countByStatus(LeadStatus.CLOSED);
        return new LeadStatsResponse(total, newLeads, contacted, closed);
    }
}
