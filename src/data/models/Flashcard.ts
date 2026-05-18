export interface Flashcard {
  id: string;
  vocabularyItemId: string;
  lessonId: string;
  frontText: string;
  backText: string;
  translation: string;
  audioAssetId: string;
  exampleSentence: string;
  toneInfo: string;
  lastReviewedAt?: string;
  intervalDays: number;
  easeFactor: number;
  repetitionCount: number;
  state: 'new' | 'learning' | 'review';
}
