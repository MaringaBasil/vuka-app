import React, { useEffect } from 'react';
import { CheckCircle, XCircle, AlertCircle, Info, X } from 'lucide-react';

const Toast = ({ show, isVisible, message, type = 'success', onClose, duration = 3000 }) => {
  // Support both 'show' and 'isVisible' props for compatibility
  const visible = show ?? isVisible;

  useEffect(() => {
    if (visible && duration) {
      const timer = setTimeout(() => {
        onClose && onClose();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [visible, duration, onClose]);

  if (!visible) return null;

  const types = {
    success: {
      icon: CheckCircle,
      gradient: 'from-emerald-500 to-teal-500',
      bg: 'bg-emerald-50 dark:bg-emerald-900/30',
      border: 'border-emerald-200 dark:border-emerald-700',
      text: 'text-emerald-800 dark:text-emerald-200',
      iconColor: 'text-emerald-500',
    },
    error: {
      icon: XCircle,
      gradient: 'from-red-500 to-pink-500',
      bg: 'bg-red-50 dark:bg-red-900/30',
      border: 'border-red-200 dark:border-red-700',
      text: 'text-red-800 dark:text-red-200',
      iconColor: 'text-red-500',
    },
    warning: {
      icon: AlertCircle,
      gradient: 'from-orange-500 to-yellow-500',
      bg: 'bg-orange-50 dark:bg-orange-900/30',
      border: 'border-orange-200 dark:border-orange-700',
      text: 'text-orange-800 dark:text-orange-200',
      iconColor: 'text-orange-500',
    },
    info: {
      icon: Info,
      gradient: 'from-blue-500 to-indigo-500',
      bg: 'bg-blue-50 dark:bg-blue-900/30',
      border: 'border-blue-200 dark:border-blue-700',
      text: 'text-blue-800 dark:text-blue-200',
      iconColor: 'text-blue-500',
    },
  };

  const config = types[type] || types.success;
  const Icon = config.icon;

  return (
    <div className="fixed bottom-24 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none animate-slide-up">
      <div className={`
        relative max-w-md w-full pointer-events-auto
        ${config.bg} ${config.border}
        border-2 rounded-2xl shadow-2xl backdrop-blur-xl
        p-4 flex items-center gap-4
        animate-scale-in
        overflow-hidden
      `}>
        {/* Gradient accent bar */}
        <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${config.gradient}`} />

        {/* Animated background gradient */}
        <div className={`absolute inset-0 bg-gradient-to-br ${config.gradient} opacity-5 animate-pulse`} />

        {/* Icon with animation */}
        <div className={`relative flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br ${config.gradient} flex items-center justify-center shadow-lg animate-float`}>
          <Icon className="w-6 h-6 text-white" strokeWidth={2.5} />
          {/* Pulsing ring */}
          <div className="absolute inset-0 rounded-full ring-2 ring-white/30 animate-ping" />
        </div>

        {/* Message */}
        <p className={`flex-1 font-semibold ${config.text} relative z-10`}>
          {message}
        </p>

        {/* Close button */}
        {onClose && (
          <button
            onClick={onClose}
            className={`
              relative z-10 flex-shrink-0 p-2 rounded-xl
              ${config.iconColor} hover:bg-gray-900/10 dark:hover:bg-white/10
              transition-all duration-200 hover:scale-110 active:scale-95
            `}
            aria-label="Close notification"
          >
            <X className="w-5 h-5" />
          </button>
        )}

        {/* Progress bar */}
        {duration && (
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-200 dark:bg-gray-700 overflow-hidden">
            <div
              className={`h-full bg-gradient-to-r ${config.gradient}`}
              style={{
                animation: `shrink ${duration}ms linear forwards`
              }}
            />
          </div>
        )}
      </div>

      <style>{`
        @keyframes shrink {
          from { width: 100%; }
          to { width: 0%; }
        }
      `}</style>
    </div>
  );
};

export default Toast;
