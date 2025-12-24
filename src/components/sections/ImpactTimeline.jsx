import React from 'react';
import { Clock, CheckCircle, Heart, Users, Award } from 'lucide-react';

const ImpactTimeline = ({ darkMode }) => {
  const activities = [
    {
      id: 1,
      type: 'completed',
      title: 'Beach Cleanup Drive',
      description: 'Collected 45kg of plastic waste',
      time: '2 hours ago',
      icon: CheckCircle,
      color: 'emerald',
      impact: '+50 XP',
    },
    {
      id: 2,
      type: 'joined',
      title: 'Food Distribution',
      description: 'Joined with 5 friends',
      time: '5 hours ago',
      icon: Users,
      color: 'blue',
      impact: '+20 XP',
    },
    {
      id: 3,
      type: 'donated',
      title: 'Hope Foundation',
      description: 'Donated R500',
      time: '1 day ago',
      icon: Heart,
      color: 'rose',
      impact: '+100 XP',
    },
    {
      id: 4,
      type: 'achievement',
      title: 'Week Warrior Badge',
      description: '7 days streak achieved!',
      time: '2 days ago',
      icon: Award,
      color: 'yellow',
      impact: '+200 XP',
    },
  ];

  return (
    <div className={`rounded-2xl p-6 ${
      darkMode ? 'bg-gray-800/50 backdrop-blur-xl border border-gray-700/50' : 'bg-white/50 backdrop-blur-xl border border-gray-200/50'
    } shadow-xl`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <h3 className={`text-lg font-bold flex items-center gap-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
          <Clock className="w-5 h-5 text-emerald-500" />
          Your Impact Timeline
        </h3>
        <button className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition-all hover:scale-105 ${
          darkMode ? 'bg-gray-700 hover:bg-gray-600 text-gray-300' : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
        }`}>
          View All
        </button>
      </div>

      {/* Timeline */}
      <div className="relative space-y-4">
        {/* Timeline Line */}
        <div className={`absolute left-[11px] top-2 bottom-2 w-0.5 ${
          darkMode ? 'bg-gray-700' : 'bg-gray-200'
        }`} />

        {activities.map((activity, index) => {
          const Icon = activity.icon;
          const colorClasses = {
            emerald: 'from-emerald-500 to-teal-500',
            blue: 'from-blue-500 to-indigo-500',
            rose: 'from-rose-500 to-pink-500',
            yellow: 'from-yellow-500 to-orange-500',
          };

          return (
            <div
              key={activity.id}
              className="relative pl-8 group"
              style={{
                animationDelay: `${index * 100}ms`,
                animation: 'slideInRight 0.5s ease-out'
              }}
            >
              {/* Timeline Dot */}
              <div className={`absolute left-0 top-1 w-6 h-6 rounded-full bg-gradient-to-r ${colorClasses[activity.color]} flex items-center justify-center shadow-lg group-hover:scale-125 transition-transform z-10`}>
                <Icon className="w-3 h-3 text-white" />
              </div>

              {/* Timeline Glow */}
              <div className={`absolute left-0 top-1 w-6 h-6 rounded-full bg-gradient-to-r ${colorClasses[activity.color]} opacity-50 animate-ping`} />

              {/* Content Card */}
              <div className={`rounded-xl p-4 transition-all duration-300 group-hover:scale-105 ${
                darkMode ? 'bg-gray-700/50 hover:bg-gray-700' : 'bg-gray-50 hover:bg-gray-100'
              }`}>
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h4 className={`font-semibold text-sm ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {activity.title}
                  </h4>
                  <span className={`text-xs px-2 py-1 rounded-full font-semibold bg-gradient-to-r ${colorClasses[activity.color]} text-white whitespace-nowrap`}>
                    {activity.impact}
                  </span>
                </div>

                <p className={`text-xs mb-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  {activity.description}
                </p>

                <div className="flex items-center gap-2">
                  <Clock className={`w-3 h-3 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`} />
                  <span className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                    {activity.time}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Summary Footer */}
      <div className={`mt-6 pt-4 border-t ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
        <div className="grid grid-cols-3 gap-3 text-center">
          <div>
            <div className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              12
            </div>
            <div className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              This Week
            </div>
          </div>
          <div>
            <div className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              47
            </div>
            <div className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              This Month
            </div>
          </div>
          <div>
            <div className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              156
            </div>
            <div className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              All Time
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImpactTimeline;

