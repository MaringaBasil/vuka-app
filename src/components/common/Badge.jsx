import React from 'react';
import { X } from 'lucide-react';

const Badge = ({
  children,
  variant = 'primary',
  size = 'md',
  rounded = 'full',
  outline = false,
  glow = false,
  pulse = false,
  removable = false,
  onRemove,
  icon,
  className = '',
}) => {
  const sizes = {
    xs: 'px-2 py-0.5 text-xs',
    sm: 'px-2.5 py-1 text-xs',
    md: 'px-3 py-1 text-sm',
    lg: 'px-4 py-1.5 text-base',
    xl: 'px-5 py-2 text-lg',
  };

  const roundedStyles = {
    none: 'rounded-none',
    sm: 'rounded-sm',
    md: 'rounded-md',
    lg: 'rounded-lg',
    xl: 'rounded-xl',
    full: 'rounded-full',
  };

  const variants = {
    primary: outline
      ? 'border-2 border-emerald-500 text-emerald-600 dark:text-emerald-400 bg-transparent'
      : 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white border-transparent',
    secondary: outline
      ? 'border-2 border-purple-500 text-purple-600 dark:text-purple-400 bg-transparent'
      : 'bg-gradient-to-r from-violet-500 to-purple-500 text-white border-transparent',
    success: outline
      ? 'border-2 border-green-500 text-green-600 dark:text-green-400 bg-transparent'
      : 'bg-gradient-to-r from-green-500 to-emerald-500 text-white border-transparent',
    warning: outline
      ? 'border-2 border-orange-500 text-orange-600 dark:text-orange-400 bg-transparent'
      : 'bg-gradient-to-r from-orange-500 to-yellow-500 text-white border-transparent',
    danger: outline
      ? 'border-2 border-red-500 text-red-600 dark:text-red-400 bg-transparent'
      : 'bg-gradient-to-r from-red-500 to-pink-500 text-white border-transparent',
    info: outline
      ? 'border-2 border-blue-500 text-blue-600 dark:text-blue-400 bg-transparent'
      : 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white border-transparent',
    neutral: outline
      ? 'border-2 border-gray-400 text-gray-600 dark:text-gray-400 bg-transparent'
      : 'bg-gray-500 text-white border-transparent',
  };

  const glowColors = {
    primary: 'shadow-emerald-500/50',
    secondary: 'shadow-purple-500/50',
    success: 'shadow-green-500/50',
    warning: 'shadow-orange-500/50',
    danger: 'shadow-red-500/50',
    info: 'shadow-blue-500/50',
    neutral: 'shadow-gray-500/50',
  };

  return (
    <span
      className={`
        inline-flex items-center gap-1.5 font-bold
        ${sizes[size]}
        ${roundedStyles[rounded]}
        ${variants[variant]}
        ${glow ? `shadow-lg ${glowColors[variant]}` : 'shadow-md'}
        ${pulse ? 'animate-pulse' : ''}
        transition-all duration-300 hover:scale-105
        ${className}
      `}
    >
      {/* Icon */}
      {icon && (
        <span className="flex-shrink-0">
          {icon}
        </span>
      )}

      {/* Content */}
      <span className="flex-shrink-0">
        {children}
      </span>

      {/* Remove Button */}
      {removable && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onRemove && onRemove();
          }}
          className="flex-shrink-0 ml-1 hover:bg-black/10 dark:hover:bg-white/10 rounded-full p-0.5 transition-colors"
          aria-label="Remove badge"
        >
          <X className="w-3 h-3" />
        </button>
      )}
    </span>
  );
};

// Dot Badge Component
export const DotBadge = ({
  variant = 'primary',
  pulse = false,
  size = 'md',
  className = ''
}) => {
  const sizes = {
    xs: 'w-1.5 h-1.5',
    sm: 'w-2 h-2',
    md: 'w-2.5 h-2.5',
    lg: 'w-3 h-3',
    xl: 'w-4 h-4',
  };

  const colors = {
    primary: 'bg-emerald-500',
    secondary: 'bg-purple-500',
    success: 'bg-green-500',
    warning: 'bg-orange-500',
    danger: 'bg-red-500',
    info: 'bg-blue-500',
    neutral: 'bg-gray-500',
  };

  return (
    <span className={`relative inline-flex ${className}`}>
      <span className={`${sizes[size]} ${colors[variant]} rounded-full`} />
      {pulse && (
        <span className={`absolute inset-0 ${colors[variant]} rounded-full animate-ping opacity-75`} />
      )}
    </span>
  );
};

// Notification Badge Component
export const NotificationBadge = ({
  count = 0,
  max = 99,
  variant = 'danger',
  className = ''
}) => {
  const displayCount = count > max ? `${max}+` : count;

  if (count === 0) return null;

  return (
    <Badge
      variant={variant}
      size="xs"
      glow
      pulse
      className={`min-w-[20px] h-5 flex items-center justify-center ${className}`}
    >
      {displayCount}
    </Badge>
  );
};

export default Badge;

