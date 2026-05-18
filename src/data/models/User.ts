export interface User {
  id: string;
  selectedAccent: 'southern' | 'northern';
  completedOnboarding: boolean;
  preferredLanguage: 'en';
  createdAt: string;
  updatedAt: string;
}
