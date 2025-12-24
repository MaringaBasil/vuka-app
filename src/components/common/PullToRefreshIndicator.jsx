import React from 'react';
import { RefreshCw } from 'lucide-react';

/**
 * Pull to Refresh Indicator Component
 * Displays a visual indicator when user pulls down to refresh
 */
const PullToRefreshIndicator = ({ isRefreshing, darkMode }) => {
  return (
    <div className={`fixed top-16 left-1/2 transform -translate-x-1/2 z-45 transition-all duration-300 ${
      isRefreshing ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'
    }`}>
      <div className={`flex items-center gap-2 px-4 py-2 rounded-full shadow-lg backdrop-blur-md ${
        darkMode
          ? 'bg-gray-800/90 text-white border border-gray-700'
          : 'bg-white/90 text-gray-800 border border-gray-200'
      }`}>
        <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
        <span className="text-sm font-medium">
          {isRefreshing ? 'Refreshing...' : 'Pull to refresh'}
        </span>
      </div>
    </div>
  );
};

export default PullToRefreshIndicator;

