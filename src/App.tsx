import React, { useState, useEffect } from 'react';
import { LandingPage } from './components/LandingPage';
import { Navigation } from './components/Navigation';
import { WelcomeScreen } from './components/WelcomeScreen';
import { TodoList } from './components/TodoList';
import { Journal } from './components/Journal';
import { Statistics } from './components/Statistics';
import { Screen, UserStats } from './types';
import { loadUserStats, saveUserStats } from './utils/storage';
import { isToday, getStreakDays } from './utils/dateUtils';

function App() {
  const [showLanding, setShowLanding] = useState(true);
  const [currentScreen, setCurrentScreen] = useState<Screen>('welcome');
  const [userStats, setUserStats] = useState<UserStats>(loadUserStats());

  useEffect(() => {
    // Update daily stats on app load
    const today = new Date().toDateString();
    if (userStats.lastActiveDate !== today) {
      const updatedStats = {
        ...userStats,
        lastActiveDate: today,
        todayCompleted: 0, // Reset daily counter
      };
      setUserStats(updatedStats);
      saveUserStats(updatedStats);
    }
  }, []);

  const handleStatsUpdate = (newStats: UserStats) => {
    setUserStats(newStats);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'welcome':
        return <WelcomeScreen onScreenChange={setCurrentScreen} userStats={userStats} />;
      case 'todos':
        return <TodoList userStats={userStats} onStatsUpdate={handleStatsUpdate} />;
      case 'journal':
        return <Journal userStats={userStats} onStatsUpdate={handleStatsUpdate} />;
      case 'stats':
        return <Statistics userStats={userStats} />;
      default:
        return <WelcomeScreen onScreenChange={setCurrentScreen} userStats={userStats} />;
    }
  };

  if (showLanding) {
    return <LandingPage onGetStarted={() => setShowLanding(false)} />;
  }

  return (
    <div className="min-h-screen bg-gray-900">
      {currentScreen !== 'welcome' && (
        <Navigation currentScreen={currentScreen} onScreenChange={setCurrentScreen} />
      )}
      {renderScreen()}
    </div>
  );
}

export default App;