# Student Grade Tracker (Java)

A clean, professional console-based Java application for managing student grades.

## Features

- Add, remove and look up students by ID
- Add and remove grades per subject (validated 0–100)
- Per-student **average**, **highest**, and **lowest** scores plus letter grade
- Full **summary report** across all students with class average, top & bottom student
- Layered design: `Student` / `Grade` (domain), `GradeTracker` (service), `ConsoleUI` (interface)

## Project Structure

```
java/
├── pom.xml
└── src/main/java/com/example/gradetracker/
    ├── Main.java          # Entry point
    ├── ConsoleUI.java     # Menu-driven console UI
    ├── GradeTracker.java  # Business logic / student collection
    ├── Student.java       # Student model + per-student stats
    └── Grade.java         # Immutable subject/score record
```

## Requirements

- Java 17+
- (Optional) Maven 3.8+

## Run with Maven

```bash
cd java
mvn -q compile exec:java -Dexec.mainClass=com.example.gradetracker.Main
```

## Run without Maven

```bash
cd java
javac -d out $(find src/main/java -name "*.java")
java -cp out com.example.gradetracker.Main
```

## Build a runnable JAR

```bash
cd java
mvn -q package
java -jar target/student-grade-tracker-1.0.0.jar
```

## Example Session

```
============================================
      STUDENT GRADE TRACKER  v1.0.0
============================================

-- Menu --
 1. Add student
 2. Add grade to student
 ...
Select an option: 1
Student ID: S001
Student name: Ada Lovelace
Added: S001 - Ada Lovelace
```
