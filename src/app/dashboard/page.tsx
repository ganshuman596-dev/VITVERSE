"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bell,
  Calendar,
  CheckCheck,
  Clock,
  Sparkles,
  Users,
} from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { PostCard } from "@/components/clubs/post-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAppState } from "@/context/app-state-context";
import { MOCK_CLUBS } from "@/data/mock-clubs";
import { MOCK_EVENTS } from "@/data/mock-events";
import { MOCK_POSTS } from "@/data/mock-posts";
import { MOCK_STUDENT } from "@/data/mock-student";
import { cn } from "@/lib/utils";

export default function DashboardPage() {
  const {
    followedClubIds,
    joinedClubIds,
    pendingClubIds,
    registeredEventIds,
    notifications,
    toggleFollowClub,
    markAllNotificationsRead,
  } = useAppState();

  const [feedMode, setFeedMode] = useState<"following" | "all">("following");

  const followedClubs = MOCK_CLUBS.filter((c) =>
    followedClubIds.includes(c.id)
  );
  const recommendedClubs = MOCK_CLUBS.filter(
    (c) => !followedClubIds.includes(c.id)
  ).slice(0, 3);

  const feedPosts =
    feedMode === "following"
      ? MOCK_POSTS.filter((p) => followedClubIds.includes(p.clubId))
      : MOCK_POSTS;

  const upcomingEvents = MOCK_EVENTS.slice(0, 3);
  const unreadCount = notifications.filter((n) => n.unread).length;

  return (
    <AppShell
      title="Student Dashboard"
      subtitle={`Welcome back, ${MOCK_STUDENT.name} • ${MOCK_STUDENT.branch}`}
    >
      <div className="space-y-6">
        {/* Welcome Hero */}
        <section className="relative overflow-hidden rounded-3xl border border-gray-200 dark:border-gray-700/70 bg-gradient-to-br from-[#111827] via-[#1F2937] to-[#2E1065] p-6 sm:p-8 text-white shadow-md">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <Badge className="bg-[#C4F56B] text-[#111827] border-0">
                <Sparkles className="h-3 w-3" />
                {MOCK_STUDENT.year}
              </Badge>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold">
                Hey {MOCK_STUDENT.name.split(" ")[0]}, here&apos;s your VIT pulse
              </h2>
              <p className="text-sm text-gray-300">
                Stay updated with your followed clubs, pending membership
                requests, and upcoming campus events.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="rounded-2xl bg-white/10 backdrop-blur-xs p-3.5">
                <p className="font-heading text-2xl font-bold text-[#C4F56B]">
                  {followedClubIds.length}
                </p>
                <p className="text-xs text-gray-300">Following</p>
              </div>
              <div className="rounded-2xl bg-white/10 backdrop-blur-xs p-3.5">
                <p className="font-heading text-2xl font-bold text-[#A78BFA]">
                  {joinedClubIds.length}
                </p>
                <p className="text-xs text-gray-300">Joined Clubs</p>
              </div>
              <div className="rounded-2xl bg-white/10 backdrop-blur-xs p-3.5">
                <p className="font-heading text-2xl font-bold text-[#FF8FA3]">
                  {pendingClubIds.length}
                </p>
                <p className="text-xs text-gray-300">Pending Req.</p>
              </div>
              <div className="rounded-2xl bg-white/10 backdrop-blur-xs p-3.5">
                <p className="font-heading text-2xl font-bold text-white">
                  {registeredEventIds.length}
                </p>
                <p className="text-xs text-gray-300">My Events</p>
              </div>
            </div>
          </div>
        </section>

        {/* Main 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left / Center: Personalized Feed & Followed Clubs */}
          <div className="lg:col-span-2 space-y-6">
            {/* Followed Clubs Strip */}
            <section className="rounded-2xl border border-gray-200 dark:border-gray-700/70 bg-white dark:bg-[#252B38] p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-heading text-base font-bold">
                  Followed Clubs
                </h3>
                <Link
                  href="/clubs"
                  className="text-xs font-semibold text-[#A78BFA] hover:underline inline-flex items-center gap-1"
                >
                  Explore more <ArrowRight className="h-3 w-3" />
                </Link>
              </div>

              {followedClubs.length === 0 ? (
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  You aren&apos;t following any clubs yet.{" "}
                  <Link href="/clubs" className="text-[#A78BFA] underline">
                    Discover clubs
                  </Link>{" "}
                  to personalize your feed.
                </p>
              ) : (
                <div className="flex gap-3 overflow-x-auto pb-1">
                  {followedClubs.map((club) => (
                    <Link
                      key={club.id}
                      href={`/clubs/${club.slug}`}
                      className="flex items-center gap-2.5 shrink-0 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-[#1F2937]/70 px-3.5 py-2.5 hover:border-[#A78BFA] transition-colors"
                    >
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#111827] text-[#C4F56B] font-heading text-xs font-bold">
                        {club.logoInitials}
                      </div>
                      <div>
                        <p className="text-xs font-bold leading-tight">
                          {club.shortName}
                        </p>
                        <p className="text-[11px] text-gray-500 dark:text-gray-400">
                          {club.category}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </section>

            {/* Personalized Feed */}
            <section className="space-y-4">
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <h3 className="font-heading text-lg font-bold">
                  Campus &amp; Club Feed
                </h3>
                <div className="inline-flex rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#252B38] p-1">
                  <button
                    onClick={() => setFeedMode("following")}
                    className={cn(
                      "rounded-lg px-3 py-1 text-xs font-semibold transition-colors cursor-pointer",
                      feedMode === "following"
                        ? "bg-[#C4F56B] text-[#111827]"
                        : "text-gray-600 dark:text-gray-300"
                    )}
                  >
                    Following ({followedClubIds.length})
                  </button>
                  <button
                    onClick={() => setFeedMode("all")}
                    className={cn(
                      "rounded-lg px-3 py-1 text-xs font-semibold transition-colors cursor-pointer",
                      feedMode === "all"
                        ? "bg-[#C4F56B] text-[#111827]"
                        : "text-gray-600 dark:text-gray-300"
                    )}
                  >
                    All Campus
                  </button>
                </div>
              </div>

              {feedPosts.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-gray-300 dark:border-gray-700 p-8 text-center space-y-2">
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    No posts from your followed clubs yet. Switch to &ldquo;All
                    Campus&rdquo; or follow more clubs!
                  </p>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setFeedMode("all")}
                  >
                    Show All Campus Posts
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {feedPosts.map((post) => (
                    <PostCard key={post.id} post={post} />
                  ))}
                </div>
              )}
            </section>
          </div>

          {/* Right Sidebar: Notifications, Upcoming Events, Recommended */}
          <div className="space-y-6">
            {/* Notifications */}
            <section
              id="notifications"
              className="rounded-2xl border border-gray-200 dark:border-gray-700/70 bg-white dark:bg-[#252B38] p-5 space-y-4"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Bell className="h-4 w-4 text-[#FF8FA3]" />
                  <h3 className="font-heading text-base font-bold">
                    Notifications
                  </h3>
                  {unreadCount > 0 && (
                    <Badge variant="coral">{unreadCount} new</Badge>
                  )}
                </div>
                {unreadCount > 0 && (
                  <button
                    onClick={markAllNotificationsRead}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#A78BFA] hover:underline cursor-pointer"
                  >
                    <CheckCheck className="h-3.5 w-3.5" />
                    Mark read
                  </button>
                )}
              </div>

              <div className="space-y-2.5">
                {notifications.map((notif) => (
                  <div
                    key={notif.id}
                    className={cn(
                      "rounded-xl p-3 text-xs transition-colors",
                      notif.unread
                        ? "bg-[#A78BFA]/10 border border-[#A78BFA]/30"
                        : "bg-gray-50 dark:bg-[#1F2937]/60"
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-semibold text-gray-900 dark:text-white">
                        {notif.title}
                      </p>
                      <span className="text-[10px] text-gray-400 shrink-0">
                        {notif.timeAgo}
                      </span>
                    </div>
                    <p className="mt-1 text-gray-600 dark:text-gray-300">
                      {notif.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Upcoming Events */}
            <section className="rounded-2xl border border-gray-200 dark:border-gray-700/70 bg-white dark:bg-[#252B38] p-5 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-[#C4F56B]" />
                  <h3 className="font-heading text-base font-bold">
                    Upcoming Events
                  </h3>
                </div>
                <Link
                  href="/events"
                  className="text-xs font-semibold text-[#A78BFA] hover:underline"
                >
                  See all
                </Link>
              </div>

              <div className="space-y-3">
                {upcomingEvents.map((evt) => (
                  <Link
                    key={evt.id}
                    href="/events"
                    className="block rounded-xl border border-gray-100 dark:border-gray-700/60 bg-gray-50 dark:bg-[#1F2937]/60 p-3 hover:border-[#C4F56B] transition-colors"
                  >
                    <p className="font-heading text-sm font-bold line-clamp-1">
                      {evt.title}
                    </p>
                    <div className="mt-1.5 flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {evt.date}
                      </span>
                      <span className="font-medium text-[#A78BFA]">
                        {evt.clubName}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>

            {/* Recommended Clubs */}
            <section className="rounded-2xl border border-gray-200 dark:border-gray-700/70 bg-white dark:bg-[#252B38] p-5 space-y-4">
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-[#A78BFA]" />
                <h3 className="font-heading text-base font-bold">
                  Recommended Clubs
                </h3>
              </div>

              <div className="space-y-3">
                {recommendedClubs.map((club) => (
                  <div
                    key={club.id}
                    className="flex items-center justify-between gap-3 rounded-xl bg-gray-50 dark:bg-[#1F2937]/60 p-3"
                  >
                    <Link
                      href={`/clubs/${club.slug}`}
                      className="flex items-center gap-2.5 min-w-0"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#111827] text-[#C4F56B] font-heading text-xs font-bold">
                        {club.logoInitials}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold hover:text-[#A78BFA]">
                          {club.shortName}
                        </p>
                        <p className="text-[11px] text-gray-500 dark:text-gray-400">
                          {club.category} • {club.followersCount} followers
                        </p>
                      </div>
                    </Link>

                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => toggleFollowClub(club.id)}
                    >
                      Follow
                    </Button>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
