/**
 * API Service Layer
 * Centralized API calls with error handling, retries, and caching
 */

class APIService {
  constructor(baseURL = process.env.REACT_APP_API_URL || '/api') {
    this.baseURL = baseURL;
    this.cache = new Map();
    this.cacheTimeout = 5 * 60 * 1000; // 5 minutes
    this.requestQueue = [];
    this.maxRetries = 3;
  }

  /**
   * Generic fetch wrapper with error handling
   */
  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    // Check cache for GET requests
    if (options.method === 'GET' || !options.method) {
      const cached = this.getFromCache(url);
      if (cached) {
        console.log(`[API] Cache hit: ${endpoint}`);
        return cached;
      }
    }

    try {
      console.log(`[API] Request: ${options.method || 'GET'} ${endpoint}`);
      const response = await fetch(url, config);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      // Cache successful GET requests
      if (options.method === 'GET' || !options.method) {
        this.setCache(url, data);
      }

      return data;
    } catch (error) {
      console.error(`[API] Error: ${endpoint}`, error);
      throw error;
    }
  }

  /**
   * GET request
   */
  async get(endpoint, options = {}) {
    return this.request(endpoint, { ...options, method: 'GET' });
  }

  /**
   * POST request
   */
  async post(endpoint, data, options = {}) {
    return this.request(endpoint, {
      ...options,
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  /**
   * PUT request
   */
  async put(endpoint, data, options = {}) {
    return this.request(endpoint, {
      ...options,
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  /**
   * DELETE request
   */
  async delete(endpoint, options = {}) {
    return this.request(endpoint, { ...options, method: 'DELETE' });
  }

  /**
   * PATCH request
   */
  async patch(endpoint, data, options = {}) {
    return this.request(endpoint, {
      ...options,
      method: 'PATCH',
      body: JSON.stringify(data),
    });
  }

  /**
   * Cache management
   */
  setCache(key, data) {
    this.cache.set(key, {
      data,
      timestamp: Date.now(),
    });
  }

  getFromCache(key) {
    const cached = this.cache.get(key);
    if (!cached) return null;

    const isExpired = Date.now() - cached.timestamp > this.cacheTimeout;
    if (isExpired) {
      this.cache.delete(key);
      return null;
    }

    return cached.data;
  }

  clearCache() {
    this.cache.clear();
  }

  /**
   * Specific API endpoints
   */

  // Tasks
  async getTasks(filters = {}) {
    const params = new URLSearchParams(filters).toString();
    return this.get(`/tasks${params ? `?${params}` : ''}`);
  }

  async getTask(taskId) {
    return this.get(`/tasks/${taskId}`);
  }

  async createTask(taskData) {
    return this.post('/tasks', taskData);
  }

  async updateTask(taskId, taskData) {
    return this.put(`/tasks/${taskId}`, taskData);
  }

  async deleteTask(taskId) {
    return this.delete(`/tasks/${taskId}`);
  }

  async joinTask(taskId, userId) {
    return this.post(`/tasks/${taskId}/join`, { userId });
  }

  // Organizations
  async getOrganizations(filters = {}) {
    const params = new URLSearchParams(filters).toString();
    return this.get(`/organizations${params ? `?${params}` : ''}`);
  }

  async getOrganization(orgId) {
    return this.get(`/organizations/${orgId}`);
  }

  async followOrganization(orgId, userId) {
    return this.post(`/organizations/${orgId}/follow`, { userId });
  }

  // Donations
  async createDonation(donationData) {
    return this.post('/donations', donationData);
  }

  async getDonations(userId) {
    return this.get(`/donations/user/${userId}`);
  }

  // User Profile
  async getUserProfile(userId) {
    return this.get(`/users/${userId}`);
  }

  async updateUserProfile(userId, profileData) {
    return this.put(`/users/${userId}`, profileData);
  }

  async getUserStats(userId) {
    return this.get(`/users/${userId}/stats`);
  }

  // News Feed
  async getNewsFeed(filters = {}) {
    const params = new URLSearchParams(filters).toString();
    return this.get(`/news${params ? `?${params}` : ''}`);
  }

  async likeNewsItem(newsId, userId) {
    return this.post(`/news/${newsId}/like`, { userId });
  }

  // Leaderboard
  async getLeaderboard(category = 'all', limit = 10) {
    return this.get(`/leaderboard?category=${category}&limit=${limit}`);
  }

  // Notifications
  async getNotifications(userId) {
    return this.get(`/notifications/${userId}`);
  }

  async markNotificationRead(notificationId) {
    return this.patch(`/notifications/${notificationId}`, { read: true });
  }

  // Search
  async search(query, filters = {}) {
    const params = new URLSearchParams({ q: query, ...filters }).toString();
    return this.get(`/search?${params}`);
  }

  // Analytics
  async trackEvent(eventData) {
    return this.post('/analytics/event', eventData);
  }

  // Upload
  async uploadFile(file, onProgress) {
    const formData = new FormData();
    formData.append('file', file);

    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();

      xhr.upload.addEventListener('progress', (e) => {
        if (e.lengthComputable && onProgress) {
          const percentComplete = (e.loaded / e.total) * 100;
          onProgress(percentComplete);
        }
      });

      xhr.addEventListener('load', () => {
        if (xhr.status === 200) {
          resolve(JSON.parse(xhr.responseText));
        } else {
          reject(new Error(`Upload failed: ${xhr.status}`));
        }
      });

      xhr.addEventListener('error', () => {
        reject(new Error('Upload failed'));
      });

      xhr.open('POST', `${this.baseURL}/upload`);
      xhr.send(formData);
    });
  }
}

// Create singleton instance
const apiService = new APIService();

export default apiService;

