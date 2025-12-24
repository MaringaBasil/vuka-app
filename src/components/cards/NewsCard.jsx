// Enhanced Community news feed card with trending features
import React, { useState } from 'react';
import {
  Heart, MessageCircle, Share2, MapPin, TrendingUp, Award, Flame,
  Clock, Users, Eye, Bookmark
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import GlassCard from '../common/GlassCard';

const NewsCard = ({ news, darkMode, liked, setLikedNews }) => {
  const isLiked = liked;
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [views] = useState(news.views || Math.floor(Math.random() * 500) + 100);

  const handleLike = () => {
    setLikedNews(prev => {
      const newSet = new Set(prev);
      if (newSet.has(news.id)) {
        newSet.delete(news.id);
      } else {
        newSet.add(news.id);
      }
      return newSet;
    });
  };

  const actionColors = {
    completed: { bg: 'bg-green-500', ring: 'ring-green-500/20', text: 'text-green-500' },
    joined: { bg: 'bg-blue-500', ring: 'ring-blue-500/20', text: 'text-blue-500' },
    default: { bg: 'bg-yellow-500', ring: 'ring-yellow-500/20', text: 'text-yellow-500' },
  };

  const actionColor = actionColors[news.action] || actionColors.default;

  return (
    <div className={`relative ${news.trending ? 'trending-news-container' : ''}`}>
      {/* Special trending border glow */}
      {news.trending && (
        <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 via-pink-500 to-purple-500 rounded-2xl opacity-30 blur-xl animate-pulse" />
      )}

      <GlassCard
        hover={true}
        darkMode={darkMode}
        glow={news.trending}
        className={`mb-6 group interactive-card relative z-10 ${
          news.trending
            ? 'ring-2 ring-orange-500/30 shadow-2xl shadow-orange-500/20'
            : ''
        } ${darkMode ? 'bg-vuka text-white' : 'bg-white text-gray-900'}`}
      >
        {/* Trending corner ribbon */}
        {news.trending && (
          <div className="absolute top-0 right-0 overflow-hidden w-32 h-32 pointer-events-none z-20">
            <motion.div
              className="absolute top-8 right-[-50px] w-[200px] bg-gradient-to-r from-orange-500 via-pink-500 to-purple-500 text-white text-center py-1.5 shadow-xl transform rotate-45"
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'linear'
              }}
              style={{ backgroundSize: '200% 200%' }}
            >
              <div className="flex items-center justify-center gap-1 text-xs font-black uppercase tracking-wider">
                <Flame className="w-3 h-3" />
                <span>Hot</span>
              </div>
            </motion.div>
          </div>
        )}

        {/* Trending sparkle effects */}
        {news.trending && (
          <>
            <motion.div
              className="absolute top-4 left-4 text-yellow-400 text-xl"
              animate={{
                scale: [0, 1.2, 0],
                rotate: [0, 180, 360],
                opacity: [0, 1, 0]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatDelay: 1
              }}
            >
              ✨
            </motion.div>
            <motion.div
              className="absolute top-6 right-24 text-orange-400 text-xl"
              animate={{
                scale: [0, 1, 0],
                rotate: [0, -180, -360],
                opacity: [0, 1, 0]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: 0.5,
                repeatDelay: 1
              }}
            >
              ⭐
            </motion.div>
            <motion.div
              className="absolute bottom-8 right-6 text-pink-400 text-xl"
              animate={{
                scale: [0, 1.3, 0],
                rotate: [0, 90, 180],
                opacity: [0, 1, 0]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: 1,
                repeatDelay: 1
              }}
            >
              💫
            </motion.div>
          </>
        )}

        <div className="flex items-start gap-4">
          {/* Avatar with animated ring */}
          <div className="relative flex-shrink-0">
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 floating ${
              darkMode
                ? 'bg-gradient-to-br from-gray-700 via-gray-600 to-gray-700'
                : 'bg-gradient-to-br from-emerald-100 via-teal-100 to-cyan-100'
            }`}>
              <span className="relative z-10 group-hover:scale-110 transition-transform duration-300">
                {news.avatar}
              </span>
              {/* Shimmer effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent via-white/20 to-transparent shimmer opacity-0 group-hover:opacity-100" />
            </div>
            {/* Status indicator with enhanced animation */}
            <div className={`absolute -bottom-1 -right-1 w-6 h-6 ${actionColor.bg} rounded-full border-4 ${
              darkMode ? 'border-gray-800' : 'border-white'
            } shadow-lg`}>
              <div className={`absolute inset-0 ${actionColor.bg} rounded-full animate-ping opacity-75`} />
            </div>
          </div>

          <div className="flex-1 min-w-0">
            {/* Header */}
            <div className="flex justify-between items-start mb-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <p className={`font-bold text-lg truncate ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {news.author}
                  </p>
                  {news.verified && (
                    <Award className="w-4 h-4 text-blue-500 fill-current flex-shrink-0" title="Verified" />
                  )}
                  {news.trending && (
                    <motion.div
                      className="relative inline-flex items-center gap-1 bg-gradient-to-r from-orange-500 via-pink-500 to-purple-500 text-white px-3 py-1 rounded-full text-xs font-black shadow-lg overflow-hidden"
                      animate={{
                        scale: [1, 1.1, 1],
                        boxShadow: [
                          '0 4px 6px rgba(249, 115, 22, 0.3)',
                          '0 8px 16px rgba(249, 115, 22, 0.5)',
                          '0 4px 6px rgba(249, 115, 22, 0.3)'
                        ]
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                      whileHover={{ scale: 1.15 }}
                    >
                      {/* Animated background */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-500"
                        animate={{
                          x: ['-100%', '100%']
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: 'linear'
                        }}
                        style={{ opacity: 0.3 }}
                      />
                      <motion.div
                        animate={{
                          rotate: [0, 360],
                          scale: [1, 1.2, 1]
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: 'easeInOut'
                        }}
                      >
                        <Flame className="w-3.5 h-3.5 drop-shadow-lg" />
                      </motion.div>
                      <span className="relative z-10 uppercase tracking-wider">Trending</span>
                      <motion.div
                        className="absolute -right-1 -top-1 w-2 h-2 bg-yellow-300 rounded-full"
                        animate={{
                          scale: [0, 1.5, 0],
                          opacity: [0, 1, 0]
                        }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity
                        }}
                      />
                    </motion.div>
                  )}
                </div>
                <div className={`flex items-center gap-2 text-sm flex-wrap ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full ${actionColor.bg}/10 ${actionColor.text} font-semibold ring-2 ${actionColor.ring}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${actionColor.bg} animate-pulse`} />
                    {news.action}
                  </span>
                  <span className="font-medium">•</span>
                  <span className="font-medium">{news.org}</span>
                  {news.participants && (
                    <>
                      <span className="font-medium">•</span>
                      <motion.span
                        className={`inline-flex items-center gap-1 ${
                          news.trending
                            ? 'font-bold text-orange-600 dark:text-orange-400'
                            : ''
                        }`}
                        animate={news.trending ? {
                          scale: [1, 1.05, 1]
                        } : {}}
                        transition={news.trending ? {
                          duration: 2,
                          repeat: Infinity,
                          delay: 0.5
                        } : {}}
                      >
                        <Users className={`w-3.5 h-3.5 ${news.trending ? 'animate-pulse' : ''}`} />
                        {news.participants} joined
                        {news.trending && (
                          <motion.span
                            className="text-orange-500"
                            animate={{
                              y: [0, -2, 0],
                              opacity: [1, 0.5, 1]
                            }}
                            transition={{
                              duration: 1.5,
                              repeat: Infinity
                            }}
                          >
                            📈
                          </motion.span>
                        )}
                      </motion.span>
                    </>
                  )}
                </div>
              </div>
              <div className="flex flex-col items-end gap-2">
                <motion.span
                  className={`text-xs font-semibold px-3 py-1.5 rounded-full inline-flex items-center gap-1.5 ${
                    news.trending
                      ? 'bg-gradient-to-r from-orange-500/20 to-pink-500/20 text-orange-600 dark:text-orange-400 ring-1 ring-orange-500/30'
                      : darkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-600'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  animate={news.trending ? {
                    boxShadow: [
                      '0 0 0 0 rgba(249, 115, 22, 0.2)',
                      '0 0 0 8px rgba(249, 115, 22, 0)',
                      '0 0 0 0 rgba(249, 115, 22, 0.2)'
                    ]
                  } : {}}
                  transition={news.trending ? { duration: 2, repeat: Infinity } : {}}
                >
                  <Clock className="w-3 h-3" />
                  {news.time}
                </motion.span>
                {views && (
                  <motion.span
                    className={`text-xs inline-flex items-center gap-1 font-semibold px-2.5 py-1 rounded-full ${
                      news.trending
                        ? 'bg-gradient-to-r from-orange-500 to-pink-500 text-white shadow-md'
                        : darkMode ? 'text-gray-400' : 'text-gray-500'
                    }`}
                    animate={news.trending ? {
                      scale: [1, 1.08, 1]
                    } : {}}
                    transition={news.trending ? {
                      duration: 1.5,
                      repeat: Infinity
                    } : {}}
                    whileHover={{ scale: 1.1 }}
                  >
                    {news.trending ? (
                      <motion.div
                        animate={{ rotate: [0, 10, -10, 0] }}
                        transition={{ duration: 1, repeat: Infinity }}
                      >
                        <Flame className="w-3.5 h-3.5" />
                      </motion.div>
                    ) : (
                      <Eye className="w-3.5 h-3.5" />
                    )}
                    <span className={news.trending ? 'font-bold' : ''}>
                      {views.toLocaleString()} {news.trending && '🔥'}
                    </span>
                  </motion.span>
                )}
              </div>
            </div>

            {/* Trending Live Engagement Indicator */}
            {news.trending && (
              <motion.div
                className="mb-3 flex items-center gap-2 px-3 py-2 rounded-xl bg-gradient-to-r from-orange-500/10 via-pink-500/10 to-purple-500/10 border border-orange-500/30"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <motion.div
                  className="flex items-center gap-1.5"
                  animate={{
                    scale: [1, 1.1, 1]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity
                  }}
                >
                  <div className="relative">
                    <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                    <div className="absolute inset-0 w-2 h-2 bg-red-500 rounded-full animate-ping" />
                  </div>
                  <span className={`text-xs font-bold ${darkMode ? 'text-orange-400' : 'text-orange-600'}`}>
                    LIVE
                  </span>
                </motion.div>
                <span className={`text-xs font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  People are engaging right now
                </span>
                <div className="ml-auto flex items-center gap-1">
                  {[0, 0.3, 0.6].map((delay, i) => (
                    <motion.div
                      key={i}
                      animate={{
                        x: [0, 3, 0],
                        opacity: [0.5, 1, 0.5]
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        delay
                      }}
                    >
                      👤
                    </motion.div>
                  ))}
                  <span className="text-xs font-bold text-orange-500 ml-1">+{Math.floor(Math.random() * 50 + 10)}</span>
                </div>
              </motion.div>
            )}

            {/* Impact Badges */}
            {(news.impactLevel || news.milestone) && (
              <div className="flex items-center gap-2 mb-3 flex-wrap">
                {news.impactLevel && (
                  <motion.div
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold shadow-md ${
                      news.impactLevel === 'high'
                        ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white'
                        : news.impactLevel === 'medium'
                        ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white'
                        : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                    }`}
                    whileHover={{ scale: 1.05 }}
                  >
                    <TrendingUp className="w-3.5 h-3.5" />
                    <span>{news.impactLevel === 'high' ? 'High Impact' : news.impactLevel === 'medium' ? 'Medium Impact' : 'Rising Star'}</span>
                  </motion.div>
                )}
                {news.milestone && (
                  <motion.div
                    className="inline-flex items-center gap-1.5 bg-gradient-to-r from-amber-400 to-orange-500 text-white px-3 py-1.5 rounded-full text-xs font-bold shadow-md"
                    animate={{ boxShadow: ['0 4px 6px rgba(251, 191, 36, 0.3)', '0 6px 12px rgba(251, 191, 36, 0.5)', '0 4px 6px rgba(251, 191, 36, 0.3)'] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    whileHover={{ scale: 1.05 }}
                  >
                    <Award className="w-3.5 h-3.5 fill-current" />
                    <span>{news.milestone}</span>
                  </motion.div>
                )}
              </div>
            )}

            {/* Task description */}
            <p className={`mb-4 text-base leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              {news.task}
            </p>

            {/* Image and location */}
            <div className={`relative flex items-center gap-3 mb-4 p-4 rounded-2xl ${
              darkMode ? 'bg-gray-700/30' : 'bg-gradient-to-r from-emerald-50 to-teal-50'
            } overflow-hidden group/image`}>
              {/* Animated background */}
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 opacity-0 group-hover/image:opacity-100 transition-opacity duration-300" />

              <span className="text-6xl transform group-hover/image:scale-125 group-hover/image:rotate-12 transition-all duration-500 relative z-10">
                {news.image}
              </span>

              <div className="flex-1 relative z-10">
                <p className={`text-sm font-semibold mb-1 ${darkMode ? 'text-emerald-400' : 'text-emerald-600'} flex items-center gap-2`}>
                  <MapPin className={`${darkMode ? 'w-4 h-4 text-rose-300' : 'w-4 h-4 text-rose-600'}`} />
                  <span className={`${darkMode ? 'text-rose-300' : 'text-rose-600'}`}>Location</span>
                </p>
                <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  {news.location}
                </p>
              </div>
            </div>

            {/* Action buttons */}
            <div className={`flex items-center gap-2 pt-4 border-t-2 ${
              darkMode ? 'border-gray-700/50' : 'border-gray-200/50'
            }`}>
              <motion.button
                onClick={handleLike}
                className={`group/like flex items-center gap-2 text-sm font-bold transition-all duration-300 px-3 py-2 rounded-xl ${
                  isLiked
                    ? 'text-red-500 bg-red-500/10 scale-105 shadow-lg shadow-red-500/20'
                    : 'text-gray-500 hover:text-red-500 hover:bg-red-500/10 hover:scale-105'
                }`}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Heart
                  className={`w-5 h-5 transition-all ${isLiked ? 'animate-pulse' : 'group-hover/like:scale-125'}`}
                  fill={isLiked ? 'currentColor' : 'none'}
                  strokeWidth={2.5}
                />
                <span>{news.likes + (isLiked ? 1 : 0)}</span>
              </motion.button>

              <motion.button
                onClick={() => setShowComments(!showComments)}
                className={`group/comment flex items-center gap-2 text-sm font-bold transition-all duration-300 px-3 py-2 rounded-xl ${
                  showComments
                    ? 'text-blue-500 bg-blue-500/10 scale-105 shadow-lg shadow-blue-500/20'
                    : 'text-gray-500 hover:text-blue-500 hover:bg-blue-500/10 hover:scale-105'
                }`}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <MessageCircle className="w-5 h-5 group-hover/comment:scale-125 transition-transform" strokeWidth={2.5} />
                <span>{news.comments}</span>
              </motion.button>

              <motion.button
                onClick={() => setIsBookmarked(!isBookmarked)}
                className={`group/bookmark flex items-center gap-2 text-sm font-bold transition-all duration-300 px-3 py-2 rounded-xl ${
                  isBookmarked
                    ? 'text-amber-500 bg-amber-500/10 scale-105 shadow-lg shadow-amber-500/20'
                    : 'text-gray-500 hover:text-amber-500 hover:bg-amber-500/10 hover:scale-105'
                }`}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                title={isBookmarked ? 'Remove bookmark' : 'Bookmark'}
              >
                <Bookmark
                  className="w-5 h-5 group-hover/bookmark:scale-125 transition-transform"
                  fill={isBookmarked ? 'currentColor' : 'none'}
                  strokeWidth={2.5}
                />
              </motion.button>

              <motion.button
                className="group/share flex items-center gap-2 text-sm text-gray-500 hover:text-purple-500 font-bold transition-all duration-300 ml-auto px-3 py-2 rounded-xl hover:bg-purple-500/10 hover:scale-105"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Share2 className="w-5 h-5 group-hover/share:scale-125 group-hover/share:rotate-12 transition-all" strokeWidth={2.5} />
                <span className="hidden sm:inline">Share</span>
              </motion.button>
            </div>

            {/* Comments Section (Expandable) */}
            <AnimatePresence>
              {showComments && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className={`mt-4 p-3 rounded-xl ${
                    darkMode ? 'bg-slate-800/50 border border-slate-700' : 'bg-gray-50 border border-gray-200'
                  }`}
                >
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    💬 Comments coming soon! This will show community reactions and discussions.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </GlassCard>
    </div>
  );
};

export default NewsCard;

