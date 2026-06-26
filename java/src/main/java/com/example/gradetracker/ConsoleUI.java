package com.example.gradetracker;

import java.util.List;
import java.util.Optional;
import java.util.Scanner;

/**
 * Console interface for the Student Grade Tracker.
 */
public class ConsoleUI {

    private final GradeTracker tracker;
    private final Scanner in;

    public ConsoleUI(GradeTracker tracker, Scanner in) {
        this.tracker = tracker;
        this.in = in;
    }

    public void run() {
        printHeader();
        boolean running = true;
        while (running) {
            printMenu();
            String choice = prompt("Select an option");
            try {
                switch (choice) {
                    case "1" -> addStudent();
                    case "2" -> addGrade();
                    case "3" -> removeGrade();
                    case "4" -> removeStudent();
                    case "5" -> viewStudent();
                    case "6" -> printSummary();
                    case "0" -> running = false;
                    default -> System.out.println("Invalid option. Try again.");
                }
            } catch (IllegalArgumentException ex) {
                System.out.println("Error: " + ex.getMessage());
            }
        }
        System.out.println("Goodbye.");
    }

    private void printHeader() {
        System.out.println("============================================");
        System.out.println("      STUDENT GRADE TRACKER  v1.0.0");
        System.out.println("============================================");
    }

    private void printMenu() {
        System.out.println();
        System.out.println("-- Menu --");
        System.out.println(" 1. Add student");
        System.out.println(" 2. Add grade to student");
        System.out.println(" 3. Remove grade from student");
        System.out.println(" 4. Remove student");
        System.out.println(" 5. View student details");
        System.out.println(" 6. Summary report (all students)");
        System.out.println(" 0. Exit");
    }

    private void addStudent() {
        String id = prompt("Student ID");
        String name = prompt("Student name");
        Student s = tracker.addStudent(id, name);
        System.out.println("Added: " + s.getId() + " - " + s.getName());
    }

    private void addGrade() {
        Student s = requireStudent();
        if (s == null) return;
        String subject = prompt("Subject");
        double score = promptDouble("Score (0-100)");
        s.addGrade(subject, score);
        System.out.printf("Added grade: %s = %.2f%n", subject, score);
    }

    private void removeGrade() {
        Student s = requireStudent();
        if (s == null) return;
        String subject = prompt("Subject to remove");
        if (s.removeGrade(subject)) {
            System.out.println("Removed.");
        } else {
            System.out.println("No grade found for subject: " + subject);
        }
    }

    private void removeStudent() {
        String id = prompt("Student ID");
        if (tracker.removeStudent(id)) {
            System.out.println("Removed student " + id);
        } else {
            System.out.println("Student not found.");
        }
    }

    private void viewStudent() {
        Student s = requireStudent();
        if (s == null) return;
        System.out.println();
        System.out.println("ID:       " + s.getId());
        System.out.println("Name:     " + s.getName());
        System.out.println("Grades:");
        if (s.getGrades().isEmpty()) {
            System.out.println("  (no grades recorded)");
        } else {
            for (Grade g : s.getGrades()) {
                System.out.printf("  - %-20s %6.2f%n", g.subject(), g.score());
            }
            System.out.printf("Average:  %6.2f%n", s.average());
            System.out.printf("Highest:  %6.2f%n", s.highest());
            System.out.printf("Lowest:   %6.2f%n", s.lowest());
            System.out.println("Letter:   " + s.letterGrade());
        }
    }

    private void printSummary() {
        List<Student> students = tracker.getStudents();
        System.out.println();
        System.out.println("================ SUMMARY REPORT ================");
        if (students.isEmpty()) {
            System.out.println("No students recorded.");
            return;
        }

        System.out.printf("%-10s %-20s %8s %8s %8s %8s %6s%n",
                "ID", "Name", "Count", "Avg", "High", "Low", "Grade");
        System.out.println("------------------------------------------------------------------------");
        for (Student s : students) {
            System.out.printf("%-10s %-20s %8d %8.2f %8.2f %8.2f %6s%n",
                    s.getId(),
                    truncate(s.getName(), 20),
                    s.getGrades().size(),
                    s.average(),
                    s.highest(),
                    s.lowest(),
                    s.letterGrade());
        }
        System.out.println("------------------------------------------------------------------------");
        System.out.printf("Students: %d%n", tracker.size());
        System.out.printf("Class average: %.2f%n", tracker.classAverage());
        Optional<Student> top = tracker.topStudent();
        Optional<Student> bot = tracker.bottomStudent();
        top.ifPresent(s -> System.out.printf("Top:    %s (%.2f)%n", s.getName(), s.average()));
        bot.ifPresent(s -> System.out.printf("Bottom: %s (%.2f)%n", s.getName(), s.average()));
        System.out.println("================================================");
    }

    private Student requireStudent() {
        String id = prompt("Student ID");
        Optional<Student> found = tracker.findById(id);
        if (found.isEmpty()) {
            System.out.println("Student not found: " + id);
            return null;
        }
        return found.get();
    }

    private String prompt(String label) {
        System.out.print(label + ": ");
        return in.nextLine().trim();
    }

    private double promptDouble(String label) {
        while (true) {
            String raw = prompt(label);
            try {
                return Double.parseDouble(raw);
            } catch (NumberFormatException e) {
                System.out.println("Please enter a valid number.");
            }
        }
    }

    private static String truncate(String s, int max) {
        return s.length() <= max ? s : s.substring(0, max - 1) + "…";
    }
}
