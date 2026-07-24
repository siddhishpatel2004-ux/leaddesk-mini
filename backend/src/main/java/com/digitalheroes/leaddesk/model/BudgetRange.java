package com.digitalheroes.leaddesk.model;

/**
 * Predefined budget brackets a prospect selects on the lead form.
 * Modelled as an enum (rather than free text) so the value is constrained,
 * type-safe, and cleanly reportable in the admin view.
 */
public enum BudgetRange {
    UNDER_1K("Under $1,000"),
    FROM_1K_5K("$1,000 – $5,000"),
    FROM_5K_15K("$5,000 – $15,000"),
    FROM_15K_50K("$15,000 – $50,000"),
    OVER_50K("$50,000+");

    private final String label;

    BudgetRange(String label) {
        this.label = label;
    }

    /** Human-readable label shown in the UI. */
    public String getLabel() {
        return label;
    }
}
