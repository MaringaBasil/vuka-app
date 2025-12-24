import React from 'react';
import { TrendingUp, Users, Heart, Award } from 'lucide-react';

const StatsCounter = ({ darkMode, compact = false }) => {
  const stats = [
    {
      icon: Users,
      label: 'Active Volunteers',
      value: '2,547',
      color: 'text-blue-500',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Heart,
      label: 'Hours Volunteered',
      value: '12,384',
      color: 'text-red-500',
      gradient: 'from-red-500 to-pink-500',
    },
    {
      icon: Award,
      label: 'Tasks Completed',
      value: '856',
      color: 'text-yellow-500',
      gradient: 'from-yellow-500 to-orange-500',
    },
    {
      icon: TrendingUp,
      label: 'Impact Score',
      value: '98.5%',
      color: 'text-emerald-500',
      gradient: 'from-emerald-500 to-teal-500',
    },
  ];

  if (compact) {
    return (
      <div className="flex items-center gap-6">
        {stats.slice(0, 3).map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="flex items-center gap-2">
              <Icon className={`w-4 h-4 ${stat.color}`} />
              <div>
                <div className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {stat.value}
                </div>
                <div className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  {stat.label.split(' ')[0]}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div className={`rounded-3xl p-6 shadow-lg border animate-slide-up ${
      darkMode
        ? 'bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700/50'
        : 'bg-white border-gray-200'
    }`}>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className={`relative group p-4 rounded-2xl transition-all duration-300 hover:scale-105 ${
                darkMode ? 'bg-gray-700/50' : 'bg-gray-50'
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Icon */}
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center mb-3 shadow-lg group-hover:shadow-xl transition-shadow`}>
                <Icon className="w-6 h-6 text-white" />
              </div>

              {/* Stats */}
              <div>
                <p className={`text-2xl font-bold mb-1 ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  {stat.value}
                </p>
                <p className={`text-xs font-medium ${
                  darkMode ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  {stat.label}
                </p>
              </div>

              {/* Glow effect on hover */}
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${stat.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default StatsCounter;
