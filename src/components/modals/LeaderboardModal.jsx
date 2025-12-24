import React, { useState } from 'react';
import { Trophy, Medal, Award, TrendingUp, Users, X } from 'lucide-react';

const LeaderboardModal = ({ isOpen, onClose, darkMode }) => {
  const [activeTab, setActiveTab] = useState('weekly');

  if (!isOpen) return null;

  const leaderboardData = {
    weekly: [
      { rank: 1, name: 'Sarah Johnson', avatar: '👩', points: 450, hours: 15, level: 8, badge: '🏆' },
      { rank: 2, name: 'Michael Chen', avatar: '👨', points: 420, hours: 14, level: 7, badge: '🥈' },
      { rank: 3, name: 'Amara Okonkwo', avatar: '👩🏾', points: 395, hours: 13, level: 7, badge: '🥉' },
      { rank: 4, name: 'You', avatar: '😊', points: 380, hours: 12, level: 5, badge: '⭐', isCurrentUser: true },
      { rank: 5, name: 'David Smith', avatar: '👨🏻', points: 360, hours: 11, level: 6, badge: '⭐' },
      { rank: 6, name: 'Emma Wilson', avatar: '👩🏼', points: 340, hours: 10, level: 5, badge: '⭐' },
      { rank: 7, name: 'James Brown', avatar: '👨🏾', points: 320, hours: 9, level: 5, badge: '⭐' },
      { rank: 8, name: 'Sophia Lee', avatar: '👩🏻', points: 300, hours: 8, level: 4, badge: '⭐' },
    ],
    monthly: [
      { rank: 1, name: 'Michael Chen', avatar: '👨', points: 1850, hours: 62, level: 8, badge: '🏆' },
      { rank: 2, name: 'Sarah Johnson', avatar: '👩', points: 1720, hours: 58, level: 8, badge: '🥈' },
      { rank: 3, name: 'Amara Okonkwo', avatar: '👩🏾', points: 1650, hours: 55, level: 7, badge: '🥉' },
      { rank: 4, name: 'You', avatar: '😊', points: 1420, hours: 48, level: 5, badge: '⭐', isCurrentUser: true },
    ],
    allTime: [
      { rank: 1, name: 'Sarah Johnson', avatar: '👩', points: 8450, hours: 285, level: 12, badge: '🏆' },
      { rank: 2, name: 'Michael Chen', avatar: '👨', points: 7920, hours: 268, level: 11, badge: '🥈' },
      { rank: 3, name: 'Amara Okonkwo', avatar: '👩🏾', points: 7395, hours: 251, level: 10, badge: '🥉' },
      { rank: 7, name: 'You', avatar: '😊', points: 5680, hours: 192, level: 5, badge: '⭐', isCurrentUser: true },
    ],
  };

  const tabs = [
    { id: 'weekly', label: 'This Week' },
    { id: 'monthly', label: 'This Month' },
    { id: 'allTime', label: 'All Time' },
  ];

  const getRankColor = (rank) => {
    if (rank === 1) return 'from-yellow-400 to-orange-500';
    if (rank === 2) return 'from-gray-400 to-gray-500';
    if (rank === 3) return 'from-orange-400 to-orange-600';
    return 'from-gray-300 to-gray-400';
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className={`relative w-full max-w-3xl rounded-2xl shadow-2xl my-8 ${
          darkMode ? 'bg-gray-800' : 'bg-white'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className={`absolute top-4 right-4 p-2 rounded-full transition-colors z-10 ${
            darkMode
              ? 'bg-gray-700 hover:bg-gray-600 text-gray-300'
              : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
          }`}
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-14 h-14 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl flex items-center justify-center shadow-lg">
              <Trophy className="w-7 h-7 text-white" />
            </div>
            <div>
              <h2 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Community Leaderboard
              </h2>
              <p className="text-sm text-gray-500">See how you rank against other volunteers</p>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 py-2 px-4 rounded-xl font-semibold transition-all ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-md'
                    : darkMode
                    ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Stats Summary */}
        <div className="p-6 grid grid-cols-3 gap-4 border-b border-gray-200 dark:border-gray-700">
          <div className={`p-4 rounded-xl text-center ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <Users className="w-6 h-6 mx-auto mb-1 text-blue-500" />
            <p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              {leaderboardData[activeTab].length}
            </p>
            <p className="text-xs text-gray-500">Total Volunteers</p>
          </div>
          <div className={`p-4 rounded-xl text-center ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <Award className="w-6 h-6 mx-auto mb-1 text-green-500" />
            <p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              {leaderboardData[activeTab].reduce((sum, user) => sum + user.points, 0).toLocaleString()}
            </p>
            <p className="text-xs text-gray-500">Total Points</p>
          </div>
          <div className={`p-4 rounded-xl text-center ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <TrendingUp className="w-6 h-6 mx-auto mb-1 text-purple-500" />
            <p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              {leaderboardData[activeTab].reduce((sum, user) => sum + user.hours, 0)}h
            </p>
            <p className="text-xs text-gray-500">Total Hours</p>
          </div>
        </div>

        {/* Leaderboard List */}
        <div className="p-6 max-h-96 overflow-y-auto">
          <div className="space-y-3">
            {leaderboardData[activeTab].map((user) => (
              <div
                key={user.rank}
                className={`rounded-2xl p-4 transition-all ${
                  user.isCurrentUser
                    ? darkMode
                      ? 'bg-emerald-900/30 border-2 border-emerald-500'
                      : 'bg-emerald-50 border-2 border-emerald-500'
                    : darkMode
                    ? 'bg-gray-700 hover:bg-gray-600'
                    : 'bg-gray-50 hover:bg-gray-100'
                }`}
              >
                <div className="flex items-center gap-4">
                  {/* Rank Badge */}
                  <div className={`w-12 h-12 bg-gradient-to-br ${getRankColor(user.rank)} rounded-xl flex items-center justify-center shadow-md flex-shrink-0`}>
                    <span className="text-white font-bold text-lg">{user.badge}</span>
                  </div>

                  {/* Avatar */}
                  <div className="w-12 h-12 bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-600 dark:to-gray-700 rounded-full flex items-center justify-center text-2xl">
                    {user.avatar}
                  </div>

                  {/* User Info */}
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className={`font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        {user.name}
                      </h3>
                      {user.isCurrentUser && (
                        <span className="px-2 py-0.5 bg-emerald-500 text-white text-xs rounded-full font-semibold">
                          You
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-4 text-sm">
                      <span className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                        Level {user.level}
                      </span>
                      <span className="text-emerald-500 font-semibold">
                        {user.points} pts
                      </span>
                      <span className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                        {user.hours}h
                      </span>
                    </div>
                  </div>

                  {/* Rank Number */}
                  <div className={`text-3xl font-bold ${
                    user.rank <= 3 ? 'text-yellow-500' : 'text-gray-400'
                  }`}>
                    #{user.rank}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-200 dark:border-gray-700">
          <div className={`p-4 rounded-xl flex items-center gap-3 ${
            darkMode ? 'bg-blue-900/30 border border-blue-800' : 'bg-blue-50 border border-blue-200'
          }`}>
            <Medal className="w-6 h-6 text-blue-500 flex-shrink-0" />
            <div className="flex-1">
              <p className={`text-sm font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Keep volunteering to climb the ranks!
              </p>
              <p className="text-xs text-gray-500">
                Complete more tasks to earn points and level up
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeaderboardModal;

