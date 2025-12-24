import React from 'react';
import { TrendingUp, Users, Target, Award, ArrowUp, ArrowDown, Zap, Heart, Star } from 'lucide-react';

const QuickStatsBar = ({ darkMode }) => {
  const stats = [
    {
      label: 'Active Today',
      value: '1,847',
      change: '+12%',
      trend: 'up',
      icon: Users,
      gradient: 'from-emerald-500 to-teal-500',
      bgGradient: 'from-emerald-500/10 to-teal-500/10',
      iconBg: 'bg-emerald-500',
    },
    {
      label: 'Tasks Completed',
      value: '342',
      change: '+8%',
      trend: 'up',
      icon: Target,
      gradient: 'from-blue-500 to-cyan-500',
      bgGradient: 'from-blue-500/10 to-cyan-500/10',
      iconBg: 'bg-blue-500',
    },
    {
      label: 'Impact Score',
      value: '9.2k',
      change: '+15%',
      trend: 'up',
      icon: TrendingUp,
      gradient: 'from-purple-500 to-pink-500',
      bgGradient: 'from-purple-500/10 to-pink-500/10',
      iconBg: 'bg-purple-500',
    },
    {
      label: 'Achievements',
      value: '28',
      change: '+3',
      trend: 'up',
      icon: Award,
      gradient: 'from-amber-500 to-orange-500',
      bgGradient: 'from-amber-500/10 to-orange-500/10',
      iconBg: 'bg-amber-500',
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 lg:gap-3 animate-fade-in">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        const TrendIcon = stat.trend === 'up' ? ArrowUp : ArrowDown;

        return (
          <div
            key={index}
            style={{ animationDelay: `${index * 80}ms` }}
            className={`relative group rounded-xl p-3.5 transition-all duration-300 hover:scale-[1.02] cursor-pointer overflow-hidden animate-slide-up ${
              darkMode
                ? 'bg-gray-800/60 hover:bg-gray-800/80 border border-gray-700/50'
                : 'bg-white/60 hover:bg-white/80 border border-gray-200/50'
            } shadow-md hover:shadow-lg backdrop-blur-xl`}
          >
            {/* Gradient overlay on hover */}
            <div className={`absolute inset-0 bg-gradient-to-br ${stat.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

            {/* Top accent line */}
            <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${stat.gradient} opacity-70`} />

            <div className="relative z-10">
              {/* Compact header with icon and trend */}
              <div className="flex items-center justify-between mb-2">
                <div className={`flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br ${stat.bgGradient} group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className={`w-4 h-4`} style={{ color: darkMode ? 'rgba(255,255,255,0.9)' : 'rgba(0,0,0,0.7)' }} />
                </div>
                <span className={`flex items-center gap-0.5 text-xs font-bold px-1.5 py-0.5 rounded-md ${
                  stat.trend === 'up'
                    ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                    : 'bg-red-500/15 text-red-600 dark:text-red-400'
                }`}>
                  <TrendIcon className="w-3 h-3" />
                  {stat.change}
                </span>
              </div>

              {/* Value */}
              <div className={`text-2xl font-bold mb-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                {stat.value}
              </div>

              {/* Label */}
              <span className={`text-xs font-semibold ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                {stat.label}
              </span>
            </div>

            {/* Animated glow effect */}
            <div className={`absolute inset-0 rounded-xl bg-gradient-to-r ${stat.gradient} opacity-0 group-hover:opacity-10 blur-md transition-opacity duration-300 -z-10`} />
          </div>
        );
      })}
    </div>
  );
};

export default QuickStatsBar;

