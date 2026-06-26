import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  GraduationCap,
  Plus,
  Trash2,
  UserPlus,
  BookOpen,
  TrendingUp,
  TrendingDown,
  Sigma,
  Award,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { toast, Toaster } from "sonner";
import {
  average,
  bottomStudent,
  classAverage,
  fmt,
  highest,
  letterGrade,
  lowest,
  topStudent,
  type Student,
  MAX_SCORE,
  MIN_SCORE,
} from "@/lib/grade-tracker";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Student Grade Tracker" },
      {
        name: "description",
        content:
          "Record student grades and instantly see per-student averages, highs, lows, letter grades, and a full class summary.",
      },
      { property: "og:title", content: "Student Grade Tracker" },
      {
        property: "og:description",
        content:
          "Record student grades and instantly see per-student averages, highs, lows, letter grades, and a full class summary.",
      },
    ],
  }),
  component: GradeTrackerPage,
});

const SEED: Student[] = [
  {
    id: "S001",
    name: "Ada Lovelace",
    grades: [
      { id: "g1", subject: "Mathematics", score: 96 },
      { id: "g2", subject: "Computer Science", score: 99 },
      { id: "g3", subject: "Literature", score: 84 },
    ],
  },
  {
    id: "S002",
    name: "Alan Turing",
    grades: [
      { id: "g4", subject: "Mathematics", score: 92 },
      { id: "g5", subject: "Computer Science", score: 95 },
      { id: "g6", subject: "Philosophy", score: 78 },
    ],
  },
  {
    id: "S003",
    name: "Marie Curie",
    grades: [
      { id: "g7", subject: "Physics", score: 98 },
      { id: "g8", subject: "Chemistry", score: 97 },
    ],
  },
];

function uid() {
  return Math.random().toString(36).slice(2, 10);
}

function letterTone(letter: string) {
  switch (letter) {
    case "A":
      return "bg-[color:var(--color-success)]/15 text-[color:var(--color-success)] border-[color:var(--color-success)]/30";
    case "B":
      return "bg-[color:var(--color-accent)]/15 text-[color:var(--color-accent)] border-[color:var(--color-accent)]/30";
    case "C":
      return "bg-[color:var(--color-warning)]/20 text-[color:var(--color-warning-foreground)] border-[color:var(--color-warning)]/40";
    case "D":
      return "bg-[color:var(--color-warning)]/25 text-[color:var(--color-warning-foreground)] border-[color:var(--color-warning)]/50";
    case "F":
      return "bg-[color:var(--color-destructive)]/15 text-[color:var(--color-destructive)] border-[color:var(--color-destructive)]/30";
    default:
      return "bg-muted text-muted-foreground border-border";
  }
}

function GradeTrackerPage() {
  const [students, setStudents] = useState<Student[]>(SEED);
  const [selectedId, setSelectedId] = useState<string | null>(SEED[0]?.id ?? null);

  const [studentId, setStudentId] = useState("");
  const [studentName, setStudentName] = useState("");

  const [gradeStudent, setGradeStudent] = useState<string | undefined>(SEED[0]?.id);
  const [subject, setSubject] = useState("");
  const [score, setScore] = useState("");

  const selected = students.find((s) => s.id === selectedId) ?? null;

  const stats = useMemo(
    () => ({
      cAvg: classAverage(students),
      top: topStudent(students),
      bot: bottomStudent(students),
      totalGrades: students.reduce((n, s) => n + s.grades.length, 0),
    }),
    [students],
  );

  function handleAddStudent(e: React.FormEvent) {
    e.preventDefault();
    const id = studentId.trim();
    const name = studentName.trim();
    if (!id || !name) {
      toast.error("Please enter both an ID and a name.");
      return;
    }
    if (students.some((s) => s.id.toLowerCase() === id.toLowerCase())) {
      toast.error(`A student with ID "${id}" already exists.`);
      return;
    }
    const next: Student = { id, name, grades: [] };
    setStudents((prev) => [...prev, next]);
    setSelectedId(id);
    setGradeStudent(id);
    setStudentId("");
    setStudentName("");
    toast.success(`Added ${name}.`);
  }

  function handleAddGrade(e: React.FormEvent) {
    e.preventDefault();
    if (!gradeStudent) {
      toast.error("Pick a student first.");
      return;
    }
    const subj = subject.trim();
    const n = Number(score);
    if (!subj) {
      toast.error("Enter a subject.");
      return;
    }
    if (!Number.isFinite(n) || n < MIN_SCORE || n > MAX_SCORE) {
      toast.error(`Score must be a number between ${MIN_SCORE} and ${MAX_SCORE}.`);
      return;
    }
    setStudents((prev) =>
      prev.map((s) =>
        s.id === gradeStudent
          ? { ...s, grades: [...s.grades, { id: uid(), subject: subj, score: n }] }
          : s,
      ),
    );
    setSubject("");
    setScore("");
    toast.success("Grade recorded.");
  }

  function removeStudent(id: string) {
    setStudents((prev) => prev.filter((s) => s.id !== id));
    if (selectedId === id) setSelectedId(null);
    if (gradeStudent === id) setGradeStudent(undefined);
    toast.success("Student removed.");
  }

  function removeGrade(studentId: string, gradeId: string) {
    setStudents((prev) =>
      prev.map((s) =>
        s.id === studentId
          ? { ...s, grades: s.grades.filter((g) => g.id !== gradeId) }
          : s,
      ),
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Toaster position="top-right" richColors />

      {/* Header */}
      <header className="border-b border-border bg-card/60 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-xl font-semibold leading-tight">
                Student Grade Tracker
              </h1>
              <p className="text-xs text-muted-foreground">
                Record grades · compute averages · view class summary
              </p>
            </div>
          </div>
          <Badge variant="outline" className="hidden sm:inline-flex">
            {students.length} {students.length === 1 ? "student" : "students"}
          </Badge>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-8 px-6 py-8">
        {/* Stat row */}
        <section className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <StatCard
            icon={<Sigma className="h-4 w-4" />}
            label="Class average"
            value={stats.totalGrades ? fmt(stats.cAvg) : "—"}
            hint={`${stats.totalGrades} grade${stats.totalGrades === 1 ? "" : "s"}`}
          />
          <StatCard
            icon={<Award className="h-4 w-4" />}
            label="Top student"
            value={stats.top ? stats.top.name : "—"}
            hint={stats.top ? `${fmt(average(stats.top.grades))} avg` : "no grades yet"}
          />
          <StatCard
            icon={<TrendingDown className="h-4 w-4" />}
            label="Needs support"
            value={stats.bot ? stats.bot.name : "—"}
            hint={stats.bot ? `${fmt(average(stats.bot.grades))} avg` : "no grades yet"}
          />
          <StatCard
            icon={<BookOpen className="h-4 w-4" />}
            label="Students"
            value={String(students.length)}
            hint="enrolled"
          />
        </section>

        {/* Forms */}
        <section className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <UserPlus className="h-4 w-4 text-accent" />
                Add a student
              </CardTitle>
              <CardDescription>
                Use a unique ID — e.g. <code>S004</code>.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form
                onSubmit={handleAddStudent}
                className="grid gap-4 sm:grid-cols-[1fr_2fr_auto]"
              >
                <div className="grid gap-1.5">
                  <Label htmlFor="sid">ID</Label>
                  <Input
                    id="sid"
                    placeholder="S004"
                    value={studentId}
                    onChange={(e) => setStudentId(e.target.value)}
                  />
                </div>
                <div className="grid gap-1.5">
                  <Label htmlFor="sname">Name</Label>
                  <Input
                    id="sname"
                    placeholder="Grace Hopper"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                  />
                </div>
                <div className="flex items-end">
                  <Button type="submit" className="w-full sm:w-auto">
                    <Plus className="h-4 w-4" /> Add
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <BookOpen className="h-4 w-4 text-accent" />
                Record a grade
              </CardTitle>
              <CardDescription>Score must be between 0 and 100.</CardDescription>
            </CardHeader>
            <CardContent>
              <form
                onSubmit={handleAddGrade}
                className="grid gap-4 sm:grid-cols-[1.2fr_1.2fr_0.8fr_auto]"
              >
                <div className="grid gap-1.5">
                  <Label>Student</Label>
                  <Select
                    value={gradeStudent}
                    onValueChange={(v) => setGradeStudent(v)}
                    disabled={students.length === 0}
                  >
                    <SelectTrigger>
                      <SelectValue
                        placeholder={
                          students.length ? "Select a student" : "Add a student first"
                        }
                      />
                    </SelectTrigger>
                    <SelectContent>
                      {students.map((s) => (
                        <SelectItem key={s.id} value={s.id}>
                          {s.id} · {s.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-1.5">
                  <Label htmlFor="subj">Subject</Label>
                  <Input
                    id="subj"
                    placeholder="Mathematics"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                  />
                </div>
                <div className="grid gap-1.5">
                  <Label htmlFor="score">Score</Label>
                  <Input
                    id="score"
                    type="number"
                    inputMode="decimal"
                    min={0}
                    max={100}
                    step="0.01"
                    placeholder="0–100"
                    value={score}
                    onChange={(e) => setScore(e.target.value)}
                  />
                </div>
                <div className="flex items-end">
                  <Button type="submit" className="w-full sm:w-auto">
                    <Plus className="h-4 w-4" /> Record
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </section>

        {/* Summary report */}
        <section>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Summary report</CardTitle>
              <CardDescription>
                Per-student counts, averages, highs, lows, and letter grades.
              </CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>ID</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead className="text-right">Count</TableHead>
                      <TableHead className="text-right">Average</TableHead>
                      <TableHead className="text-right">Highest</TableHead>
                      <TableHead className="text-right">Lowest</TableHead>
                      <TableHead>Grade</TableHead>
                      <TableHead className="w-0" />
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {students.length === 0 && (
                      <TableRow>
                        <TableCell
                          colSpan={8}
                          className="py-10 text-center text-sm text-muted-foreground"
                        >
                          No students yet. Add one above to get started.
                        </TableCell>
                      </TableRow>
                    )}
                    {students.map((s) => {
                      const avg = average(s.grades);
                      const letter = letterGrade(avg, s.grades.length > 0);
                      const isSelected = selectedId === s.id;
                      return (
                        <TableRow
                          key={s.id}
                          data-state={isSelected ? "selected" : undefined}
                          className="cursor-pointer"
                          onClick={() => setSelectedId(s.id)}
                        >
                          <TableCell className="font-mono text-xs text-muted-foreground">
                            {s.id}
                          </TableCell>
                          <TableCell className="font-medium">{s.name}</TableCell>
                          <TableCell className="text-right tabular-nums">
                            {s.grades.length}
                          </TableCell>
                          <TableCell className="text-right tabular-nums">
                            {s.grades.length ? fmt(avg) : "—"}
                          </TableCell>
                          <TableCell className="text-right tabular-nums">
                            {s.grades.length ? fmt(highest(s.grades)) : "—"}
                          </TableCell>
                          <TableCell className="text-right tabular-nums">
                            {s.grades.length ? fmt(lowest(s.grades)) : "—"}
                          </TableCell>
                          <TableCell>
                            <span
                              className={`inline-flex h-6 min-w-6 items-center justify-center rounded-md border px-2 text-xs font-semibold ${letterTone(letter)}`}
                            >
                              {letter}
                            </span>
                          </TableCell>
                          <TableCell className="text-right">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={(e) => {
                                e.stopPropagation();
                                removeStudent(s.id);
                              }}
                              aria-label={`Remove ${s.name}`}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Student detail */}
        {selected && (
          <section>
            <Card>
              <CardHeader>
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <CardTitle className="text-base">
                      {selected.name}{" "}
                      <span className="font-mono text-xs font-normal text-muted-foreground">
                        ({selected.id})
                      </span>
                    </CardTitle>
                    <CardDescription>Individual grade breakdown.</CardDescription>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Pill icon={<Sigma className="h-3.5 w-3.5" />} label="Avg">
                      {selected.grades.length ? fmt(average(selected.grades)) : "—"}
                    </Pill>
                    <Pill icon={<TrendingUp className="h-3.5 w-3.5" />} label="High">
                      {selected.grades.length ? fmt(highest(selected.grades)) : "—"}
                    </Pill>
                    <Pill icon={<TrendingDown className="h-3.5 w-3.5" />} label="Low">
                      {selected.grades.length ? fmt(lowest(selected.grades)) : "—"}
                    </Pill>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {selected.grades.length === 0 ? (
                  <p className="rounded-md border border-dashed border-border bg-muted/40 px-4 py-6 text-center text-sm text-muted-foreground">
                    No grades recorded for {selected.name} yet.
                  </p>
                ) : (
                  <ul className="divide-y divide-border rounded-md border border-border">
                    {selected.grades.map((g) => (
                      <li
                        key={g.id}
                        className="flex items-center justify-between gap-3 px-4 py-2.5"
                      >
                        <span className="text-sm font-medium">{g.subject}</span>
                        <div className="flex items-center gap-3">
                          <span className="tabular-nums text-sm">{fmt(g.score)}</span>
                          <Button
                            size="icon"
                            variant="ghost"
                            onClick={() => removeGrade(selected.id, g.id)}
                            aria-label={`Remove ${g.subject}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </CardContent>
            </Card>
          </section>
        )}
      </main>

      <footer className="border-t border-border py-6 text-center text-xs text-muted-foreground">
        Built as a clean, modern take on the Student Grade Tracker assignment.
      </footer>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  hint,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  hint?: string;
}) {
  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-center gap-2 text-xs uppercase tracking-wide text-muted-foreground">
          <span className="text-accent">{icon}</span>
          {label}
        </div>
        <div className="mt-2 truncate font-display text-2xl">{value}</div>
        {hint && <div className="text-xs text-muted-foreground">{hint}</div>}
      </CardContent>
    </Card>
  );
}

function Pill({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary px-2.5 py-1 text-xs">
      <span className="text-accent">{icon}</span>
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium tabular-nums">{children}</span>
    </span>
  );
}
