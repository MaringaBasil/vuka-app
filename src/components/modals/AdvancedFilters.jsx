import React, { useState } from 'react';
import { Filter, X, MapPin, Clock, Users, Star, Calendar, Zap } from 'lucide-react';

const AdvancedFilters = ({ darkMode, onApplyFilters, onClose }) => {
  const [filters, setFilters] = useState({
    distance: 10,
    duration: 'any',
    difficulty: 'any',
    availability: 'any',
    impact: 'any',
    teamSize: 'any',
    skillsRequired: [],
  });

  const skills = [
    'Cooking', 'Teaching', 'Technology', 'Healthcare', 'Construction',
    'Event Planning', 'Marketing', 'Languages', 'Arts', 'Sports'
  ];

  const toggleSkill = (skill) => {
    setFilters(prev => ({
      ...prev,
      skillsRequired: prev.skillsRequired.includes(skill)
        ? prev.skillsRequired.filter(s => s !== skill)
        : [...prev.skillsRequired, skill]
    }));
  };

  const handleApply = () => {
    onApplyFilters(filters);
    onClose();
  };

  const handleReset = () => {
    setFilters({
      distance: 10,
      duration: 'any',
      difficulty: 'any',
      availability: 'any',
      impact: 'any',
      teamSize: 'any',
      skillsRequired: [],
    });
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
      <div className={`w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden ${
        darkMode ? 'bg-gray-900' : 'bg-white'
      }`}>
        {/* Header */}
        <div className={`p-6 border-b ${darkMode ? 'border-gray-800' : 'border-gray-200'}`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-500">
                <Filter className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  Advanced Filters
                </h2>
                <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  Find the perfect opportunity for you
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className={`p-2 rounded-lg transition-all hover:scale-110 ${
                darkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-100'
              }`}
            >
              <X className={`w-5 h-5 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`} />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 max-h-[70vh] overflow-y-auto scrollbar-thin">
          <div className="space-y-6">
            {/* Distance */}
            <div>
              <label className={`flex items-center gap-2 text-sm font-semibold mb-3 ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}>
                <MapPin className="w-4 h-4 text-emerald-500" />
                Maximum Distance: {filters.distance}km
              </label>
              <input
                type="range"
                min="1"
                max="50"
                value={filters.distance}
                onChange={(e) => setFilters(prev => ({ ...prev, distance: Number(e.target.value) }))}
                className="w-full h-2 bg-emerald-200 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>1km</span>
                <span>50km</span>
              </div>
            </div>

            {/* Duration */}
            <div>
              <label className={`flex items-center gap-2 text-sm font-semibold mb-3 ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}>
                <Clock className="w-4 h-4 text-blue-500" />
                Time Commitment
              </label>
              <div className="grid grid-cols-2 gap-2">
                {['any', '< 2 hours', '2-4 hours', '4+ hours'].map((option) => (
                  <button
                    key={option}
                    onClick={() => setFilters(prev => ({ ...prev, duration: option }))}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      filters.duration === option
                        ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-lg scale-105'
                        : darkMode
                        ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {option === 'any' ? 'Any Duration' : option}
                  </button>
                ))}
              </div>
            </div>

            {/* Difficulty */}
            <div>
              <label className={`flex items-center gap-2 text-sm font-semibold mb-3 ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}>
                <Star className="w-4 h-4 text-yellow-500" />
                Difficulty Level
              </label>
              <div className="grid grid-cols-4 gap-2">
                {['any', 'Easy', 'Medium', 'Hard'].map((option) => (
                  <button
                    key={option}
                    onClick={() => setFilters(prev => ({ ...prev, difficulty: option }))}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      filters.difficulty === option
                        ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white shadow-lg scale-105'
                        : darkMode
                        ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {option === 'any' ? 'Any' : option}
                  </button>
                ))}
              </div>
            </div>

            {/* Availability */}
            <div>
              <label className={`flex items-center gap-2 text-sm font-semibold mb-3 ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}>
                <Calendar className="w-4 h-4 text-purple-500" />
                When Can You Help?
              </label>
              <div className="grid grid-cols-2 gap-2">
                {['any', 'Today', 'This Week', 'This Month'].map((option) => (
                  <button
                    key={option}
                    onClick={() => setFilters(prev => ({ ...prev, availability: option }))}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      filters.availability === option
                        ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg scale-105'
                        : darkMode
                        ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {option === 'any' ? 'Anytime' : option}
                  </button>
                ))}
              </div>
            </div>

            {/* Impact Level */}
            <div>
              <label className={`flex items-center gap-2 text-sm font-semibold mb-3 ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}>
                <Zap className="w-4 h-4 text-orange-500" />
                Impact Level
              </label>
              <div className="grid grid-cols-4 gap-2">
                {['any', 'Low', 'Medium', 'High'].map((option) => (
                  <button
                    key={option}
                    onClick={() => setFilters(prev => ({ ...prev, impact: option }))}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      filters.impact === option
                        ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg scale-105'
                        : darkMode
                        ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {option === 'any' ? 'Any' : option}
                  </button>
                ))}
              </div>
            </div>

            {/* Team Size */}
            <div>
              <label className={`flex items-center gap-2 text-sm font-semibold mb-3 ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}>
                <Users className="w-4 h-4 text-cyan-500" />
                Team Size Preference
              </label>
              <div className="grid grid-cols-3 gap-2">
                {['any', 'Solo', 'Small (2-5)', 'Large (6+)'].map((option) => (
                  <button
                    key={option}
                    onClick={() => setFilters(prev => ({ ...prev, teamSize: option }))}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      filters.teamSize === option
                        ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg scale-105'
                        : darkMode
                        ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {option === 'any' ? 'Any Size' : option}
                  </button>
                ))}
              </div>
            </div>

            {/* Skills */}
            <div>
              <label className={`text-sm font-semibold mb-3 block ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}>
                Select Your Skills ({filters.skillsRequired.length} selected)
              </label>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <button
                    key={skill}
                    onClick={() => toggleSkill(skill)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                      filters.skillsRequired.includes(skill)
                        ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg scale-105'
                        : darkMode
                        ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {skill}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className={`p-6 border-t ${darkMode ? 'border-gray-800' : 'border-gray-200'}`}>
          <div className="flex gap-3">
            <button
              onClick={handleReset}
              className={`flex-1 px-6 py-3 rounded-xl font-semibold transition-all hover:scale-105 ${
                darkMode
                  ? 'bg-gray-800 hover:bg-gray-700 text-gray-300'
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
              }`}
            >
              Reset All
            </button>
            <button
              onClick={handleApply}
              className="flex-1 px-6 py-3 rounded-xl font-semibold bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white shadow-lg hover:shadow-xl transition-all hover:scale-105"
            >
              Apply Filters
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdvancedFilters;

