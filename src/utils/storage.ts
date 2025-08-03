import { Todo, JournalEntry, UserStats, Achievement } from '../types';

const TODOS_KEY = 'taskflow-todos';
const JOURNAL_KEY = 'taskflow-journal';
const STATS_KEY = 'taskflow-stats';

export const saveTodos = (todos: Todo[]): void => {
  localStorage.setItem(TODOS_KEY, JSON.stringify(todos));
};

export const loadTodos = (): Todo[] => {
  try {
    const stored = localStorage.getItem(TODOS_KEY);
    if (!stored) return [];
    
    const parsed = JSON.parse(stored);
    return parsed.map((todo: any) => ({
      ...todo,
      createdAt: new Date(todo.createdAt),
      completedAt: todo.completedAt ? new Date(todo.completedAt) : undefined,
      pinned: todo.pinned || false,
      tags: todo.tags || [],
    }));
  } catch {
    return [];
  }
};

export const saveJournalEntries = (entries: JournalEntry[]): void => {
  localStorage.setItem(JOURNAL_KEY, JSON.stringify(entries));
};

export const loadJournalEntries = (): JournalEntry[] => {
  try {
    const stored = localStorage.getItem(JOURNAL_KEY);
    if (!stored) return [];
    
    const parsed = JSON.parse(stored);
    return parsed.map((entry: any) => ({
      ...entry,
      createdAt: new Date(entry.createdAt),
      pinned: entry.pinned || false,
      tags: entry.tags || [],
    }));
  } catch {
    return [];
  }
};

const getDefaultAchievements = (): Achievement[] => [
  {
    id: 'first-task',
    title: 'Getting Started',
    description: 'Complete your first task',
    icon: '🎯',
    unlocked: false,
    target: 1,
    progress: 0,
  },
  {
    id: 'task-master-10',
    title: 'Task Master',
    description: 'Complete 10 tasks',
    icon: '⭐',
    unlocked: false,
    target: 10,
    progress: 0,
  },
  {
    id: 'task-champion-50',
    title: 'Task Champion',
    description: 'Complete 50 tasks',
    icon: '🏆',
    unlocked: false,
    target: 50,
    progress: 0,
  },
  {
    id: 'first-journal',
    title: 'Memory Keeper',
    description: 'Write your first journal entry',
    icon: '📝',
    unlocked: false,
    target: 1,
    progress: 0,
  },
  {
    id: 'journal-streak-7',
    title: 'Consistent Writer',
    description: 'Journal for 7 days in a row',
    icon: '🔥',
    unlocked: false,
    target: 7,
    progress: 0,
  },
  {
    id: 'productivity-streak-5',
    title: 'Streak Master',
    description: 'Complete tasks for 5 days in a row',
    icon: '⚡',
    unlocked: false,
    target: 5,
    progress: 0,
  },
];

export const saveUserStats = (stats: UserStats): void => {
  localStorage.setItem(STATS_KEY, JSON.stringify(stats));
};

export const loadUserStats = (): UserStats => {
  try {
    const stored = localStorage.getItem(STATS_KEY);
    if (!stored) {
      const defaultStats: UserStats = {
        totalTasksCompleted: 0,
        currentStreak: 0,
        longestStreak: 0,
        totalJournalEntries: 0,
        journalStreak: 0,
        lastActiveDate: '',
        achievements: getDefaultAchievements(),
        dailyGoal: 5,
        todayCompleted: 0,
      };
      return defaultStats;
    }
    
    const parsed = JSON.parse(stored);
    return {
      ...parsed,
      achievements: parsed.achievements?.map((achievement: any) => ({
        ...achievement,
        unlockedAt: achievement.unlockedAt ? new Date(achievement.unlockedAt) : undefined,
      })) || getDefaultAchievements(),
    };
  } catch {
    return {
      totalTasksCompleted: 0,
      currentStreak: 0,
      longestStreak: 0,
      totalJournalEntries: 0,
      journalStreak: 0,
      lastActiveDate: '',
      achievements: getDefaultAchievements(),
      dailyGoal: 5,
      todayCompleted: 0,
    };
  }
};

export const updateAchievements = (stats: UserStats): UserStats => {
  const updatedAchievements = stats.achievements.map(achievement => {
    let progress = achievement.progress || 0;
    
    switch (achievement.id) {
      case 'first-task':
      case 'task-master-10':
      case 'task-champion-50':
        progress = stats.totalTasksCompleted;
        break;
      case 'first-journal':
        progress = stats.totalJournalEntries;
        break;
      case 'journal-streak-7':
        progress = stats.journalStreak;
        break;
      case 'productivity-streak-5':
        progress = stats.currentStreak;
        break;
    }
    
    const shouldUnlock = !achievement.unlocked && progress >= (achievement.target || 1);
    
    return {
      ...achievement,
      progress,
      unlocked: achievement.unlocked || shouldUnlock,
      unlockedAt: shouldUnlock ? new Date() : achievement.unlockedAt,
    };
  });
  
  return {
    ...stats,
    achievements: updatedAchievements,
  };
};