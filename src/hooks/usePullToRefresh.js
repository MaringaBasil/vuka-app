import { useState, useEffect, useCallback, useRef } from 'react';

/**
 * Custom hook for implementing pull-to-refresh functionality
 * @param {Function} onRefresh - Callback function to execute when refresh is triggered
 * @param {Object} options - Configuration options
 * @returns {Object} - Pull to refresh state
 */
export const usePullToRefresh = (onRefresh, options = {}) => {
  const {
    threshold = 80, // Distance in pixels to trigger refresh
    maxPullDistance = 120, // Maximum pull distance
    resistance = 2.5, // Pull resistance factor
  } = options;

  const [isRefreshing, setIsRefreshing] = useState(false);
  const [pullDistance, setPullDistance] = useState(0);
  const [isPulling, setIsPulling] = useState(false);

  const touchStartY = useRef(0);
  const scrollElement = useRef(null);

  const handleTouchStart = useCallback((e) => {
    // Only start if we're at the top of the scroll
    const element = document.getElementById('main-content');
    if (element && element.scrollTop === 0) {
      touchStartY.current = e.touches[0].clientY;
      scrollElement.current = element;
    }
  }, []);

  const handleTouchMove = useCallback((e) => {
    if (touchStartY.current === 0 || isRefreshing) return;

    const element = scrollElement.current;
    if (!element || element.scrollTop > 0) {
      touchStartY.current = 0;
      setPullDistance(0);
      setIsPulling(false);
      return;
    }

    const touchY = e.touches[0].clientY;
    const pullDelta = touchY - touchStartY.current;

    if (pullDelta > 0) {
      // Prevent default scroll behavior when pulling down
      e.preventDefault();

      // Apply resistance to pull distance
      const distance = Math.min(pullDelta / resistance, maxPullDistance);
      setPullDistance(distance);
      setIsPulling(true);
    }
  }, [isRefreshing, resistance, maxPullDistance]);

  const handleTouchEnd = useCallback(async () => {
    if (pullDistance >= threshold && !isRefreshing) {
      setIsRefreshing(true);
      setIsPulling(false);

      try {
        await onRefresh();
      } catch (error) {
        console.error('Refresh failed:', error);
      } finally {
        setIsRefreshing(false);
        setPullDistance(0);
      }
    } else {
      setPullDistance(0);
      setIsPulling(false);
    }

    touchStartY.current = 0;
    scrollElement.current = null;
  }, [pullDistance, threshold, isRefreshing, onRefresh]);

  useEffect(() => {
    const element = document.getElementById('main-content');
    if (!element) return;

    // Add touch event listeners
    element.addEventListener('touchstart', handleTouchStart, { passive: true });
    element.addEventListener('touchmove', handleTouchMove, { passive: false });
    element.addEventListener('touchend', handleTouchEnd, { passive: true });

    return () => {
      element.removeEventListener('touchstart', handleTouchStart);
      element.removeEventListener('touchmove', handleTouchMove);
      element.removeEventListener('touchend', handleTouchEnd);
    };
  }, [handleTouchStart, handleTouchMove, handleTouchEnd]);

  return {
    isRefreshing,
    pullDistance,
    isPulling,
  };
};

export default usePullToRefresh;

