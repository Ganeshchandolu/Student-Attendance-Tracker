package com.example.gradetracker;

import java.util.Objects;

/**
 * Immutable subject/score pair.
 */
public record Grade(String subject, double score) {
    public Grade {
        Objects.requireNonNull(subject, "subject must not be null");
        subject = subject.trim();
        if (subject.isEmpty()) {
            throw new IllegalArgumentException("subject must not be blank");
        }
        if (score < Student.MIN_GRADE || score > Student.MAX_GRADE) {
            throw new IllegalArgumentException(
                "score must be between " + Student.MIN_GRADE + " and " + Student.MAX_GRADE);
        }
    }
}
