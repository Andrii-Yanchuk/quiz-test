const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export interface Quiz {
  id: number;
  title: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
  questions?: Question[];
  _count?: { questions: number };
}

export interface Question {
  id: number;
  quizId: number;
  questionText: string;
  questionType: 'boolean' | 'input' | 'checkbox';
  correctAnswer?: string;
  orderIndex: number;
  options: QuestionOption[];
}

export interface QuestionOption {
  id: number;
  questionId: number;
  optionText: string;
  isCorrect: boolean;
  orderIndex: number;
}

export const api = {
  // Quizzes
  async getQuizzes(): Promise<Quiz[]> {
    const res = await fetch(`${API_URL}/quizzes`);
    if (!res.ok) throw new Error('Failed to fetch quizzes');
    return res.json();
  },

  async getQuiz(id: number): Promise<Quiz> {
    const res = await fetch(`${API_URL}/quizzes/${id}`);
    if (!res.ok) throw new Error('Failed to fetch quiz');
    return res.json();
  },

  async createQuiz(data: { title: string; description?: string }): Promise<Quiz> {
    const res = await fetch(`${API_URL}/quizzes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to create quiz');
    return res.json();
  },

  async updateQuiz(id: number, data: { title: string; description?: string }): Promise<Quiz> {
    const res = await fetch(`${API_URL}/quizzes/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to update quiz');
    return res.json();
  },

  async deleteQuiz(id: number): Promise<void> {
    const res = await fetch(`${API_URL}/quizzes/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Failed to delete quiz');
  },

  // Questions
  async createQuestion(quizId: number, data: {
    questionText: string;
    questionType: string;
    correctAnswer?: string;
    options?: { optionText: string; isCorrect: boolean }[];
  }): Promise<Question> {
    const res = await fetch(`${API_URL}/quizzes/${quizId}/questions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to create question');
    return res.json();
  },

  async updateQuestion(id: number, data: {
    questionText: string;
    questionType: string;
    correctAnswer?: string;
    options?: { optionText: string; isCorrect: boolean }[];
  }): Promise<Question> {
    const res = await fetch(`${API_URL}/questions/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to update question');
    return res.json();
  },

  async deleteQuestion(id: number): Promise<void> {
    const res = await fetch(`${API_URL}/questions/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Failed to delete question');
  },
};
