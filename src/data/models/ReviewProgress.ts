export interface ReviewEvent {
  reviewedAt: string;
  easeFactor: number;
  intervalDays: number;
  success: boolean;
}

export interface ReviewProgress {
  id: string;
  flashcardId: string;
  userId: string;
  lastReviewedAt: string;
  nextReviewAt: string;
  intervalDays: number;
  easeFactor: number;
  reviewHistory: ReviewEvent[];
}
