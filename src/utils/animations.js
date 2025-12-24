/**
 * Animation Utilities for Enhanced User Experience
 */

/**
 * Stagger animation delay for list items
 */
export const getStaggerDelay = (index, baseDelay = 50) => {
  return `${index * baseDelay}ms`;
};

/**
 * Generate random particle positions for background effects
 */
export const generateParticles = (count = 20) => {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 4 + 2,
    delay: Math.random() * 5,
    duration: Math.random() * 10 + 10,
  }));
};

/**
 * Smooth scroll to element
 */
export const smoothScrollTo = (elementId, offset = 0) => {
  const element = document.getElementById(elementId);
  if (element) {
    const top = element.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({
      top,
      behavior: 'smooth',
    });
  }
};

/**
 * Trigger confetti animation
 */
export const triggerConfetti = () => {
  // Simple confetti implementation
  const colors = ['#10b981', '#14b8a6', '#06b6d4', '#8b5cf6', '#ec4899'];
  const confettiCount = 50;

  for (let i = 0; i < confettiCount; i++) {
    const confetti = document.createElement('div');
    confetti.style.position = 'fixed';
    confetti.style.width = '10px';
    confetti.style.height = '10px';
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.left = Math.random() * window.innerWidth + 'px';
    confetti.style.top = '-10px';
    confetti.style.borderRadius = '50%';
    confetti.style.pointerEvents = 'none';
    confetti.style.zIndex = '9999';
    confetti.style.opacity = '1';
    confetti.style.transition = 'all 3s ease-out';

    document.body.appendChild(confetti);

    setTimeout(() => {
      confetti.style.top = window.innerHeight + 'px';
      confetti.style.left = (parseInt(confetti.style.left) + (Math.random() - 0.5) * 200) + 'px';
      confetti.style.opacity = '0';
      confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
    }, 10);

    setTimeout(() => {
      confetti.remove();
    }, 3000);
  }
};

/**
 * Haptic feedback (vibration) for mobile devices
 */
export const hapticFeedback = (pattern = [10]) => {
  if ('vibrate' in navigator) {
    navigator.vibrate(pattern);
  }
};

/**
 * Page transition animation
 */
export const pageTransition = (callback, duration = 300) => {
  const overlay = document.createElement('div');
  overlay.style.position = 'fixed';
  overlay.style.inset = '0';
  overlay.style.backgroundColor = 'rgba(0, 0, 0, 0.5)';
  overlay.style.backdropFilter = 'blur(4px)';
  overlay.style.zIndex = '9998';
  overlay.style.opacity = '0';
  overlay.style.transition = `opacity ${duration}ms ease-in-out`;
  overlay.style.pointerEvents = 'none';

  document.body.appendChild(overlay);

  setTimeout(() => {
    overlay.style.opacity = '1';
  }, 10);

  setTimeout(() => {
    callback && callback();
    overlay.style.opacity = '0';
    setTimeout(() => overlay.remove(), duration);
  }, duration);
};

/**
 * Number counter animation
 */
export const animateNumber = (element, start, end, duration = 1000) => {
  if (!element) return;

  const range = end - start;
  const increment = range / (duration / 16);
  let current = start;

  const timer = setInterval(() => {
    current += increment;
    if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
      current = end;
      clearInterval(timer);
    }
    element.textContent = Math.round(current);
  }, 16);
};

/**
 * Reveal elements on scroll
 */
export const initScrollReveal = () => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px',
    }
  );

  document.querySelectorAll('.reveal').forEach((el) => {
    observer.observe(el);
  });
};

/**
 * Magnetic cursor effect
 */
export const magneticEffect = (element, strength = 0.3) => {
  if (!element) return;

  const handleMouseMove = (e) => {
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const deltaX = (e.clientX - centerX) * strength;
    const deltaY = (e.clientY - centerY) * strength;

    element.style.transform = `translate(${deltaX}px, ${deltaY}px)`;
  };

  const handleMouseLeave = () => {
    element.style.transform = 'translate(0, 0)';
  };

  element.addEventListener('mousemove', handleMouseMove);
  element.addEventListener('mouseleave', handleMouseLeave);

  return () => {
    element.removeEventListener('mousemove', handleMouseMove);
    element.removeEventListener('mouseleave', handleMouseLeave);
  };
};

export default {
  getStaggerDelay,
  generateParticles,
  smoothScrollTo,
  triggerConfetti,
  hapticFeedback,
  pageTransition,
  animateNumber,
  initScrollReveal,
  magneticEffect,
};

