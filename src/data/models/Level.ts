export interface Level {
  id: 'a1' | 'a2' | 'b1' | 'b2' | 'c1' | 'c2';
  title: string;
  description: string;
  cefrGroup: 'Basic' | 'Independent' | 'Proficient';
  order: number;
  moduleIds: string[];
}
