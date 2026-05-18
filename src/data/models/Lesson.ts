import { VocabularyItem } from './VocabularyItem';
import { ToneDrill } from './ToneDrill';

export interface SentenceExample {
  id: string;
  text: string;
  translation: string;
  audioAssetId: string;
}

export interface LessonQuizQuestion {
  id: string;
  type: 'multiple-choice' | 'fill-in-the-blank';
  prompt: string;
  options?: string[];
  correctOption?: number;
  answer?: string;
}

export interface LessonQuiz {
  questions: LessonQuizQuestion[];
}

export interface Lesson {
  id: string;
  levelId: string;
  moduleId: string;
  accent: 'southern' | 'northern';
  title: string;
  slug: string;
  summary: string;
  durationMinutes: number;
  audioAssetIds: string[];
  vocabulary: VocabularyItem[];
  sentences: SentenceExample[];
  grammarNotes: string[];
  toneDrills: ToneDrill[];
  quiz?: LessonQuiz;
  createdAt: string;
  updatedAt: string;
}
