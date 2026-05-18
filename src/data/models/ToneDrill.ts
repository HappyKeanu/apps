export interface ToneDrill {
  id: string;
  lessonId: string;
  accent: 'southern' | 'northern';
  title: string;
  description: string;
  prompt: string;
  correctAnswers: string[];
  audioAssetId: string;
  type: 'minimal-pair' | 'tone-identification' | 'tone-repetition';
  tags: string[];
}
