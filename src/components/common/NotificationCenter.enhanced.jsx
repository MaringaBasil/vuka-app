// Enhanced Unified Notification System
import React from 'react';
import { Bell, X, CheckCircle, AlertCircle, Info, Zap, Clock, Trash2, Check } from 'lucide-react';
import { useNotifications } from '../../contexts/NotificationContext';
import { motion, AnimatePresence } from 'framer-motion';

const NotificationItem = ({ n, onClose, onMark, darkMode }) => {
  const getIcon = () => {
    switch(n.type) {
      case 'success': return <CheckCircle className="w-5 h-5 text-emerald-500" />;
      case 'error': return <AlertCircle className="w-5 h-5 text-red-500" />;
      case 'warning': return <AlertCircle className="w-5 h-5 text-orange-500" />;
      default: return <Info className="w-5 h-5 text-blue-500" />;
    }
  };

  const getBgColor = () => {
    if (n.read) return darkMode ? 'bg-gray-800/50' : 'bg-gray-50';
    switch(n.type) {
      case 'success': return darkMode ? 'bg-emerald-900/20' : 'bg-emerald-50/80';
      case 'error': return darkMode ? 'bg-red-900/20' : 'bg-red-50/80';
      case 'warning': return darkMode ? 'bg-orange-900/20' : 'bg-orange-50/80';
      default: return darkMode ? 'bg-blue-900/20' : 'bg-blue-50/80';
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -20, scale: 0.95 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 20, scale: 0.95 }}
      className={`relative flex items-start gap-3 p-4 rounded-xl ${getBgColor()} backdrop-blur-sm border ${
        darkMode ? 'border-gray-700' : 'border-gray-200'
      } ${n.read ? 'opacity-60' : ''} hover:shadow-lg transition-all cursor-pointer group`}
      whileHover={{ scale: 1.02, x: 4 }}
    >
      {/* Unread Indicator */}
      {!n.read && (
        <div className="absolute top-4 left-2 w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
      )}

      {/* Icon */}
      <motion.div
        className={`w-10 h-10 rounded-lg flex items-center justify-center ${
          darkMode ? 'bg-gray-700' : 'bg-white'
        } shadow-sm`}
        animate={!n.read ? { scale: [1, 1.1, 1] } : {}}
        transition={{ duration: 2, repeat: Infinity }}
      >
        {getIcon()}
      </motion.div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        {n.title && (
          <div className={`text-sm font-bold mb-1 ${
            n.read
              ? darkMode ? 'text-gray-400' : 'text-gray-500'
              : darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            {n.title}
          </div>
        )}
        <div className={`text-xs ${
          darkMode ? 'text-gray-300' : 'text-gray-600'
        } line-clamp-2`}>
          {n.message || n.raw?.text}
        </div>
        <div className={`flex items-center gap-2 mt-2 text-[10px] ${
          darkMode ? 'text-gray-500' : 'text-gray-400'
        }`}>
          <Clock className="w-3 h-3" />
          {n.time}
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        {!n.read && (
          <motion.button
            onClick={(e) => { e.stopPropagation(); onMark(n.id); }}
            className={`p-1.5 rounded-lg ${
              darkMode ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-emerald-500 hover:bg-emerald-600'
            } text-white`}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            title="Mark as read"
          >
            <Check className="w-3.5 h-3.5" />
          </motion.button>
        )}
        <motion.button
          onClick={(e) => { e.stopPropagation(); onClose(n.id); }}
          className={`p-1.5 rounded-lg ${
            darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'
          }`}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          title="Remove"
        >
          <X className="w-3.5 h-3.5" />
        </motion.button>
      </div>
    </motion.div>
  );
};

const NotificationCenter = ({ darkMode, onClose }) => {
  const { notifications, markRead, removeNotification, markAllRead, clearAll } = useNotifications();

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: -20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: -20 }}
      className={`w-full max-w-md rounded-2xl shadow-2xl overflow-hidden ${
        darkMode ? 'bg-gray-900' : 'bg-white'
      } border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}
    >
      {/* Header */}
      <div className={`p-4 border-b ${
        darkMode ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-gradient-to-r from-emerald-50 to-teal-50'
      }`}>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <motion.div
              className={`w-10 h-10 rounded-xl ${
                darkMode ? 'bg-emerald-600/20' : 'bg-emerald-100'
              } flex items-center justify-center`}
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Bell className={`w-5 h-5 ${
                darkMode ? 'text-emerald-400' : 'text-emerald-600'
              }`} />
            </motion.div>
            <div>
              <h3 className={`font-bold text-lg ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}>
                Notifications
              </h3>
              <p className={`text-xs ${
                darkMode ? 'text-gray-400' : 'text-gray-600'
              }`}>
                {unreadCount > 0 ? `${unreadCount} unread` : 'All caught up! 🎉'}
              </p>
            </div>
          </div>
          {onClose && (
            <motion.button
              onClick={onClose}
              className={`p-2 rounded-lg ${
                darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'
              }`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <X className="w-4 h-4" />
            </motion.button>
          )}
        </div>

        {/* Quick Actions */}
        {notifications.length > 0 && (
          <div className="flex items-center gap-2">
            <motion.button
              onClick={markAllRead}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium ${
                darkMode
                  ? 'bg-emerald-600/20 text-emerald-400 hover:bg-emerald-600/30'
                  : 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <CheckCircle className="w-3.5 h-3.5" />
              Mark all read
            </motion.button>
            <motion.button
              onClick={clearAll}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium ${
                darkMode
                  ? 'bg-red-600/20 text-red-400 hover:bg-red-600/30'
                  : 'bg-red-100 text-red-700 hover:bg-red-200'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Trash2 className="w-3.5 h-3.5" />
              Clear all
            </motion.button>
          </div>
        )}
      </div>

      {/* Notifications List */}
      <div className={`max-h-[500px] overflow-y-auto scrollbar-thin p-3 space-y-2 ${
        darkMode ? 'bg-gray-900' : 'bg-gray-50'
      }`}>
        <AnimatePresence mode="popLayout">
          {notifications.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center py-12 text-center"
            >
              <motion.div
                animate={{
                  y: [0, -10, 0],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <Zap className={`w-16 h-16 mb-4 ${
                  darkMode ? 'text-gray-700' : 'text-gray-300'
                }`} />
              </motion.div>
              <p className={`text-sm font-medium ${
                darkMode ? 'text-gray-400' : 'text-gray-500'
              }`}>
                No notifications yet
              </p>
              <p className={`text-xs mt-1 ${
                darkMode ? 'text-gray-600' : 'text-gray-400'
              }`}>
                We'll notify you when something happens
              </p>
            </motion.div>
          ) : (
            notifications.map(n => (
              <NotificationItem
                key={n.id}
                n={n}
                onClose={removeNotification}
                onMark={markRead}
                darkMode={darkMode}
              />
            ))
          )}
        </AnimatePresence>
      </div>

      {/* Footer */}
      {notifications.length > 0 && (
        <div className={`p-3 border-t ${
          darkMode ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'
        }`}>
          <motion.button
            className={`w-full py-2.5 rounded-lg text-sm font-medium ${
              darkMode
                ? 'bg-gray-700 text-white hover:bg-gray-600'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            View All Activity
          </motion.button>
        </div>
      )}
    </motion.div>
  );
};

export default NotificationCenter;

