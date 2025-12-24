import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import './styles/interactive.css';
import './styles/newscard-animations.css';
import './styles/premium-effects.css';
import App from './App.jsx';
import reportWebVitals from './reportWebVitals';
import performanceMonitor from './utils/performanceMonitor';

// Log performance metrics in development
if (process.env.NODE_ENV === 'development') {
  console.log('🚀 Vuka App - Development Mode');
  console.log('📊 Performance monitoring enabled');
}


// ReactDOM render
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Web Vitals reporting with performance monitoring
reportWebVitals((metric) => {
  // Log web vitals
  console.log(`[Web Vitals] ${metric.name}:`, metric.value);

  // Send to analytics if available
  if (window.gtag) {
    window.gtag('event', metric.name, {
      value: Math.round(metric.name === 'CLS' ? metric.value * 1000 : metric.value),
      event_category: 'Web Vitals',
      event_label: metric.id,
      non_interaction: true,
    });
  }
});

// Log performance metrics after 5 seconds
setTimeout(() => {
  if (process.env.NODE_ENV === 'development') {
    performanceMonitor.reportVitals();
  }
}, 5000);
