export type AccentCode = 'southern' | 'northern';

export interface Accent {
  id: string;
  code: AccentCode;
  name: string;
  description: string;
  enabled: boolean;
  isDefault: boolean;
  placeholder?: boolean;
}
