// User types
export interface User {
  id: string;
  email: string;
  username: string;
  displayName: string;
  avatarUrl?: string;
  bio?: string;
  isVerified: boolean;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  lastSeenAt: Date;
}

export interface UserProfile extends User {
  followerCount: number;
  followingCount: number;
  videoCount: number;
  totalViews: number;
  isFollowing: boolean;
}

// Video types
export interface Video {
  id: string;
  title: string;
  description?: string;
  thumbnailUrl?: string;
  videoUrl: string;
  duration: number; // in seconds
  fileSize: number; // in bytes
  mimeType: string;
  status: VideoStatus;
  creatorId: string;
  creator: User;
  viewCount: number;
  likeCount: number;
  commentCount: number;
  shareCount: number;
  isPublic: boolean;
  isMonetized: boolean;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
  processedAt?: Date;
}

export enum VideoStatus {
  UPLOADING = 'uploading',
  PROCESSING = 'processing',
  READY = 'ready',
  FAILED = 'failed',
  DELETED = 'deleted',
}

// Interaction types
export interface VideoInteraction {
  id: string;
  userId: string;
  videoId: string;
  type: InteractionType;
  createdAt: Date;
  updatedAt: Date;
}

export enum InteractionType {
  LIKE = 'like',
  DISLIKE = 'dislike',
  WATCH = 'watch',
  SHARE = 'share',
  REPORT = 'report',
}

export interface Comment {
  id: string;
  content: string;
  userId: string;
  videoId: string;
  parentId?: string; // for replies
  user: User;
  likeCount: number;
  isEdited: boolean;
  createdAt: Date;
  updatedAt: Date;
  replies?: Comment[];
}

// Follow system
export interface Follow {
  id: string;
  followerId: string;
  followingId: string;
  createdAt: Date;
}

// Notification types
export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  data?: Record<string, any>;
  isRead: boolean;
  createdAt: Date;
}

export enum NotificationType {
  LIKE = 'like',
  COMMENT = 'comment',
  FOLLOW = 'follow',
  VIDEO_UPLOADED = 'video_uploaded',
  VIDEO_PROCESSED = 'video_processed',
  MENTION = 'mention',
  SYSTEM = 'system',
}

// Moderation types
export interface ModerationFlag {
  id: string;
  targetType: TargetType;
  targetId: string;
  reporterId: string;
  reason: ModerationReason;
  description?: string;
  status: ModerationStatus;
  reviewedBy?: string;
  reviewedAt?: Date;
  createdAt: Date;
}

export enum TargetType {
  VIDEO = 'video',
  COMMENT = 'comment',
  USER = 'user',
}

export enum ModerationReason {
  SPAM = 'spam',
  HATE_SPEECH = 'hate_speech',
  COPYRIGHT = 'copyright',
  INAPPROPRIATE = 'inappropriate',
  MISINFORMATION = 'misinformation',
  OTHER = 'other',
}

export enum ModerationStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected',
  ACTION_TAKEN = 'action_taken',
}

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

// Authentication types
export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  username: string;
  password: string;
  displayName: string;
}

// Video upload types
export interface VideoUpload {
  file: File;
  title: string;
  description?: string;
  tags?: string[];
  isPublic?: boolean;
}

export interface VideoProcessingJob {
  id: string;
  videoId: string;
  status: VideoStatus;
  progress: number;
  error?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Search and filtering
export interface VideoFilter {
  tags?: string[];
  creatorId?: string;
  isPublic?: boolean;
  sortBy?: VideoSortBy;
  dateRange?: DateRange;
}

export enum VideoSortBy {
  NEWEST = 'newest',
  OLDEST = 'oldest',
  MOST_VIEWED = 'most_viewed',
  MOST_LIKED = 'most_liked',
  TRENDING = 'trending',
}

export interface DateRange {
  start: Date;
  end: Date;
}

// Platform configuration
export interface PlatformConfig {
  maxVideoSize: number; // bytes
  allowedVideoFormats: string[];
  maxVideoDuration: number; // seconds
  uploadChunkSize: number; // bytes
  videoQualityOptions: VideoQuality[];
}

export interface VideoQuality {
  label: string;
  height: number;
  bitrate: number;
}

// Analytics
export interface VideoAnalytics {
  videoId: string;
  views: number;
  uniqueViews: number;
  watchTime: number; // total seconds watched
  likes: number;
  dislikes: number;
  comments: number;
  shares: number;
  avgWatchTime: number; // percentage watched
  retentionData: RetentionPoint[];
  geographyData: Record<string, number>;
  deviceData: Record<string, number>;
}

export interface RetentionPoint {
  timestamp: number; // seconds into video
  retention: number; // percentage of viewers still watching
}
