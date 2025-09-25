import { useState, useCallback } from 'react';
import type { CEFRLevel, VocabularyWord } from '@/data/vocabulary';
import { 
  getVocabularyForLevel, 
  getRandomWrongAnswers, 
  shuffleArray, 
  getNextLevel, 
  shouldLevelUp 
} from '@/data/vocabulary';
import type { PictureOption } from '@/components/PictureGrid';

export interface GameStats {
  currentLevel: CEFRLevel;
  questionsAtCurrentLevel: number;
  correctAnswersAtCurrentLevel: number;
  totalScore: number;
  totalQuestionsAnswered: number;
  totalCorrectAnswers: number;
  levelUpJustAchieved: boolean;
}

export interface GameQuestion {
  word: VocabularyWord;
  options: PictureOption[];
}

export interface UseGameStateReturn {
  gameStats: GameStats;
  currentQuestion: GameQuestion | null;
  selectedAnswer: string | undefined;
  showResults: boolean;
  showFeedback: boolean;
  isGameComplete: boolean;
  questionsPerRound: number;
  generateNewQuestion: () => void;
  handleAnswerSelect: (answer: PictureOption) => void;
  restartGame: () => void;
  proceedToNextQuestion: () => void;
  dismissLevelUp: () => void;
}

const QUESTIONS_PER_ROUND = 10;
const LEVEL_UP_THRESHOLD = 0.8; // 80% success rate to level up

export function useGameState(): UseGameStateReturn {
  const [gameStats, setGameStats] = useState<GameStats>({
    currentLevel: 'A1', // Start at A1 level
    questionsAtCurrentLevel: 0,
    correctAnswersAtCurrentLevel: 0,
    totalScore: 0,
    totalQuestionsAnswered: 0,
    totalCorrectAnswers: 0,
    levelUpJustAchieved: false,
  });

  const [currentQuestion, setCurrentQuestion] = useState<GameQuestion | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<string | undefined>(undefined);
  const [showResults, setShowResults] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isGameComplete, setIsGameComplete] = useState(false);

  const generateNewQuestion = useCallback(() => {
    const vocabularyForLevel = getVocabularyForLevel(gameStats.currentLevel);
    
    if (vocabularyForLevel.length === 0) {
      console.error(`No vocabulary found for level ${gameStats.currentLevel}`);
      return;
    }

    // Select a random word from current level
    const randomWord = vocabularyForLevel[Math.floor(Math.random() * vocabularyForLevel.length)];
    
    // Get wrong answers from same or adjacent levels
    const wrongAnswers = getRandomWrongAnswers(randomWord, 3);
    
    // Create options with correct and wrong answers
    const options: PictureOption[] = [
      { ...randomWord, isCorrect: true },
      ...wrongAnswers.map(word => ({ ...word, isCorrect: false }))
    ];
    
    // Shuffle options
    const shuffledOptions = shuffleArray(options);

    setCurrentQuestion({
      word: randomWord,
      options: shuffledOptions,
    });

    // Reset question state
    setSelectedAnswer(undefined);
    setShowResults(false);
    setShowFeedback(false);
    setGameStats(prev => ({ ...prev, levelUpJustAchieved: false }));
  }, [gameStats.currentLevel]);

  const handleAnswerSelect = useCallback((answer: PictureOption) => {
    if (showResults || showFeedback) return;

    setSelectedAnswer(answer.id);
    setShowResults(true);

    // Show feedback after short delay
    setTimeout(() => {
      const isCorrect = answer.isCorrect;
      
      setGameStats(prev => {
        const newStats = {
          ...prev,
          questionsAtCurrentLevel: prev.questionsAtCurrentLevel + 1,
          correctAnswersAtCurrentLevel: isCorrect ? prev.correctAnswersAtCurrentLevel + 1 : prev.correctAnswersAtCurrentLevel,
          totalScore: isCorrect ? prev.totalScore + 10 : prev.totalScore,
          totalQuestionsAnswered: prev.totalQuestionsAnswered + 1,
          totalCorrectAnswers: isCorrect ? prev.totalCorrectAnswers + 1 : prev.totalCorrectAnswers,
        };

        // Check for level up after completing some questions at current level
        if (shouldLevelUp(newStats.correctAnswersAtCurrentLevel, newStats.questionsAtCurrentLevel, LEVEL_UP_THRESHOLD)) {
          const nextLevel = getNextLevel(newStats.currentLevel);
          if (nextLevel) {
            return {
              ...newStats,
              currentLevel: nextLevel,
              questionsAtCurrentLevel: 0,
              correctAnswersAtCurrentLevel: 0,
              levelUpJustAchieved: true,
            };
          }
        }

        return newStats;
      });

      setShowFeedback(true);

      console.log(
        `Level ${gameStats.currentLevel} - Question ${gameStats.questionsAtCurrentLevel + 1}: ${answer.word} - ${isCorrect ? 'CORRECT' : 'INCORRECT'}`
      );
    }, 300);
  }, [showResults, showFeedback, gameStats.currentLevel, gameStats.questionsAtCurrentLevel]);

  const proceedToNextQuestion = useCallback(() => {
    // Check if game should end (we've already answered enough questions)
    if (gameStats.totalQuestionsAnswered >= QUESTIONS_PER_ROUND) {
      console.log(`Game complete! Answered ${gameStats.totalQuestionsAnswered} of ${QUESTIONS_PER_ROUND} questions`);
      setIsGameComplete(true);
    } else {
      console.log(`Proceeding to next question. Progress: ${gameStats.totalQuestionsAnswered}/${QUESTIONS_PER_ROUND}`);
      generateNewQuestion();
    }
  }, [gameStats.totalQuestionsAnswered, generateNewQuestion]);

  const restartGame = useCallback(() => {
    setGameStats({
      currentLevel: 'A1',
      questionsAtCurrentLevel: 0,
      correctAnswersAtCurrentLevel: 0,
      totalScore: 0,
      totalQuestionsAnswered: 0,
      totalCorrectAnswers: 0,
      levelUpJustAchieved: false,
    });
    setCurrentQuestion(null);
    setSelectedAnswer(undefined);
    setShowResults(false);
    setShowFeedback(false);
    setIsGameComplete(false);
    
    // Generate first question
    setTimeout(() => {
      generateNewQuestion();
    }, 100);
  }, [generateNewQuestion]);

  const dismissLevelUp = useCallback(() => {
    setGameStats(prev => ({ ...prev, levelUpJustAchieved: false }));
    generateNewQuestion();
  }, [generateNewQuestion]);

  return {
    gameStats,
    currentQuestion,
    selectedAnswer,
    showResults,
    showFeedback,
    isGameComplete,
    questionsPerRound: QUESTIONS_PER_ROUND,
    generateNewQuestion,
    handleAnswerSelect,
    restartGame,
    proceedToNextQuestion,
    dismissLevelUp,
  };
}