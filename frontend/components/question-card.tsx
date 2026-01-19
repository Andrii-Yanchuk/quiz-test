"use client";

import {
  Pencil,
  Trash2,
  Check,
  Circle,
  Square,
  CheckSquare,
  Type,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Question } from "@/lib/api";

interface QuestionCardProps {
  question: Question;
  index: number;
  onEdit: () => void;
  onDelete: () => void;
  disabled?: boolean;
}

export function QuestionCard({
  question,
  index,
  onEdit,
  onDelete,
  disabled,
}: QuestionCardProps) {
  const getTypeIcon = () => {
    switch (question.questionType) {
      case "checkbox":
        return <CheckSquare className="h-4 w-4" />;
      case "boolean":
        return <Circle className="h-4 w-4" />;
      case "input":
        return <Type className="h-4 w-4" />;
      default:
        return null;
    }
  };

  const getTypeLabel = () => {
    switch (question.questionType) {
      case "checkbox":
        return "Multiple Choice";
      case "boolean":
        return "True/False";
      case "input":
        return "Short Answer";
      default:
        return question.questionType;
    }
  };

  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between">
          <div className="grow">
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
              {getTypeIcon()}
              <span>{getTypeLabel()}</span>
            </div>
            <p className="font-medium">
              {index + 1}. {question.questionText}
            </p>
          </div>
          <div className="flex gap-1 ml-4">
            <Button
              size="icon"
              variant="ghost"
              onClick={onEdit}
              disabled={disabled}
            >
              <Pencil className="h-4 w-4" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              onClick={onDelete}
              disabled={disabled}
            >
              <Trash2 className="h-4 w-4 text-destructive" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {question.questionType === "checkbox" && question.options && (
          <div className="space-y-1">
            {question.options.map((option) => (
              <div key={option.id} className="flex items-center gap-2 text-sm">
                {option.isCorrect ? (
                  <Check className="h-4 w-4 text-green-600" />
                ) : (
                  <Square className="h-4 w-4 text-muted-foreground" />
                )}
                <span
                  className={
                    option.isCorrect ? "font-medium text-green-700" : ""
                  }
                >
                  {option.optionText}
                </span>
              </div>
            ))}
          </div>
        )}
        {question.questionType === "boolean" && question.options && (
          <div className="space-y-1">
            {question.options.map((option) => (
              <div key={option.id} className="flex items-center gap-2 text-sm">
                {option.isCorrect ? (
                  <Check className="h-4 w-4 text-green-600" />
                ) : (
                  <Circle className="h-4 w-4 text-muted-foreground" />
                )}
                <span
                  className={
                    option.isCorrect ? "font-medium text-green-700" : ""
                  }
                >
                  {option.optionText}
                </span>
              </div>
            ))}
          </div>
        )}
        {question.questionType === "input" && question.correctAnswer && (
          <div className="text-sm">
            <span className="text-muted-foreground">Answer: </span>
            <span className="font-medium text-green-700">
              {question.correctAnswer}
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
