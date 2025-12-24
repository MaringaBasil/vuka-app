/**
 * Social Service - Handles social interactions
 * Manages likes, comments, shares, and social features
 */

import dataService from './dataService';
import notificationService from './notificationService';

class SocialService {
  constructor() {
    this.likeAnimations = new Map();
  }

  // ===== LIKE METHODS =====

  /**
   * Toggle like on a task
   */
  toggleTaskLike(taskId, taskTitle) {
    const isLiked = dataService.isTaskLiked(taskId);

    if (isLiked) {
      dataService.unlikeTask(taskId);
      return { liked: false, count: this.getTaskLikeCount(taskId) };
    } else {
      dataService.likeTask(taskId);
      // Trigger confetti animation
      this.triggerLikeAnimation();
      return { liked: true, count: this.getTaskLikeCount(taskId) };
    }
  }

  /**
   * Toggle like on news
   */
  toggleNewsLike(newsId, newsTitle) {
    const isLiked = dataService.isNewsLiked(newsId);

    if (isLiked) {
      dataService.unlikeNews(newsId);
      return { liked: false, count: this.getNewsLikeCount(newsId) };
    } else {
      dataService.likeNews(newsId);
      this.triggerLikeAnimation();
      return { liked: true, count: this.getNewsLikeCount(newsId) };
    }
  }

  /**
   * Get task like count (simulated)
   */
  getTaskLikeCount(taskId) {
    // In a real app, this would come from the backend
    const baseLikes = taskId * 12 + 45;
    const userLiked = dataService.isTaskLiked(taskId) ? 1 : 0;
    return baseLikes + userLiked;
  }

  /**
   * Get news like count (simulated)
   */
  getNewsLikeCount(newsId) {
    const baseLikes = newsId * 23 + 78;
    const userLiked = dataService.isNewsLiked(newsId) ? 1 : 0;
    return baseLikes + userLiked;
  }

  /**
   * Trigger like animation
   */
  triggerLikeAnimation() {
    // This can be used by UI components to trigger animations
    const event = new CustomEvent('likeAnimation', {
      detail: { timestamp: Date.now() }
    });
    window.dispatchEvent(event);
  }

  // ===== BOOKMARK METHODS =====

  /**
   * Toggle bookmark on a task
   */
  toggleTaskBookmark(taskId, taskTitle) {
    const isBookmarked = dataService.isTaskBookmarked(taskId);

    if (isBookmarked) {
      dataService.unbookmarkTask(taskId);
      notificationService.info('Bookmark Removed', `Removed "${taskTitle}" from bookmarks`);
      return false;
    } else {
      dataService.bookmarkTask(taskId);
      notificationService.success('Bookmarked', `Added "${taskTitle}" to bookmarks`);
      return true;
    }
  }

  /**
   * Get all bookmarked tasks
   */
  getBookmarkedTasks() {
    return dataService.get('bookmarked_tasks', []);
  }

  // ===== COMMENT METHODS =====

  /**
   * Add comment to a task
   */
  addTaskComment(taskId, comment, userName = 'You') {
    const newComment = dataService.addComment('task', taskId, comment);
    return {
      ...newComment,
      userName,
      userAvatar: this.getCurrentUserAvatar()
    };
  }

  /**
   * Add comment to news
   */
  addNewsComment(newsId, comment, userName = 'You') {
    const newComment = dataService.addComment('news', newsId, comment);
    return {
      ...newComment,
      userName,
      userAvatar: this.getCurrentUserAvatar()
    };
  }

  /**
   * Get comments for a task
   */
  getTaskComments(taskId) {
    const comments = dataService.getComments('task', taskId);
    return this.enrichComments(comments);
  }

  /**
   * Get comments for news
   */
  getNewsComments(newsId) {
    const comments = dataService.getComments('news', newsId);
    return this.enrichComments(comments);
  }

  /**
   * Enrich comments with user data
   */
  enrichComments(comments) {
    return comments.map(comment => ({
      ...comment,
      userName: comment.userId === 'current_user' ? 'You' : this.getRandomUserName(),
      userAvatar: this.getCurrentUserAvatar(),
      likes: Math.floor(Math.random() * 20),
      replies: []
    }));
  }

  /**
   * Get comment count
   */
  getCommentCount(type, itemId) {
    const comments = dataService.getComments(type, itemId);
    return comments.length;
  }

  // ===== SHARE METHODS =====

  /**
   * Share a task
   */
  async shareTask(task) {
    const shareData = {
      title: task.title,
      text: `Join me for "${task.title}" - ${task.description}`,
      url: window.location.href
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        notificationService.success('Shared!', 'Task shared successfully');
        return true;
      } catch (error) {
        if (error.name !== 'AbortError') {
          console.error('Error sharing:', error);
        }
        return false;
      }
    } else {
      // Fallback: Copy to clipboard
      await this.copyToClipboard(`${shareData.title}\n${shareData.text}\n${shareData.url}`);
      notificationService.success('Link Copied', 'Share link copied to clipboard');
      return true;
    }
  }

  /**
   * Share news
   */
  async shareNews(news) {
    const shareData = {
      title: news.title,
      text: news.summary || news.content,
      url: window.location.href
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        notificationService.success('Shared!', 'News shared successfully');
        return true;
      } catch (error) {
        if (error.name !== 'AbortError') {
          console.error('Error sharing:', error);
        }
        return false;
      }
    } else {
      await this.copyToClipboard(`${shareData.title}\n${shareData.text}\n${shareData.url}`);
      notificationService.success('Link Copied', 'Share link copied to clipboard');
      return true;
    }
  }

  /**
   * Copy text to clipboard
   */
  async copyToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (error) {
        console.error('Failed to copy to clipboard:', error);
      }
    }

    // Fallback method
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    document.body.appendChild(textArea);
    textArea.select();

    try {
      document.execCommand('copy');
      document.body.removeChild(textArea);
      return true;
    } catch (error) {
      console.error('Fallback copy failed:', error);
      document.body.removeChild(textArea);
      return false;
    }
  }

  // ===== FOLLOW METHODS =====

  /**
   * Toggle follow organization
   */
  toggleFollowOrganization(orgId, orgName) {
    const isFollowing = dataService.isOrganizationFollowed(orgId);

    if (isFollowing) {
      dataService.unfollowOrganization(orgId);
      notificationService.info('Unfollowed', `You unfollowed ${orgName}`);
      return false;
    } else {
      dataService.followOrganization(orgId);
      notificationService.success('Following', `You are now following ${orgName}`);
      return true;
    }
  }

  /**
   * Get followed organizations
   */
  getFollowedOrganizations() {
    return dataService.get('organizations_followed', []);
  }

  // ===== RATING & REVIEW METHODS =====

  /**
   * Rate and review a task
   */
  rateTask(taskId, rating, review) {
    const reviews = dataService.get('task_reviews', {});
    reviews[taskId] = {
      rating,
      review,
      date: new Date().toISOString()
    };
    dataService.set('task_reviews', reviews);
    notificationService.success('Review Submitted', 'Thank you for your feedback!');
  }

  /**
   * Get task rating
   */
  getTaskRating(taskId) {
    const reviews = dataService.get('task_reviews', {});
    return reviews[taskId] || null;
  }

  // ===== HELPER METHODS =====

  /**
   * Get current user avatar
   */
  getCurrentUserAvatar() {
    const profile = dataService.getUserProfile();
    return profile?.avatar || 'https://i.pravatar.cc/150?img=68';
  }

  /**
   * Get random user name (for mock data)
   */
  getRandomUserName() {
    const names = [
      'Sarah Johnson', 'Michael Chen', 'Emma Wilson', 'David Brown',
      'Lisa Anderson', 'Tom Harris', 'Amy Taylor', 'John Doe',
      'Jane Smith', 'Robert Lee', 'Amara Okonkwo'
    ];
    return names[Math.floor(Math.random() * names.length)];
  }

  /**
   * Generate social stats
   */
  generateSocialStats(itemId, type = 'task') {
    const seed = itemId * (type === 'task' ? 17 : 23);
    return {
      likes: Math.floor(seed % 200 + 50),
      comments: Math.floor(seed % 30 + 5),
      shares: Math.floor(seed % 50 + 10),
      views: Math.floor(seed % 1000 + 100)
    };
  }

  /**
   * Get trending score
   */
  getTrendingScore(stats) {
    // Calculate engagement score
    return (stats.likes * 1 + stats.comments * 3 + stats.shares * 5) / stats.views * 100;
  }

  /**
   * Generate engagement insights
   */
  getEngagementInsights(stats) {
    const engagementRate = ((stats.likes + stats.comments + stats.shares) / stats.views) * 100;

    let level = 'Low';
    let color = 'text-gray-500';

    if (engagementRate > 20) {
      level = 'Viral';
      color = 'text-purple-500';
    } else if (engagementRate > 10) {
      level = 'High';
      color = 'text-green-500';
    } else if (engagementRate > 5) {
      level = 'Medium';
      color = 'text-blue-500';
    } else if (engagementRate > 2) {
      level = 'Growing';
      color = 'text-yellow-500';
    }

    return {
      rate: engagementRate.toFixed(1),
      level,
      color
    };
  }

  /**
   * Create shareable image/card (placeholder for future implementation)
   */
  async createShareableCard(item, type = 'task') {
    // This would generate a nice image card for social sharing
    // For now, return a placeholder
    return null;
  }

  /**
   * Track social interaction for analytics
   */
  trackInteraction(action, itemType, itemId) {
    if (window.gtag) {
      window.gtag('event', action, {
        event_category: 'social',
        event_label: `${itemType}_${itemId}`,
        value: 1
      });
    }
  }
}

// Export singleton instance
const socialService = new SocialService();

export default socialService;

