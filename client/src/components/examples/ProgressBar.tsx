import ProgressBar from '../ProgressBar';

export default function ProgressBarExample() {
  return (
    <div className="p-6 bg-background">
      <div className="space-y-4">
        <ProgressBar currentQuestion={0} totalQuestions={10} />
        <ProgressBar currentQuestion={3} totalQuestions={10} />
        <ProgressBar currentQuestion={7} totalQuestions={10} />
        <ProgressBar currentQuestion={10} totalQuestions={10} />
      </div>
    </div>
  );
}