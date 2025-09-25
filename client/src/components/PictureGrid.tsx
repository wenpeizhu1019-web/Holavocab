import { Button } from "@/components/ui/button";
import { Check, X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { VocabularyWord } from "@/data/vocabulary";

export interface PictureOption extends VocabularyWord {
  isCorrect: boolean;
}

interface PictureGridProps {
  options: PictureOption[];
  selectedAnswer?: string;
  showResults?: boolean;
  onAnswerSelect: (answer: PictureOption) => void;
  className?: string;
}

export default function PictureGrid({ 
  options, 
  selectedAnswer, 
  showResults = false, 
  onAnswerSelect, 
  className 
}: PictureGridProps) {
  return (
    <div className={cn("grid grid-cols-2 gap-4 max-w-lg mx-auto", className)}>
      {options.map((option) => {
        const isSelected = selectedAnswer === option.id;
        const isCorrect = option.isCorrect;
        const isWrong = showResults && isSelected && !isCorrect;
        const shouldHighlight = showResults && isCorrect;

        return (
          <Button
            key={option.id}
            variant="outline"
            className={cn(
              "h-32 p-2 relative hover-elevate active-elevate-2 transition-all duration-200",
              isSelected && !showResults && "ring-2 ring-primary",
              shouldHighlight && "ring-2 ring-chart-4 bg-chart-4/10",
              isWrong && "ring-2 ring-destructive bg-destructive/10"
            )}
            onClick={() => onAnswerSelect(option)}
            disabled={showResults}
            data-testid={`picture-option-${option.id}`}
          >
            <img
              src={option.image}
              alt={option.translation}
              className="w-full h-full object-contain rounded-md"
            />
            
            {/* Result indicators */}
            {showResults && isCorrect && (
              <div className="absolute -top-2 -right-2 bg-chart-4 text-white rounded-full p-1">
                <Check className="h-4 w-4" />
              </div>
            )}
            
            {showResults && isWrong && (
              <div className="absolute -top-2 -right-2 bg-destructive text-white rounded-full p-1">
                <X className="h-4 w-4" />
              </div>
            )}
          </Button>
        );
      })}
    </div>
  );
}