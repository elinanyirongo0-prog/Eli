export type QuestionType = 'multiple-choice' | 'one-word';
export type QuizMode = 'practice' | 'challenge';

export interface Question {
  id: string;
  type: QuestionType;
  question: string;
  options?: string[]; // Only for multiple-choice
  correctAnswer: string;
  explanation: string;
  category: Category;
  difficulty?: LessonLevel;
}

export interface QuizState {
  mode: QuizMode;
  currentQuestionIndex: number;
  score: number;
  answers: Record<string, string>;
  isFinished: boolean;
  startTime: number | null;
  endTime: number | null;
  timeRemaining?: number; // For challenge mode
}

export type Category = 
  | 'Hardware' 
  | 'Software' 
  | 'Networking' 
  | 'Internet' 
  | 'Programming' 
  | 'General'
  | 'Microsoft Word'
  | 'Microsoft Excel'
  | 'Microsoft PowerPoint'
  | 'Microsoft Publisher'
  | 'Windows OS';

export type LessonLevel = 'Basic' | 'Intermediate' | 'Advanced';

export interface Assignment {
  id: string;
  question: string;
  type: 'text' | 'multiple-choice';
  options?: string[];
  correctAnswer?: string;
  dueDate: string;
}

export interface FurtherReadingLink {
  title: string;
  url: string;
}

export interface Lesson {
  id: string;
  title: string;
  category: Category;
  content: string;
  icon: string;
  level: LessonLevel;
  takeaways: string[];
  furtherReading: string; // Keep for backward compatibility or primary link
  furtherReadingLinks?: FurtherReadingLink[];
  assignments: Assignment[];
}

export type UserRole = 'student' | 'teacher';

export interface User {
  email: string;
  name: string;
  joinedAt: string;
  startedAt?: string; // Track when they first started the class
  role: UserRole;
}

export interface TeacherFeedback {
  remark: string;
  compliment: string;
  lecturer: string;
  updatedAt: string;
}

export interface AssignmentSubmission {
  answer: string;
  attachments?: { name: string; size: number; type: string; data?: string }[];
  submittedAt: string;
  isCorrect?: boolean;
  feedback?: string;
}

export interface Certificate {
  id: string;
  title: string;
  type: 'course-completion' | 'quiz-mastery';
  issuedAt: string;
  criteria: string;
}

export interface TypingLesson {
  id: string;
  title: string;
  level: LessonLevel;
  text: string;
  description: string;
}

export interface TypingStats {
  wpm: number;
  accuracy: number;
  errors: number;
  timeTaken: number;
  completedAt: string;
}

export interface ICTNotification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'message';
  sender: string;
  timestamp: string;
  read: boolean;
}

export interface UserProgress {
  user: User | null;
  completedLessons: string[]; // Array of lesson IDs
  completedAssignments: string[]; // DEPRECATED: use assignmentSubmissions instead
  assignmentSubmissions: Record<string, AssignmentSubmission>; // assignmentId -> submission
  quizAttempts: Record<string, {
    attempts: number;
    highScore: number;
    totalQuestions: number;
  }>; // Record of category -> stats
  gameHighScore: number;
  dailyMinutes: Record<string, number>; // Date string (YYYY-MM-DD) -> minutes spent
  teacherFeedback?: Record<string, TeacherFeedback>; // lessonId or general -> feedback
  certificates?: Certificate[];
  lastLessonId?: string;
  lastActive?: string;
  lastLessonCompletedAt?: string;
  typingMastery?: Record<string, TypingStats>; // lessonId -> best stats
}

export interface GameObject {
  id: string;
  text: string;
  category: 'Hardware' | 'Software' | 'Networking';
  x: number;
  y: number;
  speed: number;
}
