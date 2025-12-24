import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

/**
 * Scroll to Top Button Component
 * Shows a button to scroll back to the top when user scrolls down
 */
const ScrollToTopButton = ({ darkMode }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      const scrollElement = document.getElementById('main-content');
      if (scrollElement && scrollElement.scrollTop > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    const scrollElement = document.getElementById('main-content');
    if (scrollElement) {
      scrollElement.addEventListener('scroll', toggleVisibility);
      return () => scrollElement.removeEventListener('scroll', toggleVisibility);
    }
  }, []);

  const scrollToTop = () => {
    const scrollElement = document.getElementById('main-content');
    if (scrollElement) {
      scrollElement.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    }
  };

  if (!isVisible) return null;

  return (
    <button
      onClick={scrollToTop}
      className={`fixed bottom-44 lg:bottom-32 right-4 lg:right-8 p-3 rounded-full shadow-lg backdrop-blur-md transition-all duration-300 hover:scale-110 z-40 ${
        darkMode
          ? 'bg-gray-800/90 text-white hover:bg-gray-700/90'
          : 'bg-white/90 text-gray-800 hover:bg-gray-50/90'
      }`}
      aria-label="Scroll to top"
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  );
};

export default ScrollToTopButton;

