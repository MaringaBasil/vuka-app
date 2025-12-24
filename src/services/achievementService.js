/**
 * Achievement System - Gamification and rewards
 * Tracks user progress and unlocks achievements
 */

import dataService from './dataService';
import notificationService from './notificationService';

export const ACHIEVEMENTS = {
  FIRST_TASK: {
    id: 'first_task',
    title: 'Getting Started',
    description: 'Complete your first volunteer task',
    icon: '🌟',
    points: 50,
    rarity: 'common',
    category: 'tasks'
  },
  TASK_MASTER_5: {
    id: 'task_master_5',
    title: 'Task Master',
    description: 'Complete 5 volunteer tasks',
    icon: '⭐',
    points: 100,
    rarity: 'common',
    category: 'tasks'
  },
  TASK_MASTER_10: {
    id: 'task_master_10',
    title: 'Dedicated Volunteer',
    description: 'Complete 10 volunteer tasks',
    icon: '🌠',
    points: 200,
    rarity: 'uncommon',
    category: 'tasks'
  },
  TASK_MASTER_25: {
    id: 'task_master_25',
    title: 'Community Champion',
    description: 'Complete 25 volunteer tasks',
    icon: '💫',
    points: 500,
    rarity: 'rare',
    category: 'tasks'
  },
  TASK_MASTER_50: {
    id: 'task_master_50',
    title: 'Impact Legend',
    description: 'Complete 50 volunteer tasks',
    icon: '✨',
    points: 1000,
    rarity: 'epic',
    category: 'tasks'
  },
  FIRST_DONATION: {
    id: 'first_donation',
    title: 'Generous Heart',
    description: 'Make your first donation',
    icon: '💝',
    points: 100,
    rarity: 'common',
    category: 'donations'
  },
  BIG_DONOR: {
    id: 'big_donor',
    title: 'Philanthropist',
    description: 'Donate $100 or more',
    icon: '💎',
    points: 500,
    rarity: 'rare',
    category: 'donations'
  },
  TOTAL_DONATED_1000: {
    id: 'total_donated_1000',
    title: 'Major Benefactor',
    description: 'Donate a total of $1,000',
    icon: '👑',
    points: 2000,
    rarity: 'legendary',
    category: 'donations'
  },
  EARLY_BIRD: {
    id: 'early_bird',
    title: 'Early Bird',
    description: 'Join a task before 8 AM',
    icon: '🌅',
    points: 50,
    rarity: 'common',
    category: 'special'
  },
  NIGHT_OWL: {
    id: 'night_owl',
    title: 'Night Owl',
    description: 'Complete a task after 10 PM',
    icon: '🦉',
    points: 50,
    rarity: 'common',
    category: 'special'
  },
  WEEKEND_WARRIOR: {
    id: 'weekend_warrior',
    title: 'Weekend Warrior',
    description: 'Complete 5 tasks on weekends',
    icon: '🏋️',
    points: 150,
    rarity: 'uncommon',
    category: 'special'
  },
  STREAK_7: {
    id: 'streak_7',
    title: 'Week Streak',
    description: 'Maintain a 7-day streak',
    icon: '🔥',
    points: 200,
    rarity: 'uncommon',
    category: 'streaks'
  },
  STREAK_30: {
    id: 'streak_30',
    title: 'Month Streak',
    description: 'Maintain a 30-day streak',
    icon: '🌟',
    points: 1000,
    rarity: 'epic',
    category: 'streaks'
  },
  STREAK_100: {
    id: 'streak_100',
    title: 'Century Streak',
    description: 'Maintain a 100-day streak',
    icon: '💯',
    points: 5000,
    rarity: 'legendary',
    category: 'streaks'
  },
  SOCIAL_BUTTERFLY: {
    id: 'social_butterfly',
    title: 'Social Butterfly',
    description: 'Volunteer with 10 different people',
    icon: '🦋',
    points: 200,
    rarity: 'uncommon',
    category: 'social'
  },
  TEAM_PLAYER: {
    id: 'team_player',
    title: 'Team Player',
    description: 'Join 5 group tasks',
    icon: '👥',
    points: 150,
    rarity: 'common',
    category: 'social'
  },
  INFLUENCER: {
    id: 'influencer',
    title: 'Community Influencer',
    description: 'Get 100 likes on your posts',
    icon: '📱',
    points: 300,
    rarity: 'rare',
    category: 'social'
  },
  EXPLORER: {
    id: 'explorer',
    title: 'Explorer',
    description: 'Volunteer in 5 different locations',
    icon: '🗺️',
    points: 200,
    rarity: 'uncommon',
    category: 'variety'
  },
  JACK_OF_ALL_TRADES: {
    id: 'jack_of_all_trades',
    title: 'Jack of All Trades',
    description: 'Complete tasks in all categories',
    icon: '🎯',
    points: 500,
    rarity: 'rare',
    category: 'variety'
  },
  SPEED_DEMON: {
    id: 'speed_demon',
    title: 'Speed Demon',
    description: 'Complete 3 tasks in one day',
    icon: '⚡',
    points: 300,
    rarity: 'rare',
    category: 'special'
  },
  HOURS_MILESTONE_10: {
    id: 'hours_10',
    title: '10 Hour Hero',
    description: 'Volunteer for 10 hours',
    icon: '⏰',
    points: 100,
    rarity: 'common',
    category: 'hours'
  },
  HOURS_MILESTONE_50: {
    id: 'hours_50',
    title: '50 Hour Champion',
    description: 'Volunteer for 50 hours',
    icon: '⏳',
    points: 500,
    rarity: 'rare',
    category: 'hours'
  },
  HOURS_MILESTONE_100: {
    id: 'hours_100',
    title: '100 Hour Legend',
    description: 'Volunteer for 100 hours',
    icon: '🏆',
    points: 1000,
    rarity: 'epic',
    category: 'hours'
  },
  ORGANIZER_FAVORITE: {
    id: 'organizer_favorite',
    title: 'Organizer\'s Favorite',
    description: 'Complete 5 tasks from the same organization',
    icon: '⭐',
    points: 200,
    rarity: 'uncommon',
    category: 'loyalty'
  },
  FEEDBACK_GURU: {
    id: 'feedback_guru',
    title: 'Feedback Guru',
    description: 'Leave 10 task reviews',
    icon: '📝',
    points: 150,
    rarity: 'uncommon',
    category: 'engagement'
  },
  BOOKWORM: {
    id: 'bookworm',
    title: 'Bookworm',
    description: 'Read 20 news articles',
    icon: '📚',
    points: 100,
    rarity: 'common',
    category: 'engagement'
  },
  PROFILE_PERFECTIONIST: {
    id: 'profile_perfectionist',
    title: 'Profile Perfectionist',
    description: 'Complete your profile 100%',
    icon: '✅',
    points: 50,
    rarity: 'common',
    category: 'profile'
  }
};

class AchievementService {
  constructor() {
    this.achievements = ACHIEVEMENTS;
    this.checkInterval = null;
  }

  /**
   * Start periodic achievement checking
   */
  startChecking(interval = 10000) {
    if (this.checkInterval) return;

    this.checkInterval = setInterval(() => {
      this.checkAllAchievements();
    }, interval);
  }

  /**
   * Stop periodic checking
   */
  stopChecking() {
    if (this.checkInterval) {
      clearInterval(this.checkInterval);
      this.checkInterval = null;
    }
  }

  /**
   * Check all achievements
   */
  checkAllAchievements() {
    const stats = dataService.get('user_stats');
    const completedTasks = dataService.get('completed_tasks', []);
    const donations = dataService.get('user_donations', []);

    // Check task count achievements
    this.checkTaskCountAchievements(completedTasks.length);

    // Check hours achievements
    this.checkHoursAchievements(stats.hoursVolunteered);

    // Check donation achievements
    this.checkDonationAchievements(donations);

    // Check streak achievements
    this.checkStreakAchievements(stats.streak);
  }

  /**
   * Check and unlock achievement if conditions met
   */
  checkAndUnlock(achievementId, condition) {
    if (condition && !dataService.hasAchievement(achievementId)) {
      this.unlockAchievement(achievementId);
      return true;
    }
    return false;
  }

  /**
   * Unlock an achievement
   */
  unlockAchievement(achievementId) {
    const achievement = Object.values(this.achievements).find(a => a.id === achievementId);
    if (!achievement) return false;

    const unlocked = dataService.unlockAchievement(achievementId);
    if (unlocked) {
      // Add points to user stats
      const stats = dataService.get('user_stats');
      dataService.updateUserStats({
        impactPoints: stats.impactPoints + achievement.points,
        xp: stats.xp + achievement.points
      });

      // Show notification
      notificationService.achievementUnlocked(achievement.title, achievement.description);

      // Check for level up
      this.checkLevelUp();

      console.log(`🏆 Achievement unlocked: ${achievement.title}`);
      return true;
    }
    return false;
  }

  /**
   * Check task count achievements
   */
  checkTaskCountAchievements(taskCount) {
    this.checkAndUnlock('first_task', taskCount >= 1);
    this.checkAndUnlock('task_master_5', taskCount >= 5);
    this.checkAndUnlock('task_master_10', taskCount >= 10);
    this.checkAndUnlock('task_master_25', taskCount >= 25);
    this.checkAndUnlock('task_master_50', taskCount >= 50);
  }

  /**
   * Check hours achievements
   */
  checkHoursAchievements(hours) {
    this.checkAndUnlock('hours_10', hours >= 10);
    this.checkAndUnlock('hours_50', hours >= 50);
    this.checkAndUnlock('hours_100', hours >= 100);
  }

  /**
   * Check donation achievements
   */
  checkDonationAchievements(donations) {
    if (donations.length > 0) {
      this.checkAndUnlock('first_donation', true);

      const totalDonated = donations.reduce((sum, d) => sum + d.amount, 0);
      const maxDonation = Math.max(...donations.map(d => d.amount));

      this.checkAndUnlock('big_donor', maxDonation >= 100);
      this.checkAndUnlock('total_donated_1000', totalDonated >= 1000);
    }
  }

  /**
   * Check streak achievements
   */
  checkStreakAchievements(streak) {
    this.checkAndUnlock('streak_7', streak >= 7);
    this.checkAndUnlock('streak_30', streak >= 30);
    this.checkAndUnlock('streak_100', streak >= 100);
  }

  /**
   * Check for level up
   */
  checkLevelUp() {
    const stats = dataService.get('user_stats');
    const xpForNextLevel = this.getXPForLevel(stats.level + 1);

    if (stats.xp >= xpForNextLevel) {
      const newLevel = stats.level + 1;
      dataService.updateUserStats({ level: newLevel });
      notificationService.levelUp(newLevel);

      console.log(`⬆️ Level up! Now level ${newLevel}`);
      return true;
    }
    return false;
  }

  /**
   * Calculate XP required for a level
   */
  getXPForLevel(level) {
    // Exponential curve: 100 * (level^1.5)
    return Math.floor(100 * Math.pow(level, 1.5));
  }

  /**
   * Get user's progress to next level
   */
  getLevelProgress() {
    const stats = dataService.get('user_stats');
    const currentLevelXP = this.getXPForLevel(stats.level);
    const nextLevelXP = this.getXPForLevel(stats.level + 1);
    const xpInCurrentLevel = stats.xp - currentLevelXP;
    const xpNeededForLevel = nextLevelXP - currentLevelXP;

    return {
      level: stats.level,
      xp: stats.xp,
      xpInCurrentLevel,
      xpNeededForLevel,
      nextLevelXP,
      percentage: Math.floor((xpInCurrentLevel / xpNeededForLevel) * 100)
    };
  }

  /**
   * Get all unlocked achievements
   */
  getUnlockedAchievements() {
    const unlockedIds = dataService.get('user_achievements', []);
    return unlockedIds.map(id =>
      Object.values(this.achievements).find(a => a.id === id)
    ).filter(Boolean);
  }

  /**
   * Get achievements by category
   */
  getAchievementsByCategory(category) {
    return Object.values(this.achievements).filter(a => a.category === category);
  }

  /**
   * Get achievement progress
   */
  getProgress(achievementId) {
    const achievement = Object.values(this.achievements).find(a => a.id === achievementId);
    if (!achievement) return null;

    const unlocked = dataService.hasAchievement(achievementId);
    const stats = dataService.get('user_stats');
    const completedTasks = dataService.get('completed_tasks', []);

    // Calculate progress based on achievement type
    let progress = 0;
    let total = 100;

    if (achievementId.startsWith('task_master_')) {
      const match = achievementId.match(/\d+/);
      total = match ? parseInt(match[0]) : 100;
      progress = Math.min(completedTasks.length, total);
    } else if (achievementId.startsWith('hours_')) {
      const match = achievementId.match(/\d+/);
      total = match ? parseInt(match[0]) : 100;
      progress = Math.min(stats.hoursVolunteered, total);
    } else if (achievementId.startsWith('streak_')) {
      const match = achievementId.match(/\d+/);
      total = match ? parseInt(match[0]) : 100;
      progress = Math.min(stats.streak, total);
    }

    return {
      achievement,
      unlocked,
      progress,
      total,
      percentage: Math.floor((progress / total) * 100)
    };
  }

  /**
   * Get rarity color
   */
  getRarityColor(rarity) {
    const colors = {
      common: 'text-gray-500',
      uncommon: 'text-green-500',
      rare: 'text-blue-500',
      epic: 'text-purple-500',
      legendary: 'text-orange-500'
    };
    return colors[rarity] || colors.common;
  }

  /**
   * Get rarity gradient
   */
  getRarityGradient(rarity) {
    const gradients = {
      common: 'from-gray-400 to-gray-600',
      uncommon: 'from-green-400 to-emerald-600',
      rare: 'from-blue-400 to-indigo-600',
      epic: 'from-purple-400 to-violet-600',
      legendary: 'from-orange-400 to-red-600'
    };
    return gradients[rarity] || gradients.common;
  }
}

// Export singleton instance
const achievementService = new AchievementService();

export default achievementService;

