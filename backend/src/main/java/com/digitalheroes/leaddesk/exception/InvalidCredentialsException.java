package com.digitalheroes.leaddesk.exception;

/** Thrown on a failed login. Mapped to HTTP 401 with a generic message. */
public class InvalidCredentialsException extends RuntimeException {
    public InvalidCredentialsException() {
        super("Invalid username or password");
    }
}
