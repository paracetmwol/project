import React from 'react';
import { Trophy, Target, Flame, BookOpen, Calendar, TrendingUp, Award } from 'lucide-react';
import { UserStats } from '../types';

interface StatisticsProps {
  userStats: UserStats;
}

export const Statistics: React.FC<StatisticsProps> = ({ userStats }) => {
  const progressPercentage = Math.min((userStats.todayCompleted / userStats.dailyGoal) * 100, 100);
  
  const unlockedAchievements = userStats.achievements.filter(a => a.unlocked);
  const totalAchievements = userStats.achievements.length;
  
  const recentAchievements = unlockedAchievements
    .sort((a, b) => (b.unlockedAt?.getTime() || 0) - (a.unlockedAt?.getTime() || 0))
    .slice(0, 5);

  const pendingAchievements = userStats.achievements
    .filter(a => !a.unlocked)
    .map(achievement => ({
      ...achievement,
      progressPercentage: Math.min(((achievement.progress || 0) / (achievement.target || 1)) * 100, 100)
    }));

  return (
    <div className="min-h-screen bg-gray-900 pb-24">
      <div className="p-6 pt-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-3">Statistics</h1>
          <p className="text-gray-400 text-lg">Track your productivity journey</p>
        </div>

        {/* Daily Progress */}
        <div className="mb-8">
          <div className="bg-gradient-to-r from-gray-800 to-gray-800/80 rounded-2xl p-6 border border-gray-700/30">
            <h2 className="text-2xl font-semibold text-white mb-4 flex items-center gap-3">
              <Target className="text-purple-400" size={28} />
              Today's Progress
            </h2>
            <div className="flex items-center gap-6">
              <div className="relative w-24 h-24">
                <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 120 120">
                  <circle
                    cx="60"
                    cy="60"
                    r="45"
                    stroke="currentColor"
                    strokeWidth="10"
                    fill="none"
                    className="text-gray-700"
                  />
                  <circle
                    cx="60"
                    cy="60"
                    r="45"
                    stroke="currentColor"
                    strokeWidth="10"
                    fill="none"
                    strokeDasharray={`${2 * Math.PI * 45}`}
                    strokeDashoffset={`${2 * Math.PI * 45 * (1 - progressPercentage / 100)}`}
                    className="text-purple-500 transition-all duration-500"
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-xl font-bold text-white">{userStats.todayCompleted}</span>
                  <span className="text-xs text-gray-400">of {userStats.dailyGoal}</span>
                </div>
              </div>
              <div className="flex-1">
                <div className="text-3xl font-bold text-white mb-1">
                  {Math.round(progressPercentage)}%
                </div>
                <div className="text-gray-400 mb-3">Daily goal completion</div>
                <div className="w-full bg-gray-700 rounded-full h-3">
                  <div 
                    className="bg-gradient-to-r from-purple-500 to-purple-600 h-3 rounded-full transition-all duration-500"
                    style={{ width: `${progressPercentage}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-gradient-to-r from-gray-800 to-gray-800/80 rounded-2xl p-5 border border-gray-700/30">
            <div className="flex items-center gap-3 mb-3">
              <Flame className="text-orange-400" size={24} />
              <span className="text-gray-300 font-medium">Current Streak</span>
            </div>
            <div className="text-3xl font-bold text-white">{userStats.currentStreak}</div>
            <div className="text-sm text-gray-500">days in a row</div>
          </div>
          
          <div className="bg-gradient-to-r from-gray-800 to-gray-800/80 rounded-2xl p-5 border border-gray-700/30">
            <div className="flex items-center gap-3 mb-3">
              <TrendingUp className="text-green-400" size={24} />
              <span className="text-gray-300 font-medium">Best Streak</span>
            </div>
            <div className="text-3xl font-bold text-white">{userStats.longestStreak}</div>
            <div className="text-sm text-gray-500">personal record</div>
          </div>
          
          <div className="bg-gradient-to-r from-gray-800 to-gray-800/80 rounded-2xl p-5 border border-gray-700/30">
            <div className="flex items-center gap-3 mb-3">
              <Trophy className="text-yellow-400" size={24} />
              <span className="text-gray-300 font-medium">Tasks Done</span>
            </div>
            <div className="text-3xl font-bold text-white">{userStats.totalTasksCompleted}</div>
            <div className="text-sm text-gray-500">all time</div>
          </div>
          
          <div className="bg-gradient-to-r from-gray-800 to-gray-800/80 rounded-2xl p-5 border border-gray-700/30">
            <div className="flex items-center gap-3 mb-3">
              <BookOpen className="text-blue-400" size={24} />
              <span className="text-gray-300 font-medium">Journal Entries</span>
            </div>
            <div className="text-3xl font-bold text-white">{userStats.totalJournalEntries}</div>
            <div className="text-sm text-gray-500">memories saved</div>
          </div>
        </div>

        {/* Achievements */}
        <div className="mb-8">
          <div className="bg-gradient-to-r from-gray-800 to-gray-800/80 rounded-2xl p-6 border border-gray-700/30">
            <h2 className="text-2xl font-semibold text-white mb-4 flex items-center gap-3">
              <Award className="text-purple-400" size={28} />
              Achievements
              <span className="bg-purple-600 text-white text-sm px-3 py-1 rounded-full font-medium">
                {unlockedAchievements.length}/{totalAchievements}
              </span>
            </h2>
            
            {recentAchievements.length > 0 && (
              <div className="mb-6">
                <h3 className="text-lg font-medium text-white mb-3">Recently Unlocked</h3>
                <div className="space-y-3">
                  {recentAchievements.map((achievement) => (
                    <div key={achievement.id} className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-xl p-4 border border-purple-500/30">
                      <div className="flex items-center gap-4">
                        <span className="text-3xl">{achievement.icon}</span>
                        <div className="flex-1">
                          <div className="text-white font-semibold">{achievement.title}</div>
                          <div className="text-gray-300 text-sm">{achievement.description}</div>
                          {achievement.unlockedAt && (
                            <div className="text-gray-400 text-xs mt-1">
                              Unlocked {achievement.unlockedAt.toLocaleDateString()}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {pendingAchievements.length > 0 && (
              <div>
                <h3 className="text-lg font-medium text-white mb-3">In Progress</h3>
                <div className="space-y-3">
                  {pendingAchievements.map((achievement) => (
                    <div key={achievement.id} className="bg-gray-700/50 rounded-xl p-4 border border-gray-600/50">
                      <div className="flex items-center gap-4 mb-3">
                        <span className="text-2xl opacity-50">{achievement.icon}</span>
                        <div className="flex-1">
                          <div className="text-white font-medium">{achievement.title}</div>
                          <div className="text-gray-400 text-sm">{achievement.description}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-white font-semibold">
                            {achievement.progress}/{achievement.target}
                          </div>
                          <div className="text-gray-400 text-xs">
                            {Math.round(achievement.progressPercentage)}%
                          </div>
                        </div>
                      </div>
                      <div className="w-full bg-gray-600 rounded-full h-2">
                        <div 
                          className="bg-gradient-to-r from-purple-500 to-purple-600 h-2 rounded-full transition-all duration-500"
                          style={{ width: `${achievement.progressPercentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Activity Overview */}
        <div className="bg-gradient-to-r from-gray-800 to-gray-800/80 rounded-2xl p-6 border border-gray-700/30">
          <h2 className="text-2xl font-semibold text-white mb-4 flex items-center gap-3">
            <Calendar className="text-indigo-400" size={28} />
            Activity Overview
          </h2>
          <div className="grid grid-cols-1 gap-4">
            <div className="flex justify-between items-center py-3 border-b border-gray-700/50">
              <span className="text-gray-300">Total productivity sessions</span>
              <span className="text-white font-semibold">{userStats.currentStreak + userStats.longestStreak}</span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-gray-700/50">
              <span className="text-gray-300">Journal writing streak</span>
              <span className="text-white font-semibold">{userStats.journalStreak} days</span>
            </div>
            <div className="flex justify-between items-center py-3">
              <span className="text-gray-300">Achievement completion rate</span>
              <span className="text-white font-semibold">
                {Math.round((unlockedAchievements.length / totalAchievements) * 100)}%
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};