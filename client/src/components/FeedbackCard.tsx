import { Card } from "@/components/ui/card";
import { Check, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface FeedbackCardProps {
  isCorrect: boolean;
  correctTranslation: string;
  isVisible: boolean;
  className?: string;
}

export default function FeedbackCard({ 
  isCorrect, 
  correctTranslation, 
  isVisible, 
  className 
}: FeedbackCardProps) {
  if (!isVisible) return null;

  return (
    <Card 
      className={cn(
        "p-6 text-center border-2 transition-all duration-300 animate-in slide-in-from-bottom-4",
        isCorrect 
          ? "bg-chart-4/10 border-chart-4 text-chart-4" 
          : "bg-destructive/10 border-destructive text-destructive",
        className
      )}
      data-testid="feedback-card"
    >
      <div className="flex items-center justify-center gap-3 mb-2">
        {isCorrect ? (
          <Check className="h-6 w-6" />
        ) : (
          <X className="h-6 w-6" />
        )}
        <h3 className="text-xl font-bold">
          {isCorrect ? "¡Correcto!" : "Incorrecto"}
        </h3>
      </div>
      
      <p className="text-lg">
        {isCorrect 
          ? `Great! It means "${correctTranslation}"`
          : `The correct answer is "${correctTranslation}"`
        }
      </p>
    </Card>
  );
}