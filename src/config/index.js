/**
 * Application Configuration
 * Central configuration for the entire application
 */

const config = {
  // Application Info
  app: {
    name: process.env.REACT_APP_NAME || 'Vuka',
    version: process.env.REACT_APP_VERSION || '1.0.0',
    environment: process.env.NODE_ENV || 'development',
    url: window.location.origin,
  },

  // API Configuration
  api: {
    baseURL: process.env.REACT_APP_API_URL || '/api',
    timeout: parseInt(process.env.REACT_APP_API_TIMEOUT) || 30000,
    retries: 3,
    retryDelay: 1000,
  },

  // Analytics
  analytics: {
    enabled: process.env.REACT_APP_ANALYTICS_ENABLED === 'true',
    gaTrackingId: process.env.REACT_APP_GA_TRACKING_ID || '',
  },

  // Feature Flags
  features: {
    donations: process.env.REACT_APP_ENABLE_DONATIONS !== 'false',
    socialShare: process.env.REACT_APP_ENABLE_SOCIAL_SHARE !== 'false',
    notifications: process.env.REACT_APP_ENABLE_NOTIFICATIONS !== 'false',
    darkMode: process.env.REACT_APP_ENABLE_DARK_MODE !== 'false',
    maps: true,
    leaderboard: true,
    badges: true,
    achievements: true,
  },

  // Maps & Location
  maps: {
    provider: 'google', // 'google' or 'mapbox'
    googleMapsApiKey: process.env.REACT_APP_GOOGLE_MAPS_API_KEY || '',
    mapboxToken: process.env.REACT_APP_MAPBOX_TOKEN || '',
    defaultLocation: {
      lat: parseFloat(process.env.REACT_APP_DEFAULT_LOCATION_LAT) || 40.7128,
      lng: parseFloat(process.env.REACT_APP_DEFAULT_LOCATION_LNG) || -74.0060,
    },
    defaultZoom: 12,
  },

  // Payment Gateway
  payment: {
    stripePublicKey: process.env.REACT_APP_STRIPE_PUBLIC_KEY || '',
    paypalClientId: process.env.REACT_APP_PAYPAL_CLIENT_ID || '',
    currency: 'USD',
    minDonation: 5,
    maxDonation: 10000,
  },

  // Social Media
  social: {
    facebookAppId: process.env.REACT_APP_FACEBOOK_APP_ID || '',
    twitterHandle: process.env.REACT_APP_TWITTER_HANDLE || '@VukaApp',
    shareUrls: {
      facebook: 'https://www.facebook.com/sharer/sharer.php',
      twitter: 'https://twitter.com/intent/tweet',
      linkedin: 'https://www.linkedin.com/sharing/share-offsite/',
      whatsapp: 'https://wa.me/',
    },
  },

  // Performance
  performance: {
    monitoring: process.env.REACT_APP_PERFORMANCE_MONITORING !== 'false',
    errorTracking: process.env.REACT_APP_ERROR_TRACKING !== 'false',
    enableServiceWorker: process.env.REACT_APP_ENABLE_SERVICE_WORKER === 'true',
  },

  // Cache
  cache: {
    timeout: parseInt(process.env.REACT_APP_CACHE_TIMEOUT) || 300000, // 5 minutes
    enabled: true,
    storageType: 'localStorage', // 'localStorage' or 'sessionStorage'
  },

  // Rate Limiting
  rateLimit: {
    maxRequests: parseInt(process.env.REACT_APP_API_RATE_LIMIT) || 100,
    windowMs: parseInt(process.env.REACT_APP_API_RATE_WINDOW) || 60000,
  },

  // UI Configuration
  ui: {
    theme: {
      primary: '#10b981', // emerald-500
      secondary: '#8b5cf6', // violet-500
      success: '#10b981',
      warning: '#f59e0b',
      error: '#ef4444',
      info: '#3b82f6',
    },
    animations: {
      duration: 300,
      easing: 'ease-out',
    },
    breakpoints: {
      mobile: 640,
      tablet: 768,
      desktop: 1024,
      wide: 1280,
    },
    toastDuration: 3000,
    modalTransitionDuration: 200,
  },

  // Pagination
  pagination: {
    defaultPageSize: 10,
    pageSizeOptions: [10, 20, 50, 100],
  },

  // Search
  search: {
    debounceDelay: 500,
    minCharacters: 2,
    maxResults: 50,
  },

  // Upload
  upload: {
    maxFileSize: 5 * 1024 * 1024, // 5MB
    allowedFileTypes: ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
    imageQuality: 0.8,
  },

  // Notifications
  notifications: {
    maxVisible: 5,
    position: 'top-right', // 'top-left', 'top-right', 'bottom-left', 'bottom-right'
    autoClose: true,
    autoCloseDelay: 5000,
  },

  // Categories
  categories: [
    { id: 'all', label: 'All', icon: '🌟' },
    { id: 'environment', label: 'Environment', icon: '🌱' },
    { id: 'education', label: 'Education', icon: '📚' },
    { id: 'health', label: 'Health', icon: '❤️' },
    { id: 'community', label: 'Community', icon: '🤝' },
    { id: 'animals', label: 'Animals', icon: '🐾' },
    { id: 'seniors', label: 'Seniors', icon: '👴' },
    { id: 'children', label: 'Children', icon: '👶' },
  ],

  // Impact Levels
  impactLevels: {
    high: {
      label: 'High Impact',
      color: '#ef4444',
      minHours: 10,
    },
    medium: {
      label: 'Medium Impact',
      color: '#f97316',
      minHours: 5,
    },
    low: {
      label: 'Low Impact',
      color: '#10b981',
      minHours: 1,
    },
  },

  // Gamification
  gamification: {
    xpPerHour: 100,
    xpPerTask: 50,
    xpPerDonation: 25,
    levelUpThreshold: 1000,
    badges: [
      { id: 'first-task', name: 'First Steps', description: 'Complete your first task', xp: 50 },
      { id: 'week-streak', name: 'Dedicated', description: '7 day streak', xp: 200 },
      { id: 'month-streak', name: 'Committed', description: '30 day streak', xp: 500 },
      { id: 'hours-50', name: 'Half Century', description: '50 volunteer hours', xp: 500 },
      { id: 'hours-100', name: 'Centurion', description: '100 volunteer hours', xp: 1000 },
    ],
  },

  // Validation Rules
  validation: {
    password: {
      minLength: 8,
      requireUppercase: true,
      requireLowercase: true,
      requireNumbers: true,
      requireSpecialChars: false,
    },
    name: {
      minLength: 2,
      maxLength: 50,
    },
    email: {
      regex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    },
    phone: {
      minDigits: 10,
      maxDigits: 15,
    },
  },

  // Error Messages
  errorMessages: {
    generic: 'Something went wrong. Please try again.',
    network: 'Network error. Please check your connection.',
    notFound: 'The requested resource was not found.',
    unauthorized: 'You are not authorized to perform this action.',
    serverError: 'Server error. Please try again later.',
    validationError: 'Please check your input and try again.',
  },

  // Success Messages
  successMessages: {
    taskJoined: 'Successfully joined the task!',
    taskCompleted: 'Task completed! Great work!',
    donated: 'Thank you for your donation!',
    profileUpdated: 'Profile updated successfully!',
    bookmarked: 'Added to bookmarks!',
    shared: 'Shared successfully!',
  },
};

// Freeze config to prevent modifications
Object.freeze(config);

export default config;

