import React from 'react';
import {
  Bookmark,
  Calendar,
  Heart,
  MapPin,
  Star,
  Target,
  TrendingUp,
  Users,
  Zap
} from 'lucide-react';

// QuickActions component - displays action cards, stats, and motivational banner
const QuickActions = ({ darkMode, onActionClick }) => {
  const actions = [
    {
      id: 'nearby',
      icon: MapPin,
      label: 'Nearby',
      color: 'from-blue-500 to-cyan-500',
      description: 'Find tasks near you',
    },
    {
      id: 'today',
      icon: Calendar,
      label: 'Today',
      color: 'from-orange-500 to-red-500',
      description: 'Available today',
    },
    {
      id: 'popular',
      icon: TrendingUp,
      label: 'Popular',
      color: 'from-purple-500 to-pink-500',
      description: 'Most joined',
    },
    {
      id: 'saved',
      icon: Bookmark,
      label: 'Saved',
      color: 'from-yellow-500 to-orange-500',
      description: 'Your bookmarks',
    },
  ];

  const stats = [
    { icon: Heart, label: 'Lives Helped', value: '1.2K', color: 'text-red-500' },
    { icon: Users, label: 'Active Volunteers', value: '850', color: 'text-blue-500' },
    { icon: Zap, label: 'Tasks Today', value: '24', color: 'text-yellow-500' },
    { icon: Target, label: 'Impact Score', value: '95%', color: 'text-green-500' },
  ];

  return (
    <div className="space-y-4">
      {/* Quick Action Buttons */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {actions.map((action, index) => {
          const Icon = action.icon;
          return (
            <button
              key={action.id}
              onClick={() => onActionClick(action.id)}
              style={{ animationDelay: `${index * 100}ms` }}
              className={`group relative overflow-hidden rounded-3xl p-6 transition-all duration-300 hover:scale-105 hover:shadow-2xl animate-scale-in ${
                darkMode
                  ? 'bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700/50'
                  : 'bg-white border border-gray-200/50'
              } shadow-professional`}
            >
              {/* Animated gradient overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br ${action.color} opacity-0 group-hover:opacity-15 transition-all duration-300`} />

              {/* Shimmer effect on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className={`absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent shimmer`} />
              </div>

              <div className="relative">
                <div className={`w-14 h-14 bg-gradient-to-br ${action.color} rounded-2xl flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                  <Icon className="w-7 h-7 text-white drop-shadow-md" />
                  {/* Icon ring decoration */}
                  <div className="absolute inset-0 rounded-2xl ring-2 ring-white/20 group-hover:ring-4 transition-all" />
                </div>
                <h3 className={`font-bold text-base mb-1 ${darkMode ? 'text-white' : 'text-gray-900'} group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:${action.color} transition-all`}>
                  {action.label}
                </h3>
                <p className="text-xs text-gray-500 leading-relaxed">{action.description}</p>
              </div>

              {/* Bottom accent line */}
              <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${action.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left`} />
            </button>
          );
        })}
      </div>

      {/* Community Stats */}
      <div className={`relative overflow-hidden rounded-3xl p-6 shadow-professional-lg ${
        darkMode
          ? 'bg-gradient-to-br from-gray-800 via-gray-900 to-gray-800'
          : 'bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50'
      } border ${darkMode ? 'border-gray-700/50' : 'border-emerald-200/50'}`}>
        {/* Decorative background pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)',
            backgroundSize: '32px 32px'
          }} />
        </div>

        <div className="relative">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center shadow-lg">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className={`font-bold text-lg ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  Community Impact
                </h3>
                <p className="text-xs text-gray-500">Real-time statistics</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </span>
              <span className="text-xs font-semibold text-emerald-500">Live</span>
            </div>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  className={`group relative p-4 rounded-2xl transition-all duration-300 hover:scale-105 ${
                    darkMode ? 'bg-gray-700/50 hover:bg-gray-700' : 'bg-white/50 hover:bg-white'
                  } backdrop-blur-sm`}
                >
                  <Icon className={`w-6 h-6 ${stat.color} mx-auto mb-2 group-hover:scale-110 transition-transform`} />
                  <p className={`text-2xl font-bold mb-1 ${darkMode ? 'text-white' : 'text-gray-900'} group-hover:scale-110 transition-transform`}>
                    {stat.value}
                  </p>
                  <p className="text-xs text-gray-500 font-medium">{stat.label}</p>
                  {/* Bottom accent */}
                  <div className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r ${stat.color.replace('text-', 'from-')} to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left`} />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Motivational Banner */}
      <div className={`relative overflow-hidden rounded-3xl p-8 shadow-2xl ${
        darkMode
          ? 'bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900'
          : 'bg-gradient-to-br from-purple-500 via-pink-500 to-rose-500'
      } text-white border ${darkMode ? 'border-purple-800/50' : 'border-white/20'}`}>
        {/* Animated background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent animate-pulse-subtle" />

        {/* Decorative elements */}
        <div className="absolute top-0 right-0 opacity-10 animate-float">
          <Heart className="w-40 h-40 transform rotate-12" />
        </div>
        <div className="absolute bottom-0 left-0 opacity-5">
          <Target className="w-32 h-32 transform -rotate-12" />
        </div>

        <div className="relative z-10">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-lg">
                <Zap className="w-7 h-7 text-white animate-bounce-subtle" />
              </div>
              <div>
                <h3 className="font-bold text-xl mb-1">Keep Up the Great Work!</h3>
                <p className="text-sm opacity-90">
                  You're making a real difference in your community
                </p>
              </div>
            </div>
          </div>

          <p className="text-sm opacity-90 mb-4 leading-relaxed">
            Every hour you volunteer creates lasting positive change. You're on track to reach your monthly goal!
          </p>

          {/* Progress section */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm font-semibold">
              <span>Monthly Goal Progress</span>
              <span className="text-lg">75%</span>
            </div>
            <div className="relative">
              <div className="h-3 bg-white/20 backdrop-blur-sm rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-yellow-400 via-orange-400 to-pink-400 rounded-full shadow-lg transition-all duration-1000 ease-out"
                  style={{ width: '75%' }}
                >
                  <div className="h-full w-full bg-gradient-to-r from-transparent via-white/30 to-transparent shimmer" />
                </div>
              </div>
              {/* Milestone markers */}
              <div className="absolute top-0 left-1/4 w-1 h-3 bg-white/40 rounded-full" />
              <div className="absolute top-0 left-1/2 w-1 h-3 bg-white/40 rounded-full" />
              <div className="absolute top-0 left-3/4 w-1 h-3 bg-white/40 rounded-full" />
            </div>
            <div className="flex items-center justify-between text-xs opacity-75">
              <span>7.5 hours completed</span>
              <span>10 hours goal</span>
            </div>
          </div>

          {/* Achievement badge */}
          <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-semibold">
            <Star className="w-4 h-4 fill-current" />
            <span>Almost there! +2.5 hours to go</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickActions;

