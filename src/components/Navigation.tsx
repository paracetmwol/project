import React from 'react';
import { CheckSquare, BookOpen, Home, Circle, BarChart3 } from 'lucide-react';
import { Screen } from '../types';

interface NavigationProps {
  currentScreen: Screen;
  onScreenChange: (screen: Screen) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ currentScreen, onScreenChange }) => {
  const navItems = [
    { id: 'welcome' as Screen, label: 'Home', icon: Home },
    { id: 'todos' as Screen, label: 'Tasks', icon: CheckSquare },
    { id: 'journal' as Screen, label: 'Journal', icon: BookOpen },
    { id: 'stats' as Screen, label: 'Stats', icon: BarChart3 },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-gray-900/95 backdrop-blur-xl border-t border-gray-700/50 z-50">
      <div className="flex justify-around items-center py-2 px-2 safe-area-inset-bottom">
        {navItems.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => onScreenChange(id)}
            className={`flex flex-col items-center gap-1 px-2 py-2 rounded-xl transition-all duration-300 active:scale-95 ${
              currentScreen === id
                ? 'text-purple-400'
                : 'text-gray-500'
            }`}
          >
            <div className={`relative ${currentScreen === id ? 'transform scale-110' : ''}`}>
              <Icon size={22} strokeWidth={currentScreen === id ? 2.5 : 2} />
              {currentScreen === id && (
                <Circle 
                  size={6} 
                  className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 fill-current text-purple-400" 
                />
              )}
            </div>
            <span className={`text-xs font-medium transition-all ${
              currentScreen === id ? 'text-purple-400' : 'text-gray-500'
            }`}>
              {label}
            </span>
          </button>
        ))}
      </div>
    </nav>
  );
};