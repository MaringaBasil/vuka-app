// Main entry point - Enhanced with new services and features
import React, { useState, useEffect, lazy, Suspense } from 'react';
import { Search, MapPin, PlusCircle, User, Building2 } from 'lucide-react';
import { ThemeProvider } from './contexts/ThemeContext';
import { AnalyticsProvider } from './contexts/AnalyticsContext';
import { AppDataProvider } from './contexts/AppDataContext';
import ErrorBoundary from './components/common/ErrorBoundary';
import LoadingSpinner from './components/common/LoadingSpinner';
import Toast from './components/common/Toast';
import FloatingActionButton from './components/common/FloatingActionButton';
import UnifiedSearch from './components/common/UnifiedSearch';
import Header from './components/layout/Header.enhanced';
import BottomNav from './components/layout/BottomNav';
import TaskDetailModal from './components/modals/TaskDetailModal';
import AuthScreen from './components/screens/AuthScreen';
import OnboardingTour from './components/common/OnboardingTour';
import GamificationSystem from './components/common/GamificationSystem';
import PWAInstallPrompt from './components/common/PWAInstallPrompt';
import ScrollProgressBar from './components/common/ScrollProgressBar';
import ScrollToTopButton from './components/common/ScrollToTopButton';
import PullToRefreshIndicator from './components/common/PullToRefreshIndicator';
import KeyboardShortcutsPanel from './components/common/KeyboardShortcutsPanel';
import { NotificationProvider, useNotifications } from './contexts/NotificationContext';
import { connectMockWebSocket } from './services/mockWebSocketService';
import NotificationCenter from './components/common/NotificationCenter.enhanced';
import { useLocalStorage } from './hooks/useLocalStorage';
import { usePullToRefresh } from './hooks/usePullToRefresh';

// Import new enhanced services
import dataService from './services/dataService';
import notificationService from './services/notificationService';
import achievementService from './services/achievementService';
import socialService from './services/socialService';
import { createLevelUpAnimation, createConfetti } from './utils/advancedAnimations';

import './styles/interactive.css';
import './styles/enhanced-animations.css';

// Lazy load screens for better performance
const HomeScreen = lazy(() => import('./components/screens/HomeScreen'));
const MapScreen = lazy(() => import('./components/screens/MapScreenEnhanced'));
const PostScreen = lazy(() => import('./components/screens/PostScreen'));
const ProfileScreen = lazy(() => import('./components/screens/ProfileScreen'));
const OrganizationsScreen = lazy(() => import('./components/screens/OrganizationsScreen'));
const OrganizationRegisterScreen = lazy(() => import('./components/screens/OrganizationRegisterScreen'));
const FoodGiveawayScreen = lazy(() => import('./components/screens/FoodGiveawayScreen'));

const AppContent = () => {

  // Notifications (hook requires App to be wrapped by NotificationProvider)
  const { addNotification, notifications } = useNotifications();

  // Connect mock WebSocket and push live items into NotificationCenter
  useEffect(() => {
    if (!addNotification) return;
    const ws = connectMockWebSocket((msg) => {
      try {
        const data = JSON.parse(msg.data);
        if (data.type === 'batch' && Array.isArray(data.initial)) {
          data.initial.forEach(item => {
            addNotification({ id: item.id, type: item.type === 'task' ? 'info' : 'success', title: item.type?.toUpperCase?.() || 'Update', message: item.text || item.message, time: item.time || new Date().toLocaleTimeString() });
          });
          return;
        }

        const payload = data;
        if (payload.echo) {
          addNotification({ id: payload.id, type: 'info', title: 'Server', message: payload.echo, time: new Date().toLocaleTimeString() });
        } else {
          addNotification({ id: payload.id || Date.now(), type: payload.type === 'task' ? 'info' : 'success', title: payload.type?.toUpperCase?.() || 'Update', message: payload.text || payload.message || JSON.stringify(payload), time: payload.time || new Date().toLocaleTimeString() });
        }
      } catch (e) {
        // ignore bad messages
      }
    });

    return () => ws && ws.close();
  }, [addNotification]);

  // Show a toast when a new notification arrives
  useEffect(() => {
    if (!notifications || notifications.length === 0) return;
    const latest = notifications[0];
    if (latest) {
      const text = latest.title ? `${latest.title}: ${latest.message}` : latest.message;
      showToastNotification(text, latest.type || 'info');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [notifications.length]);

  // Authentication state
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  // Organization register state
  const [showOrgRegister, setShowOrgRegister] = useState(false);

  // Check for existing authentication on mount
  useEffect(() => {
    const user = localStorage.getItem('vuka_user');
    if (user) {
      setIsAuthenticated(true);
    }
    setIsCheckingAuth(false);
  }, []);

  // Handle successful login
  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem('vuka_user');
    setIsAuthenticated(false);
    setActiveTab('home');
  };

  // Navigation state
  const [activeTab, setActiveTab] = useState('home');
  const [activeSubTab, setActiveSubTab] = useState('discover');

  // Theme state
  const [darkMode, setDarkMode] = useLocalStorage('darkMode', false);

  // User state
  const [userProfile, setUserProfile] = useLocalStorage('userProfile', {
    name: 'Alex Johnson',
    level: 12,
    xp: 2850,
    maxXp: 3000,
    volunteers: 47,
    hours: 156,
    impact: 892,
    streak: 7,
    badges: ['🌟', '🔥', '💚', '🏆', '⭐'],
    avatar: null,
  });


  // Filter state
  const [filterCategory, setFilterCategory] = useState('all');

  // Modal states
  const [selectedTask, setSelectedTask] = useState(null);
  const [showDonateModal, setShowDonateModal] = useState(false);
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showUnifiedSearch, setShowUnifiedSearch] = useState(false);

  // Interaction states
  const [likedNews, setLikedNews] = useLocalStorage('likedNews', new Set());
  const [bookmarkedTasks, setBookmarkedTasks] = useLocalStorage('bookmarkedTasks', new Set());

  // Toast notification state
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState('success');
  const [showToast, setShowToastState] = useState(false);

  // Onboarding state
  const [showOnboarding, setShowOnboarding] = useState(false);

  // Check if user needs onboarding on first login
  useEffect(() => {
    if (isAuthenticated && !isCheckingAuth) {
      const onboardingComplete = localStorage.getItem('vuka_onboarding_complete');
      if (!onboardingComplete) {
        setShowOnboarding(true);
      }
    }
  }, [isAuthenticated, isCheckingAuth]);

  // Comprehensive keyboard shortcuts
  useEffect(() => {
    let lastKey = '';
    let keyTimer = null;

    const handleKeyDown = (e) => {
      // Don't trigger shortcuts when typing in inputs
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
        return;
      }

      // Ctrl/Cmd + K for search
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setShowUnifiedSearch(true);
        return;
      }

      // Escape to close modals
      if (e.key === 'Escape') {
        setShowUnifiedSearch(false);
        setSelectedTask(null);
        return;
      }

      // Number keys for navigation (1-5)
      if (['1', '2', '3', '4', '5'].includes(e.key)) {
        const tabs = ['home', 'organizations', 'map', 'post', 'profile'];
        handleTabChange(tabs[parseInt(e.key) - 1]);
        return;
      }

      // G + H for home
      if (lastKey === 'g' && e.key === 'h') {
        handleTabChange('home');
        lastKey = '';
        return;
      }

      // G + M for map
      if (lastKey === 'g' && e.key === 'm') {
        handleTabChange('map');
        lastKey = '';
        return;
      }

      // G + P for profile
      if (lastKey === 'g' && e.key === 'p') {
        handleTabChange('profile');
        lastKey = '';
        return;
      }

      // N for new post
      if (e.key === 'n') {
        handleTabChange('post');
        return;
      }

      // R for refresh
      if (e.key === 'r') {
        handleRefresh();
        return;
      }

      // Arrow up for scroll to top
      if (e.key === 'ArrowUp' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        const scrollElement = document.getElementById('main-content');
        if (scrollElement) {
          scrollElement.scrollTo({ top: 0, behavior: 'smooth' });
        }
        return;
      }

      // Track 'g' key for combo shortcuts
      if (e.key === 'g') {
        lastKey = 'g';
        clearTimeout(keyTimer);
        keyTimer = setTimeout(() => {
          lastKey = '';
        }, 1000);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      clearTimeout(keyTimer);
    };
    // Intentionally ignore handleKeyDown/handleRefresh in deps — stable handlers in this component
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Handle search result click
  const handleSearchResult = (type, item) => {
    if (type === 'task') {
      setSelectedTask(item);
      setActiveTab('home');
      setActiveSubTab('discover');
    } else if (type === 'organization') {
      setActiveTab('organizations');
    } else if (type === 'news') {
      setActiveTab('home');
      setActiveSubTab('feed');
    }
  };

  // Show toast function
  const showToastNotification = (message, type = 'success') => {
    setToastMessage(message);
    setToastType(type);
    setShowToastState(true);
    setTimeout(() => setShowToastState(false), 3000);
  };

  // Apply dark mode to document
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Pull to refresh functionality
  const handleRefresh = async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        showToastNotification('Content refreshed! 🎉', 'success');
        // Force re-render of current screen
        setActiveTab(prev => prev);
        resolve();
      }, 1000);
    });
  };

  const { isRefreshing } = usePullToRefresh(handleRefresh);


  // Handle tab navigation
  const handleTabChange = (tab) => {
    setActiveTab(tab);

    // Track navigation if analytics available
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'navigation', { tab });
    }

    // Reset to default sub-tab when changing main tabs
    if (tab === 'home') {
      setActiveSubTab('discover');
    }
  };

  // Handle FAB actions
  const handleFabAction = (actionId) => {
    switch(actionId) {
      case 'create':
        showToastNotification('Create event feature coming soon!', 'info');
        setActiveTab('post');
        break;
      case 'nearby':
        showToastNotification('Finding nearby opportunities...', 'success');
        setActiveTab('map');
        break;
      case 'donate':
        showToastNotification('Opening donation options...', 'success');
        setShowDonateModal(true);
        break;
      case 'share':
        if (navigator.share) {
          navigator.share({
            title: 'Vuka - Volunteer App',
            text: 'Join me in making an impact! Check out Vuka.',
            url: window.location.href,
          });
        } else {
          showToastNotification('Share link copied to clipboard!', 'success');
        }
        break;
      default:
        break;
    }
  };


  // Render current screen
  const renderScreen = () => {
    const commonProps = {
      activeSubTab,
      setActiveSubTab,
      filterCategory,
      setFilterCategory,
      selectedTask,
      setSelectedTask,
      showDonateModal,
      setShowDonateModal,
      likedNews,
      setLikedNews,
      bookmarkedTasks,
      setBookmarkedTasks,
      userProfile,
      setUserProfile,
      showToast: showToastNotification,
      darkMode,
      showLeaderboard,
      setShowLeaderboard,
      showSettings,
      setShowSettings,
    };

    switch (activeTab) {
      case 'home':
        return <HomeScreen {...commonProps} />;
      case 'organizations':
        return <OrganizationsScreen {...commonProps} onRegisterClick={() => setShowOrgRegister(true)} />;
      case 'map':
        return <MapScreen {...commonProps} />;
      case 'post':
        return <PostScreen {...commonProps} />;
      case 'profile':
        return <ProfileScreen {...commonProps} />;
      default:
        return <HomeScreen {...commonProps} />;
    }
  };

  // Show loading while checking authentication
  if (isCheckingAuth) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${
        darkMode ? 'bg-gray-900' : 'bg-gray-50'
      }`}>
        <LoadingSpinner darkMode={darkMode} />
      </div>
    );
  }

  // Show AuthScreen if not authenticated
  if (!isAuthenticated) {
    return <AuthScreen onLogin={handleLogin} darkMode={darkMode} />;
  }

  // Show main app if authenticated
  return (
    <div className={`min-h-screen transition-all duration-500 relative overflow-hidden ${
      darkMode
        ? 'bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white'
        : 'bg-gradient-to-br from-gray-50 via-emerald-50/60 to-teal-50/60 text-gray-900'
    }`}>
      {/* Decorative pattern overlay - z-0 */}
      <div className={`fixed inset-0 pointer-events-none transition-opacity duration-500 z-0 pattern-dots ${
        darkMode ? 'opacity-10' : 'opacity-20'
      }`} />

      {/* Enhanced floating gradient orbs for depth - z-0 */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className={`absolute top-1/4 -left-56 w-[500px] h-[500px] rounded-full blur-3xl transition-all duration-500 ${
          darkMode ? 'bg-emerald-600/30 opacity-30' : 'bg-emerald-400/40 opacity-40'
        } animate-float`} style={{ animationDuration: '20s' }} />
        <div className={`absolute top-2/3 left-1/2 w-96 h-96 rounded-full blur-3xl transition-all duration-500 ${
          darkMode ? 'bg-blue-600/20 opacity-20' : 'bg-blue-400/30 opacity-30'
        } animate-float`} style={{ animationDuration: '25s', animationDelay: '2s' }} />
        <div className={`absolute top-1/2 right-1/4 w-[450px] h-[450px] rounded-full blur-3xl transition-all duration-500 ${
          darkMode ? 'bg-purple-600/25 opacity-25' : 'bg-purple-400/35 opacity-35'
        } animate-float`} style={{ animationDuration: '30s', animationDelay: '5s' }} />
        <div className={`absolute bottom-0 left-1/3 w-80 h-80 rounded-full blur-3xl transition-all duration-500 ${
          darkMode ? 'bg-teal-600/20 opacity-20' : 'bg-teal-400/30 opacity-30'
        } animate-float`} style={{ animationDuration: '28s', animationDelay: '7s' }} />
      </div>

      {/* Scroll Progress Bar - z-50 */}
      <ScrollProgressBar darkMode={darkMode} />

      {/* Pull to Refresh Indicator - z-45 */}
      <PullToRefreshIndicator
        isRefreshing={isRefreshing}
        darkMode={darkMode}
      />

      {/* Header - z-40 (fixed at top) */}
      <Header
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        notifications={3}
        showToast={showToastNotification}
        onLogout={handleLogout}
        onSearchClick={() => setShowUnifiedSearch(true)}
        onDonateClick={() => setShowDonateModal(true)}
      />

      {/* Main Layout - Desktop: Sidebar + Content | Mobile: Bottom Nav - z-10 */}
      <div className="flex relative z-10">
        {/* Desktop Sidebar Navigation - Hidden on mobile - z-20 */}
        <aside className={`hidden lg:flex flex-col w-80 border-r transition-all duration-500 ${
          darkMode
            ? 'bg-slate-900/95 border-slate-800/70'
            : 'bg-white/95 border-emerald-100/70'
        } backdrop-blur-2xl sticky top-[73px] h-[calc(100vh-73px)] shadow-2xl z-20 overflow-hidden`}>
          <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto scrollbar-custom">
            {[
              { id: 'home', label: 'Discover', icon: Search, description: 'Find opportunities', gradient: 'from-rose-500 to-pink-500' },
              { id: 'organizations', label: 'Organizations', icon: Building2, description: 'Browse partners', gradient: 'from-blue-500 to-indigo-500' },
              { id: 'map', label: 'Map View', icon: MapPin, description: 'Explore nearby', gradient: 'from-emerald-500 to-teal-500' },
              { id: 'post', label: 'Create Post', icon: PlusCircle, description: 'Share impact', gradient: 'from-purple-500 to-violet-500' },
              { id: 'profile', label: 'My Profile', icon: User, description: 'View progress', gradient: 'from-orange-500 to-amber-500' },
            ].map(tab => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabChange(tab.id)}
                  className={`relative w-full flex items-center gap-4 px-4 py-4 rounded-2xl transition-all duration-300 group overflow-hidden ${
                    isActive
                      ? `bg-gradient-to-r ${tab.gradient} text-white shadow-xl`
                      : darkMode
                      ? 'text-gray-300 hover:bg-gray-800/80 hover:text-white'
                      : 'text-gray-700 hover:bg-gray-100/80 hover:text-gray-900'
                  } backdrop-blur-sm`}
                >
                  {/* Hover effect background */}
                  {!isActive && (
                    <div className={`absolute inset-0 bg-gradient-to-r ${tab.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                  )}

                  {/* Active glow effect */}
                  {isActive && (
                    <div className={`absolute inset-0 bg-gradient-to-r ${tab.gradient} blur-xl opacity-40 -z-10`} />
                  )}

                  <div className={`relative flex items-center justify-center w-10 h-10 rounded-xl transition-all duration-300 ${
                    isActive
                      ? 'bg-white/20'
                      : darkMode
                      ? 'bg-gray-800/50 group-hover:bg-gray-700/50'
                      : 'bg-gray-100/50 group-hover:bg-gray-200/50'
                  }`}>
                    <Icon className={`w-5 h-5 ${
                      isActive ? 'animate-pulse' : 'group-hover:scale-110 group-hover:rotate-6'
                    } transition-all duration-300`} />
                  </div>

                  <div className="flex-1 text-left">
                    <div className={`text-sm font-bold ${isActive ? 'text-white' : ''} transition-all`}>
                      {tab.label}
                    </div>
                    <div className={`text-xs transition-all ${
                      isActive ? 'text-white/90' : darkMode ? 'text-gray-500 group-hover:text-gray-400' : 'text-gray-500 group-hover:text-gray-600'
                    }`}>
                      {tab.description}
                    </div>
                  </div>

                  {isActive && (
                    <div className="w-2 h-12 bg-white rounded-full shadow-lg animate-pulse" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Sidebar Footer with Enhanced Styling */}
          <div className={`px-4 py-4 border-t ${darkMode ? 'border-gray-800/50' : 'border-gray-200/50'}`}>
            <div className={`relative group cursor-pointer overflow-hidden rounded-xl transition-all duration-300 p-4 ${
              darkMode
                ? 'bg-gradient-to-br from-emerald-900/40 to-teal-900/40 hover:from-emerald-900/60 hover:to-teal-900/60'
                : 'bg-gradient-to-br from-emerald-50 to-teal-50 hover:from-emerald-100 hover:to-teal-100'
            }`}>
              {/* Animated background effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl">🌟</span>
                  <p className={`text-xs font-semibold ${darkMode ? 'text-emerald-300' : 'text-emerald-700'}`}>
                    Make an Impact Today
                  </p>
                </div>
                <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  Join <span className="font-semibold text-emerald-500">2,500+</span> changemakers
                </p>

                {/* Progress indicator */}
                <div className="mt-3 h-1 bg-gray-300/30 dark:bg-gray-700/30 rounded-full overflow-hidden">
                  <div className="h-full w-3/4 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full animate-pulse" />
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content Area - z-10 with proper scroll */}
        <main className="flex-1 w-full px-4 sm:px-6 lg:px-10 xl:px-16 pb-24 lg:pb-10 pt-8 overflow-y-auto overflow-x-hidden max-h-[calc(100vh-73px)] relative z-10 smooth-scroll" id="main-content">
          <Suspense fallback={
            <div className="flex items-center justify-center min-h-[60vh]">
              <LoadingSpinner darkMode={darkMode} />
            </div>
          }>
            {renderScreen()}
          </Suspense>
        </main>
      </div>

      {/* Bottom Navigation - Only visible on mobile - z-30 */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30">
        <BottomNav
          activeTab={activeTab}
          setActiveTab={handleTabChange}
          darkMode={darkMode}
        />
      </div>

      {/* Toast Notifications - z-[60] */}
      <div className="fixed top-20 right-4 z-[60]">
        <Toast
          message={toastMessage}
          type={toastType}
          isVisible={showToast}
          onClose={() => setShowToastState(false)}
        />
      </div>

      {/* Notification Center Toggle (small) */}
      <div className="fixed top-20 left-4 z-[60]">
        <button
          onClick={() => {
            const el = document.getElementById('notification-center-root');
            if (el) el.classList.toggle('hidden');
          }}
          className="p-3 rounded-full shadow-lg bg-white dark:bg-gray-800"
          aria-label="Toggle notifications"
        >
          <svg className="w-5 h-5 text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 10-12 0v3.159c0 .538-.214 1.055-.595 1.436L4 17h5" /><path d="M13.73 21a2 2 0 01-3.46 0" /></svg>
        </button>
      </div>

      {/* Notification Center Portal - hidden by default */}
      <div id="notification-center-root" className="hidden fixed top-24 left-4 z-[70]">
        <Suspense fallback={<LoadingSpinner darkMode={darkMode} />}>
          <NotificationCenter darkMode={darkMode} />
        </Suspense>
      </div>

      {/* Task Detail Modal - z-50 */}
      {selectedTask && (
        <div className="fixed inset-0 z-50">
          <TaskDetailModal
            task={selectedTask}
            setSelectedTask={setSelectedTask}
            darkMode={darkMode}
            userProfile={userProfile}
            setUserProfile={setUserProfile}
            showToast={showToastNotification}
          />
        </div>
      )}

      {/* Unified Search - z-50 */}
      <div className={showUnifiedSearch ? 'fixed inset-0 z-50' : 'hidden'}>
        <UnifiedSearch
          isOpen={showUnifiedSearch}
          onClose={() => setShowUnifiedSearch(false)}
          darkMode={darkMode}
          onResultClick={handleSearchResult}
        />
      </div>

      {/* Organization Register - z-50 */}
      {showOrgRegister && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <Suspense fallback={
            <div className="flex items-center justify-center min-h-screen">
              <LoadingSpinner darkMode={darkMode} />
            </div>
          }>
            <OrganizationRegisterScreen
              onBack={() => setShowOrgRegister(false)}
              showToast={showToastNotification}
              darkMode={darkMode}
            />
          </Suspense>
        </div>
      )}

      {/* Floating Action Button - z-40 */}
      <div className="fixed bottom-20 lg:bottom-8 right-4 lg:right-8 z-40">
        <FloatingActionButton
          darkMode={darkMode}
          onAction={handleFabAction}
        />
      </div>

      {/* Scroll to Top Button - z-40 */}
      <ScrollToTopButton darkMode={darkMode} />

      {/* Keyboard Shortcuts Panel - z-40 */}
      <KeyboardShortcutsPanel darkMode={darkMode} />

      {/* Onboarding Tour */}
      {showOnboarding && (
        <OnboardingTour
          darkMode={darkMode}
          onComplete={() => setShowOnboarding(false)}
        />
      )}

      {/* Gamification System */}
      <GamificationSystem
        darkMode={darkMode}
        userProfile={userProfile}
        setUserProfile={setUserProfile}
      />
      {/* PWA Install Prompt */}
      <PWAInstallPrompt darkMode={darkMode} />


      {/* Accessibility: Skip to main content link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 z-50 bg-emerald-600 text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-4 focus:ring-emerald-500/50"
      >
        Skip to main content
      </a>
    </div>
  );
};

const App = () => {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <AnalyticsProvider>
          <AppDataProvider>
            <NotificationProvider>
              <AppContent />
            </NotificationProvider>
          </AppDataProvider>
        </AnalyticsProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
};

export default App;

