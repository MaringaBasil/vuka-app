/**
 * Type Definitions for Vuka App
 * Provides type hints and documentation for better IDE support
 */

/**
 * @typedef {Object} UserProfile
 * @property {string} name - User's full name
 * @property {number} level - User's current level
 * @property {number} xp - Current experience points
 * @property {number} maxXp - Experience points needed for next level
 * @property {number} volunteers - Number of volunteer activities completed
 * @property {number} hours - Total volunteer hours
 * @property {number} impact - Impact score
 * @property {number} streak - Current daily streak
 * @property {string[]} badges - Array of badge emojis
 * @property {string|null} avatar - Avatar URL or null
 */

/**
 * @typedef {Object} Task
 * @property {string} id - Unique task identifier
 * @property {string} title - Task title
 * @property {string} description - Task description
 * @property {string} category - Task category
 * @property {string} location - Task location
 * @property {string} distance - Distance from user
 * @property {string} date - Task date
 * @property {string} duration - Task duration
 * @property {string} emoji - Task emoji icon
 * @property {string} impact - Impact level ('high', 'medium', 'low')
 * @property {boolean} featured - Whether task is featured
 * @property {string[]} tags - Array of tags
 * @property {Object} participants - Participant information
 * @property {number} participants.joined - Number of joined participants
 * @property {number} participants.total - Total participant capacity
 */

/**
 * @typedef {Object} Organization
 * @property {string} id - Unique organization identifier
 * @property {string} name - Organization name
 * @property {string} description - Organization description
 * @property {string} category - Organization category
 * @property {string} emoji - Organization emoji icon
 * @property {number} followers - Number of followers
 * @property {number} impact - Impact score
 * @property {string[]} causes - Array of causes
 */

/**
 * @typedef {Object} NewsItem
 * @property {string} id - Unique news identifier
 * @property {string} title - News title
 * @property {string} description - News description
 * @property {string} source - News source
 * @property {string} time - Time ago string
 * @property {string} image - Image URL
 * @property {number} likes - Number of likes
 * @property {number} shares - Number of shares
 */

/**
 * @typedef {Object} ToastOptions
 * @property {string} message - Toast message
 * @property {'success'|'error'|'info'|'warning'} type - Toast type
 * @property {number} duration - Duration in milliseconds
 */

/**
 * @typedef {Object} ModalProps
 * @property {boolean} isOpen - Whether modal is open
 * @property {function} onClose - Close handler function
 * @property {boolean} darkMode - Dark mode state
 * @property {function} showToast - Toast notification function
 */

/**
 * @typedef {Object} FilterOptions
 * @property {string} category - Selected category
 * @property {string} location - Location filter
 * @property {string} date - Date filter
 * @property {string} impact - Impact level filter
 * @property {string} distance - Distance filter
 */

export {};

