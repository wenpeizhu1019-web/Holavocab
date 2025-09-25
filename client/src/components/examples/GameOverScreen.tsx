import GameOverScreen from '../GameOverScreen';

export default function GameOverScreenExample() {
  const handleRestart = () => {
    console.log('Restart game clicked');
  };

  return (
    <div className="p-6 bg-background space-y-8">
      <div>
        <h3 className="mb-4 text-lg font-semibold">Excellent Score (90%)</h3>
        <GameOverScreen
          score={90}
          totalQuestions={10}
          onRestart={handleRestart}
        />
      </div>
      
      <div>
        <h3 className="mb-4 text-lg font-semibold">Good Score (70%)</h3>
        <GameOverScreen
          score={70}
          totalQuestions={10}
          onRestart={handleRestart}
        />
      </div>
      
      <div>
        <h3 className="mb-4 text-lg font-semibold">Needs Practice (40%)</h3>
        <GameOverScreen
          score={40}
          totalQuestions={10}
          onRestart={handleRestart}
        />
      </div>
    </div>
  );
}