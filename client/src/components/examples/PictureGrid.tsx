import PictureGrid, { type PictureOption } from '../PictureGrid';
import { getVocabularyForLevel } from '@/data/vocabulary';
import { useState } from 'react';

export default function PictureGridExample() {
  const [selectedAnswer, setSelectedAnswer] = useState<string>();
  const [showResults, setShowResults] = useState(false);

  // todo: remove mock functionality
  const a1Words = getVocabularyForLevel('A1');
  const mockOptions: PictureOption[] = [
    { ...a1Words[0], isCorrect: true },  // cat
    { ...a1Words[1], isCorrect: false }, // dog
    { ...a1Words[2], isCorrect: false }, // apple
    { ...a1Words[3], isCorrect: false }, // banana
  ];

  const handleAnswerSelect = (answer: PictureOption) => {
    if (showResults) return;
    
    setSelectedAnswer(answer.id);
    setTimeout(() => {
      setShowResults(true);
      console.log('Answer selected:', answer.word, answer.isCorrect ? 'CORRECT' : 'INCORRECT');
    }, 200);
  };

  const resetExample = () => {
    setSelectedAnswer(undefined);
    setShowResults(false);
  };

  return (
    <div className="p-6 bg-background space-y-6">
      <div className="text-center">
        <h3 className="text-2xl font-bold mb-2">gato</h3>
        <p className="text-muted-foreground">Select the correct picture</p>
      </div>
      
      <PictureGrid
        options={mockOptions}
        selectedAnswer={selectedAnswer}
        showResults={showResults}
        onAnswerSelect={handleAnswerSelect}
      />
      
      {showResults && (
        <div className="text-center">
          <button 
            onClick={resetExample}
            className="text-primary hover:underline"
          >
            Try again
          </button>
        </div>
      )}
    </div>
  );
}