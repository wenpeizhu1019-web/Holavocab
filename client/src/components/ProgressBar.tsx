import { cn } from "@/lib/utils";

interface ProgressBarProps {
  currentQuestion: number;
  totalQuestions: number;
  className?: string;
}

export default function ProgressBar({ currentQuestion, totalQuestions, className }: ProgressBarProps) {
  const progress = (currentQuestion / totalQuestions) * 100;

  return (
    <div className={cn("w-full", className)}>
      <div className="w-full bg-secondary rounded-full h-3 overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-chart-1 to-chart-2 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
          data-testid="progress-bar-fill"
        />
      </div>
    </div>
  );
}