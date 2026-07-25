package com.digitalheroes.leaddesk.util;

import jakarta.servlet.http.HttpServletRequest;

/**
 * Best-effort client IP resolution for rate-limiting keys.
 *
 * <p>Behind a platform load balancer (Railway, etc.) the direct TCP peer is
 * the proxy, so the original caller's address is read from
 * {@code X-Forwarded-For} when present. This is not spoof-proof - a
 * self-hosted deployment without a trusted proxy in front could have this
 * header forged by the caller - but it is a reasonable improvement over
 * {@code getRemoteAddr()} alone for the platforms this app targets.
 */
public final class ClientIp {

    private ClientIp() {
    }

    public static String resolve(HttpServletRequest request) {
        String forwarded = request.getHeader("X-Forwarded-For");
        if (forwarded != null && !forwarded.isBlank()) {
            return forwarded.split(",")[0].trim();
        }
        return request.getRemoteAddr();
    }
}
