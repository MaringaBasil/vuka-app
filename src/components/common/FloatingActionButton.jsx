import React, { useState } from 'react';
import { Plus, MapPin, Heart, Share2, X } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

const FloatingActionButton = ({ darkMode, onAction }) => {
  const [isOpen, setIsOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const actions = [
    {
      id: 'create',
      icon: Plus,
      label: 'Create Event',
      color: 'from-emerald-500 to-teal-500',
      hoverColor: 'hover:from-emerald-600 hover:to-teal-600',
    },
    {
      id: 'nearby',
      icon: MapPin,
      label: 'Find Nearby',
      color: 'from-blue-500 to-cyan-500',
      hoverColor: 'hover:from-blue-600 hover:to-cyan-600',
    },
    {
      id: 'donate',
      icon: Heart,
      label: 'Donate',
      color: 'from-red-500 to-pink-500',
      hoverColor: 'hover:from-red-600 hover:to-pink-600',
    },
    {
      id: 'share',
      icon: Share2,
      label: 'Share App',
      color: 'from-purple-500 to-indigo-500',
      hoverColor: 'hover:from-purple-600 hover:to-indigo-600',
    },
  ];

  const handleActionClick = (actionId) => {
    setIsOpen(false);
    if (onAction) {
      onAction(actionId);
    }
  };

  return (
    <div className="fixed bottom-24 right-6 z-40">
      {/* Action Buttons */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={shouldReduceMotion ? undefined : { opacity: 0, y: 8 }}
            animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: 8 }}
            className={`flex flex-col gap-3 mb-3`}
            aria-hidden={!isOpen}
          >
            {actions.map((action, index) => {
              const Icon = action.icon;
              return (
                <motion.button
                  key={action.id}
                  onClick={() => handleActionClick(action.id)}
                  initial={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.9, y: 10 }}
                  animate={shouldReduceMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
                  transition={{ delay: index * 0.04 }}
                  className={`group relative flex items-center gap-3 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-emerald-300`}
                  style={{ transformOrigin: 'right' }}
                >
                  {/* Label */}
                  <span className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap shadow-lg transition-all duration-300 opacity-100 -translate-x-2 ${
                    darkMode
                      ? 'bg-gray-800 text-gray-200'
                      : 'bg-white text-gray-800'
                  }`}>
                    {action.label}
                  </span>

                  {/* Action Button */}
                  <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${action.color} ${action.hoverColor} flex items-center justify-center shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-110`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                </motion.button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main FAB Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-16 h-16 rounded-full bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500 flex items-center justify-center shadow-2xl hover:shadow-emerald-500/50 transition-all duration-300 hover:scale-110 ${
          isOpen ? 'rotate-45' : 'rotate-0'
        }`}
        aria-label={isOpen ? 'Close actions' : 'Open actions'}
        aria-expanded={isOpen}
      >
        {isOpen ? (
          <X className="w-8 h-8 text-white" />
        ) : (
          <Plus className="w-8 h-8 text-white" />
        )}

        {/* Animated rings */}
        <div className={`absolute inset-0 rounded-full border-2 border-emerald-400 transition-all duration-500 ${
          isOpen ? 'scale-150 opacity-0' : 'scale-100 opacity-50'
        }`} />
        <div className={`absolute inset-0 rounded-full border-2 border-teal-400 transition-all duration-700 delay-100 ${
          isOpen ? 'scale-150 opacity-0' : 'scale-100 opacity-30'
        }`} />
      </button>

      {/* Background overlay when open */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={shouldReduceMotion ? undefined : { opacity: 0 }}
            animate={shouldReduceMotion ? undefined : { opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0 }}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm -z-10"
            onClick={() => setIsOpen(false)}
            aria-hidden={!isOpen}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default FloatingActionButton;
