export interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

export type Theme = 'light' | 'dark';

export interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}
