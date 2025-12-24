import React, { useState, useEffect } from 'react';
import { MapPin, Navigation, Clock, Users } from 'lucide-react';
import { MOCK_TASKS } from '../../constants';

const NearbyRadar = ({ darkMode, onTaskClick }) => {
  const [scanning, setScanning] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);

  useEffect(() => {
    // Simulate scanning animation
    const interval = setInterval(() => {
      setScanning(true);
      setTimeout(() => setScanning(false), 2000);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const nearbyTasks = MOCK_TASKS.slice(0, 6);

  // Calculate positions for tasks on the radar (circular layout)
  const getTaskPosition = (index, total) => {
    const angle = (index / total) * 2 * Math.PI - Math.PI / 2;
    const radius = 45; // percentage
    const x = 50 + radius * Math.cos(angle);
    const y = 50 + radius * Math.sin(angle);
    return { x, y };
  };

  return (
    <div className={`rounded-2xl p-6 ${
      darkMode ? 'bg-gray-800/50 backdrop-blur-xl border border-gray-700/50' : 'bg-white/50 backdrop-blur-xl border border-gray-200/50'
    } shadow-xl`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className={`text-lg font-bold flex items-center gap-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
          <Navigation className="w-5 h-5 text-emerald-500" />
          Nearby Opportunities
        </h3>
        <span className={`text-xs px-3 py-1 rounded-full ${
          darkMode ? 'bg-emerald-900/30 text-emerald-400' : 'bg-emerald-100 text-emerald-700'
        }`}>
          {nearbyTasks.length} found
        </span>
      </div>

      {/* Radar Display */}
      <div className="relative w-full aspect-square max-w-sm mx-auto mb-4">
        {/* Radar circles */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
          {/* Concentric circles */}
          {[25, 50, 75, 100].map((radius, i) => (
            <circle
              key={i}
              cx="50"
              cy="50"
              r={radius / 2}
              fill="none"
              stroke={darkMode ? '#374151' : '#e5e7eb'}
              strokeWidth="0.5"
              opacity={1 - i * 0.15}
            />
          ))}

          {/* Cross lines */}
          <line x1="50" y1="0" x2="50" y2="100" stroke={darkMode ? '#374151' : '#e5e7eb'} strokeWidth="0.5" />
          <line x1="0" y1="50" x2="100" y2="50" stroke={darkMode ? '#374151' : '#e5e7eb'} strokeWidth="0.5" />

          {/* Scanning wave */}
          {scanning && (
            <g className="animate-spin-slow origin-center">
              <line
                x1="50"
                y1="50"
                x2="50"
                y2="0"
                stroke="#10b981"
                strokeWidth="1"
                opacity="0.6"
              />
              <circle
                cx="50"
                cy="50"
                r="50"
                fill="none"
                stroke="#10b981"
                strokeWidth="20"
                opacity="0.1"
              />
            </g>
          )}
        </svg>

        {/* Center point (user location) */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
          <div className="relative">
            <div className="w-4 h-4 bg-blue-500 rounded-full shadow-lg" />
            <div className="absolute inset-0 bg-blue-500 rounded-full animate-ping" />
          </div>
        </div>

        {/* Task markers */}
        {nearbyTasks.map((task, index) => {
          const pos = getTaskPosition(index, nearbyTasks.length);
          return (
            <button
              key={task.id}
              onClick={() => {
                setSelectedTask(task);
                onTaskClick?.(task);
              }}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 group z-20"
              style={{
                left: `${pos.x}%`,
                top: `${pos.y}%`,
              }}
            >
              {/* Pulse animation */}
              <div className="absolute inset-0 w-8 h-8 -m-2 bg-emerald-500 rounded-full animate-ping opacity-30" />

              {/* Marker */}
              <div className={`relative w-8 h-8 rounded-full shadow-lg flex items-center justify-center text-lg transition-all group-hover:scale-125 ${
                selectedTask?.id === task.id
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-500 ring-4 ring-emerald-400/50'
                  : 'bg-gradient-to-r from-emerald-400 to-teal-400'
              }`}>
                {task.emoji}
              </div>

              {/* Tooltip */}
              <div className={`absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-30 pointer-events-none ${
                darkMode ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'
              }`}>
                <p className="text-xs font-semibold mb-1">{task.title}</p>
                <p className="text-xs text-gray-500 flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {task.distance}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Task Info */}
      {selectedTask && (
        <div className={`p-4 rounded-xl animate-fade-in ${
          darkMode ? 'bg-gray-700/50' : 'bg-gray-50'
        }`}>
          <div className="flex items-start gap-3">
            <span className="text-3xl">{selectedTask.emoji}</span>
            <div className="flex-1 min-w-0">
              <h4 className={`font-semibold mb-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                {selectedTask.title}
              </h4>
              <div className="flex items-center gap-3 text-xs">
                <span className={`flex items-center gap-1 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  <MapPin className="w-3 h-3" />
                  {selectedTask.distance}
                </span>
                <span className={`flex items-center gap-1 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  <Clock className="w-3 h-3" />
                  {selectedTask.duration}
                </span>
                <span className={`flex items-center gap-1 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  <Users className="w-3 h-3" />
                  {selectedTask.participants.joined}/{selectedTask.participants.total}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="mt-4 flex gap-2">
        <button
          onClick={() => setScanning(true)}
          className={`flex-1 px-4 py-2 rounded-xl font-semibold transition-all hover:scale-105 ${
            darkMode ? 'bg-emerald-900/30 text-emerald-400 hover:bg-emerald-900/50' : 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
          }`}
        >
          Scan Area
        </button>
        <button
          onClick={() => onTaskClick?.(null)}
          className={`px-4 py-2 rounded-xl font-semibold transition-all hover:scale-105 ${
            darkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          View Map
        </button>
      </div>
    </div>
  );
};

export default NearbyRadar;

