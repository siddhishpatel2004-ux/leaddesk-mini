package com.digitalheroes.leaddesk.security;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.JwtException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.security.SecureRandom;
import java.time.Duration;
import java.time.Instant;
import java.util.Base64;
import java.util.Date;
import java.util.Optional;

/**
 * Issues and validates the signed JWTs used for the admin session.
 *
 * <p>The signing key comes from {@code APP_JWT_SECRET} in production. If it is
 * unset, a random key is generated for the life of the process - convenient
 * for local development, but it means every restart invalidates existing
 * tokens, which is why production deployments must set the real secret.
 */
@Component
public class JwtService {

    private static final Duration TOKEN_TTL = Duration.ofHours(2);

    private final SecretKey signingKey;

    public JwtService(@Value("${app.jwt.secret:}") String configuredSecret) {
        this.signingKey = configuredSecret == null || configuredSecret.isBlank()
                ? Jwts.SIG.HS256.key().build()
                : decodeOrDeriveKey(configuredSecret);
    }

    /** Accepts a base64-encoded secret, or derives a key from raw text if it isn't valid base64. */
    private static SecretKey decodeOrDeriveKey(String secret) {
        try {
            byte[] decoded = Base64.getDecoder().decode(secret);
            if (decoded.length >= 32) {
                return Keys.hmacShaKeyFor(decoded);
            }
        } catch (IllegalArgumentException ignored) {
            // Not valid base64 - fall through and derive from raw bytes below.
        }
        byte[] raw = secret.getBytes(StandardCharsets.UTF_8);
        if (raw.length < 32) {
            // HS256 requires a 256-bit key; pad deterministically rather than
            // silently using a weak key or failing startup over a short secret.
            byte[] padded = new byte[32];
            System.arraycopy(raw, 0, padded, 0, raw.length);
            new SecureRandom(raw).nextBytes(padded);
            return Keys.hmacShaKeyFor(padded);
        }
        return Keys.hmacShaKeyFor(raw);
    }

    /** Issues a signed token for the given username, valid for {@link #TOKEN_TTL}. */
    public String issueToken(String username) {
        Instant now = Instant.now();
        return Jwts.builder()
                .subject(username)
                .issuedAt(Date.from(now))
                .expiration(Date.from(now.plus(TOKEN_TTL)))
                .signWith(signingKey)
                .compact();
    }

    /** Returns the token's subject (username) if it is well-formed, signed, and unexpired. */
    public Optional<String> validateAndGetUsername(String token) {
        try {
            Claims claims = Jwts.parser()
                    .verifyWith(signingKey)
                    .build()
                    .parseSignedClaims(token)
                    .getPayload();
            return Optional.of(claims.getSubject());
        } catch (JwtException | IllegalArgumentException e) {
            return Optional.empty();
        }
    }

    /** Seconds until the issued token expires - surfaced to the client for UX only. */
    public long tokenTtlSeconds() {
        return TOKEN_TTL.toSeconds();
    }
}
