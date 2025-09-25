import { cn } from "@/lib/utils";

interface QuestionCounterProps {
  currentQuestion: number;
  totalQuestions: number;
  className?: string;
}

export default function QuestionCounter({ currentQuestion, totalQuestions, className }: QuestionCounterProps) {
  return (
    <p 
      className={cn("text-sm text-muted-foreground text-center", className)}
      data-testid="question-counter"
    >
      Question {currentQuestion} of {totalQuestions}
    </p>
  );
}