package com.example.gradetracker;

import java.util.Scanner;

/**
 * Application entry point.
 */
public final class Main {
    private Main() {}

    public static void main(String[] args) {
        GradeTracker tracker = new GradeTracker();
        try (Scanner scanner = new Scanner(System.in)) {
            new ConsoleUI(tracker, scanner).run();
        }
    }
}
