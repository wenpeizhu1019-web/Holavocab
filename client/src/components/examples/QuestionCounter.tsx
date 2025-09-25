import QuestionCounter from '../QuestionCounter';

export default function QuestionCounterExample() {
  return (
    <div className="p-6 bg-background space-y-4">
      <QuestionCounter currentQuestion={1} totalQuestions={10} />
      <QuestionCounter currentQuestion={5} totalQuestions={10} />
      <QuestionCounter currentQuestion={10} totalQuestions={10} />
    </div>
  );
}