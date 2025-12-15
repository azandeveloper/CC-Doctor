// Platform configuration constants
export const PLATFORM_CONFIG = {
  maxVideoSize: 500 * 1024 * 1024, // 500MB
  allowedVideoFormats: [
    'video/mp4',
    'video/webm',
    'video/quicktime', // .mov
    'video/x-msvideo', // .avi
  ],
  maxVideoDuration: 600, // 10 minutes in seconds
  uploadChunkSize: 5 * 1024 * 1024, // 5MB chunks
  thumbnailSize: 1280 * 720, // 720p
  videoQualities: [
    { label: '720p', height: 720, bitrate: 2500000 }, // 2.5 Mbps
    { label: '480p', height: 480, bitrate: 1000000 }, // 1 Mbps
    { label: '360p', height: 360, bitrate: 600000 },  // 600 Kbps
  ],
  // Storage buckets
  buckets: {
    videos: 'buzzly-videos',
    thumbnails: 'buzzly-thumbnails',
    avatars: 'buzzly-avatars',
  },
  // Rate limiting
  rateLimits: {
    videoUploads: {
      windowMs: 15 * 60 * 1000, // 15 minutes
      max: 10, // 10 uploads per window
    },
    apiCalls: {
      windowMs: 15 * 60 * 1000, // 15 minutes
      max: 1000, // 1000 calls per window
    },
  },
  // Pagination defaults
  pagination: {
    defaultLimit: 20,
    maxLimit: 100,
  },
  // Cache TTL (time to live) in seconds
  cacheTTL: {
    short: 300,    // 5 minutes
    medium: 1800,  // 30 minutes
    long: 3600,    // 1 hour
    veryLong: 86400, // 1 day
  },
} as const;

// Supported video formats for processing
export const VIDEO_FORMATS = {
  MP4: 'mp4',
  WEBM: 'webm',
  AVI: 'avi',
  MOV: 'mov',
} as const;

// User roles and permissions
export const USER_ROLES = {
  USER: 'user',
  MODERATOR: 'moderator',
  ADMIN: 'admin',
} as const;

// Video processing statuses
export const PROCESSING_STATUS = {
  PENDING: 'pending',
  PROCESSING: 'processing',
  COMPLETED: 'completed',
  FAILED: 'failed',
  CANCELLED: 'cancelled',
} as const;

// Error codes
export const ERROR_CODES = {
  // Authentication errors (1000-1099)
  INVALID_CREDENTIALS: 1000,
  TOKEN_EXPIRED: 1001,
  INVALID_TOKEN: 1002,
  ACCESS_DENIED: 1003,
  
  // Video errors (2000-2099)
  VIDEO_TOO_LARGE: 2000,
  INVALID_VIDEO_FORMAT: 2001,
  VIDEO_PROCESSING_FAILED: 2002,
  VIDEO_NOT_FOUND: 2003,
  VIDEO_UPLOAD_FAILED: 2004,
  
  // User errors (3000-3099)
  USER_NOT_FOUND: 3000,
  USER_ALREADY_EXISTS: 3001,
  INVALID_EMAIL: 3002,
  INVALID_USERNAME: 3003,
  
  // System errors (5000-5099)
  DATABASE_ERROR: 5000,
  STORAGE_ERROR: 5001,
  QUEUE_ERROR: 5002,
  EXTERNAL_SERVICE_ERROR: 5003,
} as const;

// Success messages
export const SUCCESS_MESSAGES = {
  USER_REGISTERED: 'User registered successfully',
  USER_LOGGED_IN: 'User logged in successfully',
  VIDEO_UPLOADED: 'Video uploaded successfully',
  VIDEO_PROCESSED: 'Video processed successfully',
  VIDEO_DELETED: 'Video deleted successfully',
  PROFILE_UPDATED: 'Profile updated successfully',
  FOLLOW_SUCCESS: 'Followed user successfully',
  UNFOLLOW_SUCCESS: 'Unfollowed user successfully',
  LIKE_SUCCESS: 'Video liked successfully',
  UNLIKE_SUCCESS: 'Video unliked successfully',
  COMMENT_ADDED: 'Comment added successfully',
  COMMENT_DELETED: 'Comment deleted successfully',
} as const;

// Validation constants
export const VALIDATION = {
  USERNAME: {
    minLength: 3,
    maxLength: 30,
    pattern: /^[a-zA-Z0-9_]+$/,
  },
  PASSWORD: {
    minLength: 8,
    maxLength: 128,
  },
  DISPLAY_NAME: {
    minLength: 1,
    maxLength: 50,
  },
  BIO: {
    maxLength: 500,
  },
  VIDEO_TITLE: {
    minLength: 1,
    maxLength: 100,
  },
  VIDEO_DESCRIPTION: {
    maxLength: 5000,
  },
  TAG: {
    maxLength: 30,
    pattern: /^[a-zA-Z0-9_]+$/,
  },
  COMMENT: {
    maxLength: 1000,
  },
} as const;

// Notification templates
export const NOTIFICATION_TEMPLATES = {
  LIKE: (username: string) => `${username} liked your video`,
  COMMENT: (username: string) => `${username} commented on your video`,
  FOLLOW: (username: string) => `${username} started following you`,
  VIDEO_UPLOADED: 'Your video has been uploaded and is being processed',
  VIDEO_PROCESSED: 'Your video has been processed and is now live',
  MENTION: (username: string) => `${username} mentioned you in a comment`,
} as const;

// File size helpers
export const FILE_SIZES = {
  BYTE: 1,
  KB: 1024,
  MB: 1024 * 1024,
  GB: 1024 * 1024 * 1024,
} as const;

// Date formats
export const DATE_FORMATS = {
  ISO: 'YYYY-MM-DD',
  DISPLAY: 'MMM DD, YYYY',
  DATETIME: 'MMM DD, YYYY HH:mm',
  TIME: 'HH:mm',
  RELATIVE: 'relative',
} as const;

// Colors and themes (for UI consistency)
export const THEME_COLORS = {
  primary: '#3b82f6',     // blue-500
  secondary: '#64748b',   // slate-500
  success: '#10b981',     // emerald-500
  warning: '#f59e0b',     // amber-500
  error: '#ef4444',       // red-500
  info: '#06b6d4',        // cyan-500
} as const;

// URL patterns and regex
export const REGEX_PATTERNS = {
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  USERNAME: /^[a-zA-Z0-9_]{3,30}$/,
  TAG: /^[a-zA-Z0-9_]{1,30}$/,
  URL: /^https?:\/\/[^\s$.?#].[^\s]*$/,
  EMOJI: /[\p{Emoji}\p{Emoji_Presentation}\p{Extended_Pictographic}]/u,
} as const;

// Socket.IO event names
export const SOCKET_EVENTS = {
  // Connection events
  CONNECT: 'connect',
  DISCONNECT: 'disconnect',
  
  // Video events
  VIDEO_UPLOAD_PROGRESS: 'video_upload_progress',
  VIDEO_PROCESSING_PROGRESS: 'video_processing_progress',
  VIDEO_READY: 'video_ready',
  VIDEO_FAILED: 'video_failed',
  
  // Real-time interactions
  NEW_LIKE: 'new_like',
  NEW_COMMENT: 'new_comment',
  NEW_FOLLOWER: 'new_follower',
  
  // Notification events
  NEW_NOTIFICATION: 'new_notification',
  MARK_NOTIFICATION_READ: 'mark_notification_read',
} as const;

// Storage configuration
export const STORAGE = {
  CDN_URL: process.env.CDN_URL || '',
  BUCKET_BASE_URL: process.env.BUCKET_BASE_URL || '',
  THUMBNAIL_BASE_URL: process.env.THUMBNAIL_BASE_URL || '',
} as const;
