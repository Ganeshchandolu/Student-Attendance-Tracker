package com.example.gradetracker;

import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.List;
import java.util.Optional;

/**
 * Service layer that manages the collection of students.
 * Keeps all business logic separate from the UI.
 */
public class GradeTracker {

    private final List<Student> students = new ArrayList<>();

    public Student addStudent(String id, String name) {
        if (findById(id).isPresent()) {
            throw new IllegalArgumentException("Student with ID '" + id + "' already exists.");
        }
        Student s = new Student(id, name);
        students.add(s);
        return s;
    }

    public boolean removeStudent(String id) {
        return students.removeIf(s -> s.getId().equalsIgnoreCase(id));
    }

    public Optional<Student> findById(String id) {
        if (id == null) return Optional.empty();
        return students.stream()
            .filter(s -> s.getId().equalsIgnoreCase(id.trim()))
            .findFirst();
    }

    public List<Student> getStudents() {
        return Collections.unmodifiableList(students);
    }

    public int size() {
        return students.size();
    }

    public boolean isEmpty() {
        return students.isEmpty();
    }

    /** Class average across every grade of every student. */
    public double classAverage() {
        double sum = 0.0;
        int count = 0;
        for (Student s : students) {
            for (Grade g : s.getGrades()) {
                sum += g.score();
                count++;
            }
        }
        return count == 0 ? 0.0 : sum / count;
    }

    public Optional<Student> topStudent() {
        return students.stream()
            .filter(s -> !s.getGrades().isEmpty())
            .max(Comparator.comparingDouble(Student::average));
    }

    public Optional<Student> bottomStudent() {
        return students.stream()
            .filter(s -> !s.getGrades().isEmpty())
            .min(Comparator.comparingDouble(Student::average));
    }
}
