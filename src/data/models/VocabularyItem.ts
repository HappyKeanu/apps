export interface VocabularyItem {
  id: string;
  lessonId: string;
  accent: 'southern' | 'northern';
  word: string;
  reading: string;
  translation: string;
  toneInfo: string;
  exampleSentence: string;
  audioAssetId: string;
  tags: string[];
}
