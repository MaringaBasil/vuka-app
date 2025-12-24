import React from 'react';
import { Search, Inbox, Heart, AlertCircle, FileQuestion } from 'lucide-react';

const EmptyState = ({
  type = 'empty',
  title = 'No items found',
  message = 'Try adjusting your search or filters',
  darkMode = false,
  action = null,
  icon: CustomIcon = null
}) => {
  // Icon mapping based on type
  const iconMap = {
    search: Search,
    empty: Inbox,
    error: AlertCircle,
    notfound: FileQuestion,
    nodata: Heart,
  };

  const Icon = CustomIcon || iconMap[type] || Inbox;

  return (
    <div className={`flex flex-col items-center justify-center py-16 px-6 text-center ${
      darkMode ? 'text-gray-400' : 'text-gray-500'
    }`}>
      {/* Icon with animated background */}
      <div className="relative mb-6">
        <div className={`absolute inset-0 rounded-full blur-2xl ${
          darkMode
            ? 'bg-gray-700/30'
            : 'bg-gray-200/50'
        } animate-pulse`} />
        <div className={`relative w-24 h-24 rounded-full flex items-center justify-center ${
          darkMode
            ? 'bg-gray-800/50 border border-gray-700'
            : 'bg-gray-100/80 border border-gray-200'
        }`}>
          <Icon className={`w-12 h-12 ${
            darkMode ? 'text-gray-500' : 'text-gray-400'
          }`} />
        </div>
      </div>

      {/* Title */}
      <h3 className={`text-xl font-bold mb-2 ${
        darkMode ? 'text-gray-300' : 'text-gray-700'
      }`}>
        {title}
      </h3>

      {/* Message */}
      <p className={`text-sm max-w-md mb-6 ${
        darkMode ? 'text-gray-500' : 'text-gray-600'
      }`}>
        {message}
      </p>

      {/* Optional Action Button */}
      {action && (
        <button
          onClick={action.onClick}
          className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 ${
            darkMode
              ? 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white'
              : 'bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white'
          }`}
        >
          {action.label}
        </button>
      )}
    </div>
  );
};

export default EmptyState;
