import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Heart,
  Users,
  TrendingUp,
  CheckCircle,
  Target,
  Award,
  Sparkles,
  ArrowRight,
  Share2,
  Bookmark
} from 'lucide-react';
import { formatCurrency } from '../../utils/formatting';

const DonationCard = ({ org, onDonate, darkMode }) => {
  const [isHovered, setIsHovered] = useState(false);
  const progressPercentage = Math.min((org.raised / org.goal) * 100, 100);
  const remaining = org.goal - org.raised;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onDonate}
      className={`group relative overflow-hidden rounded-3xl cursor-pointer transition-all duration-500 ${
        darkMode
          ? 'bg-vuka text-white backdrop-blur-xl'
          : 'bg-white text-gray-900 backdrop-blur-xl'
      } border ${
        darkMode ? 'border-gray-700/50' : 'border-gray-200/50'
      } hover:border-blue-500/50 shadow-xl hover:shadow-2xl hover:scale-[1.02] active:scale-[0.98]`}
    >
      {/* Animated gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Decorative blur orbs */}
      <motion.div
        animate={isHovered ? { scale: 1.5, opacity: 0.15 } : { scale: 1, opacity: 0 }}
        transition={{ duration: 0.6 }}
        className="absolute top-0 right-0 w-32 h-32 bg-blue-400 rounded-full blur-3xl"
      />
      <motion.div
        animate={isHovered ? { scale: 1.5, opacity: 0.15 } : { scale: 1, opacity: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="absolute bottom-0 left-0 w-40 h-40 bg-purple-400 rounded-full blur-3xl"
      />

      {/* Card Content */}
      <div className="relative p-6 space-y-5">

        {/* Header Section */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-4 flex-1">
            {/* Logo */}
            <motion.div
              whileHover={{ rotate: 6, scale: 1.1 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="relative w-16 h-16 bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 dark:from-blue-900/50 dark:via-purple-900/50 dark:to-pink-900/50 rounded-2xl flex items-center justify-center text-3xl shadow-lg flex-shrink-0"
            >
              <span className="relative z-10 drop-shadow-lg">{org.logo}</span>
              {/* Pulse ring effect */}
              <motion.div
                animate={isHovered ? { scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] } : {}}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-500 opacity-0"
              />
            </motion.div>

            {/* Org Name and Category */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-2">
                <h3 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {org.name}
                </h3>
                {org.verified && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", delay: 0.2 }}
                  >
                    <CheckCircle className="w-5 h-5 text-blue-500 fill-current" title="Verified Organization" />
                  </motion.div>
                )}
              </div>
              <span className={`inline-block text-xs font-semibold px-3 py-1 rounded-full ${
                darkMode
                  ? 'bg-gray-700/70 text-gray-300 border border-gray-600/50'
                  : 'bg-gray-100 text-gray-700 border border-gray-200'
              }`}>
                {org.category}
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-start gap-2">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className={`p-2.5 rounded-xl transition-all duration-300 backdrop-blur-sm ${
                darkMode
                  ? 'bg-gray-700/80 text-gray-300 hover:bg-gray-600 hover:text-white'
                  : 'bg-gray-100/80 text-gray-600 hover:bg-gray-200 hover:text-gray-900'
              } shadow-md hover:shadow-lg`}
              aria-label="Share"
            >
              <Share2 className="w-4 h-4" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className={`p-2.5 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg backdrop-blur-sm ${
                darkMode
                  ? 'bg-gray-700/80 text-gray-300 hover:bg-gray-600'
                  : 'bg-gray-100/80 text-gray-600 hover:bg-gray-200'
              }`}
              aria-label="Bookmark"
            >
              <Bookmark className="w-4 h-4" />
            </motion.button>
          </div>
        </div>

        {/* Mission */}
        <p className={`text-sm leading-relaxed line-clamp-2 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
          {org.mission}
        </p>

        {/* Impact Badge */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          className={`p-4 rounded-2xl flex items-center gap-3 ${
            darkMode
              ? 'bg-gradient-to-r from-emerald-900/40 to-teal-900/40 border border-emerald-800/50'
              : 'bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200'
          }`}
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center flex-shrink-0">
            <TrendingUp className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1">
            <p className={`text-xs font-semibold mb-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              Impact Achievement
            </p>
            <p className={`text-sm font-bold ${darkMode ? 'text-emerald-300' : 'text-emerald-700'}`}>
              {org.impact}
            </p>
          </div>
          <Sparkles className="w-5 h-5 text-emerald-500 animate-pulse" />
        </motion.div>

        {/* Fundraising Progress */}
        <div className="space-y-4">
          {/* Amounts */}
          <div className="flex justify-between items-end">
            <div>
              <p className={`text-xs font-semibold mb-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                Raised
              </p>
              <motion.p
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400"
              >
                {formatCurrency(org.raised)}
              </motion.p>
            </div>
            <div className="text-right">
              <p className={`text-xs font-semibold mb-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                Goal
              </p>
              <p className={`text-xl font-bold ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                {formatCurrency(org.goal)}
              </p>
            </div>
          </div>

          {/* Progress Bar with milestones */}
          <div className="relative pt-2">
            <div className={`w-full h-4 rounded-full overflow-hidden ${
              darkMode ? 'bg-gray-700' : 'bg-gray-200'
            } shadow-inner`}>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progressPercentage}%` }}
                transition={{ duration: 1.5, delay: 0.3, ease: "easeOut" }}
                className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full relative"
              >
                {/* Animated shine */}
                <motion.div
                  animate={{ x: ['-100%', '200%'] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear", repeatDelay: 0.5 }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                />
              </motion.div>
            </div>

            {/* Milestone markers */}
            {[25, 50, 75].map((milestone) => (
              <div
                key={milestone}
                className="absolute top-2 h-4 flex items-center"
                style={{ left: `${milestone}%`, transform: 'translateX(-50%)' }}
              >
                <div className={`w-0.5 h-full rounded-full ${
                  progressPercentage >= milestone
                    ? 'bg-white shadow-lg'
                    : darkMode ? 'bg-gray-600' : 'bg-gray-300'
                }`} />
              </div>
            ))}

            {/* Progress percentage badge with icon */}
            <motion.div
              initial={{ scale: 0, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              transition={{ delay: 0.8, type: "spring" }}
              className="absolute -top-10 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-xl flex items-center gap-1"
              style={{ left: `${Math.max(15, Math.min(progressPercentage, 85))}%`, transform: 'translateX(-50%)' }}
            >
              <Target className="w-3 h-3" />
              {Math.round(progressPercentage)}%
            </motion.div>
          </div>

          {/* Stats */}
          <div className="flex justify-between items-center text-sm">
            <span className={`font-bold ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`}>
              {progressPercentage.toFixed(0)}% funded
            </span>
            <span className={`font-semibold ${darkMode ? 'text-purple-400' : 'text-purple-600'}`}>
              {formatCurrency(remaining)} to go
            </span>
          </div>
        </div>

        {/* Supporters Section */}
        <div className={`flex items-center justify-between p-4 rounded-2xl ${
          darkMode ? 'bg-gray-700/30' : 'bg-gray-50'
        }`}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
              <Users className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className={`text-xs font-semibold ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                Community Support
              </p>
              <p className={`text-base font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                <span className="text-emerald-500">{org.supporters}</span> supporters
              </p>
            </div>
          </div>

          {/* Supporter Avatars */}
          <div className="flex -space-x-2">
            {['👨', '👩', '👴', '👧'].map((emoji, idx) => (
              <motion.div
                key={idx}
                initial={{ scale: 0, x: -10 }}
                animate={{ scale: 1, x: 0 }}
                transition={{ delay: 0.5 + idx * 0.1, type: "spring" }}
                className="w-9 h-9 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 flex items-center justify-center text-sm border-2 border-white dark:border-gray-800 shadow-md"
              >
                {emoji}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 pt-2">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={(e) => {
              e.stopPropagation();
              onDonate();
            }}
            className="group/btn relative overflow-hidden flex-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white py-4 rounded-2xl font-bold shadow-lg hover:shadow-2xl transition-all duration-300"
          >
            <span className="relative z-10 flex items-center justify-center gap-2 text-base">
              <Heart className="w-5 h-5 group-hover/btn:scale-110 transition-transform" />
              Donate Now
              <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
            </span>
            {/* Animated shimmer */}
            <motion.div
              animate={{ x: ['-100%', '200%'] }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear", repeatDelay: 1 }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
            />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={(e) => e.stopPropagation()}
            className={`px-5 py-4 rounded-2xl font-semibold transition-all duration-300 shadow-md hover:shadow-lg flex items-center gap-2 ${
              darkMode
                ? 'bg-gray-700/80 backdrop-blur-sm text-gray-300 hover:bg-gray-600'
                : 'bg-gray-100/80 backdrop-blur-sm text-gray-700 hover:bg-gray-200'
            }`}
          >
            <Award className="w-5 h-5" />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default DonationCard;
