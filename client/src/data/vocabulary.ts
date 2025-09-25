// Spanish vocabulary data for the learning game
// todo: remove mock functionality - replace with real vocabulary database

import catImage from '@assets/generated_images/Cute_cartoon_cat_illustration_6ac1c462.png';
import dogImage from '@assets/generated_images/Friendly_cartoon_dog_illustration_11fe05ea.png';
import appleImage from '@assets/generated_images/Red_apple_cartoon_illustration_ebd19ce6.png';
import bananaImage from '@assets/generated_images/Yellow_banana_cartoon_illustration_ae84f672.png';
import carImage from '@assets/generated_images/Blue_cartoon_car_illustration_c64ef52c.png';
import houseImage from '@assets/generated_images/Colorful_cartoon_house_illustration_4c108b0a.png';
import treeImage from '@assets/generated_images/Green_tree_cartoon_illustration_87332f4e.png';
import sunImage from '@assets/generated_images/Smiling_sun_cartoon_illustration_8b73cacb.png';

export interface VocabularyWord {
  id: string;
  word: string;
  translation: string;
  image: string;
}

export const vocabularyWords: VocabularyWord[] = [
  {
    id: 'gato',
    word: 'gato',
    translation: 'cat',
    image: catImage,
  },
  {
    id: 'perro',
    word: 'perro',
    translation: 'dog',
    image: dogImage,
  },
  {
    id: 'manzana',
    word: 'manzana',
    translation: 'apple',
    image: appleImage,
  },
  {
    id: 'plátano',
    word: 'plátano',
    translation: 'banana',
    image: bananaImage,
  },
  {
    id: 'coche',
    word: 'coche',
    translation: 'car',
    image: carImage,
  },
  {
    id: 'casa',
    word: 'casa',
    translation: 'house',
    image: houseImage,
  },
  {
    id: 'árbol',
    word: 'árbol',
    translation: 'tree',
    image: treeImage,
  },
  {
    id: 'sol',
    word: 'sol',
    translation: 'sun',
    image: sunImage,
  },
];

// Helper function to get random wrong answers
export function getRandomWrongAnswers(correctAnswer: VocabularyWord, count: number = 3): VocabularyWord[] {
  const wrongAnswers = vocabularyWords.filter(word => word.id !== correctAnswer.id);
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