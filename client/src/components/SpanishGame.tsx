import { useEffect } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import ProgressBar from './ProgressBar';
import QuestionCounter from './QuestionCounter';
import VocabularyWord from './VocabularyWord';
import PictureGrid from './PictureGrid';
import FeedbackCard from './FeedbackCard';
import GameOverScreen from './GameOverScreen';
import { useGameState } from '@/hooks/useGameState';
import type { CEFRLevel } from '@/data/vocabulary';

const FEEDBACK_DELAY = 2000;

interface LevelUpNotificationProps {
  newLevel: CEFRLevel;
  onDismiss: () => void;
}

function LevelUpNotification({ newLevel, onDismiss }: LevelUpNotificationProps) {
  useEffect(() => {
    const timer = setTimeout(onDismiss, 3000);
    return () => clearTimeout(timer);
  }, [onDismiss]);

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 animate-in fade-in-0 duration-300">
      <Card className="max-w-sm mx-4 text-center bg-primary text-primary-foreground border-primary">
        <CardContent className="p-8 space-y-4">
          <div className="text-6xl">🎉</div>
          <h2 className="text-2xl font-bold">¡Nivel Superado!</h2>
          <p className="text-lg">You've advanced to level {newLevel}!</p>
          <Badge variant="secondary" className="text-lg px-4 py-2">
            {newLevel} Level
          </Badge>
        </CardContent>
      </Card>
    </div>
  );
}

export default function SpanishGame() {
  const {
    gameStats,
    currentQuestion,
    selectedAnswer,
    showResults,
    showFeedback,
    isGameComplete,
    questionsPerRound,
    generateNewQuestion,
    handleAnswerSelect,
    restartGame,
    proceedToNextQuestion,
    dismissLevelUp,
  } = useGameState();

  // Initialize first question
  useEffect(() => {
    generateNewQuestion();
  }, [generateNewQuestion]);

  // Auto-proceed to next question after feedback
  useEffect(() => {
    if (showFeedback) {
      const timer = setTimeout(() => {
        proceedToNextQuestion();
      }, FEEDBACK_DELAY);
      return () => clearTimeout(timer);
    }
  }, [showFeedback, proceedToNextQuestion]);

  // Level up notification
  if (gameStats.levelUpJustAchieved) {
    return (
      <LevelUpNotification
        newLevel={gameStats.currentLevel}
        onDismiss={dismissLevelUp}
      />
    );
  }

  // Game complete screen
  if (isGameComplete) {
    return (
      <div className="min-h-screen bg-background p-4 flex items-center justify-center">
        <GameOverScreen
          score={gameStats.totalScore}
          totalQuestions={questionsPerRound}
          onRestart={restartGame}
        />
      </div>
    );
  }

  // Loading state
  if (!currentQuestion) {
    return (
      <div className="min-h-screen bg-background p-4 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading question...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Level Display and Progress Bar */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Badge variant="outline" className="text-lg px-4 py-2">
              Level {gameStats.currentLevel}
            </Badge>
            <div className="text-sm text-muted-foreground">
              {gameStats.correctAnswersAtCurrentLevel}/{gameStats.questionsAtCurrentLevel} correct at this level
            </div>
          </div>
          
          <ProgressBar 
            currentQuestion={gameStats.totalQuestionsAnswered} 
            totalQuestions={questionsPerRound} 
          />
        </div>

        {/* Question Counter */}
        <QuestionCounter 
          currentQuestion={gameStats.totalQuestionsAnswered + 1} 
          totalQuestions={questionsPerRound} 
        />

        {/* Main Game Card */}
        <Card>
          <CardContent className="p-8 space-y-8">
            {/* Vocabulary Word */}
            <VocabularyWord 
              word={currentQuestion.word.word} 
              autoPlay={!showFeedback && !showResults}
            />

            {/* Picture Grid */}
            <PictureGrid
              options={currentQuestion.options}
              selectedAnswer={selectedAnswer}
              showResults={showResults}
              onAnswerSelect={handleAnswerSelect}
            />

            {/* Score Display */}
            <div className="text-center space-y-2">
              <p className="text-lg font-semibold text-muted-foreground">
                Total Score: <span className="text-primary" data-testid="current-score">{gameStats.totalScore}</span>
              </p>
              <p className="text-sm text-muted-foreground">
                Overall Accuracy: {gameStats.totalQuestionsAnswered > 0 ? Math.round((gameStats.totalCorrectAnswers / gameStats.totalQuestionsAnswered) * 100) : 0}%
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Feedback Card */}
        <FeedbackCard
          isCorrect={selectedAnswer ? currentQuestion.options.find(opt => opt.id === selectedAnswer)?.isCorrect || false : false}
          correctTranslation={currentQuestion.word.translation}
          isVisible={showFeedback}
        />
      </div>
    </div>
  );
}