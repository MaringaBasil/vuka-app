import React from 'react';

const ProgressBar = ({
  progress = 0,
  variant = 'primary',
  size = 'md',
  showLabel = true,
  label = '',
  animated = true,
  striped = false,
  className = ''
}) => {
  const safeProgress = Math.min(Math.max(progress, 0), 100);

  const sizes = {
    xs: 'h-1',
    sm: 'h-2',
    md: 'h-3',
    lg: 'h-4',
    xl: 'h-6',
  };

  const variants = {
    primary: 'from-emerald-500 via-teal-500 to-cyan-500',
    secondary: 'from-violet-500 via-purple-500 to-fuchsia-500',
    success: 'from-green-500 to-emerald-500',
    warning: 'from-orange-500 to-yellow-500',
    danger: 'from-red-500 to-pink-500',
    info: 'from-blue-500 to-indigo-500',
  };

  return (
    <div className={`w-full ${className}`}>
      {/* Label */}
      {showLabel && (
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
            {label}
          </span>
          <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400">
            {safeProgress}%
          </span>
        </div>
      )}

      {/* Progress Bar Container */}
      <div className={`relative w-full ${sizes[size]} bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden shadow-inner`}>
        {/* Progress Fill */}
        <div
          className={`
            h-full bg-gradient-to-r ${variants[variant]} rounded-full
            transition-all duration-500 ease-out relative overflow-hidden
            ${animated ? 'animate-pulse' : ''}
          `}
          style={{ width: `${safeProgress}%` }}
        >
          {/* Shimmer Effect */}
          {animated && (
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent shimmer" />
          )}

          {/* Striped Pattern */}
          {striped && (
            <div
              className="absolute inset-0 opacity-30"
              style={{
                backgroundImage: 'linear-gradient(45deg, transparent 25%, rgba(255,255,255,.2) 25%, rgba(255,255,255,.2) 50%, transparent 50%, transparent 75%, rgba(255,255,255,.2) 75%, rgba(255,255,255,.2))',
                backgroundSize: '1rem 1rem',
                animation: 'stripe-slide 1s linear infinite',
              }}
            />
          )}

          {/* Glow Effect */}
          <div className={`absolute inset-0 bg-gradient-to-r ${variants[variant]} blur-sm opacity-50`} />
        </div>

        {/* Milestone Markers */}
        {[25, 50, 75].map((milestone) => (
          <div
            key={milestone}
            className={`absolute top-0 bottom-0 w-0.5 ${
              safeProgress >= milestone
                ? 'bg-white/50'
                : 'bg-gray-400/30 dark:bg-gray-600/30'
            }`}
            style={{ left: `${milestone}%` }}
          />
        ))}
      </div>

      <style>{`
        @keyframes stripe-slide {
          0% {
            background-position: 0 0;
          }
          100% {
            background-position: 1rem 1rem;
          }
        }
      `}</style>
    </div>
  );
};

export default ProgressBar;

