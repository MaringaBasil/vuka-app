import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Award,
  Star,
  Trophy,
  Target,
  Heart,
  Users,
  TrendingUp,
  Zap,
  Crown,
  Shield,
  X,
  Sparkles
} from 'lucide-react';

const AchievementPopup = ({ achievement, darkMode, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 5000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0, y: -100, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -100, scale: 0.8 }}
      className={`fixed top-24 left-1/2 transform -translate-x-1/2 z-[90] w-full max-w-md p-4`}
    >
      <div className={`relative overflow-hidden rounded-3xl shadow-2xl border-2 ${
        darkMode
          ? 'bg-gray-800 border-yellow-500/50'
          : 'bg-white border-yellow-400/50'
      }`}>
        {/* Animated background */}
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/20 via-orange-500/20 to-red-500/20 animate-pulse" />

        {/* Confetti effect */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ y: -20, x: Math.random() * 300, rotate: 0 }}
              animate={{
                y: 400,
                x: Math.random() * 300,
                rotate: Math.random() * 720,
              }}
              transition={{
                duration: 2 + Math.random(),
                delay: Math.random() * 0.5,
              }}
              className="absolute w-2 h-2 rounded-full"
              style={{
                background: ['#FFD700', '#FFA500', '#FF69B4', '#00CED1'][Math.floor(Math.random() * 4)],
              }}
            />
          ))}
        </div>

        <div className="relative z-10 p-6">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-xl bg-black/20 hover:bg-black/30 transition-colors"
          >
            <X className="w-4 h-4 text-white" />
          </button>

          <div className="text-center space-y-4">
            {/* Achievement Icon */}
            <motion.div
              animate={{
                rotate: [0, -10, 10, -10, 10, 0],
                scale: [1, 1.1, 1, 1.1, 1],
              }}
              transition={{ duration: 0.6, repeat: Infinity, repeatDelay: 3 }}
              className="inline-flex"
            >
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-yellow-400 via-orange-400 to-red-400 flex items-center justify-center shadow-2xl">
                <Award className="w-10 h-10 text-white" />
              </div>
            </motion.div>

            <div>
              <h3 className="text-2xl font-bold text-yellow-500 mb-2">
                Achievement Unlocked! 🎉
              </h3>
              <p className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                {achievement.title}
              </p>
              <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                {achievement.description}
              </p>
            </div>

            {/* XP Reward */}
            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold`}>
              <Star className="w-4 h-4 fill-current" />
              +{achievement.xp} XP
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const GamificationSystem = ({ darkMode, userProfile, setUserProfile }) => {
  const [showAchievement, setShowAchievement] = useState(false);
  const [currentAchievement, setCurrentAchievement] = useState(null);

  const achievements = [
    {
      id: 'first_task',
      title: 'Getting Started',
      description: 'Complete your first volunteer task',
      icon: Heart,
      xp: 50,
      unlocked: false
    },
    {
      id: 'five_tasks',
      title: 'Rising Star',
      description: 'Complete 5 volunteer tasks',
      icon: Star,
      xp: 100,
      unlocked: false
    },
    {
      id: 'ten_hours',
      title: 'Time Giver',
      description: 'Volunteer for 10 hours',
      icon: Target,
      xp: 150,
      unlocked: false
    },
    {
      id: 'first_donation',
      title: 'Generous Heart',
      description: 'Make your first donation',
      icon: Heart,
      xp: 75,
      unlocked: false
    },
    {
      id: 'week_streak',
      title: 'Consistency King',
      description: 'Maintain a 7-day volunteer streak',
      icon: Zap,
      xp: 200,
      unlocked: false
    },
    {
      id: 'invite_friend',
      title: 'Community Builder',
      description: 'Invite a friend to join Vuka',
      icon: Users,
      xp: 100,
      unlocked: false
    },
    {
      id: 'hundred_people',
      title: 'Impact Maker',
      description: 'Help 100+ people through your efforts',
      icon: TrendingUp,
      xp: 300,
      unlocked: false
    },
    {
      id: 'top_volunteer',
      title: 'Champion',
      description: 'Reach top 10 on the leaderboard',
      icon: Trophy,
      xp: 500,
      unlocked: false
    },
    {
      id: 'monthly_hero',
      title: 'Monthly Hero',
      description: 'Be the top volunteer of the month',
      icon: Crown,
      xp: 1000,
      unlocked: false
    }
  ];

  const triggerAchievement = (achievementId) => {
    const achievement = achievements.find(a => a.id === achievementId);
    if (achievement && !achievement.unlocked) {
      setCurrentAchievement(achievement);
      setShowAchievement(true);

      // Update user profile with XP
      setUserProfile(prev => ({
        ...prev,
        xp: prev.xp + achievement.xp,
        achievements: [...(prev.achievements || []), achievementId]
      }));

      // Play achievement sound (if available)
      try {
        const audio = new Audio('/sounds/achievement.mp3');
        audio.play().catch(() => {});
      } catch (e) {}
    }
  };

  // Expose triggerAchievement globally for easy testing
  useEffect(() => {
    window.triggerAchievement = triggerAchievement;
    return () => delete window.triggerAchievement;
  }, []);

  return (
    <AnimatePresence>
      {showAchievement && currentAchievement && (
        <AchievementPopup
          achievement={currentAchievement}
          darkMode={darkMode}
          onClose={() => setShowAchievement(false)}
        />
      )}
    </AnimatePresence>
  );
};

export default GamificationSystem;
export { AchievementPopup };

