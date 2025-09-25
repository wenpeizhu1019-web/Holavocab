import { useState, useCallback, useEffect } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import ProgressBar from './ProgressBar';
import QuestionCounter from './QuestionCounter';
import VocabularyWord from './VocabularyWord';
import PictureGrid, { type PictureOption } from './PictureGrid';
import FeedbackCard from './FeedbackCard';
import GameOverScreen from './GameOverScreen';
import { vocabularyWords, getRandomWrongAnswers, shuffleArray } from '@/data/vocabulary';
import type { VocabularyWord as VocabWord } from '@/data/vocabulary';

const TOTAL_QUESTIONS = 5;
const FEEDBACK_DELAY = 2000;

interface GameState {
  currentQuestionIndex: number;
  score: number;
  selectedAnswer: string | undefined;
  showFeedback: boolean;
  showResults: boolean;
  isGameOver: boolean;
  currentQuestion: VocabWord | null;
  options: PictureOption[];
}

export default function SpanishGame() {
  const [gameState, setGameState] = useState<GameState>(() => ({
    currentQuestionIndex: 0,
    score: 0,
    selectedAnswer: undefined,
    showFeedback: false,
    showResults: false,
    isGameOver: false,
    currentQuestion: null,
    options: [],
  }));

  // Initialize or generate new question
  const generateQuestion = useCallback((questionIndex: number) => {
    if (questionIndex >= TOTAL_QUESTIONS) {
      setGameState(prev => ({ ...prev, isGameOver: true }));
      return;
    }

    // Select a random question
    const randomWord = vocabularyWords[Math.floor(Math.random() * vocabularyWords.length)];
    
    // Get wrong answers
    const wrongAnswers = getRandomWrongAnswers(randomWord, 3);
    
    // Create options with correct and wrong answers
    const options: PictureOption[] = [
      { ...randomWord, isCorrect: true },
      ...wrongAnswers.map(word => ({ ...word, isCorrect: false }))
    ];
    
    // Shuffle options
    const shuffledOptions = shuffleArray(options);

    setGameState(prev => ({
      ...prev,
      currentQuestion: randomWord,
      options: shuffledOptions,
      selectedAnswer: undefined,
      showFeedback: false,
      showResults: false,
    }));
  }, []);

  // Initialize first question
  useEffect(() => {
    generateQuestion(0);
  }, [generateQuestion]);

  const handleAnswerSelect = useCallback((answer: PictureOption) => {
    if (gameState.showResults || gameState.showFeedback) return;

    setGameState(prev => ({
      ...prev,
      selectedAnswer: answer.id,
      showResults: true,
    }));

    // Show feedback after short delay
    setTimeout(() => {
      const isCorrect = answer.isCorrect;
      const newScore = isCorrect ? gameState.score + 10 : gameState.score;

      setGameState(prev => ({
        ...prev,
        showFeedback: true,
        score: newScore,
      }));

      // Move to next question after feedback delay
      setTimeout(() => {
        const nextQuestionIndex = gameState.currentQuestionIndex + 1;
        
        setGameState(prev => ({
          ...prev,
          currentQuestionIndex: nextQuestionIndex,
        }));

        generateQuestion(nextQuestionIndex);
      }, FEEDBACK_DELAY);

      console.log(
        `Question ${gameState.currentQuestionIndex + 1}: ${answer.word} - ${isCorrect ? 'CORRECT' : 'INCORRECT'} (Score: ${newScore})`
      );
    }, 300);
  }, [gameState.showResults, gameState.showFeedback, gameState.score, gameState.currentQuestionIndex, generateQuestion]);

  const restartGame = useCallback(() => {
    setGameState({
      currentQuestionIndex: 0,
      score: 0,
      selectedAnswer: undefined,
      showFeedback: false,
      showResults: false,
      isGameOver: false,
      currentQuestion: null,
      options: [],
    });
    generateQuestion(0);
  }, [generateQuestion]);

  // Game over screen
  if (gameState.isGameOver) {
    return (
      <div className="min-h-screen bg-background p-4 flex items-center justify-center">
        <GameOverScreen
          score={gameState.score}
          totalQuestions={TOTAL_QUESTIONS}
          onRestart={restartGame}
        />
      </div>
    );
  }

  // Loading state
  if (!gameState.currentQuestion) {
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
        {/* Progress Bar */}
        <ProgressBar 
          currentQuestion={gameState.currentQuestionIndex} 
          totalQuestions={TOTAL_QUESTIONS} 
        />

        {/* Question Counter */}
        <QuestionCounter 
          currentQuestion={gameState.currentQuestionIndex + 1} 
          totalQuestions={TOTAL_QUESTIONS} 
        />

        {/* Main Game Card */}
        <Card>
          <CardContent className="p-8 space-y-8">
            {/* Vocabulary Word */}
            <VocabularyWord 
              word={gameState.currentQuestion.word} 
              autoPlay={!gameState.showFeedback && !gameState.showResults}
            />

            {/* Picture Grid */}
            <PictureGrid
              options={gameState.options}
              selectedAnswer={gameState.selectedAnswer}
              showResults={gameState.showResults}
              onAnswerSelect={handleAnswerSelect}
            />

            {/* Score Display */}
            <div className="text-center">
              <p className="text-lg font-semibold text-muted-foreground">
                Score: <span className="text-primary" data-testid="current-score">{gameState.score}</span>
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Feedback Card */}
        <FeedbackCard
          isCorrect={gameState.selectedAnswer ? gameState.options.find(opt => opt.id === gameState.selectedAnswer)?.isCorrect || false : false}
          correctTranslation={gameState.currentQuestion.translation}
          isVisible={gameState.showFeedback}
        />
      </div>
    </div>
  );
}