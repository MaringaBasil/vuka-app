import React from 'react';
import { Search, MapPin, PlusCircle, User, Building2 } from 'lucide-react';

const BottomNav = ({ activeTab, setActiveTab, darkMode }) => {
  const tabs = [
    { id: 'home', label: 'Discover', icon: Search },
    { id: 'organizations', label: 'Orgs', icon: Building2 },
    { id: 'map', label: 'Map', icon: MapPin },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <nav
      className={`fixed bottom-0 left-0 right-0 z-50 border-t backdrop-blur-xl ${
        darkMode
          ? 'bg-gray-900/95 border-gray-800/50'
          : 'bg-white/95 border-gray-200/50'
      } shadow-2xl`}
    >
      {/* Decorative gradient top border */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 opacity-50" />

      <div className="w-full mx-auto px-2 sm:px-4 lg:px-8">
        <div className="flex justify-around items-center py-2">
          {tabs.map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`group relative flex flex-col items-center gap-1 py-3 px-4 rounded-2xl transition-all duration-500 ripple-effect ${
                  isActive
                    ? 'text-white scale-110'
                    : darkMode
                    ? 'text-gray-400 hover:text-gray-300 hover:scale-110 active:scale-95'
                    : 'text-gray-500 hover:text-gray-700 hover:scale-110 active:scale-95'
                }`}
              >
                {/* Active background with gradient */}
                {isActive && (
                  <>
                    <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 rounded-2xl shadow-lg shadow-emerald-500/50 animate-scale-in" />
                    {/* Animated glow */}
                    <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 rounded-2xl blur-lg opacity-60 animate-pulse" />
                    {/* Shimmer effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent rounded-2xl animate-shimmer" />
                  </>
                )}

                {/* Hover background for inactive */}
                {!isActive && (
                  <div className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                    darkMode ? 'bg-gray-800' : 'bg-gray-100'
                  }`} />
                )}

                {/* Icon */}
                <Icon
                  className={`relative z-10 w-6 h-6 transition-all duration-500 ${
                    isActive ? 'fill-white scale-125 drop-shadow-lg' : 'group-hover:scale-110'
                  }`}
                  strokeWidth={isActive ? 2.5 : 2}
                />

                {/* Label */}
                <span className={`relative z-10 text-xs font-medium transition-all duration-300 ${
                  isActive ? 'font-bold scale-105 drop-shadow-sm' : 'group-hover:scale-105'
                }`}>
                  {tab.label}
                </span>

                {/* Active indicator dot */}
                {isActive && (
                  <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-white rounded-full shadow-lg animate-bounce" />
                )}

                {/* Interactive border on hover */}
                {!isActive && (
                  <div className="absolute inset-0 rounded-2xl border-2 border-emerald-400/0 group-hover:border-emerald-400/50 transition-all duration-300" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default BottomNav;
