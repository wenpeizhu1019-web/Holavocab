import VocabularyWord from '../VocabularyWord';

export default function VocabularyWordExample() {
  return (
    <div className="p-6 bg-background space-y-8">
      <VocabularyWord word="gato" />
      <VocabularyWord word="perro" />
      <VocabularyWord word="manzana" />
    </div>
  );
}