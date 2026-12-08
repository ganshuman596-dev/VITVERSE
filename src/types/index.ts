export type ClubCategory =
  | "Technical"
  | "Cultural"
  | "Sports"
  | "Social"
  | "Other";

export interface ClubSocials {
  instagram?: string;
  linkedin?: string;
  website?: string;
}

export interface ClubMember {
  id: string;
  name: string;
  role: "President" | "Vice President" | "Core Team" | "Member";
  branch: string;
  year: string;
  avatarInitials: string;
  avatarColor: string;
}

export interface Club {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  category: ClubCategory;
  followersCount: number;
  membersCount: number;
  verified: boolean;
  approvalMode: "manual" | "auto";
  accentColor: "lime" | "violet" | "coral";
  coverGradient: string;
  logoInitials: string;
  foundedYear: number;
  meetingSchedule: string;
  location: string;
  socials: ClubSocials;
  tags: string[];
  members: ClubMember[];
}

export interface ClubPost {
  id: string;
  clubId: string;
  clubName: string;
  clubSlug: string;
  clubInitials: string;
  clubCategory: ClubCategory;
  authorName: string;
  authorRole: string;
  title: string;
  content: string;
  createdAt: string;
  likes: number;
  comments: number;
  visibility: "public" | "members";
  tag: "Announcement" | "Recruitment" | "Event" | "Update";
  bannerGradient?: string;
  bannerLabel?: string;
}

export interface CampusEvent {
  id: string;
  title: string;
  clubId: string;
  clubName: string;
  clubSlug: string;
  category: ClubCategory;
  description: string;
  date: string;
  time: string;
  venue: string;
  registeredCount: number;
  capacity: number;
  isFree: boolean;
  priceLabel: string;
  posterGradient: string;
  tags: string[];
  hasGroup: boolean;
}

export interface NotificationItem {
  id: string;
  title: string;
  description: string;
  timeAgo: string;
  unread: boolean;
  type: "announcement" | "event" | "membership" | "group";
}

export interface StudentProfile {
  id: string;
  name: string;
  email: string;
  branch: string;
  year: string;
  prn: string;
  bio: string;
  avatarInitials: string;
  skills: string[];
  interests: string[];
  initialFollowedClubIds: string[];
  initialJoinedClubIds: string[];
  initialPendingClubIds: string[];
  initialRegisteredEventIds: string[];
}
