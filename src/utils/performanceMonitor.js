/**
 * Performance Monitoring Utility
 * Tracks and reports application performance metrics
 */

class PerformanceMonitor {
  constructor() {
    this.metrics = {};
    this.observers = [];
    this.initialize();
  }

  initialize() {
    if (typeof window === 'undefined') return;

    // Monitor page load performance
    this.measurePageLoad();

    // Monitor resource loading
    this.observeResources();

    // Monitor long tasks
    this.observeLongTasks();

    // Monitor layout shifts
    this.observeLayoutShifts();

    // Monitor first input delay
    this.observeFirstInput();
  }

  measurePageLoad() {
    if (!window.performance || !window.performance.timing) return;

    window.addEventListener('load', () => {
      setTimeout(() => {
        const timing = window.performance.timing;
        const metrics = {
          dns: timing.domainLookupEnd - timing.domainLookupStart,
          tcp: timing.connectEnd - timing.connectStart,
          request: timing.responseStart - timing.requestStart,
          response: timing.responseEnd - timing.responseStart,
          dom: timing.domComplete - timing.domLoading,
          load: timing.loadEventEnd - timing.loadEventStart,
          total: timing.loadEventEnd - timing.navigationStart,
        };

        this.metrics.pageLoad = metrics;
        this.logMetrics('Page Load', metrics);
      }, 0);
    });
  }

  observeResources() {
    if (!window.PerformanceObserver) return;

    try {
      const observer = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (entry.duration > 1000) {
            console.warn(`Slow resource: ${entry.name} took ${entry.duration}ms`);
          }
        }
      });

      observer.observe({ entryTypes: ['resource'] });
      this.observers.push(observer);
    } catch (error) {
      console.error('Error observing resources:', error);
    }
  }

  observeLongTasks() {
    if (!window.PerformanceObserver) return;

    try {
      const observer = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          console.warn(`Long task detected: ${entry.duration}ms`, entry);

          if (window.gtag) {
            window.gtag('event', 'long_task', {
              duration: entry.duration,
              startTime: entry.startTime,
            });
          }
        }
      });

      observer.observe({ entryTypes: ['longtask'] });
      this.observers.push(observer);
    } catch (error) {
      // PerformanceLongTaskTiming not supported
    }
  }

  observeLayoutShifts() {
    if (!window.PerformanceObserver) return;

    let clsValue = 0;
    let clsEntries = [];

    try {
      const observer = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (!entry.hadRecentInput) {
            clsValue += entry.value;
            clsEntries.push(entry);
          }
        }

        this.metrics.cls = clsValue;

        if (clsValue > 0.1) {
          console.warn(`Cumulative Layout Shift: ${clsValue.toFixed(3)}`);
        }
      });

      observer.observe({ entryTypes: ['layout-shift'] });
      this.observers.push(observer);
    } catch (error) {
      // Layout shift observation not supported
    }
  }

  observeFirstInput() {
    if (!window.PerformanceObserver) return;

    try {
      const observer = new PerformanceObserver((list) => {
        const firstInput = list.getEntries()[0];
        const fid = firstInput.processingStart - firstInput.startTime;

        this.metrics.fid = fid;

        if (fid > 100) {
          console.warn(`First Input Delay: ${fid}ms`);
        }

        if (window.gtag) {
          window.gtag('event', 'first_input_delay', {
            value: fid,
          });
        }
      });

      observer.observe({ entryTypes: ['first-input'] });
      this.observers.push(observer);
    } catch (error) {
      // First input observation not supported
    }
  }

  logMetrics(label, metrics) {
    console.group(`📊 ${label} Performance`);
    Object.entries(metrics).forEach(([key, value]) => {
      const formattedValue = typeof value === 'number' ? `${value.toFixed(2)}ms` : value;
      console.log(`${key}: ${formattedValue}`);
    });
    console.groupEnd();
  }

  measureComponentRender(componentName, callback) {
    const startTime = performance.now();
    const result = callback();
    const endTime = performance.now();
    const duration = endTime - startTime;

    if (duration > 16) { // More than one frame (60fps)
      console.warn(`Slow render: ${componentName} took ${duration.toFixed(2)}ms`);
    }

    return result;
  }

  trackNavigation(from, to) {
    const startTime = performance.now();

    return () => {
      const duration = performance.now() - startTime;
      console.log(`Navigation from ${from} to ${to} took ${duration.toFixed(2)}ms`);

      if (window.gtag) {
        window.gtag('event', 'navigation_timing', {
          from,
          to,
          duration,
        });
      }
    };
  }

  getMetrics() {
    return this.metrics;
  }

  reportVitals() {
    if (!window.performance) return;

    const vitals = {
      ...this.metrics,
      memory: performance.memory ? {
        usedJSHeapSize: (performance.memory.usedJSHeapSize / 1048576).toFixed(2) + ' MB',
        totalJSHeapSize: (performance.memory.totalJSHeapSize / 1048576).toFixed(2) + ' MB',
      } : 'Not available',
    };

    this.logMetrics('Web Vitals', vitals);
    return vitals;
  }

  cleanup() {
    this.observers.forEach(observer => observer.disconnect());
    this.observers = [];
  }
}

// Create singleton instance
const performanceMonitor = new PerformanceMonitor();

// Report vitals on page unload
if (typeof window !== 'undefined') {
  window.addEventListener('beforeunload', () => {
    performanceMonitor.reportVitals();
  });
}

export default performanceMonitor;

