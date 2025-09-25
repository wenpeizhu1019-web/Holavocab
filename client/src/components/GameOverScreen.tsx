import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trophy, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

interface GameOverScreenProps {
  score: number;
  totalQuestions: number;
  onRestart: () => void;
  className?: string;
}

export default function GameOverScreen({ 
  score, 
  totalQuestions, 
  onRestart, 
  className 
}: GameOverScreenProps) {
  const percentage = Math.round((score / (totalQuestions * 10)) * 100);
  const isExcellent = percentage >= 80;
  const isGood = percentage >= 60;

  const getMessage = () => {
    if (isExcellent) return "¡Excelente!";
    if (isGood) return "¡Bien hecho!";
    return "¡Sigue practicando!";
  };

  const getEncouragement = () => {
    if (isExcellent) return "You're a Spanish vocabulary star!";
    if (isGood) return "Great job! Keep learning!";
    return "Practice makes perfect!";
  };

  return (
    <Card className={cn("max-w-md mx-auto text-center", className)}>
      <CardContent className="p-8 space-y-6">
        <div className="space-y-2">
          <Trophy className={cn(
            "h-16 w-16 mx-auto",
            isExcellent && "text-chart-3",
            isGood && "text-chart-1", 
            !isGood && "text-muted-foreground"
          )} />
          <h2 className="text-3xl font-bold text-foreground">¡Juego Terminado!</h2>
          <p className="text-lg text-muted-foreground">Game Over!</p>
        </div>

        <div className="space-y-4">
          <div className="p-4 bg-primary/10 rounded-lg">
            <p className="text-sm text-muted-foreground mb-1">Your Score</p>
            <p className="text-4xl font-bold text-primary" data-testid="final-score">
              {score} / {totalQuestions * 10}
            </p>
            <p className="text-lg text-muted-foreground">
              {percentage}% correct
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-xl font-bold text-primary">{getMessage()}</h3>
            <p className="text-muted-foreground">{getEncouragement()}</p>
          </div>
        </div>

        <Button
          onClick={onRestart}
          size="lg"
          className="w-full hover-elevate active-elevate-2"
          data-testid="button-play-again"
        >
          <RotateCcw className="h-5 w-5 mr-2" />
          Play Again
        </Button>
      </CardContent>
    </Card>
  );
}