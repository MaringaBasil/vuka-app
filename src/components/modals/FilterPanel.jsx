import React, { useState } from 'react';
import { X, Filter, MapPin, Calendar, Clock, Users, Award, Sliders } from 'lucide-react';

const FilterPanel = ({ isOpen, onClose, darkMode, onApplyFilters, currentFilters }) => {
  const [filters, setFilters] = useState(currentFilters || {
    category: 'all',
    impact: 'all',
    distance: 10,
    timeCommitment: 'all',
    availability: 'all',
    skillLevel: 'all',
  });

  if (!isOpen) return null;

  const handleApply = () => {
    onApplyFilters(filters);
    onClose();
  };

  const handleReset = () => {
    const resetFilters = {
      category: 'all',
      impact: 'all',
      distance: 10,
      timeCommitment: 'all',
      availability: 'all',
      skillLevel: 'all',
    };
    setFilters(resetFilters);
    onApplyFilters(resetFilters);
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black bg-opacity-30 z-40 transition-opacity"
        onClick={onClose}
      />

      {/* Panel */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-md z-50 shadow-2xl transform transition-transform duration-300 ${
          darkMode ? 'bg-gray-900' : 'bg-white'
        }`}
      >
        {/* Header */}
        <div className={`p-6 border-b ${darkMode ? 'border-gray-800' : 'border-gray-200'}`}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
                <Filter className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  Filter Tasks
                </h2>
                <p className="text-sm text-gray-500">Customize your search</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className={`p-2 rounded-full transition-colors ${
                darkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-100'
              }`}
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="overflow-y-auto h-[calc(100vh-200px)] p-6 space-y-6">
          {/* Distance Filter */}
          <div>
            <label className={`flex items-center gap-2 text-sm font-semibold mb-3 ${
              darkMode ? 'text-gray-200' : 'text-gray-700'
            }`}>
              <MapPin className="w-4 h-4" />
              Distance: {filters.distance === 50 ? '50+' : filters.distance} km
            </label>
            <input
              type="range"
              min="1"
              max="50"
              value={filters.distance}
              onChange={(e) => setFilters({ ...filters, distance: parseInt(e.target.value) })}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>1 km</span>
              <span>50+ km</span>
            </div>
          </div>

          {/* Impact Level */}
          <div>
            <label className={`flex items-center gap-2 text-sm font-semibold mb-3 ${
              darkMode ? 'text-gray-200' : 'text-gray-700'
            }`}>
              <Award className="w-4 h-4" />
              Impact Level
            </label>
            <div className="grid grid-cols-2 gap-2">
              {['all', 'low', 'medium', 'high'].map((level) => (
                <button
                  key={level}
                  onClick={() => setFilters({ ...filters, impact: level })}
                  className={`py-2 px-4 rounded-xl font-semibold transition-all capitalize ${
                    filters.impact === level
                      ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-md'
                      : darkMode
                      ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>

          {/* Time Commitment */}
          <div>
            <label className={`flex items-center gap-2 text-sm font-semibold mb-3 ${
              darkMode ? 'text-gray-200' : 'text-gray-700'
            }`}>
              <Clock className="w-4 h-4" />
              Time Commitment
            </label>
            <select
              value={filters.timeCommitment}
              onChange={(e) => setFilters({ ...filters, timeCommitment: e.target.value })}
              className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                darkMode
                  ? 'bg-gray-800 border-gray-700 text-white'
                  : 'bg-white border-gray-200 text-gray-900'
              }`}
            >
              <option value="all">Any duration</option>
              <option value="short">Under 2 hours</option>
              <option value="medium">2-4 hours</option>
              <option value="long">4+ hours</option>
            </select>
          </div>

          {/* Availability */}
          <div>
            <label className={`flex items-center gap-2 text-sm font-semibold mb-3 ${
              darkMode ? 'text-gray-200' : 'text-gray-700'
            }`}>
              <Calendar className="w-4 h-4" />
              When
            </label>
            <select
              value={filters.availability}
              onChange={(e) => setFilters({ ...filters, availability: e.target.value })}
              className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                darkMode
                  ? 'bg-gray-800 border-gray-700 text-white'
                  : 'bg-white border-gray-200 text-gray-900'
              }`}
            >
              <option value="all">Anytime</option>
              <option value="today">Today</option>
              <option value="tomorrow">Tomorrow</option>
              <option value="this-week">This Week</option>
              <option value="this-weekend">This Weekend</option>
              <option value="next-week">Next Week</option>
            </select>
          </div>

          {/* Participants */}
          <div>
            <label className={`flex items-center gap-2 text-sm font-semibold mb-3 ${
              darkMode ? 'text-gray-200' : 'text-gray-700'
            }`}>
              <Users className="w-4 h-4" />
              Group Size
            </label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { value: 'all', label: 'Any' },
                { value: 'small', label: 'Small (1-5)' },
                { value: 'medium', label: 'Medium (6-15)' },
                { value: 'large', label: 'Large (16+)' },
              ].map((size) => (
                <button
                  key={size.value}
                  onClick={() => setFilters({ ...filters, skillLevel: size.value })}
                  className={`py-2 px-3 rounded-xl font-medium transition-all text-sm ${
                    filters.skillLevel === size.value
                      ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-md'
                      : darkMode
                      ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {size.label}
                </button>
              ))}
            </div>
          </div>

          {/* Active Filters Summary */}
          <div className={`p-4 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-blue-50'}`}>
            <div className="flex items-center gap-2 mb-2">
              <Sliders className="w-4 h-4 text-blue-500" />
              <span className={`text-sm font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Active Filters
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {Object.entries(filters).filter(([key, value]) => value !== 'all').map(([key, value]) => (
                <span
                  key={key}
                  className="px-2 py-1 bg-blue-500 text-white text-xs rounded-full font-medium"
                >
                  {key}: {value}
                </span>
              ))}
              {Object.values(filters).every(v => v === 'all' || v === 10) && (
                <span className="text-sm text-gray-500">No filters applied</span>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className={`p-4 border-t ${darkMode ? 'border-gray-800' : 'border-gray-200'} flex gap-3`}>
          <button
            onClick={handleReset}
            className={`px-6 py-3 rounded-xl font-semibold transition-all ${
              darkMode
                ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Reset
          </button>
          <button
            onClick={handleApply}
            className="flex-1 bg-gradient-to-r from-emerald-500 to-teal-500 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all"
          >
            Apply Filters
          </button>
        </div>
      </div>
    </>
  );
};

export default FilterPanel;

