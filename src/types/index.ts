// ─── Question Types ────────────────────────────────────────────────────────────

export type QuestionType = "text" | "select" | "multiselect" | "scale" | "date";

export type Condition = {
  if: string; // questionId
  equals: string;
};

export type Question = {
  id: string;
  formId: string;
  label: string;
  type: QuestionType;
  options: string[];
  conditions: Condition[];
  order: number;
  required: boolean;
};

// ─── Form Types ────────────────────────────────────────────────────────────────

export type Language = "en" | "ar";

export type IntakeForm = {
  id: string;
  userId: string;
  title: string;
  slug: string;
  language: Language;
  isActive: boolean;
  settings: Record<string, unknown>;
  createdAt: Date;
};

export type IntakeFormWithQuestions = IntakeForm & {
  questions: Question[];
};

// ─── Submission Types ──────────────────────────────────────────────────────────

export type SubmissionStatus = "pending" | "brief_ready";

export type Submission = {
  id: string;
  formId: string;
  clientName: string;
  clientEmail: string | null;
  status: SubmissionStatus;
  submittedAt: Date;
};

export type Answer = {
  id: string;
  submissionId: string;
  questionId: string;
  value: string;
};

export type SubmissionWithAnswers = Submission & {
  answers: (Answer & { question: Question })[];
};

// ─── Brief Types ───────────────────────────────────────────────────────────────

export type Brief = {
  id: string;
  submissionId: string;
  overview: string | null;
  scope: string[];
  deliverables: string[];
  timeline: string | null;
  risks: string[];
  isEdited: boolean;
  generatedAt: Date;
};

export type BriefJSON = {
  overview: string;
  scope: string[];
  deliverables: string[];
  timeline: string;
  risks: string[];
};

// ─── User Types ────────────────────────────────────────────────────────────────

export type Plan = "free" | "pro";

export type User = {
  id: string;
  name: string | null;
  email: string;
  image: string | null;
  plan: Plan;
  createdAt: Date;
};

// ─── Action Result Types ───────────────────────────────────────────────────────

export type ActionResult<T = void> =
  | { success: true; data: T }
  | { success: false; error: string };
