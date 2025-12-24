/**
 * Data Service - Handles data persistence with localStorage and mock API
 * Simulates a real backend with proper data management
 */

class DataService {
  constructor() {
    this.storagePrefix = 'vuka_';
    this.initialized = false;
    this.listeners = new Map();
  }

  /**
   * Initialize data service and sync with localStorage
   */
  initialize() {
    if (this.initialized) return;

    // Initialize default data structures if they don't exist
    this.initializeDefaults();
    this.initialized = true;
    console.log('✅ Data Service initialized');
  }

  /**
   * Initialize default data structures
   */
  initializeDefaults() {
    const defaults = {
      user_profile: null,
      user_settings: { darkMode: false, notifications: true, language: 'en' },
      liked_tasks: [],
      bookmarked_tasks: [],
      completed_tasks: [],
      liked_news: [],
      bookmarked_news: [],
      user_achievements: [],
      user_stats: {
        tasksCompleted: 0,
        hoursVolunteered: 0,
        impactPoints: 0,
        streak: 0,
        level: 1,
        xp: 0
      },
      organizations_followed: [],
      task_reviews: {},
      user_comments: {},
      user_donations: [],
      recent_searches: [],
      notification_queue: []
    };

    Object.keys(defaults).forEach(key => {
      const storageKey = this.storagePrefix + key;
      if (!localStorage.getItem(storageKey)) {
        localStorage.setItem(storageKey, JSON.stringify(defaults[key]));
      }
    });
  }

  /**
   * Get data from localStorage with fallback
   */
  get(key, defaultValue = null) {
    try {
      const item = localStorage.getItem(this.storagePrefix + key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.error(`Error getting ${key}:`, error);
      return defaultValue;
    }
  }

  /**
   * Set data to localStorage
   */
  set(key, value) {
    try {
      localStorage.setItem(this.storagePrefix + key, JSON.stringify(value));
      this.notifyListeners(key, value);
      return true;
    } catch (error) {
      console.error(`Error setting ${key}:`, error);
      return false;
    }
  }

  /**
   * Remove data from localStorage
   */
  remove(key) {
    try {
      localStorage.removeItem(this.storagePrefix + key);
      this.notifyListeners(key, null);
      return true;
    } catch (error) {
      console.error(`Error removing ${key}:`, error);
      return false;
    }
  }

  /**
   * Clear all app data
   */
  clearAll() {
    try {
      Object.keys(localStorage).forEach(key => {
        if (key.startsWith(this.storagePrefix)) {
          localStorage.removeItem(key);
        }
      });
      this.initializeDefaults();
      return true;
    } catch (error) {
      console.error('Error clearing data:', error);
      return false;
    }
  }

  /**
   * Subscribe to data changes
   */
  subscribe(key, callback) {
    if (!this.listeners.has(key)) {
      this.listeners.set(key, []);
    }
    this.listeners.get(key).push(callback);

    // Return unsubscribe function
    return () => {
      const callbacks = this.listeners.get(key);
      const index = callbacks.indexOf(callback);
      if (index > -1) {
        callbacks.splice(index, 1);
      }
    };
  }

  /**
   * Notify listeners of data changes
   */
  notifyListeners(key, value) {
    if (this.listeners.has(key)) {
      this.listeners.get(key).forEach(callback => callback(value));
    }
  }

  // ===== USER METHODS =====

  getUserProfile() {
    return this.get('user_profile');
  }

  setUserProfile(profile) {
    return this.set('user_profile', profile);
  }

  updateUserStats(updates) {
    const currentStats = this.get('user_stats');
    const newStats = { ...currentStats, ...updates };
    return this.set('user_stats', newStats);
  }

  // ===== TASK METHODS =====

  likeTask(taskId) {
    const liked = this.get('liked_tasks', []);
    if (!liked.includes(taskId)) {
      liked.push(taskId);
      this.set('liked_tasks', liked);
    }
    return true;
  }

  unlikeTask(taskId) {
    const liked = this.get('liked_tasks', []);
    const filtered = liked.filter(id => id !== taskId);
    this.set('liked_tasks', filtered);
    return true;
  }

  isTaskLiked(taskId) {
    const liked = this.get('liked_tasks', []);
    return liked.includes(taskId);
  }

  bookmarkTask(taskId) {
    const bookmarked = this.get('bookmarked_tasks', []);
    if (!bookmarked.includes(taskId)) {
      bookmarked.push(taskId);
      this.set('bookmarked_tasks', bookmarked);
    }
    return true;
  }

  unbookmarkTask(taskId) {
    const bookmarked = this.get('bookmarked_tasks', []);
    const filtered = bookmarked.filter(id => id !== taskId);
    this.set('bookmarked_tasks', filtered);
    return true;
  }

  isTaskBookmarked(taskId) {
    const bookmarked = this.get('bookmarked_tasks', []);
    return bookmarked.includes(taskId);
  }

  completeTask(taskId, hoursSpent = 2, pointsEarned = 100) {
    const completed = this.get('completed_tasks', []);
    const taskData = {
      id: taskId,
      completedAt: new Date().toISOString(),
      hoursSpent,
      pointsEarned
    };

    completed.push(taskData);
    this.set('completed_tasks', completed);

    // Update user stats
    const stats = this.get('user_stats');
    this.updateUserStats({
      tasksCompleted: stats.tasksCompleted + 1,
      hoursVolunteered: stats.hoursVolunteered + hoursSpent,
      impactPoints: stats.impactPoints + pointsEarned,
      xp: stats.xp + pointsEarned
    });

    return true;
  }

  // ===== NEWS METHODS =====

  likeNews(newsId) {
    const liked = this.get('liked_news', []);
    if (!liked.includes(newsId)) {
      liked.push(newsId);
      this.set('liked_news', liked);
    }
    return true;
  }

  unlikeNews(newsId) {
    const liked = this.get('liked_news', []);
    const filtered = liked.filter(id => id !== newsId);
    this.set('liked_news', filtered);
    return true;
  }

  isNewsLiked(newsId) {
    const liked = this.get('liked_news', []);
    return liked.includes(newsId);
  }

  bookmarkNews(newsId) {
    const bookmarked = this.get('bookmarked_news', []);
    if (!bookmarked.includes(newsId)) {
      bookmarked.push(newsId);
      this.set('bookmarked_news', bookmarked);
    }
    return true;
  }

  // ===== ORGANIZATION METHODS =====

  followOrganization(orgId) {
    const followed = this.get('organizations_followed', []);
    if (!followed.includes(orgId)) {
      followed.push(orgId);
      this.set('organizations_followed', followed);
    }
    return true;
  }

  unfollowOrganization(orgId) {
    const followed = this.get('organizations_followed', []);
    const filtered = followed.filter(id => id !== orgId);
    this.set('organizations_followed', filtered);
    return true;
  }

  isOrganizationFollowed(orgId) {
    const followed = this.get('organizations_followed', []);
    return followed.includes(orgId);
  }

  // ===== COMMENT METHODS =====

  addComment(itemType, itemId, comment) {
    const comments = this.get('user_comments', {});
    const key = `${itemType}_${itemId}`;

    if (!comments[key]) {
      comments[key] = [];
    }

    const newComment = {
      id: Date.now(),
      text: comment,
      createdAt: new Date().toISOString(),
      userId: 'current_user'
    };

    comments[key].push(newComment);
    this.set('user_comments', comments);
    return newComment;
  }

  getComments(itemType, itemId) {
    const comments = this.get('user_comments', {});
    const key = `${itemType}_${itemId}`;
    return comments[key] || [];
  }

  // ===== ACHIEVEMENT METHODS =====

  unlockAchievement(achievementId) {
    const achievements = this.get('user_achievements', []);
    if (!achievements.includes(achievementId)) {
      achievements.push(achievementId);
      this.set('user_achievements', achievements);
      return true;
    }
    return false;
  }

  hasAchievement(achievementId) {
    const achievements = this.get('user_achievements', []);
    return achievements.includes(achievementId);
  }

  // ===== SEARCH METHODS =====

  addRecentSearch(query) {
    const searches = this.get('recent_searches', []);
    // Remove duplicates and add to front
    const filtered = searches.filter(s => s !== query);
    filtered.unshift(query);
    // Keep only last 10 searches
    const trimmed = filtered.slice(0, 10);
    this.set('recent_searches', trimmed);
  }

  getRecentSearches() {
    return this.get('recent_searches', []);
  }

  clearRecentSearches() {
    return this.set('recent_searches', []);
  }

  // ===== DONATION METHODS =====

  recordDonation(amount, organizationId, method = 'card') {
    const donations = this.get('user_donations', []);
    const donation = {
      id: Date.now(),
      amount,
      organizationId,
      method,
      date: new Date().toISOString()
    };
    donations.push(donation);
    this.set('user_donations', donations);

    // Update impact points
    const stats = this.get('user_stats');
    const impactPoints = Math.floor(amount / 10); // 1 point per $10
    this.updateUserStats({
      impactPoints: stats.impactPoints + impactPoints
    });

    return donation;
  }

  getDonationHistory() {
    return this.get('user_donations', []);
  }

  getTotalDonated() {
    const donations = this.get('user_donations', []);
    return donations.reduce((sum, d) => sum + d.amount, 0);
  }
}

// Export singleton instance
const dataService = new DataService();
dataService.initialize();

export default dataService;

