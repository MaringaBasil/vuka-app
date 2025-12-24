import React, { useState } from 'react';
import {
  X, MapPin, Clock, Calendar, Users, Share2,
  Star, Phone, Mail,
  MessageCircle, CheckCircle, AlertCircle
} from 'lucide-react';

const TaskDetailModal = ({
  task,
  setSelectedTask,
  darkMode,
  userProfile,
  setUserProfile,
  showToast,
}) => {
  const [activeTab, setActiveTab] = useState('details');

  if (!task) return null;

  const handleJoin = () => {
    showToast(`Successfully joined: ${task.title}!`);
    setUserProfile({
      ...userProfile,
      points: (userProfile.points || 0) + 50,
    });
    setSelectedTask(null);
  };

  const handleShare = () => {
    showToast('Share link copied to clipboard!');
  };

  const reviews = [
    {
      id: 1,
      name: 'Sarah M.',
      rating: 5,
      comment: 'Amazing experience! The organizers were very welcoming.',
      date: '2 days ago',
      avatar: '👩',
    },
    {
      id: 2,
      name: 'John D.',
      rating: 5,
      comment: 'Great way to give back to the community. Highly recommend!',
      date: '1 week ago',
      avatar: '👨',
    },
  ];

  const requirements = [
    'No prior experience needed',
    'Must be 18+ years old',
    'Bring comfortable shoes',
    'Positive attitude',
  ];

  const whatToBring = [
    'Water bottle',
    'Sun protection',
    'Comfortable clothing',
    'Your enthusiasm!',
  ];

  return (
    <div
      className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50 p-4 overflow-y-auto animate-fade-in"
      onClick={() => setSelectedTask(null)}
    >
      <div
        className={`relative w-full max-w-3xl rounded-3xl shadow-2xl my-8 animate-scale-in overflow-hidden ${
          darkMode ? 'bg-gradient-to-br from-gray-800 to-gray-900' : 'bg-white'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Decorative gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-teal-500/5 pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={() => setSelectedTask(null)}
          className={`absolute top-4 right-4 p-3 rounded-2xl transition-all duration-300 z-10 hover:scale-110 active:scale-95 shadow-lg glow-on-hover ${
            darkMode
              ? 'bg-gray-700/80 hover:bg-gray-600 text-gray-300 backdrop-blur-sm'
              : 'bg-white/80 hover:bg-gray-100 text-gray-700 backdrop-blur-sm'
          }`}
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header with Emoji and Basic Info */}
        <div className="relative p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-start gap-4">
            <div className="relative w-20 h-20 bg-gradient-to-br from-emerald-100 via-teal-100 to-cyan-100 dark:from-emerald-900 dark:via-teal-900 dark:to-cyan-900 rounded-3xl flex items-center justify-center text-4xl shadow-xl flex-shrink-0 floating">
              <span className="relative z-10">{task.emoji}</span>
              {/* Animated ring */}
              <div className="absolute inset-0 rounded-3xl ring-2 ring-emerald-400/50 animate-pulse" />
              {/* Shimmer effect */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-transparent via-white/20 to-transparent shimmer" />
            </div>
            <div className="flex-1">
              <h2 className={`text-2xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                {task.title}
              </h2>
              <div className="flex flex-wrap gap-2">
                {task.featured && (
                  <span className="px-3 py-1 bg-gradient-to-r from-yellow-400 to-orange-500 text-white rounded-full text-xs font-bold flex items-center gap-1">
                    <Star className="w-3 h-3 fill-current" />
                    Featured
                  </span>
                )}
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  task.impact === 'high'
                    ? 'bg-red-500 text-white'
                    : task.impact === 'medium'
                    ? 'bg-orange-500 text-white'
                    : 'bg-green-500 text-white'
                }`}>
                  {task.impact} impact
                </span>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  darkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-700'
                }`}>
                  {task.category}
                </span>
              </div>
            </div>
          </div>

          {/* Quick Info Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-4">
            <div className={`p-3 rounded-xl ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
              <MapPin className="w-4 h-4 text-emerald-500 mb-1" />
              <p className="text-xs text-gray-500">Location</p>
              <p className={`text-sm font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                {task.location}
              </p>
            </div>
            <div className={`p-3 rounded-xl ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
              <Clock className="w-4 h-4 text-blue-500 mb-1" />
              <p className="text-xs text-gray-500">Duration</p>
              <p className={`text-sm font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                {task.duration}
              </p>
            </div>
            <div className={`p-3 rounded-xl ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
              <Calendar className="w-4 h-4 text-purple-500 mb-1" />
              <p className="text-xs text-gray-500">Date</p>
              <p className={`text-sm font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                {task.date}
              </p>
            </div>
            <div className={`p-3 rounded-xl ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
              <Users className="w-4 h-4 text-orange-500 mb-1" />
              <p className="text-xs text-gray-500">Participants</p>
              <p className={`text-sm font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                {task.participants.joined}/{task.participants.total}
              </p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-200 dark:border-gray-700">
          {['details', 'reviews', 'contact'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-3 text-sm font-medium transition-colors ${
                activeTab === tab
                  ? 'text-emerald-500 border-b-2 border-emerald-500'
                  : darkMode
                  ? 'text-gray-400 hover:text-gray-300'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="p-6 max-h-[500px] overflow-y-auto scrollbar-thin">
          {activeTab === 'details' && (
            <div className="space-y-4">
              {/* Description */}
              <div>
                <h3 className={`font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  Description
                </h3>
                <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  {task.description}
                </p>
              </div>

              {/* Skills/Tags */}
              <div>
                <h3 className={`font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  Skills
                </h3>
                <div className="flex flex-wrap gap-2">
                  {task.tags.map((tag, index) => (
                    <span
                      key={index}
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        darkMode ? 'bg-teal-900 text-teal-300' : 'bg-teal-100 text-teal-700'
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Requirements */}
              <div>
                <h3 className={`font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  Requirements
                </h3>
                <ul className="space-y-2">
                  {requirements.map((req, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                      <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                        {req}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* What to Bring */}
              <div>
                <h3 className={`font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  What to Bring
                </h3>
                <ul className="space-y-2">
                  {whatToBring.map((item, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                      <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="space-y-4">
              {/* Rating Summary */}
              <div className={`p-4 rounded-xl ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <p className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      5.0
                    </p>
                    <div className="flex gap-1 mt-1">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <Star key={i} className="w-4 h-4 text-yellow-500 fill-current" />
                      ))}
                    </div>
                    <p className="text-xs text-gray-500 mt-1">Based on {reviews.length} reviews</p>
                  </div>
                  <div className="flex-1">
                    <div className="space-y-1">
                      {[5, 4, 3, 2, 1].map((rating) => (
                        <div key={rating} className="flex items-center gap-2">
                          <span className="text-xs text-gray-500 w-8">{rating}★</span>
                          <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-600 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-yellow-500"
                              style={{ width: rating === 5 ? '100%' : '0%' }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Reviews List */}
              {reviews.map((review) => (
                <div key={review.id} className={`p-4 rounded-xl ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                  <div className="flex items-start gap-3">
                    <div className="text-2xl">{review.avatar}</div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          {review.name}
                        </h4>
                        <span className="text-xs text-gray-500">{review.date}</span>
                      </div>
                      <div className="flex gap-1 mb-2">
                        {[1, 2, 3, 4, 5].map((i) => (
                          <Star
                            key={i}
                            className={`w-3 h-3 ${
                              i <= review.rating
                                ? 'text-yellow-500 fill-current'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                        {review.comment}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'contact' && (
            <div className="space-y-4">
              <div className={`p-4 rounded-xl ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                <h3 className={`font-bold mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  Organizer Information
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-emerald-500" />
                    <div>
                      <p className="text-xs text-gray-500">Phone</p>
                      <p className={`font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        +27 11 123 4567
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-blue-500" />
                    <div>
                      <p className="text-xs text-gray-500">Email</p>
                      <p className={`font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        contact@community.org
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <MessageCircle className="w-5 h-5 text-purple-500" />
                    <div>
                      <p className="text-xs text-gray-500">Response Time</p>
                      <p className={`font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        Usually within 1 hour
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <button className="w-full py-3 bg-gray-200 dark:bg-gray-700 rounded-xl font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors">
                Send Message
              </button>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-6 border-t border-gray-200 dark:border-gray-700 flex gap-3">
          <button
            onClick={handleShare}
            className={`p-3 rounded-xl transition-colors ${
              darkMode
                ? 'bg-gray-700 hover:bg-gray-600 text-gray-300'
                : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
            }`}
          >
            <Share2 className="w-5 h-5" />
          </button>
          <button
            onClick={handleJoin}
            className="flex-1 bg-gradient-to-r from-emerald-500 to-teal-500 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-2"
          >
            <CheckCircle className="w-5 h-5" />
            Join Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskDetailModal;
