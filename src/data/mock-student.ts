import { NotificationItem, StudentProfile } from "@/types";

export const MOCK_STUDENT: StudentProfile = {
  id: "stu-aarav",
  name: "Aarav Kulkarni",
  email: "aarav.kulkarni24@vit.edu",
  branch: "Computer Engineering",
  year: "Third Year (TY)",
  prn: "12410892",
  bio: "Building full-stack web apps, exploring AI agents, and playing 5v5 football after lectures. Always down for hackathons and campus design sprints.",
  avatarInitials: "AK",
  skills: [
    "TypeScript",
    "Next.js",
    "Python",
    "UI/UX Design",
    "PostgreSQL",
    "Tailwind CSS",
  ],
  interests: [
    "Hackathons",
    "AI & ML",
    "Startups",
    "Football",
    "Photography",
    "Open Source",
  ],
  initialFollowedClubIds: ["club-gdsc", "club-ecell", "club-sports"],
  initialJoinedClubIds: ["club-gdsc"],
  initialPendingClubIds: ["club-veloce"],
  initialRegisteredEventIds: ["evt-hackvit"],
};

export const MOCK_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "notif-1",
    title: "HackVIT 2026 tracks are live",
    description: "GDG VIT Pune published problem statements and team rules.",
    timeAgo: "2h ago",
    unread: true,
    type: "event",
  },
  {
    id: "notif-2",
    title: "Membership request under review",
    description: "Team Veloce Racing received your embedded subsystem request.",
    timeAgo: "6h ago",
    unread: true,
    type: "membership",
  },
  {
    id: "notif-3",
    title: "New members-only update",
    description: "Ananya Joshi shared Cloud Study Jam voucher instructions.",
    timeAgo: "1d ago",
    unread: false,
    type: "announcement",
  },
  {
    id: "notif-4",
    title: "Event group created",
    description: "You were added to the HackVIT 2026 Participants group.",
    timeAgo: "2d ago",
    unread: false,
    type: "group",
  },
];
