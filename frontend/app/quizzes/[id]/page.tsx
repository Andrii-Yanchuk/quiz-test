"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Plus, Pencil, Trash2, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { api, Quiz, Question } from "@/lib/api";
import { QuestionForm } from "@/components/question-form";
import { QuestionCard } from "@/components/question-card";

export default function QuizDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const [isMounted, setIsMounted] = useState(false);
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editingTitle, setEditingTitle] = useState(false);
  const [title, setTitle] = useState("");
  const [showAddQuestion, setShowAddQuestion] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState<Question | null>(null);

  useEffect(() => {
    setIsMounted(true);
    if (id) {
      loadQuiz();
    }
  }, [id]);

  const loadQuiz = async () => {
    try {
      setLoading(true);
      const data = await api.getQuiz(parseInt(id));
      setQuiz(data);
      setTitle(data.title);
    } catch {
      setError("Failed to load quiz");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateTitle = async () => {
    if (!quiz || !title.trim()) return;
    try {
      await api.updateQuiz(quiz.id, {
        title: title.trim(),
        description: quiz.description,
      });
      setQuiz({ ...quiz, title: title.trim() });
      setEditingTitle(false);
    } catch {
      setError("Failed to update title");
    }
  };

  const handleAddQuestion = async (data: {
    questionText: string;
    questionType: string;
    correctAnswer?: string;
    options?: { optionText: string; isCorrect: boolean }[];
  }) => {
    if (!quiz) return;
    try {
      const newQuestion = await api.createQuestion(quiz.id, data);
      setQuiz({ ...quiz, questions: [...(quiz.questions || []), newQuestion] });
      setShowAddQuestion(false);
    } catch {
      setError("Failed to add question");
    }
  };

  const handleUpdateQuestion = async (data: {
    questionText: string;
    questionType: string;
    correctAnswer?: string;
    options?: { optionText: string; isCorrect: boolean }[];
  }) => {
    if (!quiz || !editingQuestion) return;
    try {
      const updatedQuestion = await api.updateQuestion(
        editingQuestion.id,
        data,
      );
      setQuiz({
        ...quiz,
        questions: (quiz.questions || []).map((q) =>
          q.id === editingQuestion.id ? updatedQuestion : q,
        ),
      });
      setEditingQuestion(null);
    } catch {
      setError("Failed to update question");
    }
  };

  const handleDeleteQuestion = async (questionId: number) => {
    if (!quiz || !confirm("Are you sure you want to delete this question?"))
      return;
    try {
      await api.deleteQuestion(questionId);
      setQuiz({
        ...quiz,
        questions: (quiz.questions || []).filter((q) => q.id !== questionId),
      });
    } catch {
      setError("Failed to delete question");
    }
  };

  if (!isMounted || loading) {
    return (
      <main className="container mx-auto py-8 px-4">
        <div className="text-center text-muted-foreground">Loading quiz...</div>
      </main>
    );
  }

  if (!quiz) {
    return (
      <main className="container mx-auto py-8 px-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Quiz not found</h1>
          <Button asChild>
            <Link href="/quizzes">Back to Quizzes</Link>
          </Button>
        </div>
      </main>
    );
  }

  return (
    <main className="container mx-auto py-8 px-4 max-w-3xl">
      <Button variant="ghost" asChild className="mb-6">
        <Link href="/quizzes">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Quizzes
        </Link>
      </Button>

      {error && (
        <div className="bg-destructive/10 text-destructive p-4 rounded-md mb-6">
          {error}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setError(null)}
            className="ml-2"
          >
            Dismiss
          </Button>
        </div>
      )}

      <Card className="mb-6">
        <CardHeader>
          {editingTitle ? (
            <div className="flex items-center gap-2">
              <Input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="text-xl font-semibold"
              />
              <Button size="icon" onClick={handleUpdateTitle}>
                <Check className="h-4 w-4" />
              </Button>
              <Button
                size="icon"
                variant="outline"
                onClick={() => {
                  setEditingTitle(false);
                  setTitle(quiz.title);
                }}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <CardTitle className="text-2xl grow">{quiz.title}</CardTitle>
              <Button
                size="icon"
                variant="ghost"
                onClick={() => setEditingTitle(true)}
              >
                <Pencil className="h-4 w-4" />
              </Button>
            </div>
          )}
          {quiz.description && (
            <p className="text-muted-foreground mt-2">{quiz.description}</p>
          )}
        </CardHeader>
      </Card>

      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">
          Questions ({quiz.questions?.length || 0})
        </h2>
        {!showAddQuestion && !editingQuestion && (
          <Button onClick={() => setShowAddQuestion(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Add Question
          </Button>
        )}
      </div>

      {showAddQuestion && (
        <Card className="mb-4">
          <CardHeader>
            <CardTitle>Add New Question</CardTitle>
          </CardHeader>
          <CardContent>
            <QuestionForm
              onSubmit={handleAddQuestion}
              onCancel={() => setShowAddQuestion(false)}
            />
          </CardContent>
        </Card>
      )}

      {editingQuestion && (
        <Card className="mb-4">
          <CardHeader>
            <CardTitle>Edit Question</CardTitle>
          </CardHeader>
          <CardContent>
            <QuestionForm
              question={editingQuestion}
              onSubmit={handleUpdateQuestion}
              onCancel={() => setEditingQuestion(null)}
            />
          </CardContent>
        </Card>
      )}

      <div className="space-y-4">
        {quiz.questions?.map((question, index) => (
          <QuestionCard
            key={question.id}
            question={question}
            index={index}
            onEdit={() => setEditingQuestion(question)}
            onDelete={() => handleDeleteQuestion(question.id)}
            disabled={!!editingQuestion || showAddQuestion}
          />
        ))}
      </div>

      {quiz.questions?.length === 0 && !showAddQuestion && (
        <Card className="text-center py-12">
          <CardContent>
            <p className="text-muted-foreground mb-4">
              No questions yet. Add your first question!
            </p>
            <Button onClick={() => setShowAddQuestion(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Add Question
            </Button>
          </CardContent>
        </Card>
      )}
    </main>
  );
}
