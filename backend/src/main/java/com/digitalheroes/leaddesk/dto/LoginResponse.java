package com.digitalheroes.leaddesk.dto;

/** Issued on successful login. The frontend sends {@code token} back as a Bearer credential. */
public record LoginResponse(
        String token,
        String username,
        long expiresInSeconds
) {
}
