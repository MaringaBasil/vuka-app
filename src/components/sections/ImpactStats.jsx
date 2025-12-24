import React from 'react';
import { TrendingUp, Award, Heart, Zap, Target, Star } from 'lucide-react';

const ImpactStats = ({ darkMode, userProfile }) => {
  const stats = [
    {
      label: 'Total Impact Score',
      value: '850',
      change: '+12%',
      trending: 'up',
      icon: Target,
      color: 'from-emerald-500 to-teal-500',
      description: 'Your overall contribution',
    },
    {
      label: 'Lives Touched',
      value: '127',
      change: '+8',
      trending: 'up',
      icon: Heart,
      color: 'from-red-500 to-pink-500',
      description: 'People directly helped',
    },
    {
      label: 'Community Rank',
      value: '#4',
      change: '+2',
      trending: 'up',
      icon: Award,
      color: 'from-yellow-500 to-orange-500',
      description: 'Out of 850 volunteers',
    },
    {
      label: 'Response Rate',
      value: '95%',
      change: '+3%',
      trending: 'up',
      icon: Zap,
      color: 'from-blue-500 to-purple-500',
      description: 'Task completion rate',
    },
  ];

  const monthlyData = [
    { month: 'Jan', hours: 15, tasks: 5 },
    { month: 'Feb', hours: 18, tasks: 6 },
    { month: 'Mar', hours: 22, tasks: 7 },
    { month: 'Apr', hours: 20, tasks: 6 },
    { month: 'May', hours: 25, tasks: 8 },
    { month: 'Jun', hours: 23, tasks: 7 },
  ];

  const maxHours = Math.max(...monthlyData.map(d => d.hours));

  return (
    <div className="space-y-6">
      {/* Impact Score Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className={`relative overflow-hidden rounded-2xl p-6 shadow-lg ${
                darkMode ? 'bg-gray-800' : 'bg-white'
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <p className={`text-sm font-medium mb-1 ${
                    darkMode ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    {stat.label}
                  </p>
                  <h3 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {stat.value}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">{stat.description}</p>
                </div>
                <div className={`w-14 h-14 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center shadow-lg`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>
              </div>

              {/* Change Indicator */}
              <div className="flex items-center gap-2">
                <span className={`flex items-center gap-1 text-sm font-semibold ${
                  stat.trending === 'up' ? 'text-green-500' : 'text-red-500'
                }`}>
                  <TrendingUp className={`w-4 h-4 ${stat.trending === 'down' && 'rotate-180'}`} />
                  {stat.change}
                </span>
                <span className="text-xs text-gray-500">vs last month</span>
              </div>

              {/* Background Decoration */}
              <div className={`absolute top-0 right-0 opacity-5`}>
                <Icon className="w-32 h-32 transform rotate-12" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Activity Chart */}
      <div className={`rounded-2xl p-6 shadow-lg ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Monthly Activity
            </h3>
            <p className="text-sm text-gray-500">Your volunteering trends</p>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-gradient-to-r from-emerald-500 to-teal-500 rounded" />
              <span className={darkMode ? 'text-gray-300' : 'text-gray-600'}>Hours</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded" />
              <span className={darkMode ? 'text-gray-300' : 'text-gray-600'}>Tasks</span>
            </div>
          </div>
        </div>

        {/* Bar Chart */}
        <div className="flex items-end justify-between gap-3 h-40">
          {monthlyData.map((data, index) => (
            <div key={index} className="flex-1 flex flex-col items-center gap-2">
              {/* Hours Bar */}
              <div className="relative w-full flex items-end gap-1">
                <div
                  className="flex-1 bg-gradient-to-t from-emerald-500 to-teal-500 rounded-t-lg transition-all duration-500 hover:scale-105"
                  style={{ height: `${(data.hours / maxHours) * 100}%`, minHeight: '20px' }}
                >
                  <div className="flex items-center justify-center h-full">
                    <span className="text-xs font-bold text-white">{data.hours}h</span>
                  </div>
                </div>
                {/* Tasks Indicator */}
                <div
                  className="w-2 bg-gradient-to-t from-blue-500 to-purple-500 rounded-t-lg transition-all duration-500"
                  style={{ height: `${(data.tasks / 8) * 100}%`, minHeight: '15px' }}
                />
              </div>
              {/* Month Label */}
              <span className={`text-xs font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                {data.month}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Milestones */}
      <div className={`rounded-2xl p-6 shadow-lg ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <h3 className={`text-lg font-bold mb-4 flex items-center gap-2 ${
          darkMode ? 'text-white' : 'text-gray-900'
        }`}>
          <Star className="w-5 h-5 text-yellow-500" />
          Recent Milestones
        </h3>
        <div className="space-y-3">
          {[
            { title: '100 Hours Milestone!', date: 'Achieved 2 days ago', icon: '🎉', color: 'bg-purple-100 dark:bg-purple-900' },
            { title: 'Top 10 Volunteer', date: 'Achieved 1 week ago', icon: '🏆', color: 'bg-yellow-100 dark:bg-yellow-900' },
            { title: '50 Lives Impacted', date: 'Achieved 2 weeks ago', icon: '❤️', color: 'bg-red-100 dark:bg-red-900' },
          ].map((milestone, index) => (
            <div
              key={index}
              className={`flex items-center gap-3 p-3 rounded-xl ${
                darkMode ? 'bg-gray-700' : 'bg-gray-50'
              }`}
            >
              <div className={`w-12 h-12 ${milestone.color} rounded-xl flex items-center justify-center text-2xl`}>
                {milestone.icon}
              </div>
              <div className="flex-1">
                <h4 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {milestone.title}
                </h4>
                <p className="text-sm text-gray-500">{milestone.date}</p>
              </div>
              <Star className="w-5 h-5 text-yellow-500 fill-current" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ImpactStats;

