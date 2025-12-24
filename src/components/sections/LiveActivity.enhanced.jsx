// Enhanced Live Activity Component with Real-time Updates and Advanced Features
import React, { useEffect, useState, useRef } from 'react';
import { Activity, Clock, Pause, Play, TrendingUp, Users, MapPin, Zap, Filter, Eye, EyeOff, Sparkles } from 'lucide-react';
import { connectMockWebSocket } from '../../services/mockWebSocketService';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

const LiveActivity = ({ darkMode = false, onEventClick = () => {} }) => {
  const [events, setEvents] = useState([]);
  const [isPaused, setIsPaused] = useState(false);
  const wsRef = useRef(null);
  const [collapsed, setCollapsed] = useState(false);
  const listRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const [filterType, setFilterType] = useState('all'); // 'all', 'task', 'news', 'donation'
  const [showStats, setShowStats] = useState(true);

  useEffect(() => {
    // Connect to mock websocket and handle messages
    wsRef.current = connectMockWebSocket((message) => {
      try {
        const payload = JSON.parse(message.data);
        // Batch initial payload
        if (payload && payload.type === 'batch' && Array.isArray(payload.initial)) {
          setEvents(payload.initial.slice(0, 10).map((item, idx) => ({
            ...item,
            type: idx % 3 === 0 ? 'task' : idx % 3 === 1 ? 'news' : 'donation'
          })));
          return;
        }

        // Single message - assign type
        if (payload) {
          const eventType = Math.random() > 0.66 ? 'task' : Math.random() > 0.5 ? 'news' : 'donation';
          setEvents(prev => {
            const next = [{ ...payload, type: eventType }, ...prev].slice(0, 15);
            return next;
          });
        }
      } catch (err) {
        // Ignore parse errors
      }
    });

    return () => {
      if (wsRef.current) wsRef.current.close();
    };
  }, []);

  // Pause/unpause effect
  useEffect(() => {
    if (isPaused && wsRef.current) {
      wsRef.current.close();
      wsRef.current = null;
    } else if (!isPaused && !wsRef.current) {
      wsRef.current = connectMockWebSocket((message) => {
        try {
          const payload = JSON.parse(message.data);
          if (payload && payload.type === 'batch' && Array.isArray(payload.initial)) {
            setEvents(payload.initial.slice(0, 10).map((item, idx) => ({
              ...item,
              type: idx % 3 === 0 ? 'task' : idx % 3 === 1 ? 'news' : 'donation'
            })));
            return;
          }
          if (payload) {
            const eventType = Math.random() > 0.66 ? 'task' : Math.random() > 0.5 ? 'news' : 'donation';
            setEvents(prev => [{ ...payload, type: eventType }, ...prev].slice(0, 15));
          }
        } catch (err) {}
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPaused]);

  const handleToggle = () => setCollapsed(c => !c);

  // Auto-highlight the newest event briefly
  useEffect(() => {
    if (!events.length || shouldReduceMotion) return;
    const el = listRef.current?.firstElementChild;
    if (el) {
      el.classList.add('animate-pulse-glow');
      const t = setTimeout(() => el.classList.remove('animate-pulse-glow'), 1500);
      return () => clearTimeout(t);
    }
  }, [events, shouldReduceMotion]);

  // Filter events based on type
  const filteredEvents = filterType === 'all'
    ? events
    : events.filter(ev => ev.type === filterType);

  // Stats calculation
  const stats = {
    total: events.length,
    tasks: events.filter(e => e.type === 'task').length,
    news: events.filter(e => e.type === 'news').length,
    donations: events.filter(e => e.type === 'donation').length,
  };

  // Get icon for event type
  const getEventIcon = (type) => {
    switch(type) {
      case 'task': return '📋';
      case 'news': return '📰';
      case 'donation': return '💰';
      default: return '📌';
    }
  };

  return (
    <motion.div
      className={`rounded-2xl p-5 relative overflow-hidden ${darkMode ? 'bg-gradient-to-br from-gray-800/90 to-gray-900/90 border border-gray-700/50' : 'bg-gradient-to-br from-white to-emerald-50/30 border border-emerald-100/50'} shadow-xl backdrop-blur-sm`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 via-teal-500/5 to-cyan-500/5 animate-gradient-shift pointer-events-none" />

      {/* Header */}
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <motion.div
              className="relative"
              animate={{ rotate: isPaused ? 0 : 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            >
              <div className={`w-10 h-10 rounded-xl ${darkMode ? 'bg-emerald-600/20' : 'bg-emerald-100'} flex items-center justify-center`}>
                <Activity className={`w-5 h-5 ${isPaused ? 'text-gray-400' : 'text-emerald-600 animate-pulse'}`} />
              </div>
              {!isPaused && (
                <motion.div
                  className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                />
              )}
            </motion.div>
            <div>
              <h4 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Live Activity
              </h4>
              <div className="flex items-center gap-2 text-xs">
                <span className={`flex items-center gap-1 ${isPaused ? 'text-gray-400' : 'text-emerald-600'}`}>
                  <Zap className="w-3 h-3" />
                  {isPaused ? 'Paused' : 'Live'}
                </span>
                <span className={darkMode ? 'text-gray-500' : 'text-gray-400'}>•</span>
                <span className={darkMode ? 'text-gray-400' : 'text-gray-500'}>
                  {filteredEvents.length} updates
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowStats(!showStats)}
              className={`p-2 rounded-lg transition-all hover:scale-110 ${darkMode ? 'bg-gray-700/50 hover:bg-gray-700' : 'bg-gray-100 hover:bg-gray-200'}`}
              aria-label="Toggle stats"
              title="Toggle stats"
            >
              {showStats ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setIsPaused(p => !p)}
              className={`p-2 rounded-lg transition-all hover:scale-110 ${darkMode ? 'bg-gray-700/50 hover:bg-gray-700' : 'bg-gray-100 hover:bg-gray-200'}`}
              aria-label={isPaused ? 'Resume' : 'Pause'}
              title={isPaused ? 'Resume updates' : 'Pause updates'}
            >
              {isPaused ? <Play className="w-4 h-4 text-emerald-600" /> : <Pause className="w-4 h-4 text-orange-600" />}
            </button>
            <button
              onClick={handleToggle}
              className={`p-2 rounded-lg transition-all hover:scale-110 hidden md:block ${darkMode ? 'bg-gray-700/50 hover:bg-gray-700' : 'bg-gray-100 hover:bg-gray-200'}`}
              aria-label={collapsed ? 'Expand' : 'Collapse'}
            >
              <span className="text-xs font-medium">
                {collapsed ? '▼' : '▲'}
              </span>
            </button>
          </div>
        </div>

        {/* Stats Bar */}
        <AnimatePresence>
          {showStats && !collapsed && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-4"
            >
              <div className="grid grid-cols-4 gap-2">
                {[
                  { label: 'All', value: stats.total, icon: TrendingUp, color: 'emerald' },
                  { label: 'Tasks', value: stats.tasks, icon: Activity, color: 'blue' },
                  { label: 'News', value: stats.news, icon: Users, color: 'purple' },
                  { label: 'Giving', value: stats.donations, icon: MapPin, color: 'pink' },
                ].map((stat, idx) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.1 }}
                    className={`p-2 rounded-lg ${darkMode ? 'bg-gray-700/30' : 'bg-white/80'} text-center`}
                  >
                    <stat.icon className={`w-4 h-4 mx-auto mb-1 text-${stat.color}-500`} />
                    <div className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      {stat.value}
                    </div>
                    <div className={`text-[10px] ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Filter Pills */}
        {!collapsed && (
          <div className="flex gap-2 mb-4 overflow-x-auto scrollbar-hide pb-2">
            {[
              { id: 'all', label: 'All', icon: Filter },
              { id: 'task', label: 'Tasks', icon: Activity },
              { id: 'news', label: 'News', icon: TrendingUp },
              { id: 'donation', label: 'Giving', icon: MapPin },
            ].map((filter) => (
              <button
                key={filter.id}
                onClick={() => setFilterType(filter.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap ${
                  filterType === filter.id
                    ? darkMode
                      ? 'bg-emerald-600 text-white shadow-lg scale-105'
                      : 'bg-emerald-500 text-white shadow-lg scale-105'
                    : darkMode
                      ? 'bg-gray-700/50 text-gray-300 hover:bg-gray-700'
                      : 'bg-white/60 text-gray-600 hover:bg-white'
                }`}
              >
                <filter.icon className="w-3.5 h-3.5" />
                {filter.label}
              </button>
            ))}
          </div>
        )}

        {/* Events List */}
        {collapsed ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'} text-center py-2`}
          >
            {filteredEvents.length} recent events • Click to expand
          </motion.div>
        ) : (
          <div className="space-y-2 max-h-96 overflow-y-auto scrollbar-thin" ref={listRef}>
            <AnimatePresence mode="popLayout">
              {filteredEvents.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className={`text-center py-8 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}
                >
                  <Activity className="w-12 h-12 mx-auto mb-2 opacity-30" />
                  <p className="text-sm">No activity to show</p>
                  <p className="text-xs mt-1">New updates will appear here</p>
                </motion.div>
              ) : (
                filteredEvents.map((ev, index) => (
                  <motion.div
                    key={ev.id}
                    layout
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: -20 }}
                    animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, x: 0 }}
                    exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: 20 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    onClick={() => onEventClick(ev)}
                    className={`group flex items-start gap-3 p-3 rounded-xl transition-all cursor-pointer ${
                      darkMode
                        ? 'hover:bg-gray-700/50 active:bg-gray-700'
                        : 'hover:bg-white/80 active:bg-white hover:shadow-md'
                    }`}
                    whileHover={shouldReduceMotion ? {} : { scale: 1.02, x: 4 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <motion.div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center text-xl flex-shrink-0 ${
                        darkMode ? 'bg-gray-700' : 'bg-gradient-to-br from-emerald-50 to-teal-50'
                      } group-hover:scale-110 transition-transform`}
                      animate={index === 0 && !shouldReduceMotion ? {
                        scale: [1, 1.1, 1],
                        rotate: [0, 5, -5, 0]
                      } : {}}
                      transition={{ duration: 0.5 }}
                    >
                      {getEventIcon(ev.type)}
                    </motion.div>
                    <div className="flex-1 min-w-0">
                      <div className={`text-sm font-medium mb-1 ${darkMode ? 'text-white' : 'text-gray-900'} line-clamp-2`}>
                        {ev.text}
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <span className={`flex items-center gap-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                          <Clock className="w-3 h-3" />
                          {ev.time}
                        </span>
                        {ev.type && (
                          <>
                            <span className={darkMode ? 'text-gray-600' : 'text-gray-300'}>•</span>
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${
                              ev.type === 'task'
                                ? 'bg-blue-500/20 text-blue-600 dark:text-blue-400'
                                : ev.type === 'news'
                                  ? 'bg-purple-500/20 text-purple-600 dark:text-purple-400'
                                  : 'bg-pink-500/20 text-pink-600 dark:text-pink-400'
                            }`}>
                              {ev.type}
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                    <motion.div
                      className={`opacity-0 group-hover:opacity-100 transition-opacity ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`}
                      initial={{ x: -10 }}
                      whileHover={{ x: 0 }}
                    >
                      →
                    </motion.div>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default LiveActivity;

