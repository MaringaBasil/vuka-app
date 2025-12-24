import React from 'react';
import { Heart, Users, Leaf, HandHeart } from 'lucide-react';

const StatsBar = ({ userProfile, darkMode }) => {
  const stats = [
    {
      icon: Heart,
      label: 'Impact',
      value: userProfile.level || 0,
      suffix: 'pts',
      color: 'from-rose-500 to-pink-600',
      glowColor: 'rose',
      emoji: '❤️'
    },
    {
      icon: Users,
      label: 'Community',
      value: userProfile.streak || 0,
      suffix: 'acts',
      color: 'from-blue-500 to-indigo-600',
      glowColor: 'blue',
      emoji: '🤝'
    },
    {
      icon: Leaf,
      label: 'Nature',
      value: userProfile.points || 0,
      suffix: 'trees',
      color: 'from-emerald-500 to-teal-600',
      glowColor: 'emerald',
      emoji: '🌱'
    },
    {
      icon: HandHeart,
      label: 'Hours',
      value: userProfile.hours || 0,
      suffix: 'hrs',
      color: 'from-violet-500 to-purple-600',
      glowColor: 'violet',
      emoji: '⏱️'
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <div
            key={index}
            style={{ animationDelay: `${index * 80}ms` }}
            className={`group relative overflow-hidden rounded-2xl transition-all duration-300 hover:scale-[1.02] animate-slide-up ${
              darkMode
                ? 'bg-gray-800/40 hover:bg-gray-800/60 border border-gray-700/50'
                : 'bg-white/60 hover:bg-white/80 border border-gray-200/50'
            } backdrop-blur-xl shadow-lg hover:shadow-xl`}
          >
            {/* Animated gradient glow */}
            <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />

            {/* Top gradient accent */}
            <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${stat.color} opacity-60`} />

            <div className="relative p-4 flex items-center gap-3">
              {/* Compact icon with glow effect */}
              <div className={`relative flex-shrink-0`}>
                <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-6 h-6 text-white" strokeWidth={2.5} />
                </div>
                {/* Pulsing glow */}
                <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} rounded-xl blur-md opacity-40 group-hover:opacity-60 transition-opacity -z-10`} />
              </div>

              {/* Stats content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline gap-1.5 mb-0.5">
                  <span className={`text-2xl font-black tracking-tight ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {stat.value}
                  </span>
                  <span className={`text-xs font-bold ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    {stat.suffix}
                  </span>
                </div>
                <p className={`text-xs font-semibold uppercase tracking-wide ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  {stat.label}
                </p>
              </div>

              {/* Emoji indicator */}
              <div className="flex-shrink-0 text-xl opacity-60 group-hover:opacity-100 group-hover:scale-125 transition-all duration-300">
                {stat.emoji}
              </div>
            </div>

            {/* Bottom progress indicator */}
            <div className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r ${stat.color} transform origin-left transition-transform duration-500`}
              style={{
                transform: `scaleX(${(stat.value % 100) / 100})`,
                opacity: 0.7
              }}
            />
          </div>
        );
      })}
    </div>
  );
};

export default StatsBar;

