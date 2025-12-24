import React from 'react';

const LoadingSpinner = ({
  size = 'md',
  variant = 'primary',
  fullScreen = false,
  message = 'Loading...',
  showMessage = true,
}) => {
  const sizes = {
    xs: 'w-4 h-4',
    sm: 'w-6 h-6',
    md: 'w-10 h-10',
    lg: 'w-16 h-16',
    xl: 'w-24 h-24',
    large: 'w-20 h-20', // Added for App.jsx compatibility
  };

  const variants = {
    primary: 'border-emerald-500 border-t-transparent',
    secondary: 'border-purple-500 border-t-transparent',
    white: 'border-white border-t-transparent',
    dark: 'border-gray-800 border-t-transparent',
  };

  const sizeClass = sizes[size] || sizes['md'];

  const spinner = (
    <div className={`relative ${sizeClass}`}>
      {/* Outer spinning ring */}
      <div className={`absolute inset-0 rounded-full border-4 ${variants[variant]} animate-spin`}
           style={{ animationDuration: '0.8s' }} />

      {/* Middle spinning ring - opposite direction */}
      <div className={`absolute inset-2 rounded-full border-2 ${variants[variant]} opacity-50`}
           style={{
             animation: 'spin 1.2s linear infinite reverse',
           }} />

      {/* Inner pulsing dot */}
      <div className={`absolute inset-0 m-auto w-2 h-2 rounded-full ${
        variant === 'primary' ? 'bg-emerald-500' :
        variant === 'secondary' ? 'bg-purple-500' :
        variant === 'white' ? 'bg-white' :
        'bg-gray-800'
      } animate-pulse`} />
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white/90 dark:bg-gray-900/90 backdrop-blur-md">
        <div className="relative">
          {/* Animated gradient background */}
          <div className="absolute inset-0 blur-3xl opacity-30">
            <div className="w-32 h-32 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full animate-pulse" />
          </div>

          {/* Spinner */}
          <div className="relative">
            {spinner}
          </div>
        </div>

        {/* Loading message */}
        {message && (
          <p className="mt-6 text-lg font-semibold text-gray-700 dark:text-gray-300 animate-pulse">
            {message}
          </p>
        )}

        {/* Loading dots animation */}
        <div className="flex gap-2 mt-4">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-full bg-emerald-500 animate-bounce"
              style={{ animationDelay: `${i * 0.15}s` }}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center p-4">
      {spinner}
    </div>
  );
};

export default LoadingSpinner;

