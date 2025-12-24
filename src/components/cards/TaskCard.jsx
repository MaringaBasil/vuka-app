import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  MapPin,
  Star,
  Zap,
  Users,
  Award,
  Clock,
  Sparkles,
  TrendingUp,
  Calendar,
  Target,
  Flame,
  Shield
} from 'lucide-react';
import { TaskCardPropTypes } from './TaskCard.propTypes';

const TaskCard = ({ task, darkMode, onClick, viewMode = 'grid' }) => {
  const shouldReduceMotion = useReducedMotion();

  const config = {
    text: darkMode ? 'text-gray-300' : 'text-gray-700',
    color: task.color,
    bg: task.bg,
    icon: task.icon,
    label: task.label
  };

  const spotsLeft = task.participants.total - task.participants.joined;
  const progressPercentage = (task.participants.joined / task.participants.total) * 100;

  // Check if task is new (within 24 hours)
  const isNewTask = task.isNew || (task.createdAt && new Date() - new Date(task.createdAt) < 24 * 60 * 60 * 1000);

  // Check if task is urgent (within 48 hours)
  const isUrgent = task.isUrgent || (task.deadline && new Date(task.deadline) - new Date() < 48 * 60 * 60 * 1000);

  if (!task || !task.participants) {
    return (
      <div className={`p-5 rounded-2xl shadow-lg ${darkMode ? 'bg-vuka text-white' : 'bg-white text-gray-900'}`}>Invalid task data</div>
    );
  }

  // keyboard handler to make the whole card accessible via Enter/Space
  const handleCardKeyDown = (e) => {
    if (!onClick) return;
    const key = e.key || e.keyCode;
    if ((key === 'Enter' || key === ' ' || key === 'Spacebar' || key === 13 || key === 32) && spotsLeft !== 0) {
      e.preventDefault();
      onClick();
    }
  };

  // derive short activity reasons similar to RecommendedForYou
  const getActivityReasons = (task) => {
    const reasons = [];
    // popular
    const pct = task.participants.total ? task.participants.joined / task.participants.total : 0;
    if (pct >= 0.6) {
      reasons.push({ icon: TrendingUp, text: 'Popular', color: 'emerald' });
    }
    // nearby if distance is small (try parse number before 'km')
    if (task.distance) {
      const num = parseFloat(String(task.distance).replace(/[^0-9.]/g, '')) || 0;
      if (num > 0 && num <= 3.5) {
        reasons.push({ icon: MapPin, text: `${task.distance} away`, color: 'blue' });
      }
    }
    // friends joining heuristic
    if (task.participants.joined >= 5) {
      reasons.push({ icon: Users, text: 'Friends joining', color: 'purple' });
    }
    // fits schedule (short duration)
    if (task.duration && /\+?\d+h|\d+h/i.test(task.duration)) {
      const hours = parseFloat(task.duration.replace(/[^0-9.]/g, '')) || 0;
      if (hours <= 2) {
        reasons.push({ icon: Clock, text: 'Quick activity', color: 'orange' });
      }
    }

    // make unique by text and limit to 2
    const unique = [];
    for (const r of reasons) {
      if (!unique.find(u => u.text === r.text)) unique.push(r);
      if (unique.length >= 2) break;
    }

    // fallback: if no reason, show category emoji or sparkles
    if (unique.length === 0) {
      unique.push({ icon: Sparkles, text: 'Recommended', color: 'emerald' });
    }

    return unique;
  };

  const activityReasons = getActivityReasons(task);

  // Framer motion variants for smooth entrance and hover
  const cardVariants = {
    hidden: { opacity: 0, y: 12, scale: 0.99 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: 'easeOut' } },
    hover: {
      scale: viewMode === 'list' ? 1.005 : 1.02,
      y: viewMode === 'list' ? -2 : -4,
      transition: { duration: 0.18, ease: 'easeOut' }
    },
    focus: { scale: 1.02, y: -4 }
  };

  return (
    <motion.div
      className={`group relative ${viewMode === 'list' ? 'p-3' : 'p-3'} rounded-2xl transition-all duration-300 overflow-hidden cursor-pointer ${
        darkMode
          ? 'bg-gradient-to-br from-slate-900/95 via-slate-800/95 to-slate-900/95 text-gray-100 border-2 border-slate-700/70 hover:border-emerald-500/60 shadow-2xl hover:shadow-emerald-500/30 backdrop-blur-2xl interactive-card'
          : 'bg-gradient-to-br from-white/95 via-emerald-50/95 to-teal-50/95 text-gray-900 border-2 border-emerald-200/70 hover:border-emerald-400/70 shadow-xl hover:shadow-2xl hover:shadow-emerald-200/40 backdrop-blur-2xl interactive-card'
      } ${viewMode === 'list' ? 'flex items-start gap-4' : ''} ${task.featured ? 'ring-2 ring-yellow-400/40 ring-offset-2 ring-offset-white dark:ring-offset-slate-900' : ''}`}
      role={spotsLeft === 0 ? 'article' : 'button'}
      aria-label={`Open task details: ${task.title}`}
      aria-disabled={spotsLeft === 0}
      tabIndex={0}
      onKeyDown={handleCardKeyDown}
      onClick={() => { if (spotsLeft !== 0 && onClick) onClick(); }}
      initial={shouldReduceMotion ? false : 'hidden'}
      animate={shouldReduceMotion ? undefined : 'visible'}
      whileHover={shouldReduceMotion ? undefined : 'hover'}
      whileFocus={shouldReduceMotion ? undefined : 'focus'}
      variants={cardVariants}
    >
      {/* Animated gradient border effect on hover */}
      <div className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${
        darkMode
          ? 'bg-gradient-to-r from-emerald-500/20 via-teal-500/20 to-blue-500/20'
          : 'bg-gradient-to-r from-emerald-400/30 via-teal-400/30 to-blue-400/30'
      } blur-xl`} />

      {/* Shimmer effect for featured tasks */}
      {task.featured && (
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer"
             style={{ backgroundSize: '200% 100%' }} />
      )}

      {/* Decorative orbs with improved animations */}
      <motion.div
        className={`absolute top-0 right-0 w-20 h-20 rounded-full blur-2xl opacity-15 ${darkMode ? 'bg-blue-900' : 'bg-emerald-400'}`}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.15, 0.25, 0.15]
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className={`absolute bottom-0 left-0 w-16 h-16 rounded-full blur-xl opacity-15 ${darkMode ? 'bg-indigo-900' : 'bg-teal-400'}`}
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.15, 0.2, 0.15]
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
      />

      {/* Header: Icon, Title, Location */}
      <div className={`flex items-center gap-2 mb-1.5 relative z-10 ${viewMode === 'list' ? 'flex-shrink-0' : ''}`}>
        {/* Event image, emoji, or Icon (fallback) */}
        {task.image ? (
          <motion.div
            className="relative overflow-hidden rounded-xl flex-shrink-0 group/img"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          >
            <img
              src={task.image}
              alt={task.title}
              className="w-10 h-10 rounded-xl object-cover shadow-lg flex-shrink-0 group-hover/img:shadow-xl transition-shadow duration-300"
              title={task.title}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover/img:opacity-100 transition-opacity duration-300" />
          </motion.div>
        ) : task.emoji ? (
          // Show large emoji like RecommendedForYou inside a colored tile so it's visible
          <motion.div
            className={`flex items-center justify-center w-10 h-10 rounded-xl flex-shrink-0 p-1.5 shadow-lg ${darkMode ? 'bg-gradient-to-r from-emerald-700 to-teal-600' : 'bg-gradient-to-r from-emerald-500 to-teal-400'}`}
            title={task.emoji}
            aria-hidden="true"
            whileHover={{ rotate: [0, -10, 10, -10, 0] }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-lg leading-none">{task.emoji}</span>
          </motion.div>
        ) : (
          // Fallback to the configured icon (if any) in a gradient circle
          <motion.div
            className={`flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-r ${darkMode ? 'from-blue-700 via-teal-600 to-purple-700' : 'from-emerald-500 via-teal-400 to-blue-500'} shadow-lg flex-shrink-0`}
            title={task.label || 'Task Type'}
            aria-label={task.label || 'Task Type'}
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.6 }}
          >
            {config.icon || <span className="text-base">📍</span>}
          </motion.div>
        )}
        <div className="flex-1 min-w-0">
          <h3 className={`text-sm font-bold line-clamp-1 mb-1 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors duration-300 ${darkMode ? 'text-blue-200' : 'text-gray-900'}`}>{task.title}</h3>
          {/* Activity Reasons (small icon + text pills) */}
          <div className="flex items-center gap-1 mt-0.5 flex-wrap">
            {activityReasons.slice(0, 1).map((reason, idx) => {
              const Icon = reason.icon;
              const colorClass = darkMode ? 'text-white/90' : `text-${reason.color}-600`;
              return (
                <motion.div
                  key={idx}
                  className={`inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${darkMode ? 'bg-white/10 backdrop-blur-sm border border-white/20' : 'bg-white/90 backdrop-blur-sm border border-emerald-100'} shadow-sm hover:shadow-md transition-shadow`}
                  role="status"
                  aria-label={reason.text}
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.2 }}
                >
                  <Icon className={`w-2.5 h-2.5 ${colorClass}`} />
                  <span className={`${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>{reason.text}</span>
                </motion.div>
              );
            })}
          </div>
           <div className="flex items-center gap-1 text-xs mt-1">
            <MapPin className={`w-3 h-3 ${darkMode ? 'text-rose-400' : 'text-rose-500'}`} title="Location" aria-label="Location" />
            <span className={`font-semibold truncate ${darkMode ? 'text-rose-300' : 'text-rose-600'}`}>{task.location}</span>
          </div>
        </div>
      </div>

      {/* Badges Row */}
      <div className="flex flex-wrap items-center gap-1 mb-1.5 relative z-10">
        {/* New Badge */}
        {isNewTask && (
          <motion.div
            className="inline-flex items-center gap-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-1.5 py-0.5 rounded-full text-[10px] font-bold shadow-md hover:shadow-lg transition-shadow"
            title="New Opportunity"
            aria-label="New Opportunity"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            whileHover={{ scale: 1.05 }}
          >
            <Sparkles className="w-2.5 h-2.5 animate-pulse" />
            <span>New</span>
          </motion.div>
        )}

        {/* Featured Badge */}
        {task.featured && (
          <motion.div
            className="inline-flex items-center gap-0.5 bg-gradient-to-r from-yellow-400 via-orange-400 to-pink-500 text-white px-1.5 py-0.5 rounded-full text-[10px] font-bold shadow-md hover:shadow-lg transition-shadow"
            title="Featured Opportunity"
            aria-label="Featured Opportunity"
            whileHover={{ scale: 1.05 }}
            animate={{
              boxShadow: ['0 4px 6px rgba(251, 191, 36, 0.3)', '0 6px 12px rgba(251, 191, 36, 0.5)', '0 4px 6px rgba(251, 191, 36, 0.3)']
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <Star className="w-2.5 h-2.5 fill-current animate-pulse" />
            <span>Featured</span>
          </motion.div>
        )}
        {/* Urgent Badge */}
        {isUrgent && (
          <motion.div
            className="inline-flex items-center gap-0.5 bg-gradient-to-r from-rose-500 to-orange-500 text-white px-1.5 py-0.5 rounded-full text-[10px] font-bold shadow-md hover:shadow-lg"
            title="Urgent - Deadline Soon"
            aria-label="Urgent - Deadline Soon"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
            whileHover={{ scale: 1.05 }}
          >
            <Flame className="w-2.5 h-2.5 animate-pulse" />
            <span>Urgent</span>
          </motion.div>
        )}

        {/* Impact Badge */}
        <motion.div
          className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full text-[10px] font-bold shadow-sm hover:shadow-md transition-all ${
            darkMode
              ? 'bg-gradient-to-r from-blue-800 to-indigo-800 text-blue-100 border border-blue-700/50'
              : 'bg-gradient-to-r from-emerald-50 to-teal-50 text-emerald-700 border border-emerald-200'
          }`}
          title={config.label}
          aria-label={config.label}
          whileHover={{ scale: 1.05 }}
        >
          <Award className="w-2.5 h-2.5" />
          <span>{config.label}</span>
        </motion.div>

        {/* Skill Level Badge */}
        {task.skillLevel && (
          <motion.div
            className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full text-[10px] font-bold shadow-sm hover:shadow-md transition-all ${
              darkMode
                ? 'bg-gradient-to-r from-purple-800 to-pink-800 text-purple-100 border border-purple-700/50'
                : 'bg-gradient-to-r from-purple-50 to-pink-50 text-purple-700 border border-purple-200'
            }`}
            title={`Skill Level: ${task.skillLevel}`}
            aria-label={`Skill Level: ${task.skillLevel}`}
            whileHover={{ scale: 1.05 }}
          >
            <Target className="w-2.5 h-2.5" />
            <span>{task.skillLevel}</span>
          </motion.div>
        )}

        {/* Verified Organizer Badge */}
        {task.organizer?.verified && (
          <motion.div
            className="inline-flex items-center gap-0.5 bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-1.5 py-0.5 rounded-full text-[10px] font-bold shadow-sm hover:shadow-md transition-all"
            title="Verified Organizer"
            aria-label="Verified Organizer"
            whileHover={{ scale: 1.05 }}
          >
            <Shield className="w-2.5 h-2.5" />
            <span>Verified</span>
          </motion.div>
        )}
      </div>

      {/* Tags */}
      <div className="flex flex-wrap items-center gap-1 mb-1.5 relative z-10">
        {task.tags.slice(0, 2).map((tag, index) => (
          <motion.span
            key={index}
            className={`px-1.5 py-0.5 rounded-full text-[10px] font-semibold backdrop-blur-sm transition-all hover:scale-105 cursor-default ${
              darkMode
                ? 'bg-gradient-to-r from-blue-900/60 to-indigo-900/60 text-blue-100 border border-blue-700/50 hover:border-blue-500/70 shadow-sm hover:shadow-md'
                : 'bg-gradient-to-r from-white/95 to-emerald-50/95 text-emerald-700 border border-emerald-200 hover:border-emerald-300 shadow-sm hover:shadow-md'
            }`}
            title={tag}
            aria-label={tag}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -2 }}
          >
            {tag}
          </motion.span>
        ))}
        {task.tags.length > 2 && (
          <motion.span
            className={`px-1.5 py-0.5 rounded-full text-[10px] font-semibold ${darkMode ? 'text-gray-400 bg-white/5' : 'text-gray-500 bg-gray-100'}`}
            title={`+${task.tags.length - 2} more tags`}
            aria-label={`+${task.tags.length - 2} more tags`}
            whileHover={{ scale: 1.1 }}
          >
            +{task.tags.length - 2}
          </motion.span>
        )}
      </div>

      {/* Date & Time Row - Enhanced */}
      <div className="flex items-center gap-1 mb-1.5 relative z-10 flex-wrap">
        <motion.div
          className={`flex items-center gap-1 px-2 py-1 rounded-lg ${
            darkMode
              ? 'bg-blue-900/40 border border-blue-800/50'
              : 'bg-white/80 border border-emerald-100 shadow-sm'
          }`}
          whileHover={{ scale: 1.05, y: -2 }}
        >
          <Calendar className={`w-3 h-3 ${darkMode ? 'text-blue-400' : 'text-emerald-600'}`} />
          <span className={`text-[10px] font-semibold ${darkMode ? 'text-blue-200' : 'text-gray-700'}`}>{task.date}</span>
        </motion.div>

        <motion.div
          className={`flex items-center gap-1 px-2 py-1 rounded-lg ${
            darkMode
              ? 'bg-purple-900/40 border border-purple-800/50'
              : 'bg-white/80 border border-purple-100 shadow-sm'
          }`}
          whileHover={{ scale: 1.05, y: -2 }}
        >
          <Clock className={`w-3 h-3 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
          <span className={`text-[10px] font-semibold ${darkMode ? 'text-purple-200' : 'text-gray-700'}`}>{task.time}</span>
        </motion.div>

        {/* Duration */}
        {task.duration && (
          <motion.div
            className={`flex items-center gap-1 px-2 py-1 rounded-lg ${
              darkMode
                ? 'bg-teal-900/40 border border-teal-800/50'
                : 'bg-white/80 border border-teal-100 shadow-sm'
            }`}
            whileHover={{ scale: 1.05, y: -2 }}
          >
            <Zap className={`w-3 h-3 ${darkMode ? 'text-teal-400' : 'text-teal-600'}`} />
            <span className={`text-[10px] font-semibold ${darkMode ? 'text-teal-200' : 'text-gray-700'}`}>{task.duration}</span>
          </motion.div>
        )}

        {/* Distance */}
        {task.distance && (
          <motion.div
            className={`flex items-center gap-1 px-2 py-1 rounded-lg ${
              darkMode
                ? 'bg-rose-900/40 border border-rose-800/50'
                : 'bg-white/80 border border-rose-100 shadow-sm'
            }`}
            whileHover={{ scale: 1.05, y: -2 }}
          >
            <MapPin className={`w-3 h-3 ${darkMode ? 'text-rose-400' : 'text-rose-600'}`} />
            <span className={`text-[10px] font-semibold ${darkMode ? 'text-rose-200' : 'text-gray-700'}`}>{task.distance}</span>
          </motion.div>
        )}
      </div>

      {/* Progress Bar & Volunteers */}
      <div className="mb-2 relative z-10">
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-1.5">
            <Users className="w-4 h-4 text-teal-400" title="Volunteers" aria-label="Volunteers" />
            <span className={`text-xs font-bold ${darkMode ? 'text-blue-200' : 'text-gray-800'}`}>{task.participants.joined} / {task.participants.total}</span>
          </div>
          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
            spotsLeft <= 3
              ? 'bg-rose-200 text-rose-700 dark:bg-rose-900 dark:text-rose-200'
              : darkMode
                ? 'bg-blue-900 text-blue-200'
                : 'bg-emerald-100 text-emerald-700'
          }`} title={spotsLeft === 0 ? 'Full' : `${spotsLeft} spots left`} aria-label={spotsLeft === 0 ? 'Full' : `${spotsLeft} spots left`}>
            {spotsLeft === 0 ? 'Full' : `${spotsLeft} left`}
          </span>
        </div>
        <div className={`w-full h-2 rounded-full overflow-hidden ${darkMode ? 'bg-blue-900' : 'bg-gray-200'} shadow-inner`} aria-label="Progress Bar" title="Progress Bar">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progressPercentage}%` }}
            transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
            className={`h-full bg-gradient-to-r from-emerald-500 to-teal-400 relative rounded-full`}
          />
        </div>
      </div>
    </motion.div>
  );
};

TaskCard.propTypes = TaskCardPropTypes;

export default TaskCard;

