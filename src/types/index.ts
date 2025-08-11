export interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation?: string;
  difficulty: 'oson' | 'orta' | 'qiyin';
  topic: string;
}

export interface Test {
  id: string;
  title: string;
  description: string;
  questions: Question[];
  timeLimit: number; // daqiqalarda
  difficulty: 'oson' | 'orta' | 'qiyin';
}

export interface Book {
  id: string;
  title: string;
  author: string;
  description: string;
  coverUrl: string;
  pdfUrl: string;
  category: string;
  uploadDate: string;
}

export interface Post {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  author: string;
  publishDate: string;
  category: string;
  imageUrl?: string;
}

export interface TestResult {
  testId: string;
  score: number;
  totalQuestions: number;
  timeSpent: number;
  answers: { questionId: string; selectedAnswer: number; isCorrect: boolean }[];
}