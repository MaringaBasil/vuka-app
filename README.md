# Vuka App - Wake Up & Make Impact 🌍❤️

A professional, modern volunteer and community engagement platform built with React. Vuka connects passionate individuals with meaningful volunteer opportunities, enabling real social impact through an intuitive, feature-rich interface.

[![React](https://img.shields.io/badge/React-19.2.0-61DAFB?logo=react)](https://reactjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?logo=tailwind-css)](https://tailwindcss.com/)
[![Google Maps](https://img.shields.io/badge/Google_Maps-Integrated-4285F4?logo=google-maps)](https://developers.google.com/maps)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

## ✨ Features

### 🎯 Core Features
- **Unified Search** - One powerful search bar for opportunities, organizations, and news
- **Task Discovery** - Find volunteer opportunities tailored to your interests
- **Google Maps Integration** - Explore nearby opportunities with real-time location tracking
- **Interactive Radar View** - Visualize nearby opportunities on a dynamic radar display
- **Smart Filtering** - Filter by category, distance, popularity, and date
- **Donation Platform** - Support organizations making a difference
- **Live Activity Feed** - See real-time updates on community engagement
- **Animated Statistics** - Beautiful, animated counters showing platform impact

### 🗺️ Enhanced Map Features
- **Real-time Location** - Automatic user location detection
- **Radius Filtering** - Adjustable search radius (1-20km)
- **Custom Markers** - Color-coded markers by category
- **Info Windows** - Quick preview of opportunities
- **Map Controls** - Zoom, pan, and center on user location
- **Dark Mode Maps** - Seamless dark theme integration
- **Distance Calculation** - Show distances to opportunities

### 🎨 UI/UX Excellence
- **Responsive Design** - Seamless experience across all devices (mobile, tablet, desktop)
- **Dark Mode** - Beautiful dark theme with smooth transitions
- **Glass Morphism** - Modern frosted glass effects
- **Smooth Animations** - 60fps animations throughout
- **Micro-interactions** - Delightful hover effects and transitions
- **Loading States** - Skeleton loaders and spinners
- **Toast Notifications** - Non-intrusive feedback system
- **Empty States** - Helpful messages when no content is available

### 📱 Professional Features
- **Performance Optimized** - Lazy loading, code splitting, and caching
- **Analytics Integration** - Track user engagement and application metrics
- **Error Boundary** - Graceful error handling and recovery
- **Accessibility** - WCAG compliant with keyboard navigation
- **SEO Optimized** - Meta tags and semantic HTML
- **PWA Ready** - Install as a native app with offline support
- **Gamification** - XP, levels, badges, and achievement system
- **Social Features** - Like, share, and bookmark functionality

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Google Maps API key (optional, for map features)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/vuka-app.git
cd vuka-app
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
```bash
# Copy the example environment file
cp .env.example .env.local

# Edit .env.local and add your Google Maps API key
REACT_APP_GOOGLE_MAPS_API_KEY=your_api_key_here
```

**Getting a Google Maps API Key:**
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the Maps JavaScript API
4. Create credentials (API Key)
5. Copy the API key to your `.env.local` file

> **Note:** The app will work without a Google Maps API key, but map features will be limited.

4. **Start the development server**
```bash
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000)

## 🎨 Design System

### Premium Components
The app features a comprehensive design system with 30+ premium effects:

- **Glass Cards**: `glass-card`, `glass-premium`, `card-luxury`
- **Buttons**: `btn-primary`, `btn-secondary`, `btn-magnetic`
- **Badges**: `badge-primary`, `badge-neon`
- **Typography**: `gradient-text`, `neon-text-green`, `text-luxury`
- **Effects**: `holographic-card`, `spotlight-effect`, `tilt-3d`

See the **[Design Quick Reference](docs/DESIGN_QUICK_REFERENCE.md)** for code examples.

### Showcase Component
View all design elements in action:
```jsx
import DesignShowcase from './components/screens/DesignShowcase';
```

### Documentation
- **[Design Enhancements](docs/DESIGN_ENHANCEMENTS.md)** - Comprehensive guide
- **[Quick Reference](docs/DESIGN_QUICK_REFERENCE.md)** - Developer reference
- **[Visual Comparison](docs/VISUAL_COMPARISON_GUIDE.md)** - Before/after comparison
- **[Implementation Checklist](docs/IMPLEMENTATION_CHECKLIST.md)** - Verification guide

## 📜 Available Scripts

### `npm start`
Runs the app in development mode with hot reloading and performance monitoring.

### `npm test`
Launches the test runner in interactive watch mode.

### `npm run build`
Builds the app for production to the `build` folder with optimizations.
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
