import React from 'react';

const GlassCard = ({
  children,
  className = '',
  darkMode,
  variant = 'default',
  hover = true,
  glow = false,
  padding = 'normal'
}) => {
  const paddingClasses = {
    none: '',
    small: 'p-3',
    normal: 'p-5',
    large: 'p-8',
  };

  const variantClasses = {
    default: darkMode
      ? 'bg-gray-800/80 border-gray-700/50'
      : 'bg-white/80 border-gray-200/50',
    emerald: darkMode
      ? 'bg-emerald-900/40 border-emerald-700/50'
      : 'bg-emerald-50/80 border-emerald-200/50',
    purple: darkMode
      ? 'bg-purple-900/40 border-purple-700/50'
      : 'bg-purple-50/80 border-purple-200/50',
    gradient: 'bg-gradient-to-br from-emerald-500/10 via-teal-500/10 to-cyan-500/10 border-emerald-300/30',
  };

  return (
    <div
      className={`
        rounded-2xl backdrop-blur-xl border shadow-lg
        ${variantClasses[variant]}
        ${paddingClasses[padding]}
        ${hover ? 'transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 hover:scale-[1.02]' : ''}
        ${glow ? 'glow-border-hover' : ''}
        relative overflow-hidden group
        ${className}
      `}
    >
      {/* Shimmer effect overlay */}
      {hover && (
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 -translate-x-full group-hover:translate-x-full transition-all duration-1000 pointer-events-none" />
      )}

      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>

      {/* Decorative corner gradients */}
      {glow && (
        <>
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-emerald-500/20 to-transparent rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-teal-500/20 to-transparent rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </>
      )}
    </div>
  );
};

export default GlassCard;
