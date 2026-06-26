export type Grade = {
  id: string;
  subject: string;
  score: number;
};

export type Student = {
  id: string;
  name: string;
  grades: Grade[];
};

export const MIN_SCORE = 0;
export const MAX_SCORE = 100;

export function average(grades: Grade[]): number {
  if (!grades.length) return 0;
  return grades.reduce((s, g) => s + g.score, 0) / grades.length;
}

export function highest(grades: Grade[]): number {
  return grades.length ? Math.max(...grades.map((g) => g.score)) : 0;
}

export function lowest(grades: Grade[]): number {
  return grades.length ? Math.min(...grades.map((g) => g.score)) : 0;
}

export function letterGrade(avg: number, hasGrades: boolean): string {
  if (!hasGrades) return "—";
  if (avg >= 90) return "A";
  if (avg >= 80) return "B";
  if (avg >= 70) return "C";
  if (avg >= 60) return "D";
  return "F";
}

export function classAverage(students: Student[]): number {
  let sum = 0;
  let count = 0;
  for (const s of students) {
    for (const g of s.grades) {
      sum += g.score;
      count++;
    }
  }
  return count ? sum / count : 0;
}

export function topStudent(students: Student[]): Student | null {
  const withGrades = students.filter((s) => s.grades.length > 0);
  if (!withGrades.length) return null;
  return withGrades.reduce((best, s) =>
    average(s.grades) > average(best.grades) ? s : best,
  );
}

export function bottomStudent(students: Student[]): Student | null {
  const withGrades = students.filter((s) => s.grades.length > 0);
  if (!withGrades.length) return null;
  return withGrades.reduce((worst, s) =>
    average(s.grades) < average(worst.grades) ? s : worst,
  );
}

export function fmt(n: number): string {
  return n.toFixed(2);
}
