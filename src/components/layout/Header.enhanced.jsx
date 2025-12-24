// Enhanced Header Component with Unified Notification
import React, { useState } from 'react';
import { Bell, Moon, Sun, Search, Menu, X, Gift } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import NotificationCenter from '../common/NotificationCenter.enhanced';
import { useNotifications } from '../../contexts/NotificationContext';

const Header = ({
  darkMode,
  setDarkMode,
  showToast,
  onAdvancedSearchClick,
  onSearchClick,
  onLogout,
  onDonateClick,
}) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const { notifications } = useNotifications();

  // Support both prop names for backward compatibility
  const handleSearchClick = (e) => {
    if (onAdvancedSearchClick) return onAdvancedSearchClick(e);
    if (onSearchClick) return onSearchClick(e);
  };

  const handleSearchKey = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleSearchClick(e);
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <>
      <motion.header
        className={`sticky top-0 z-50 backdrop-blur-xl border-b transition-all duration-300 ${
          darkMode
            ? 'bg-gray-900/95 border-gray-800/50'
            : 'bg-white/95 border-gray-200/50'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', stiffness: 100 }}
      >
        <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
          {/* Top section with logo, search, and actions */}
          <div className="flex items-center justify-between gap-4 lg:gap-8 py-4">
            {/* Logo and tagline */}
            <motion.div
              className="flex items-center gap-3 group cursor-pointer flex-shrink-0"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                className="relative w-12 h-12 lg:w-14 lg:h-14 bg-gradient-to-br from-emerald-400 via-teal-500 to-cyan-500 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-2xl transition-all duration-500 overflow-hidden"
                animate={{
                  boxShadow: [
                    '0 10px 25px -5px rgba(16, 185, 129, 0.3)',
                    '0 10px 35px -5px rgba(16, 185, 129, 0.5)',
                    '0 10px 25px -5px rgba(16, 185, 129, 0.3)',
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <motion.span
                  className="text-2xl lg:text-3xl relative z-10"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  ❤️
                </motion.span>
                {/* Decorative ring */}
                <motion.div
                  className="absolute inset-0 rounded-2xl ring-2 ring-emerald-400/50"
                  animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.8, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                {/* Shimmer effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                  animate={{ x: ['-100%', '100%'] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                />
              </motion.div>
              <div className="hidden sm:block">
                <h1 className="text-xl lg:text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-600 to-teal-600 dark:from-emerald-400 dark:to-teal-400">
                  Vuka
                </h1>
                <p className="text-xs font-medium text-gray-500 dark:text-gray-400">Wake up. Make impact.</p>
              </div>
            </motion.div>

            {/* Universal Search Bar - Always Visible */}
            <div className="flex-1 max-w-3xl">
              <motion.button
                onClick={handleSearchClick}
                onKeyDown={handleSearchKey}
                aria-label="Open search"
                className={`w-full flex items-center gap-3 px-4 lg:px-5 py-2.5 lg:py-3 rounded-xl shadow-md transition-all hover:shadow-lg group focus:outline-none focus:ring-4 focus:ring-emerald-300 ${
                  darkMode ? 'bg-gray-800 hover:bg-gray-750' : 'bg-white hover:bg-gray-50'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Search className="w-5 h-5 text-gray-400 group-hover:text-emerald-500 transition-colors" />
                <span className={`text-sm lg:text-base ${darkMode ? 'text-gray-400' : 'text-gray-500'} group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors`}>
                  Search opportunities, organizations, news...
                </span>
                <div className="ml-auto hidden md:flex items-center gap-1">
                  <kbd className={`px-2 py-1 text-xs rounded ${darkMode ? 'bg-gray-700 text-gray-400' : 'bg-gray-100 text-gray-600'}`}>
                    Ctrl
                  </kbd>
                  <kbd className={`px-2 py-1 text-xs rounded ${darkMode ? 'bg-gray-700 text-gray-400' : 'bg-gray-100 text-gray-600'}`}>
                    K
                  </kbd>
                </div>
              </motion.button>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 lg:gap-3">
              {/* Donate Button */}
              <motion.button
                onClick={onDonateClick}
                className={`px-4 py-2.5 rounded-xl transition-all duration-300 shadow-md hover:shadow-xl font-semibold text-sm flex items-center gap-2 ${
                  darkMode
                    ? 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white'
                    : 'bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Donate"
              >
                <Gift className="w-4 h-4" />
                <span className="hidden sm:inline">Donate</span>
              </motion.button>

              {/* Theme Toggle */}
              <motion.button
                onClick={() => setDarkMode(!darkMode)}
                className={`p-3 rounded-2xl transition-all duration-300 shadow-md hover:shadow-xl ${
                  darkMode
                    ? 'bg-gray-800/80 hover:bg-gray-700 backdrop-blur-sm'
                    : 'bg-gray-100/80 hover:bg-gray-200 backdrop-blur-sm'
                }`}
                whileHover={{ scale: 1.1, rotate: 180 }}
                whileTap={{ scale: 0.9 }}
                aria-label="Toggle theme"
              >
                <AnimatePresence mode="wait">
                  {darkMode ? (
                    <motion.div
                      key="sun"
                      initial={{ rotate: -180, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 180, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Sun className="w-5 h-5 text-yellow-400" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="moon"
                      initial={{ rotate: -180, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 180, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Moon className="w-5 h-5 text-indigo-600" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>

              {/* Notification bell */}
              <motion.button
                onClick={() => setShowNotifications(!showNotifications)}
                className={`relative p-3 rounded-2xl transition-all duration-300 shadow-md hover:shadow-xl ${
                  darkMode
                    ? 'bg-gray-800/80 hover:bg-gray-700 backdrop-blur-sm'
                    : 'bg-gray-100/80 hover:bg-gray-200 backdrop-blur-sm'
                }`}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                aria-label="Open notifications"
              >
                <Bell className={`w-5 h-5 ${
                  darkMode ? 'text-gray-300' : 'text-gray-700'
                } ${unreadCount > 0 ? 'animate-bounce' : ''}`} />

                {/* Unread Badge */}
                {unreadCount > 0 && (
                  <motion.div
                    className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-red-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 500 }}
                  >
                    <motion.span
                      className="text-[10px] font-bold text-white"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    >
                      {unreadCount > 9 ? '9+' : unreadCount}
                    </motion.span>
                  </motion.div>
                )}
              </motion.button>

              {/* Profile Menu */}
              <motion.button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className={`relative p-3 rounded-2xl transition-all duration-300 shadow-md hover:shadow-xl ${
                  darkMode
                    ? 'bg-gray-800/80 hover:bg-gray-700 backdrop-blur-sm'
                    : 'bg-gray-100/80 hover:bg-gray-200 backdrop-blur-sm'
                }`}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                aria-label="Open profile menu"
              >
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white font-bold text-sm">
                  A
                </div>
              </motion.button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Notifications Dropdown */}
      <AnimatePresence>
        {showNotifications && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40"
              onClick={() => setShowNotifications(false)}
            />
            <div className="fixed top-20 right-4 z-50 max-w-md w-full">
              <NotificationCenter
                darkMode={darkMode}
                onClose={() => setShowNotifications(false)}
              />
            </div>
          </>
        )}
      </AnimatePresence>

      {/* Profile Menu Dropdown */}
      <AnimatePresence>
        {showProfileMenu && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40"
              onClick={() => setShowProfileMenu(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              className={`fixed top-20 right-4 z-50 w-64 rounded-2xl shadow-2xl overflow-hidden ${
                darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
              }`}
            >
              <div className="p-4">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white font-bold text-xl">
                    A
                  </div>
                  <div>
                    <p className={`font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      Alex Johnson
                    </p>
                    <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      Level 12 • 2,850 XP
                    </p>
                  </div>
                </div>
                <div className="space-y-1">
                  {['Profile', 'Settings', 'Achievements', 'Help'].map((item) => (
                    <motion.button
                      key={item}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                        darkMode
                          ? 'hover:bg-gray-700 text-gray-300'
                          : 'hover:bg-gray-100 text-gray-700'
                      }`}
                      whileHover={{ x: 4 }}
                    >
                      {item}
                    </motion.button>
                  ))}
                  <motion.button
                    onClick={onLogout}
                    className="w-full text-left px-3 py-2 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                    whileHover={{ x: 4 }}
                  >
                    Logout
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;

