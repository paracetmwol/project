import React from 'react';
import { CheckSquare, BookOpen, Sparkles, BarChart3, Target, Flame } from 'lucide-react';
import { Screen, UserStats } from '../types';

interface WelcomeScreenProps {
  onScreenChange: (screen: Screen) => void;
  userStats: UserStats;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onScreenChange, userStats }) => {
  const progressPercentage = Math.min((userStats.todayCompleted / userStats.dailyGoal) * 100, 100);
  const recentAchievements = userStats.achievements
    .filter(a => a.unlocked)
    .sort((a, b) => (b.unlockedAt?.getTime() || 0) - (a.unlockedAt?.getTime() || 0))
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex flex-col justify-center p-6 pb-24">
      <div className="w-full text-center space-y-8 animate-fade-in">
        <div className="space-y-6">
          <div className="relative">
            <div className="w-24 h-24 bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl mx-auto flex items-center justify-center shadow-2xl">
              <Sparkles className="text-white" size={36} />
            </div>
            <div className="absolute -inset-6 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-3xl blur-2xl"></div>
          </div>
          
          <h1 className="text-5xl font-bold text-white tracking-tight">
            TaskFlow
          </h1>
          <p className="text-gray-300 text-xl leading-relaxed px-4">
            Your productivity companion with gamified progress tracking.
          </p>
        </div>

        {/* Daily Progress Circle */}
        <div className="flex justify-center">
          <div className="relative w-32 h-32">
            <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 120 120">
              <circle
                cx="60"
                cy="60"
                r="50"
                stroke="currentColor"
                strokeWidth="8"
                fill="none"
                className="text-gray-700"
              />
              <circle
                cx="60"
                cy="60"
                r="50"
                stroke="currentColor"
                strokeWidth="8"
                fill="none"
                strokeDasharray={`${2 * Math.PI * 50}`}
                strokeDashoffset={`${2 * Math.PI * 50 * (1 - progressPercentage / 100)}`}
                className="text-purple-500 transition-all duration-500"
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-bold text-white">{userStats.todayCompleted}</span>
              <span className="text-xs text-gray-400">of {userStats.dailyGoal}</span>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-4 px-4">
          <div className="bg-gray-800/50 rounded-2xl p-4 border border-gray-700/30">
            <div className="flex items-center gap-2 mb-2">
              <Flame className="text-orange-400" size={20} />
              <span className="text-gray-300 text-sm">Streak</span>
            </div>
            <div className="text-2xl font-bold text-white">{userStats.currentStreak}</div>
            <div className="text-xs text-gray-500">days</div>
          </div>
          <div className="bg-gray-800/50 rounded-2xl p-4 border border-gray-700/30">
            <div className="flex items-center gap-2 mb-2">
              <Target className="text-green-400" size={20} />
              <span className="text-gray-300 text-sm">Completed</span>
            </div>
            <div className="text-2xl font-bold text-white">{userStats.totalTasksCompleted}</div>
            <div className="text-xs text-gray-500">tasks</div>
          </div>
        </div>

        {/* Recent Achievements */}
        {recentAchievements.length > 0 && (
          <div className="px-4">
            <h3 className="text-lg font-semibold text-white mb-3">Recent Achievements</h3>
            <div className="space-y-2">
              {recentAchievements.map((achievement) => (
                <div key={achievement.id} className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-xl p-3 border border-purple-500/30">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{achievement.icon}</span>
                    <div className="flex-1 text-left">
                      <div className="text-white font-medium">{achievement.title}</div>
                      <div className="text-gray-300 text-sm">{achievement.description}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="space-y-4 px-4">
          <button
            onClick={() => onScreenChange('todos')}
            className="w-full bg-gradient-to-r from-purple-600 to-purple-700 active:from-purple-700 active:to-purple-800 text-white font-semibold py-5 px-6 rounded-2xl transition-all duration-200 transform active:scale-95 shadow-xl flex items-center justify-center gap-3"
          >
            <CheckSquare size={26} />
            <span className="text-lg">Manage Tasks</span>
          </button>
          
          <button
            onClick={() => onScreenChange('journal')}
            className="w-full bg-gradient-to-r from-indigo-600 to-indigo-700 active:from-indigo-700 active:to-indigo-800 text-white font-semibold py-5 px-6 rounded-2xl transition-all duration-200 transform active:scale-95 shadow-xl flex items-center justify-center gap-3"
          >
            <BookOpen size={26} />
            <span className="text-lg">Open Journal</span>
          </button>
          
          <button
            onClick={() => onScreenChange('stats')}
            className="w-full bg-gradient-to-r from-gray-700 to-gray-800 active:from-gray-600 active:to-gray-700 text-white font-semibold py-5 px-6 rounded-2xl transition-all duration-200 transform active:scale-95 shadow-xl flex items-center justify-center gap-3"
          >
            <BarChart3 size={26} />
            <span className="text-lg">View Statistics</span>
          </button>
        </div>

        <div className="text-gray-500 text-base px-4">
          Level up your productivity • 2025
        </div>
      </div>
    </div>
  );
};