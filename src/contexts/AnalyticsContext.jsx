import React, { createContext, useContext, useEffect } from 'react';

const AnalyticsContext = createContext();

export const useAnalytics = () => {
  const context = useContext(AnalyticsContext);
  if (!context) {
    // Return no-op functions if not in provider (safe fallback)
    return {
      trackPageView: () => {},
      trackEvent: () => {},
      trackEngagement: () => {},
      trackTiming: () => {},
      trackError: () => {},
      setUserProperties: () => {},
    };
  }
  return context;
};

export const AnalyticsProvider = ({ children }) => {
  // Track page views
  const trackPageView = (pageName) => {
    console.log(`[Analytics] Page View: ${pageName}`);
    // Here you would integrate with analytics services like Google Analytics, Mixpanel, etc.
    if (window.gtag) {
      window.gtag('event', 'page_view', {
        page_title: pageName,
        page_location: window.location.href,
        page_path: window.location.pathname,
      });
    }
  };

  // Track user actions
  const trackEvent = (eventName, properties = {}) => {
    console.log(`[Analytics] Event: ${eventName}`, properties);
    if (window.gtag) {
      window.gtag('event', eventName, properties);
    }
  };

  // Track user engagement
  const trackEngagement = (action, category, label, value) => {
    console.log(`[Analytics] Engagement: ${action}`, { category, label, value });
    if (window.gtag) {
      window.gtag('event', action, {
        event_category: category,
        event_label: label,
        value: value,
      });
    }
  };

  // Track timing/performance
  const trackTiming = (category, variable, value, label) => {
    console.log(`[Analytics] Timing: ${category} - ${variable}`, { value, label });
    if (window.gtag) {
      window.gtag('event', 'timing_complete', {
        name: variable,
        value: value,
        event_category: category,
        event_label: label,
      });
    }
  };

  // Track errors
  const trackError = (error, errorInfo = {}) => {
    console.error(`[Analytics] Error:`, error, errorInfo);
    if (window.gtag) {
      window.gtag('event', 'exception', {
        description: error.toString(),
        fatal: false,
      });
    }
  };

  // Track user properties
  const setUserProperties = (properties) => {
    console.log(`[Analytics] User Properties:`, properties);
    if (window.gtag) {
      window.gtag('set', 'user_properties', properties);
    }
  };

  const value = {
    trackPageView,
    trackEvent,
    trackEngagement,
    trackTiming,
    trackError,
    setUserProperties,
  };

  return (
    <AnalyticsContext.Provider value={value}>
      {children}
    </AnalyticsContext.Provider>
  );
};

export default AnalyticsContext;

