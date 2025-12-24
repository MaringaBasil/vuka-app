import React, { useState } from 'react';
import {
  User, Mail, MapPin, Calendar, Award, Trophy,
  Heart, Clock, TrendingUp, Settings, Share2,
  Camera, Shield, Star, Zap
} from 'lucide-react';
import LeaderboardModal from '../modals/LeaderboardModal';
import SettingsModal from '../modals/SettingsModal';
import ImpactStats from '../sections/ImpactStats';
import CalendarView from '../sections/CalendarView';

const ProfileScreen = ({
  userProfile,
  setUserProfile,
  darkMode,
  setDarkMode,
  showToast,
}) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  const badges = [
    { icon: '🌟', name: 'Rising Star', description: 'Completed 5 tasks', unlocked: true },
    { icon: '🔥', name: 'On Fire', description: '7 day streak', unlocked: true },
    { icon: '❤️', name: 'Community Hero', description: 'Helped 50 people', unlocked: true },
    { icon: '🏆', name: 'Champion', description: 'Top 10 volunteer', unlocked: false },
    { icon: '⚡', name: 'Lightning', description: 'Complete task in 1 hour', unlocked: false },
    { icon: '🎯', name: 'Focused', description: 'Complete 3 tasks in one day', unlocked: false },
  ];

  const recentActivity = [
    { id: 1, title: 'Served lunch at Community Kitchen', date: '2 days ago', points: 50, category: 'Food' },
    { id: 2, title: 'Taught coding to kids', date: '5 days ago', points: 75, category: 'Education' },
    { id: 3, title: 'Park cleanup drive', date: '1 week ago', points: 40, category: 'Environment' },
  ];


  return (
    <div className={`space-y-6 animate-fade-in min-h-screen py-8 px-2 sm:px-6 md:px-12 ${darkMode ? 'bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white' : 'bg-gradient-to-br from-orange-50/30 via-amber-50/30 to-white/80 text-gray-900'}`}>
      {/* Page Header - Web App Style */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className={`text-2xl lg:text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            My Profile
          </h1>
          <p className={`text-sm mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Track your impact and achievements
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowSettings(true)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all ${
              darkMode
                ? 'bg-gray-800 hover:bg-gray-700 text-gray-300'
                : 'bg-white hover:bg-gray-50 text-gray-700'
            } shadow-md hover:shadow-lg`}
          >
            <Settings className="w-4 h-4" />
            <span className="hidden sm:inline">Settings</span>
          </button>
        </div>
      </div>

      {/* Profile Header - Enhanced with gradient background */}
      <div className={`relative overflow-hidden rounded-3xl shadow-2xl ${
        darkMode
          ? 'bg-gradient-to-br from-gray-800 via-gray-900 to-gray-800'
          : 'bg-gradient-to-br from-white via-emerald-50/30 to-white'
      } border ${darkMode ? 'border-gray-700/50' : 'border-gray-200/50'}`}>
        {/* Decorative background pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)',
            backgroundSize: '32px 32px'
          }} />
        </div>

        <div className="relative p-8">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 mb-6">
            <div className="flex items-start gap-6">
              <div className="relative group">
                {/* Avatar with enhanced gradient and glow effect */}
                <div className="w-28 h-28 bg-gradient-to-br from-emerald-400 via-teal-500 to-cyan-500 rounded-3xl flex items-center justify-center shadow-2xl ring-4 ring-white/20 dark:ring-gray-700/50 group-hover:scale-105 transition-transform duration-300">
                  <User className="w-14 h-14 text-white drop-shadow-lg" />
                </div>
                {/* Enhanced camera button */}
                <button className="absolute -bottom-2 -right-2 w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center shadow-xl hover:shadow-2xl hover:scale-110 transition-all duration-300 ring-4 ring-white dark:ring-gray-800 group">
                  <Camera className="w-5 h-5 text-white" />
                </button>
                {/* Online status indicator */}
                <div className="absolute top-1 right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white dark:border-gray-800 shadow-lg animate-pulse" />
              </div>
            <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h1 className={`text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-600 to-teal-600 dark:from-emerald-400 dark:to-teal-400`}>
                    {userProfile.name || 'Volunteer Hero'}
                  </h1>
                  {/* Verified badge */}
                  <div className="flex items-center justify-center w-7 h-7 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full shadow-lg">
                    <Shield className="w-4 h-4 text-white fill-current" />
                  </div>
                </div>

                <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                  Community Champion • Joined Jan 2024
                </p>

                <div className="flex flex-col gap-2 mb-4">
                  <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center shadow-md">
                      <Mail className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-sm font-medium">{userProfile.email || 'volunteer@vuka.com'}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                    <div className="w-8 h-8 bg-gradient-to-br from-red-500 to-pink-500 rounded-xl flex items-center justify-center shadow-md">
                      <MapPin className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-sm font-medium">Johannesburg, South Africa</span>
                  </div>
                </div>

                {/* Enhanced badges with gradients */}
                <div className="flex flex-wrap gap-2">
                  <div className="px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-full text-sm font-bold shadow-lg hover:shadow-xl transition-shadow flex items-center gap-2">
                    <Zap className="w-4 h-4" />
                    Level {userProfile.level || 5}
                  </div>
                  <div className="px-4 py-2 bg-gradient-to-r from-violet-500 to-purple-500 text-white rounded-full text-sm font-bold shadow-lg hover:shadow-xl transition-shadow flex items-center gap-2">
                    <Award className="w-4 h-4" />
                    {userProfile.points || 450} Points
                  </div>
                  <div className="px-4 py-2 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-full text-sm font-bold shadow-lg hover:shadow-xl transition-shadow flex items-center gap-2">
                    <Star className="w-4 h-4 fill-current" />
                    {userProfile.streak || 12} Day Streak
                  </div>
                </div>
              </div>
          </div>

            {/* Enhanced action buttons */}
            <div className="flex gap-3">
              <button
                onClick={() => setShowLeaderboard(true)}
                className="group relative overflow-hidden px-5 py-2.5 bg-gradient-to-r from-yellow-400 to-orange-500 text-white rounded-2xl font-semibold shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 flex items-center gap-2"
                title="View Leaderboard"
              >
                <Trophy className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                <span className="hidden sm:inline">Leaderboard</span>
              </button>
              <button
                onClick={() => showToast('Profile shared!')}
                className={`p-3 rounded-2xl transition-all duration-300 hover:scale-105 shadow-md hover:shadow-lg ${
                  darkMode ? 'bg-gray-700/80 hover:bg-gray-600 backdrop-blur-sm' : 'bg-white/80 hover:bg-gray-50 backdrop-blur-sm'
                }`}
                title="Share Profile"
              >
                <Share2 className="w-5 h-5" />
              </button>
              <button
                onClick={() => setShowSettings(true)}
                className={`p-3 rounded-2xl transition-all duration-300 hover:scale-105 hover:rotate-90 shadow-md hover:shadow-lg ${
                  darkMode ? 'bg-gray-700/80 hover:bg-gray-600 backdrop-blur-sm' : 'bg-white/80 hover:bg-gray-50 backdrop-blur-sm'
                }`}
                title="Settings"
              >
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Bio with better styling */}
          <div className={`mt-6 p-4 rounded-2xl ${
            darkMode ? 'bg-gray-700/50 backdrop-blur-sm' : 'bg-white/50 backdrop-blur-sm'
          }`}>
            <p className={`text-sm leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              {userProfile.bio || 'Passionate about making a difference in my community. Love helping others and spreading positivity! 🌟'}
            </p>
          </div>

          {/* Enhanced stats cards with gradients */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
            {[
              { icon: Heart, label: 'Lives Impacted', value: '127', gradient: 'from-rose-500 to-pink-600', bg: 'from-rose-50 to-pink-50' },
              { icon: Clock, label: 'Total Hours', value: userProfile.hours || '23', gradient: 'from-blue-500 to-indigo-600', bg: 'from-blue-50 to-indigo-50' },
              { icon: Award, label: 'Tasks Completed', value: '12', gradient: 'from-emerald-500 to-teal-600', bg: 'from-emerald-50 to-teal-50' },
              { icon: TrendingUp, label: 'Current Streak', value: `${userProfile.streak || '12'}`, gradient: 'from-orange-500 to-amber-600', bg: 'from-orange-50 to-amber-50' },
            ].map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  className={`group relative overflow-hidden rounded-2xl p-5 shadow-lg hover:shadow-2xl transition-all duration-300 card-hover ${
                    darkMode
                      ? 'bg-gradient-to-br from-gray-700/80 to-gray-800/80 backdrop-blur-sm'
                      : `bg-gradient-to-br ${stat.bg}`
                  }`}
                >
                  <div className="relative z-10">
                    <div className={`w-12 h-12 bg-gradient-to-br ${stat.gradient} rounded-2xl flex items-center justify-center shadow-lg mb-3 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <p className={`text-xs font-semibold mb-1 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      {stat.label}
                    </p>
                    <p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      {stat.value}
                    </p>
                  </div>
                  {/* Decorative gradient overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Enhanced Tabs with icons */}
      <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2">
        {[
          { id: 'overview', label: 'Overview', icon: User },
          { id: 'impact', label: 'Impact', icon: TrendingUp },
          { id: 'calendar', label: 'Calendar', icon: Calendar },
          { id: 'badges', label: 'Badges', icon: Award },
          { id: 'history', label: 'History', icon: Clock },
        ].map(tab => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`group flex items-center gap-2 px-6 py-3 rounded-2xl font-semibold transition-all whitespace-nowrap shadow-md hover:shadow-lg ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 text-white scale-105'
                  : darkMode
                  ? 'bg-gray-800/80 backdrop-blur-sm text-gray-300 hover:bg-gray-700 hover:scale-105'
                  : 'bg-white/80 backdrop-blur-sm text-gray-700 hover:bg-gray-50 hover:scale-105'
              }`}
            >
              <Icon className={`w-5 h-5 ${activeTab === tab.id ? '' : 'group-hover:scale-110'} transition-transform`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Content Based on Active Tab */}
      {activeTab === 'overview' && (
        <div className="space-y-4">
          {/* Impact Summary */}
          <div className={`rounded-2xl p-6 shadow-lg ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
            <h3 className={`text-lg font-bold mb-4 flex items-center gap-2 ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              <TrendingUp className="w-5 h-5 text-emerald-500" />
              Your Impact This Month
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className={darkMode ? 'text-gray-300' : 'text-gray-600'}>Tasks Completed</span>
                <span className="font-bold text-emerald-500">8 / 10 goal</span>
              </div>
              <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-emerald-500 to-teal-500" style={{ width: '80%' }} />
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className={`rounded-2xl p-6 shadow-lg ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
            <h3 className={`text-lg font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Recent Activity
            </h3>
            <div className="space-y-3">
              {recentActivity.map(activity => (
                <div key={activity.id} className={`flex items-center justify-between p-3 rounded-xl ${
                  darkMode ? 'bg-gray-700' : 'bg-gray-50'
                }`}>
                  <div className="flex-1">
                    <h4 className={`font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      {activity.title}
                    </h4>
                    <p className="text-xs text-gray-500">{activity.date} • {activity.category}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-emerald-500 font-bold">+{activity.points}</p>
                    <p className="text-xs text-gray-500">points</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
      {activeTab === 'impact' && (
        <ImpactStats darkMode={darkMode} userProfile={userProfile} />
      )}

      {activeTab === 'calendar' && (
        <CalendarView darkMode={darkMode} tasks={[]} onTaskClick={(task) => showToast(`Opening: ${task.title}`)} />
      )}

      {activeTab === 'badges' && (
        <div className={`rounded-2xl p-6 shadow-lg ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
          <h3 className={`text-lg font-bold mb-4 flex items-center gap-2 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            <Trophy className="w-5 h-5 text-yellow-500" />
            Achievements & Badges
          </h3>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
            {badges.map((badge, index) => (
              <div
                key={index}
                className={`p-4 rounded-xl text-center transition-all ${
                  badge.unlocked
                    ? darkMode
                      ? 'bg-gradient-to-br from-gray-700 to-gray-600 shadow-md'
                      : 'bg-gradient-to-br from-yellow-50 to-orange-50 shadow-md'
                    : darkMode
                    ? 'bg-gray-700 opacity-50'
                    : 'bg-gray-100 opacity-50'
                }`}
              >
                <div className={`text-4xl mb-2 ${!badge.unlocked && 'grayscale'}`}>
                  {badge.icon}
                </div>
                <h4 className={`font-bold text-sm mb-1 ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  {badge.name}
                </h4>
                <p className="text-xs text-gray-500">{badge.description}</p>
                {badge.unlocked && (
                  <div className="mt-2 flex items-center justify-center gap-1 text-emerald-500">
                    <Shield className="w-3 h-3" />
                    <span className="text-xs font-semibold">Unlocked</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'history' && (
        <div className={`rounded-2xl p-6 shadow-lg ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
          <h3 className={`text-lg font-bold mb-4 flex items-center gap-2 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            <Calendar className="w-5 h-5 text-blue-500" />
            Volunteering History
          </h3>
          <div className="space-y-4">
            {recentActivity.map(activity => (
              <div key={activity.id} className={`border-l-4 border-emerald-500 pl-4 py-2`}>
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className={`font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      {activity.title}
                    </h4>
                    <p className="text-sm text-gray-500">{activity.date}</p>
                    <div className="flex gap-2 mt-2">
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        darkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-700'
                      }`}>
                        {activity.category}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-emerald-500">
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Leaderboard Modal */}
      <LeaderboardModal
        isOpen={showLeaderboard}
        onClose={() => setShowLeaderboard(false)}
        darkMode={darkMode}
      />

      {/* Settings Modal */}
      <SettingsModal
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        userProfile={userProfile}
        setUserProfile={setUserProfile}
        showToast={showToast}
      />
    </div>
  );
};

export default ProfileScreen;
