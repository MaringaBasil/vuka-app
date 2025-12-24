import React from 'react';
import { AlertCircle, CheckCircle, Info, XCircle, X } from 'lucide-react';

const Alert = ({ type = 'info', title, message, onClose, darkMode = false, action }) => {
  const configs = {
    success: {
      icon: CheckCircle,
      gradient: 'from-emerald-500 to-teal-500',
      bg: darkMode ? 'bg-emerald-900/20' : 'bg-emerald-50',
      border: darkMode ? 'border-emerald-700/50' : 'border-emerald-200',
      iconColor: 'text-emerald-500',
    },
    error: {
      icon: XCircle,
      gradient: 'from-red-500 to-rose-500',
      bg: darkMode ? 'bg-red-900/20' : 'bg-red-50',
      border: darkMode ? 'border-red-700/50' : 'border-red-200',
      iconColor: 'text-red-500',
    },
    warning: {
      icon: AlertCircle,
      gradient: 'from-orange-500 to-yellow-500',
      bg: darkMode ? 'bg-orange-900/20' : 'bg-orange-50',
      border: darkMode ? 'border-orange-700/50' : 'border-orange-200',
      iconColor: 'text-orange-500',
    },
    info: {
      icon: Info,
      gradient: 'from-blue-500 to-cyan-500',
      bg: darkMode ? 'bg-blue-900/20' : 'bg-blue-50',
      border: darkMode ? 'border-blue-700/50' : 'border-blue-200',
      iconColor: 'text-blue-500',
    },
  };

  const config = configs[type];
  const Icon = config.icon;

  return (
    <div
      className={`relative rounded-2xl border-2 ${config.border} ${config.bg} p-4 shadow-lg backdrop-blur-sm animate-slide-down`}
    >
      <div className="flex gap-4">
        {/* Icon */}
        <div className={`flex-shrink-0 p-2 rounded-xl bg-gradient-to-r ${config.gradient}`}>
          <Icon className="w-6 h-6 text-white" />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {title && (
            <h4 className={`font-bold text-lg mb-1 ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              {title}
            </h4>
          )}
          {message && (
            <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              {message}
            </p>
          )}

          {/* Action button */}
          {action && (
            <button
              onClick={action.onClick}
              className={`mt-3 px-4 py-2 rounded-lg font-semibold text-sm bg-gradient-to-r ${config.gradient} text-white hover:opacity-90 transition-opacity`}
            >
              {action.label}
            </button>
          )}
        </div>

        {/* Close button */}
        {onClose && (
          <button
            onClick={onClose}
            className={`flex-shrink-0 p-1 rounded-lg transition-colors ${
              darkMode
                ? 'hover:bg-gray-700 text-gray-400'
                : 'hover:bg-gray-200 text-gray-500'
            }`}
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>
    </div>
  );
};

export default Alert;

