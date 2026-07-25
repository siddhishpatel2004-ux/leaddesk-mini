package com.digitalheroes.leaddesk.controller;

import com.digitalheroes.leaddesk.dto.LoginRequest;
import com.digitalheroes.leaddesk.dto.LoginResponse;
import com.digitalheroes.leaddesk.exception.InvalidCredentialsException;
import com.digitalheroes.leaddesk.exception.TooManyRequestsException;
import com.digitalheroes.leaddesk.model.AdminUser;
import com.digitalheroes.leaddesk.repository.AdminUserRepository;
import com.digitalheroes.leaddesk.security.JwtService;
import com.digitalheroes.leaddesk.security.RateLimiter;
import com.digitalheroes.leaddesk.util.ClientIp;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * Issues session tokens for the admin console.
 *
 * <p>Login is rate-limited per client IP (not just per username) so an
 * attacker cannot dodge the limit by trying many usernames against one guess.
 */
@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private static final int MAX_ATTEMPTS = 8;
    private static final long WINDOW_SECONDS = 15 * 60;

    private final AdminUserRepository adminUserRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final RateLimiter rateLimiter;

    public AuthController(
            AdminUserRepository adminUserRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService,
            RateLimiter rateLimiter) {
        this.adminUserRepository = adminUserRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
        this.rateLimiter = rateLimiter;
    }

    @PostMapping("/login")
    public LoginResponse login(@Valid @RequestBody LoginRequest request, HttpServletRequest httpRequest) {
        String rateLimitKey = "login:" + ClientIp.resolve(httpRequest);
        if (!rateLimiter.allow(rateLimitKey, MAX_ATTEMPTS, WINDOW_SECONDS)) {
            throw new TooManyRequestsException(
                    "Too many login attempts. Please wait a few minutes and try again.");
        }

        AdminUser user = adminUserRepository.findByUsername(request.username())
                .orElseThrow(InvalidCredentialsException::new);

        if (!passwordEncoder.matches(request.password(), user.getPasswordHash())) {
            throw new InvalidCredentialsException();
        }

        String token = jwtService.issueToken(user.getUsername());
        return new LoginResponse(token, user.getUsername(), jwtService.tokenTtlSeconds());
    }
}
