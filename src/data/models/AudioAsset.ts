export interface AudioAsset {
  id: string;
  accent: 'southern' | 'northern';
  type: 'word' | 'sentence' | 'dialogue' | 'tone-drill';
  source: 'bundle' | 'downloaded';
  fileName: string;
  uri: string;
  durationSeconds?: number;
  lessonId?: string;
  vocabularyItemId?: string;
}
