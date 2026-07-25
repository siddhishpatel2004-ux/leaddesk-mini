package com.digitalheroes.leaddesk.security;

import org.springframework.stereotype.Component;

import java.time.Instant;
import java.util.Deque;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ConcurrentLinkedDeque;

/**
 * Fixed-window-ish request limiter keyed by an arbitrary string (an IP, or an
 * IP+username pair).
 *
 * <p>This is intentionally simple - an in-memory sliding window, not a
 * distributed rate limiter - which is a reasonable trade-off for a single
 * instance. It is enough to blunt basic brute-force and scripted-spam attempts
 * without adding an external dependency like Redis for a small app.
 *
 * <p>Entries are not proactively evicted; {@link #sweep()} is called
 * opportunistically to bound memory growth in a long-running process.
 */
@Component
public class RateLimiter {

    private final ConcurrentHashMap<String, Deque<Instant>> hits = new ConcurrentHashMap<>();

    /**
     * Records an attempt for {@code key} and reports whether it is within the
     * allowed {@code limit} over the trailing {@code windowSeconds}.
     */
    public boolean allow(String key, int limit, long windowSeconds) {
        Instant now = Instant.now();
        Instant cutoff = now.minusSeconds(windowSeconds);

        Deque<Instant> window = hits.computeIfAbsent(key, k -> new ConcurrentLinkedDeque<>());
        synchronized (window) {
            while (!window.isEmpty() && window.peekFirst().isBefore(cutoff)) {
                window.pollFirst();
            }
            if (window.size() >= limit) {
                return false;
            }
            window.addLast(now);
        }

        if (hits.size() > 10_000) {
            sweep();
        }
        return true;
    }

    /** Drops keys with no recent activity, so the map does not grow unbounded. */
    private void sweep() {
        Instant cutoff = Instant.now().minusSeconds(3600);
        hits.entrySet().removeIf(entry -> {
            Deque<Instant> window = entry.getValue();
            return window.isEmpty() || window.peekLast().isBefore(cutoff);
        });
    }
}
