import React, { useState } from 'react';
import { Award, Lock, Check, Star, Crown, Zap, Heart, Trophy } from 'lucide-react';

const AchievementShowcase = ({ darkMode, userProfile = {} }) => {
  const [showAll, setShowAll] = useState(false);

  const achievements = [
    {
      id: 1,
      name: 'First Step',
      description: 'Complete your first volunteer task',
      icon: Star,
      unlocked: true,
      progress: 100,
      color: 'yellow',
      rarity: 'common',
    },
    {
      id: 2,
      name: 'Week Warrior',
      description: 'Volunteer for 7 consecutive days',
      icon: Zap,
      unlocked: true,
      progress: 100,
      color: 'blue',
      rarity: 'rare',
    },
    {
      id: 3,
      name: 'Helping Hand',
      description: 'Help 50 people in need',
      icon: Heart,
      unlocked: true,
      progress: 100,
      color: 'rose',
      rarity: 'epic',
    },
    {
      id: 4,
      name: 'Community Leader',
      description: 'Organize 10 volunteer events',
      icon: Crown,
      unlocked: false,
      progress: 60,
      color: 'purple',
      rarity: 'legendary',
    },
    {
      id: 5,
      name: 'Century Club',
      description: 'Complete 100 volunteer hours',
      icon: Trophy,
      unlocked: false,
      progress: 78,
      color: 'emerald',
      rarity: 'epic',
    },
    {
      id: 6,
      name: 'Social Butterfly',
      description: 'Recruit 20 friends to volunteer',
      icon: Award,
      unlocked: false,
      progress: 35,
      color: 'orange',
      rarity: 'rare',
    },
  ];

  const displayedAchievements = showAll ? achievements : achievements.slice(0, 3);

  const rarityColors = {
    common: 'from-gray-400 to-gray-500',
    rare: 'from-blue-400 to-blue-600',
    epic: 'from-purple-400 to-pink-500',
    legendary: 'from-yellow-400 to-orange-500',
  };

  return (
    <div className={`rounded-2xl p-6 ${
      darkMode ? 'bg-gray-800/50 backdrop-blur-xl border border-gray-700/50' : 'bg-white/50 backdrop-blur-xl border border-gray-200/50'
    } shadow-xl`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <h3 className={`text-lg font-bold flex items-center gap-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
          <Award className="w-5 h-5 text-yellow-500" />
          Achievements
        </h3>
        <span className={`text-sm px-3 py-1 rounded-full ${
          darkMode ? 'bg-yellow-900/30 text-yellow-400' : 'bg-yellow-100 text-yellow-700'
        }`}>
          {achievements.filter(a => a.unlocked).length}/{achievements.length}
        </span>
      </div>

      {/* Achievement Grid */}
      <div className="space-y-3">
        {displayedAchievements.map((achievement) => {
          const Icon = achievement.icon;

          return (
            <div
              key={achievement.id}
              className={`relative group rounded-xl p-4 transition-all duration-300 ${
                achievement.unlocked
                  ? darkMode ? 'bg-gray-700/50 hover:bg-gray-700' : 'bg-gray-50 hover:bg-gray-100'
                  : darkMode ? 'bg-gray-800/30 hover:bg-gray-800/50' : 'bg-gray-100/50 hover:bg-gray-100'
              } ${achievement.unlocked ? 'cursor-pointer hover:scale-105' : 'cursor-not-allowed opacity-75'}`}
            >
              <div className="flex items-start gap-3">
                {/* Icon */}
                <div className={`relative flex-shrink-0 ${achievement.unlocked ? '' : 'grayscale opacity-50'}`}>
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${
                    achievement.unlocked
                      ? rarityColors[achievement.rarity]
                      : 'from-gray-400 to-gray-500'
                  } ${achievement.unlocked && 'shadow-lg animate-pulse-slow'}`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  {achievement.unlocked && (
                    <div className="absolute -top-1 -right-1 bg-emerald-500 rounded-full p-1">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                  )}
                  {!achievement.unlocked && (
                    <div className="absolute -top-1 -right-1 bg-gray-500 rounded-full p-1">
                      <Lock className="w-3 h-3 text-white" />
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h4 className={`font-semibold text-sm ${
                      darkMode ? 'text-white' : 'text-gray-900'
                    } ${!achievement.unlocked && 'opacity-70'}`}>
                      {achievement.name}
                    </h4>
                    <span className={`text-xs px-2 py-0.5 rounded-full capitalize ${
                      achievement.rarity === 'legendary' ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white' :
                      achievement.rarity === 'epic' ? 'bg-gradient-to-r from-purple-400 to-pink-500 text-white' :
                      achievement.rarity === 'rare' ? 'bg-gradient-to-r from-blue-400 to-blue-600 text-white' :
                      darkMode ? 'bg-gray-600 text-gray-300' : 'bg-gray-300 text-gray-700'
                    }`}>
                      {achievement.rarity}
                    </span>
                  </div>

                  <p className={`text-xs mb-2 ${
                    darkMode ? 'text-gray-400' : 'text-gray-600'
                  } ${!achievement.unlocked && 'opacity-70'}`}>
                    {achievement.description}
                  </p>

                  {/* Progress Bar */}
                  {!achievement.unlocked && (
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className={darkMode ? 'text-gray-500' : 'text-gray-600'}>
                          Progress
                        </span>
                        <span className={darkMode ? 'text-gray-400' : 'text-gray-700'}>
                          {achievement.progress}%
                        </span>
                      </div>
                      <div className={`h-2 rounded-full overflow-hidden ${
                        darkMode ? 'bg-gray-700' : 'bg-gray-200'
                      }`}>
                        <div
                          className={`h-full bg-gradient-to-r ${rarityColors[achievement.rarity]} transition-all duration-500`}
                          style={{ width: `${achievement.progress}%` }}
                        />
                      </div>
                    </div>
                  )}

                  {achievement.unlocked && (
                    <div className="flex items-center gap-1 text-xs text-emerald-500 font-semibold">
                      <Check className="w-3 h-3" />
                      Unlocked
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Show More Button */}
      {achievements.length > 3 && (
        <button
          onClick={() => setShowAll(!showAll)}
          className={`w-full mt-4 px-4 py-2 rounded-xl font-semibold text-sm transition-all hover:scale-105 ${
            darkMode
              ? 'bg-gray-700 hover:bg-gray-600 text-gray-300'
              : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
          }`}
        >
          {showAll ? 'Show Less' : `Show ${achievements.length - 3} More`}
        </button>
      )}
    </div>
  );
};

export default AchievementShowcase;

