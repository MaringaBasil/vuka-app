
/**
 * Notification Service - Manages in-app notifications
 * Provides real-time notification handling with sound and vibration support
 */

class NotificationService {
  constructor() {
    this.notifications = [];
    this.listeners = [];
    this.maxNotifications = 50;
    this.soundEnabled = true;
    this.vibrationEnabled = true;
    this.notificationSound = null;
    this.initializeSound();
  }

  /**
   * Initialize notification sound
   */
  initializeSound() {
    // Create a simple notification sound using Web Audio API
    // eslint-disable-next-line no-undef
    if (typeof AudioContext !== 'undefined' || typeof webkitAudioContext !== 'undefined') {
      // eslint-disable-next-line no-undef
      this.audioContext = new (AudioContext || webkitAudioContext)();
    }
  }

  /**
   * Play notification sound
   */
  playSound() {
    if (!this.soundEnabled || !this.audioContext) return;

    try {
      const oscillator = this.audioContext.createOscillator();
      const gainNode = this.audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(this.audioContext.destination);

      oscillator.frequency.value = 800;
      oscillator.type = 'sine';

      gainNode.gain.setValueAtTime(0.3, this.audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.1);

      oscillator.start(this.audioContext.currentTime);
      oscillator.stop(this.audioContext.currentTime + 0.1);
    } catch (error) {
      console.warn('Could not play notification sound:', error);
    }
  }

  /**
   * Trigger vibration
   */
  vibrate() {
    if (!this.vibrationEnabled) return;

    if ('vibrate' in navigator) {
      navigator.vibrate([100, 50, 100]);
    }
  }

  /**
   * Add a notification
   */
  add(notification) {
    const newNotification = {
      id: notification.id || Date.now(),
      type: notification.type || 'info', // success, error, warning, info
      title: notification.title || 'Notification',
      message: notification.message,
      time: notification.time || new Date().toLocaleTimeString(),
      read: false,
      action: notification.action || null,
      icon: notification.icon || null,
      image: notification.image || null,
      priority: notification.priority || 'normal', // low, normal, high
      persistent: notification.persistent || false,
      timestamp: Date.now()
    };

    this.notifications.unshift(newNotification);

    // Keep only max notifications
    if (this.notifications.length > this.maxNotifications) {
      this.notifications = this.notifications.slice(0, this.maxNotifications);
    }

    // Play sound and vibrate for high priority notifications
    if (newNotification.priority === 'high') {
      this.playSound();
      this.vibrate();
    }

    // Notify listeners
    this.notifyListeners();

    // Show browser notification if permission granted
    this.showBrowserNotification(newNotification);

    return newNotification;
  }

  /**
   * Show browser notification
   */
  async showBrowserNotification(notification) {
    if (!('Notification' in window)) return;

    if (Notification.permission === 'granted') {
      try {
        const browserNotification = new Notification(notification.title, {
          body: notification.message,
          icon: notification.icon || '/logo192.png',
          badge: '/logo192.png',
          tag: notification.id.toString(),
          requireInteraction: notification.persistent,
          silent: !this.soundEnabled
        });

        if (notification.action) {
          browserNotification.onclick = () => {
            window.focus();
            notification.action();
            browserNotification.close();
          };
        }
      } catch (error) {
        console.warn('Could not show browser notification:', error);
      }
    }
  }

  /**
   * Request notification permission
   */
  async requestPermission() {
    if (!('Notification' in window)) {
      console.warn('Browser does not support notifications');
      return 'denied';
    }

    if (Notification.permission !== 'granted') {
      const permission = await Notification.requestPermission();
      return permission;
    }

    return Notification.permission;
  }

  /**
   * Mark notification as read
   */
  markAsRead(notificationId) {
    const notification = this.notifications.find(n => n.id === notificationId);
    if (notification) {
      notification.read = true;
      this.notifyListeners();
    }
  }

  /**
   * Mark all as read
   */
  markAllAsRead() {
    this.notifications.forEach(n => n.read = true);
    this.notifyListeners();
  }

  /**
   * Remove a notification
   */
  remove(notificationId) {
    this.notifications = this.notifications.filter(n => n.id !== notificationId);
    this.notifyListeners();
  }

  /**
   * Clear all notifications
   */
  clearAll() {
    this.notifications = [];
    this.notifyListeners();
  }

  /**
   * Get all notifications
   */
  getAll() {
    return this.notifications;
  }

  /**
   * Get unread count
   */
  getUnreadCount() {
    return this.notifications.filter(n => !n.read).length;
  }

  /**
   * Subscribe to notifications
   */
  subscribe(callback) {
    this.listeners.push(callback);
    // Return unsubscribe function
    return () => {
      this.listeners = this.listeners.filter(l => l !== callback);
    };
  }

  /**
   * Notify all listeners
   */
  notifyListeners() {
    this.listeners.forEach(callback => {
      callback(this.notifications);
    });
  }

  /**
   * Enable/disable sound
   */
  setSoundEnabled(enabled) {
    this.soundEnabled = enabled;
  }

  /**
   * Enable/disable vibration
   */
  setVibrationEnabled(enabled) {
    this.vibrationEnabled = enabled;
  }

  // ===== PRESET NOTIFICATION TYPES =====

  success(title, message, action = null) {
    return this.add({
      type: 'success',
      title,
      message,
      action,
      icon: '✅'
    });
  }

  error(title, message, action = null) {
    return this.add({
      type: 'error',
      title,
      message,
      action,
      icon: '❌',
      priority: 'high'
    });
  }

  warning(title, message, action = null) {
    return this.add({
      type: 'warning',
      title,
      message,
      action,
      icon: '⚠️',
      priority: 'high'
    });
  }

  info(title, message, action = null) {
    return this.add({
      type: 'info',
      title,
      message,
      action,
      icon: 'ℹ️'
    });
  }

  taskReminder(taskTitle, taskTime) {
    return this.add({
      type: 'info',
      title: '📅 Task Reminder',
      message: `"${taskTitle}" starts at ${taskTime}`,
      priority: 'high',
      persistent: true
    });
  }

  achievementUnlocked(achievementName, description) {
    return this.add({
      type: 'success',
      title: '🏆 Achievement Unlocked!',
      message: `${achievementName}: ${description}`,
      priority: 'high',
      icon: '🏆'
    });
  }

  newTaskAvailable(taskTitle, location) {
    return this.add({
      type: 'info',
      title: '🆕 New Task Available',
      message: `"${taskTitle}" near ${location}`,
      icon: '🎯'
    });
  }

  friendJoinedTask(friendName, taskTitle) {
    return this.add({
      type: 'info',
      title: '👥 Friend Activity',
      message: `${friendName} joined "${taskTitle}"`,
      icon: '👋'
    });
  }

  levelUp(newLevel) {
    return this.add({
      type: 'success',
      title: '⬆️ Level Up!',
      message: `Congratulations! You've reached Level ${newLevel}`,
      priority: 'high',
      icon: '⭐'
    });
  }

  donationThankYou(amount, organization) {
    return this.add({
      type: 'success',
      title: '💝 Thank You!',
      message: `Your donation of $${amount} to ${organization} makes a difference`,
      icon: '❤️'
    });
  }
}

// Export singleton instance
const notificationService = new NotificationService();

export default notificationService;

