import React from 'react';
import { X } from 'lucide-react';

const Chip = ({
  label,
  variant = 'default',
  size = 'md',
  icon: Icon,
  onRemove,
  onClick,
  darkMode = false
}) => {
  const sizes = {
    sm: 'px-3 py-1 text-xs',
    md: 'px-4 py-2 text-sm',
    lg: 'px-5 py-3 text-base',
  };

  const variants = {
    default: darkMode
      ? 'bg-gray-800 text-gray-300 border-gray-700'
      : 'bg-gray-100 text-gray-700 border-gray-200',
    primary: 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white border-transparent',
    success: 'bg-gradient-to-r from-green-500 to-emerald-500 text-white border-transparent',
    warning: 'bg-gradient-to-r from-orange-500 to-yellow-500 text-white border-transparent',
    danger: 'bg-gradient-to-r from-red-500 to-rose-500 text-white border-transparent',
    info: 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white border-transparent',
  };

  return (
    <div
      className={`inline-flex items-center gap-2 rounded-full font-medium border-2 transition-all duration-300 ${
        sizes[size]
      } ${variants[variant]} ${
        onClick ? 'cursor-pointer hover:scale-105 active:scale-95' : ''
      } shadow-md hover:shadow-lg`}
      onClick={onClick}
    >
      {Icon && <Icon className="w-4 h-4" />}
      <span>{label}</span>
      {onRemove && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          className="ml-1 p-0.5 rounded-full hover:bg-white/20 transition-colors"
        >
          <X className="w-3 h-3" />
        </button>
      )}
    </div>
  );
};

export default Chip;

