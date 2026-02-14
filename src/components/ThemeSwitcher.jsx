import React from 'react';
import { useTheme } from '../hooks/useTheme';
import { Palette } from 'lucide-react';

const ThemeSwitcher = () => {
  const { theme, setTheme, themes } = useTheme();

  return (
    <div className="relative group">
      <button
        className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 animate-in fade-in slide-in-from-right-4"
        title="Change Theme"
      >
        <Palette className="w-4 h-4 text-neon-green" />
        <span className="text-sm font-medium text-white">{themes[theme].icon}</span>
      </button>

      <div className="absolute right-0 top-full mt-2 w-48 bg-dark-panel/95 backdrop-blur-md border border-white/10 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
        <div className="p-2">
          <h3 className="text-sm font-orbitron text-white mb-2 px-2">THEME SELECTOR</h3>
          <div className="space-y-1">
            {Object.entries(themes).map(([key, themeData]) => (
              <button
                key={key}
                onClick={() => setTheme(key)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-left transition-all duration-200 hover:bg-white/10 ${
                  theme === key
                    ? 'bg-neon-green/20 border border-neon-green/30 text-white'
                    : 'text-gray-300 hover:text-white'
                }`}
              >
                <span className="text-lg">{themeData.icon}</span>
                <div>
                  <div className="text-sm font-medium">{themeData.name}</div>
                  <div className="text-xs text-gray-400">{themeData.description}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThemeSwitcher;
