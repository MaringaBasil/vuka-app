import React, { useState, useEffect } from 'react';

/**
 * Scroll Progress Bar Component
 * Shows the scroll progress at the top of the page
 */
const ScrollProgressBar = ({ darkMode }) => {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateScrollProgress = () => {
      const scrollElement = document.getElementById('main-content');
      if (!scrollElement) return;

      const scrollTop = scrollElement.scrollTop;
      const scrollHeight = scrollElement.scrollHeight - scrollElement.clientHeight;
      const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;

      setScrollProgress(progress);
    };

    const scrollElement = document.getElementById('main-content');
    if (scrollElement) {
      scrollElement.addEventListener('scroll', updateScrollProgress);
      return () => scrollElement.removeEventListener('scroll', updateScrollProgress);
    }
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 h-1 bg-gray-200/30 dark:bg-gray-800/30 z-50">
      <div
        className={`h-full transition-all duration-150 bg-gradient-to-r ${
          darkMode
            ? 'from-emerald-500 via-teal-500 to-cyan-500'
            : 'from-emerald-600 via-teal-600 to-cyan-600'
        }`}
        style={{ width: `${scrollProgress}%` }}
      />
    </div>
  );
};

export default ScrollProgressBar;

