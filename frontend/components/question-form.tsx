"use client"

import React from "react"

import { useState } from "react"
import { Plus, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Question } from "@/lib/api"

interface QuestionFormProps {
  question?: Question
  onSubmit: (data: {
    questionText: string
    questionType: string
    correctAnswer?: string
    options?: { optionText: string; isCorrect: boolean }[]
  }) => void
  onCancel: () => void
}

export function QuestionForm({ question, onSubmit, onCancel }: QuestionFormProps) {
  const [questionText, setQuestionText] = useState(question?.questionText || "")
  const [questionType, setQuestionType] = useState(question?.questionType || "checkbox")
  const [correctAnswer, setCorrectAnswer] = useState(question?.correctAnswer || "")
  const [options, setOptions] = useState<{ optionText: string; isCorrect: boolean }[]>(
    question?.options?.map(o => ({ optionText: o.optionText, isCorrect: o.isCorrect })) || [
      { optionText: "", isCorrect: false },
      { optionText: "", isCorrect: false },
    ]
  )
  const [booleanAnswer, setBooleanAnswer] = useState(
    question?.options?.find(o => o.isCorrect)?.optionText === "True"
  )
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!questionText.trim()) return

    setLoading(true)
    try {
      let finalOptions: { optionText: string; isCorrect: boolean }[] | undefined

      if (questionType === "boolean") {
        finalOptions = [
          { optionText: "True", isCorrect: booleanAnswer },
          { optionText: "False", isCorrect: !booleanAnswer },
        ]
      } else if (questionType === "checkbox") {
        finalOptions = options.filter(o => o.optionText.trim())
      }

      await onSubmit({
        questionText: questionText.trim(),
        questionType,
        correctAnswer: questionType === "input" ? correctAnswer.trim() : undefined,
        options: finalOptions,
      })
    } finally {
      setLoading(false)
    }
  }

  const addOption = () => {
    setOptions([...options, { optionText: "", isCorrect: false }])
  }

  const removeOption = (index: number) => {
    if (options.length <= 2) return
    setOptions(options.filter((_, i) => i !== index))
  }

  const updateOption = (index: number, field: "optionText" | "isCorrect", value: string | boolean) => {
    setOptions(options.map((opt, i) =>
      i === index ? { ...opt, [field]: value } : opt
    ))
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="questionText">Question</Label>
        <Textarea
          id="questionText"
          placeholder="Enter your question"
          value={questionText}
          onChange={(e) => setQuestionText(e.target.value)}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="questionType">Question Type</Label>
        <Select value={questionType} onValueChange={setQuestionType}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="checkbox">Multiple Choice</SelectItem>
            <SelectItem value="boolean">True/False</SelectItem>
            <SelectItem value="input">Short Answer</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {questionType === "checkbox" && (
        <div className="space-y-3">
          <Label>Answer Options</Label>
          {options.map((option, index) => (
            <div key={index} className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={option.isCorrect}
                onChange={(e) => updateOption(index, "isCorrect", e.target.checked)}
                className="h-4 w-4"
              />
              <Input
                placeholder={`Option ${index + 1}`}
                value={option.optionText}
                onChange={(e) => updateOption(index, "optionText", e.target.value)}
                className="flex-grow"
              />
              {options.length > 2 && (
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => removeOption(index)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              )}
            </div>
          ))}
          <Button type="button" variant="outline" size="sm" onClick={addOption}>
            <Plus className="mr-2 h-4 w-4" />
            Add Option
          </Button>
          <p className="text-xs text-muted-foreground">Check the correct answer(s)</p>
        </div>
      )}

      {questionType === "boolean" && (
        <div className="space-y-3">
          <Label>Correct Answer</Label>
          <div className="flex gap-4">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                checked={booleanAnswer}
                onChange={() => setBooleanAnswer(true)}
                className="h-4 w-4"
              />
              True
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                checked={!booleanAnswer}
                onChange={() => setBooleanAnswer(false)}
                className="h-4 w-4"
              />
              False
            </label>
          </div>
        </div>
      )}

      {questionType === "input" && (
        <div className="space-y-2">
          <Label htmlFor="correctAnswer">Correct Answer (optional)</Label>
          <Input
            id="correctAnswer"
            placeholder="Enter the correct answer"
            value={correctAnswer}
            onChange={(e) => setCorrectAnswer(e.target.value)}
          />
        </div>
      )}

      <div className="flex gap-2 pt-4">
        <Button type="submit" disabled={loading}>
          {loading ? "Saving..." : question ? "Update Question" : "Add Question"}
        </Button>
        <Button type="button" variant="outline" onClick={onCancel} disabled={loading}>
          Cancel
        </Button>
      </div>
    </form>
  )
}
