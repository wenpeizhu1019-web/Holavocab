// Spanish vocabulary data for the learning game with CEFR levels
// Progressive difficulty system: A1 → A2 → B1 → B2 → C1 → C2

import catImage from '@assets/generated_images/Cute_cartoon_cat_illustration_6ac1c462.png';
import dogImage from '@assets/generated_images/Friendly_cartoon_dog_illustration_11fe05ea.png';
import appleImage from '@assets/generated_images/Red_apple_cartoon_illustration_ebd19ce6.png';
import bananaImage from '@assets/generated_images/Yellow_banana_cartoon_illustration_ae84f672.png';
import carImage from '@assets/generated_images/Blue_cartoon_car_illustration_c64ef52c.png';
import houseImage from '@assets/generated_images/Colorful_cartoon_house_illustration_4c108b0a.png';
import treeImage from '@assets/generated_images/Green_tree_cartoon_illustration_87332f4e.png';
import sunImage from '@assets/generated_images/Smiling_sun_cartoon_illustration_8b73cacb.png';

export type CEFRLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

export interface VocabularyWord {
  id: string;
  word: string;
  translation: string;
  image: string;
  level: CEFRLevel;
  category: string;
}

// A1 Level: Basic survival communication (600-1,000 words)
const A1_VOCABULARY: VocabularyWord[] = [
  // Family & People
  { id: 'gato', word: 'gato', translation: 'cat', image: catImage, level: 'A1', category: 'animals' },
  { id: 'perro', word: 'perro', translation: 'dog', image: dogImage, level: 'A1', category: 'animals' },
  
  // Food & Basic Items
  { id: 'manzana', word: 'manzana', translation: 'apple', image: appleImage, level: 'A1', category: 'food' },
  { id: 'plátano', word: 'plátano', translation: 'banana', image: bananaImage, level: 'A1', category: 'food' },
  
  // Objects & Environment
  { id: 'casa', word: 'casa', translation: 'house', image: houseImage, level: 'A1', category: 'places' },
  { id: 'árbol', word: 'árbol', translation: 'tree', image: treeImage, level: 'A1', category: 'nature' },
  { id: 'sol', word: 'sol', translation: 'sun', image: sunImage, level: 'A1', category: 'nature' },
  { id: 'coche', word: 'coche', translation: 'car', image: carImage, level: 'A1', category: 'transport' },
];

// A2 Level: Routine tasks and familiar situations (1,000-1,500 words)
const A2_VOCABULARY: VocabularyWord[] = [
  // Using A1 images for now, real implementation would have dedicated A2 images
  { id: 'trabajo', word: 'trabajo', translation: 'work', image: houseImage, level: 'A2', category: 'professions' },
  { id: 'escuela', word: 'escuela', translation: 'school', image: houseImage, level: 'A2', category: 'places' },
  { id: 'comida', word: 'comida', translation: 'food', image: appleImage, level: 'A2', category: 'food' },
  { id: 'tiempo', word: 'tiempo', translation: 'time/weather', image: sunImage, level: 'A2', category: 'abstract' },
  { id: 'familia', word: 'familia', translation: 'family', image: houseImage, level: 'A2', category: 'people' },
  { id: 'amigo', word: 'amigo', translation: 'friend', image: dogImage, level: 'A2', category: 'people' },
  { id: 'dinero', word: 'dinero', translation: 'money', image: carImage, level: 'A2', category: 'abstract' },
  { id: 'viaje', word: 'viaje', translation: 'trip', image: carImage, level: 'A2', category: 'activities' },
];

// B1 Level: Independent communication on familiar topics (1,500-2,500 words)
const B1_VOCABULARY: VocabularyWord[] = [
  { id: 'experiencia', word: 'experiencia', translation: 'experience', image: treeImage, level: 'B1', category: 'abstract' },
  { id: 'opinión', word: 'opinión', translation: 'opinion', image: sunImage, level: 'B1', category: 'abstract' },
  { id: 'problema', word: 'problema', translation: 'problem', image: catImage, level: 'B1', category: 'abstract' },
  { id: 'decisión', word: 'decisión', translation: 'decision', image: treeImage, level: 'B1', category: 'abstract' },
  { id: 'cultura', word: 'cultura', translation: 'culture', image: houseImage, level: 'B1', category: 'society' },
  { id: 'educación', word: 'educación', translation: 'education', image: appleImage, level: 'B1', category: 'society' },
  { id: 'tecnología', word: 'tecnología', translation: 'technology', image: carImage, level: 'B1', category: 'modern' },
  { id: 'comunicación', word: 'comunicación', translation: 'communication', image: dogImage, level: 'B1', category: 'abstract' },
];

// B2 Level: Fluent conversation with native speakers (2,500-5,000+ words)
const B2_VOCABULARY: VocabularyWord[] = [
  { id: 'sostenibilidad', word: 'sostenibilidad', translation: 'sustainability', image: treeImage, level: 'B2', category: 'environment' },
  { id: 'globalización', word: 'globalización', translation: 'globalization', image: sunImage, level: 'B2', category: 'economics' },
  { id: 'democracia', word: 'democracia', translation: 'democracy', image: houseImage, level: 'B2', category: 'politics' },
  { id: 'innovación', word: 'innovación', translation: 'innovation', image: carImage, level: 'B2', category: 'business' },
  { id: 'diversidad', word: 'diversidad', translation: 'diversity', image: catImage, level: 'B2', category: 'society' },
  { id: 'perspectiva', word: 'perspectiva', translation: 'perspective', image: treeImage, level: 'B2', category: 'abstract' },
  { id: 'compromiso', word: 'compromiso', translation: 'commitment', image: dogImage, level: 'B2', category: 'abstract' },
  { id: 'eficiencia', word: 'eficiencia', translation: 'efficiency', image: carImage, level: 'B2', category: 'business' },
];

// C1 Level: Academic and professional contexts (5,000-10,000+ words)
const C1_VOCABULARY: VocabularyWord[] = [
  { id: 'epistemología', word: 'epistemología', translation: 'epistemology', image: appleImage, level: 'C1', category: 'philosophy' },
  { id: 'paradigma', word: 'paradigma', translation: 'paradigm', image: sunImage, level: 'C1', category: 'academic' },
  { id: 'metodología', word: 'metodología', translation: 'methodology', image: treeImage, level: 'C1', category: 'academic' },
  { id: 'hegemonía', word: 'hegemonía', translation: 'hegemony', image: houseImage, level: 'C1', category: 'politics' },
  { id: 'fenomenología', word: 'fenomenología', translation: 'phenomenology', image: catImage, level: 'C1', category: 'philosophy' },
  { id: 'hermenéutica', word: 'hermenéutica', translation: 'hermeneutics', image: dogImage, level: 'C1', category: 'philosophy' },
  { id: 'ontología', word: 'ontología', translation: 'ontology', image: treeImage, level: 'C1', category: 'philosophy' },
  { id: 'dialéctica', word: 'dialéctica', translation: 'dialectics', image: carImage, level: 'C1', category: 'philosophy' },
];

// C2 Level: Native-level mastery (10,000-20,000+ words)
const C2_VOCABULARY: VocabularyWord[] = [
  { id: 'idiosincrasia', word: 'idiosincrasia', translation: 'idiosyncrasy', image: catImage, level: 'C2', category: 'advanced' },
  { id: 'sesquipedalismo', word: 'sesquipedalismo', translation: 'sesquipedalianism', image: appleImage, level: 'C2', category: 'linguistics' },
  { id: 'perspicacia', word: 'perspicacia', translation: 'perspicacity', image: sunImage, level: 'C2', category: 'qualities' },
  { id: 'serendipity', word: 'serendipia', translation: 'serendipity', image: treeImage, level: 'C2', category: 'abstract' },
  { id: 'quintaesencia', word: 'quintaesencia', translation: 'quintessence', image: houseImage, level: 'C2', category: 'abstract' },
  { id: 'cognoscible', word: 'cognoscible', translation: 'cognizable', image: dogImage, level: 'C2', category: 'epistemology' },
  { id: 'inefabilidad', word: 'inefabilidad', translation: 'ineffability', image: carImage, level: 'C2', category: 'abstract' },
  { id: 'anacronismo', word: 'anacronismo', translation: 'anachronism', image: treeImage, level: 'C2', category: 'temporal' },
];

// Combine all vocabulary by level
export const vocabularyByLevel: Record<CEFRLevel, VocabularyWord[]> = {
  A1: A1_VOCABULARY,
  A2: A2_VOCABULARY,
  B1: B1_VOCABULARY,
  B2: B2_VOCABULARY,
  C1: C1_VOCABULARY,
  C2: C2_VOCABULARY,
};

// All vocabulary combined
export const allVocabulary: VocabularyWord[] = [
  ...A1_VOCABULARY,
  ...A2_VOCABULARY,
  ...B1_VOCABULARY,
  ...B2_VOCABULARY,
  ...C1_VOCABULARY,
  ...C2_VOCABULARY,
];

// Level progression order
export const levelOrder: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

// Helper function to get vocabulary for a specific level
export function getVocabularyForLevel(level: CEFRLevel): VocabularyWord[] {
  return vocabularyByLevel[level];
}

// Helper function to get random wrong answers from the same or adjacent levels
export function getRandomWrongAnswers(correctAnswer: VocabularyWord, count: number = 3): VocabularyWord[] {
  const currentLevelIndex = levelOrder.indexOf(correctAnswer.level);
  
  // Get vocabulary from current level and adjacent levels for more appropriate difficulty
  const relevantLevels: CEFRLevel[] = [];
  
  // Include previous level (if exists)
  if (currentLevelIndex > 0) {
    relevantLevels.push(levelOrder[currentLevelIndex - 1]);
  }
  
  // Include current level
  relevantLevels.push(correctAnswer.level);
  
  // Include next level (if exists)
  if (currentLevelIndex < levelOrder.length - 1) {
    relevantLevels.push(levelOrder[currentLevelIndex + 1]);
  }
  
  // Get all vocabulary from relevant levels
  const relevantWords = relevantLevels.flatMap(level => vocabularyByLevel[level]);
  
  // Filter out the correct answer
  const wrongAnswers = relevantWords.filter(word => word.id !== correctAnswer.id);
  
  // Shuffle and return the requested count
  const shuffled = wrongAnswers.sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

// Helper function to shuffle array
export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// Helper function to get the next level
export function getNextLevel(currentLevel: CEFRLevel): CEFRLevel | null {
  const currentIndex = levelOrder.indexOf(currentLevel);
  if (currentIndex === -1 || currentIndex === levelOrder.length - 1) {
    return null; // Already at highest level
  }
  return levelOrder[currentIndex + 1];
}

// Helper function to check if player should level up
export function shouldLevelUp(correctAnswers: number, totalQuestions: number, threshold: number = 0.8): boolean {
  return totalQuestions >= 5 && (correctAnswers / totalQuestions) >= threshold;
}