package com.digitalheroes.leaddesk.config;

import com.digitalheroes.leaddesk.model.AdminUser;
import com.digitalheroes.leaddesk.repository.AdminUserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

/**
 * Creates the first admin account on startup, if none exists yet.
 *
 * <p>This is the one place the configured admin credentials are used - after
 * this runs once, the real account lives in the database as a BCrypt hash,
 * and changing {@code APP_ADMIN_USERNAME}/{@code APP_ADMIN_PASSWORD}
 * afterwards has no effect. That is deliberate: it lets an operator rotate the
 * password directly in the database without a redeploy resetting it.
 */
@Component
public class AdminUserSeeder implements CommandLineRunner {

    private final AdminUserRepository adminUserRepository;
    private final PasswordEncoder passwordEncoder;
    private final String seedUsername;
    private final String seedPassword;

    public AdminUserSeeder(
            AdminUserRepository adminUserRepository,
            PasswordEncoder passwordEncoder,
            org.springframework.core.env.Environment env) {
        this.adminUserRepository = adminUserRepository;
        this.passwordEncoder = passwordEncoder;
        this.seedUsername = env.getProperty("app.admin.seed-username", "admin");
        this.seedPassword = env.getProperty("app.admin.seed-password", "changeme123");
    }

    @Override
    public void run(String... args) {
        if (adminUserRepository.count() > 0) {
            return;
        }
        AdminUser admin = AdminUser.builder()
                .username(seedUsername)
                .passwordHash(passwordEncoder.encode(seedPassword))
                .build();
        adminUserRepository.save(admin);
    }
}
