export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: Date;
  completedAt?: Date;
  pinned: boolean;
  tags: string[];
  category?: string;
}

export interface JournalEntry {
  id: string;
  title: string;
  content: string;
  createdAt: Date;
  mood?: 'happy' | 'neutral' | 'sad' | 'excited' | 'stressed';
  pinned: boolean;
  tags: string[];
  formattedContent?: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: Date;
  progress?: number;
  target?: number;
}

export interface UserStats {
  totalTasksCompleted: number;
  currentStreak: number;
  longestStreak: number;
  totalJournalEntries: number;
  journalStreak: number;
  lastActiveDate: string;
  achievements: Achievement[];
  dailyGoal: number;
  todayCompleted: number;
}

export type Screen = 'welcome' | 'todos' | 'journal' | 'stats';