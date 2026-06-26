package com.example.gradetracker;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Objects;

/**
 * Represents a single student and their collection of subject grades.
 * Grades are validated to the inclusive range [0, 100].
 */
public class Student {

    public static final double MIN_GRADE = 0.0;
    public static final double MAX_GRADE = 100.0;

    private final String id;
    private String name;
    private final List<Grade> grades = new ArrayList<>();

    public Student(String id, String name) {
        this.id = Objects.requireNonNull(id, "id must not be null").trim();
        if (this.id.isEmpty()) {
            throw new IllegalArgumentException("id must not be blank");
        }
        setName(name);
    }

    public String getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        Objects.requireNonNull(name, "name must not be null");
        String trimmed = name.trim();
        if (trimmed.isEmpty()) {
            throw new IllegalArgumentException("name must not be blank");
        }
        this.name = trimmed;
    }

    /** Unmodifiable view of this student's grades. */
    public List<Grade> getGrades() {
        return Collections.unmodifiableList(grades);
    }

    public void addGrade(String subject, double score) {
        if (score < MIN_GRADE || score > MAX_GRADE) {
            throw new IllegalArgumentException(
                "Score must be between " + MIN_GRADE + " and " + MAX_GRADE);
        }
        grades.add(new Grade(subject, score));
    }

    public boolean removeGrade(String subject) {
        return grades.removeIf(g -> g.subject().equalsIgnoreCase(subject));
    }

    public double average() {
        if (grades.isEmpty()) return 0.0;
        double sum = 0.0;
        for (Grade g : grades) sum += g.score();
        return sum / grades.size();
    }

    public double highest() {
        return grades.stream().mapToDouble(Grade::score).max().orElse(0.0);
    }

    public double lowest() {
        return grades.stream().mapToDouble(Grade::score).min().orElse(0.0);
    }

    public String letterGrade() {
        if (grades.isEmpty()) return "N/A";
        double avg = average();
        if (avg >= 90) return "A";
        if (avg >= 80) return "B";
        if (avg >= 70) return "C";
        if (avg >= 60) return "D";
        return "F";
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof Student other)) return false;
        return id.equalsIgnoreCase(other.id);
    }

    @Override
    public int hashCode() {
        return id.toLowerCase().hashCode();
    }
}
