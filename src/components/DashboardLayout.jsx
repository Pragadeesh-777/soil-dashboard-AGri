import React from 'react';
import ThemeSwitcher from './ThemeSwitcher';

const DashboardLayout = ({ title, currentView, onNavigate, children }) => {
  const navItems = [
    { id: 'overview', label: 'Overview', icon: '📊' },
    { id: 'health', label: 'Crop Health', icon: '🌱' },
    { id: 'analytics', label: 'Analytics', icon: '📈' },
    { id: 'settings', label: 'Settings', icon: '⚙️' }
  ];

  return (
    <div className="min-h-screen bg-dark-bg text-white relative">
      {/* Navigation Header */}
      <nav className="bg-black/20 backdrop-blur-md border-b border-white/10 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-orbitron text-neon-green animate-pulse">SOIL MONITOR</h1>
              <div className="ml-4 flex items-center gap-2">
                <div className="w-2 h-2 bg-neon-green rounded-full animate-pulse"></div>
                <span className="text-xs text-gray-400">Live</span>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    currentView === item.id
                      ? 'bg-neon-green text-black'
                      : 'text-gray-300 hover:text-white hover:bg-white/10'
                  }`}
                  data-tooltip-id={`nav-tooltip-${item.id}`}
                  data-tooltip-content={`Navigate to ${item.label} view`}
                >
                  <span className="mr-2">{item.icon}</span>
                  {item.label}
                </button>
              ))}
              <ThemeSwitcher />
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 animate-in fade-in slide-in-from-left-4 duration-500 delay-500">
          <h2 className="text-3xl font-orbitron text-black mb-2">{title}</h2>
          <div className="h-1 w-20 bg-gradient-to-r from-neon-green to-neon-blue rounded animate-in slide-in-from-left-4 duration-700 delay-700"></div>
        </div>
        {children}
      </main>
    </div>
  );
};

export default DashboardLayout;
