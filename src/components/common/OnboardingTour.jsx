import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ArrowRight,
  Heart,
  Users,
  Award,
  TrendingUp,
  MapPin,
  Sparkles,
  CheckCircle
} from 'lucide-react';

const OnboardingTour = ({ darkMode, onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [show, setShow] = useState(true);

  const steps = [
    {
      icon: Heart,
      title: 'Welcome to Vuka! 🎉',
      description: 'Join South Africa\'s leading volunteer platform and start making real impact in your community.',
      gradient: 'from-red-500 to-pink-500',
      action: 'Let\'s Get Started'
    },
    {
      icon: MapPin,
      title: 'Find Opportunities Near You',
      description: 'Discover volunteer opportunities in your area. Filter by category, distance, and impact level.',
      gradient: 'from-emerald-500 to-teal-500',
      action: 'Next'
    },
    {
      icon: Award,
      title: 'Earn Badges & Recognition',
      description: 'Track your volunteer hours, earn badges, and climb the leaderboard as you make impact.',
      gradient: 'from-yellow-500 to-orange-500',
      action: 'Next'
    },
    {
      icon: Users,
      title: 'Connect & Collaborate',
      description: 'Join a community of 50,000+ volunteers. Share your journey and inspire others.',
      gradient: 'from-blue-500 to-purple-500',
      action: 'Next'
    },
    {
      icon: TrendingUp,
      title: 'Track Your Impact',
      description: 'See real-time stats of your contributions and the lives you\'ve touched.',
      gradient: 'from-emerald-500 to-cyan-500',
      action: 'Start Volunteering!'
    }
  ];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleComplete();
    }
  };

  const handleComplete = () => {
    setShow(false);
    localStorage.setItem('vuka_onboarding_complete', 'true');
    setTimeout(() => onComplete && onComplete(), 300);
  };

  const handleSkip = () => {
    setShow(false);
    localStorage.setItem('vuka_onboarding_complete', 'true');
    setTimeout(() => onComplete && onComplete(), 300);
  };

  if (!show) return null;

  const step = steps[currentStep];
  const Icon = step.icon;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className={`relative w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl ${
            darkMode ? 'bg-gray-800' : 'bg-white'
          }`}
        >
          {/* Close Button */}
          <button
            onClick={handleSkip}
            className="absolute top-4 right-4 z-10 p-2 rounded-xl bg-black/20 hover:bg-black/30 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Animated Gradient Header */}
          <div className={`relative h-64 bg-gradient-to-br ${step.gradient} flex items-center justify-center overflow-hidden`}>
            {/* Decorative elements */}
            <div className="absolute inset-0 opacity-30">
              <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl transform -translate-x-1/2 -translate-y-1/2" />
              <div className="absolute bottom-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl transform translate-x-1/2 translate-y-1/2" />
            </div>

            {/* Icon */}
            <motion.div
              key={currentStep}
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", damping: 15 }}
              className="relative z-10 w-32 h-32 rounded-3xl bg-white/20 backdrop-blur-sm flex items-center justify-center shadow-2xl"
            >
              <Icon className="w-16 h-16 text-white drop-shadow-lg" />
            </motion.div>

            {/* Floating particles */}
            <Sparkles className="absolute top-8 right-8 w-8 h-8 text-white/50 animate-pulse" />
            <Sparkles className="absolute bottom-12 left-12 w-6 h-6 text-white/30 animate-pulse delay-75" />
          </div>

          {/* Content */}
          <div className="p-8 space-y-6">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h2 className={`text-3xl font-bold mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                {step.title}
              </h2>
              <p className={`text-lg leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                {step.description}
              </p>
            </motion.div>

            {/* Progress Indicators */}
            <div className="flex gap-2">
              {steps.map((_, index) => (
                <div
                  key={index}
                  className={`h-2 rounded-full flex-1 transition-all duration-300 ${
                    index === currentStep
                      ? `bg-gradient-to-r ${step.gradient}`
                      : darkMode
                      ? 'bg-gray-700'
                      : 'bg-gray-200'
                  }`}
                />
              ))}
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              {currentStep > 0 && (
                <button
                  onClick={() => setCurrentStep(currentStep - 1)}
                  className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                    darkMode
                      ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Back
                </button>
              )}

              <button
                onClick={handleNext}
                className={`flex-1 bg-gradient-to-r ${step.gradient} text-white py-3 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 group`}
              >
                {step.action}
                {currentStep === steps.length - 1 ? (
                  <CheckCircle className="w-5 h-5 group-hover:scale-110 transition-transform" />
                ) : (
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                )}
              </button>
            </div>

            {/* Skip Link */}
            <button
              onClick={handleSkip}
              className={`w-full text-center text-sm font-medium transition-colors ${
                darkMode
                  ? 'text-gray-400 hover:text-gray-300'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Skip Tutorial
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default OnboardingTour;

