import FeedbackCard from '../FeedbackCard';

export default function FeedbackCardExample() {
  return (
    <div className="p-6 bg-background space-y-6">
      <div>
        <h3 className="mb-4 text-lg font-semibold">Correct Answer Feedback</h3>
        <FeedbackCard
          isCorrect={true}
          correctTranslation="cat"
          isVisible={true}
        />
      </div>
      
      <div>
        <h3 className="mb-4 text-lg font-semibold">Incorrect Answer Feedback</h3>
        <FeedbackCard
          isCorrect={false}
          correctTranslation="dog"
          isVisible={true}
        />
      </div>
    </div>
  );
}