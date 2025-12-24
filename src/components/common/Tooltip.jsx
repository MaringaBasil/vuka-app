import React, { useState } from 'react';

const Tooltip = ({ children, content, position = 'top', darkMode = false }) => {
  const [isVisible, setIsVisible] = useState(false);

  const positionClasses = {
    top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
    bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
    left: 'right-full top-1/2 -translate-y-1/2 mr-2',
    right: 'left-full top-1/2 -translate-y-1/2 ml-2',
  };

  const arrowClasses = {
    top: 'top-full left-1/2 -translate-x-1/2 border-t-4 border-l-4 border-r-4 border-transparent',
    bottom: 'bottom-full left-1/2 -translate-x-1/2 border-b-4 border-l-4 border-r-4 border-transparent',
    left: 'left-full top-1/2 -translate-y-1/2 border-l-4 border-t-4 border-b-4 border-transparent',
    right: 'right-full top-1/2 -translate-y-1/2 border-r-4 border-t-4 border-b-4 border-transparent',
  };

  return (
    <div
      className="relative inline-block"
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
    >
      {children}

      {isVisible && content && (
        <div
          className={`absolute z-50 px-3 py-2 text-sm font-medium rounded-lg shadow-lg whitespace-nowrap transition-opacity duration-200 ${
            positionClasses[position]
          } ${
            darkMode
              ? 'bg-gray-800 text-white border border-gray-700'
              : 'bg-gray-900 text-white'
          }`}
        >
          {content}
          <div
            className={`absolute ${arrowClasses[position]} ${
              darkMode ? 'border-t-gray-800' : 'border-t-gray-900'
            }`}
          />
        </div>
      )}
    </div>
  );
};

export default Tooltip;

