package com.digitalheroes.leaddesk.repository;

import com.digitalheroes.leaddesk.model.Lead;
import com.digitalheroes.leaddesk.model.LeadStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface LeadRepository extends JpaRepository<Lead, Long> {

    /**
     * Admin listing query: optional case-insensitive text match on name/email/message
     * combined with an optional status filter. Passing {@code null} for either
     * parameter disables that part of the filter.
     */
    @Query("""
            SELECT l FROM Lead l
            WHERE (:status IS NULL OR l.status = :status)
              AND (:q IS NULL OR :q = ''
                   OR LOWER(l.name) LIKE LOWER(CONCAT('%', :q, '%'))
                   OR LOWER(l.email) LIKE LOWER(CONCAT('%', :q, '%'))
                   OR LOWER(l.message) LIKE LOWER(CONCAT('%', :q, '%')))
            """)
    Page<Lead> search(@Param("q") String q,
                      @Param("status") LeadStatus status,
                      Pageable pageable);

    long countByStatus(LeadStatus status);
}
