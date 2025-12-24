import React from 'react';

const Card = ({
  children,
  className = '',
  onClick,
  hoverable = false,
  darkMode = false,
  gradient = false,
  padding = 'p-6'
}) => {
  return (
    <div
      onClick={onClick}
      className={`rounded-2xl border shadow-lg backdrop-blur-sm transition-all duration-300 ${
        darkMode
          ? gradient
            ? 'bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700/50'
            : 'bg-gray-800/80 border-gray-700/50'
          : gradient
            ? 'bg-gradient-to-br from-white to-gray-50 border-gray-200/50'
            : 'bg-white/80 border-gray-200/50'
      } ${padding} ${
        hoverable ? 'hover:scale-[1.02] hover:shadow-xl cursor-pointer' : ''
      } ${
        onClick ? 'cursor-pointer' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
};

export default Card;

