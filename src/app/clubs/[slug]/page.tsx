"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  BadgeCheck,
  Calendar,
  Check,
  Clock,
  Globe,
  ExternalLink,
  MapPin,
  Plus,
  UserCheck,
  UserPlus,
  Users,
} from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { PostCard } from "@/components/clubs/post-card";
import { EventCard } from "@/components/events/event-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAppState } from "@/context/app-state-context";
import { MOCK_CLUBS } from "@/data/mock-clubs";
import { MOCK_EVENTS } from "@/data/mock-events";
import { MOCK_POSTS } from "@/data/mock-posts";
import { cn } from "@/lib/utils";

type ProfileTab = "about" | "posts" | "events" | "members";

export default function ClubProfilePage() {
  const params = useParams<{ slug: string }>();
  const club =
    MOCK_CLUBS.find((c) => c.slug === params.slug) ?? MOCK_CLUBS[0];

  const {
    followedClubIds,
    joinedClubIds,
    pendingClubIds,
    toggleFollowClub,
    toggleJoinClub,
  } = useAppState();

  const [activeTab, setActiveTab] = useState<ProfileTab>("about");

  const isFollowed = followedClubIds.includes(club.id);
  const isJoined = joinedClubIds.includes(club.id);
  const isPending = pendingClubIds.includes(club.id);

  const clubPosts = MOCK_POSTS.filter((p) => p.clubId === club.id);
  const clubEvents = MOCK_EVENTS.filter((e) => e.clubId === club.id);

  return (
    <AppShell title={club.shortName} subtitle={club.name}>
      <div className="space-y-6">
        <Link
          href="/clubs"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 dark:text-gray-400 hover:text-[#A78BFA] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Explore Clubs
        </Link>

        {/* Club Header Card */}
        <div className="overflow-hidden rounded-3xl border border-gray-200 dark:border-gray-700/70 bg-white dark:bg-[#252B38] shadow-sm">
          <div
            className={cn(
              "h-40 sm:h-48 w-full bg-gradient-to-br relative",
              club.coverGradient
            )}
          >
            <div className="absolute right-4 top-4 flex gap-2">
              <Badge className="bg-black/40 text-white backdrop-blur-xs border-0">
                {club.category}
              </Badge>
              <Badge className="bg-black/40 text-white backdrop-blur-xs border-0">
                Est. {club.foundedYear}
              </Badge>
            </div>
          </div>

          <div className="px-6 pb-6">
            <div className="-mt-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="flex items-end gap-4">
                <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-3xl border-4 border-white dark:border-[#252B38] bg-[#111827] text-[#C4F56B] font-heading text-3xl font-bold shadow-lg">
                  {club.logoInitials}
                </div>
                <div className="pb-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="font-heading text-xl sm:text-2xl font-bold">
                      {club.name}
                    </h2>
                    {club.verified && (
                      <BadgeCheck className="h-5 w-5 text-[#A78BFA]" />
                    )}
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mt-0.5">
                    {club.tagline}
                  </p>
                </div>
              </div>

              {/* Follow vs Join Actions */}
              <div className="flex items-center gap-2.5 shrink-0">
                <Button
                  variant={isFollowed ? "outline" : "default"}
                  onClick={() => toggleFollowClub(club.id)}
                >
                  {isFollowed ? (
                    <>
                      <Check className="h-4 w-4 text-[#A78BFA]" />
                      Following
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4" />
                      Follow
                    </>
                  )}
                </Button>

                <Button
                  variant={
                    isJoined
                      ? "outline"
                      : isPending
                      ? "coral"
                      : "secondary"
                  }
                  onClick={() => toggleJoinClub(club.id, club.approvalMode)}
                >
                  {isJoined ? (
                    <>
                      <UserCheck className="h-4 w-4 text-emerald-500" />
                      Member
                    </>
                  ) : isPending ? (
                    <>
                      <Clock className="h-4 w-4" />
                      Request Pending
                    </>
                  ) : (
                    <>
                      <UserPlus className="h-4 w-4" />
                      {club.approvalMode === "auto"
                        ? "Join Club"
                        : "Request to Join"}
                    </>
                  )}
                </Button>
              </div>
            </div>

            {/* Stats & Meta */}
            <div className="mt-5 flex flex-wrap items-center gap-6 border-t border-gray-100 dark:border-gray-700/60 pt-4 text-xs font-medium text-gray-600 dark:text-gray-300">
              <span className="inline-flex items-center gap-1.5">
                <Users className="h-4 w-4 text-[#A78BFA]" />
                <strong>
                  {(club.followersCount + (isFollowed ? 1 : 0)).toLocaleString()}
                </strong>{" "}
                followers
              </span>
              <span className="inline-flex items-center gap-1.5">
                <UserCheck className="h-4 w-4 text-[#C4F56B]" />
                <strong>
                  {club.membersCount + (isJoined ? 1 : 0)}
                </strong>{" "}
                members
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-[#FF8FA3]" />
                {club.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-gray-400" />
                {club.meetingSchedule}
              </span>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 border-b border-gray-200 dark:border-gray-800 pb-3 overflow-x-auto">
          {(
            [
              { id: "about", label: "About" },
              { id: "posts", label: `Posts (${clubPosts.length})` },
              { id: "events", label: `Events (${clubEvents.length})` },
              { id: "members", label: `Members (${club.members.length})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "rounded-xl px-4 py-2 text-sm font-semibold transition-all cursor-pointer shrink-0",
                activeTab === tab.id
                  ? "bg-[#C4F56B] text-[#111827]"
                  : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-[#252B38]"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === "about" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 rounded-2xl border border-gray-200 dark:border-gray-700/70 bg-white dark:bg-[#252B38] p-6 space-y-4">
              <h3 className="font-heading text-lg font-bold">About {club.shortName}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                {club.description}
              </p>

              <div className="pt-2">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2.5">
                  Focus Areas
                </h4>
                <div className="flex flex-wrap gap-2">
                  {club.tags.map((tag) => (
                    <Badge key={tag} variant="outline">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-200 dark:border-gray-700/70 bg-white dark:bg-[#252B38] p-6 space-y-4">
              <h3 className="font-heading text-lg font-bold">Membership &amp; Links</h3>
              <div className="rounded-xl bg-gray-50 dark:bg-[#1F2937]/70 p-3.5 text-xs space-y-1">
                <p className="font-semibold">
                  Approval Mode:{" "}
                  <span className="text-[#A78BFA] uppercase">
                    {club.approvalMode === "auto"
                      ? "Instant Join"
                      : "Admin Approval"}
                  </span>
                </p>
                <p className="text-gray-500 dark:text-gray-400">
                  Follow for public announcements, or request membership to
                  access internal groups and member-only posts.
                </p>
              </div>

              <div className="space-y-2 text-sm">
                {club.socials.instagram && (
                  <a
                    href={club.socials.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2.5 rounded-xl border border-gray-200 dark:border-gray-700 px-3.5 py-2 hover:border-[#FF8FA3] transition-colors"
                  >
                    <ExternalLink className="h-4 w-4 text-[#FF8FA3]" />
                    Instagram
                  </a>
                )}
                {club.socials.linkedin && (
                  <a
                    href={club.socials.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2.5 rounded-xl border border-gray-200 dark:border-gray-700 px-3.5 py-2 hover:border-[#A78BFA] transition-colors"
                  >
                    <ExternalLink className="h-4 w-4 text-[#A78BFA]" />
                    LinkedIn
                  </a>
                )}
                {club.socials.website && (
                  <a
                    href={club.socials.website}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2.5 rounded-xl border border-gray-200 dark:border-gray-700 px-3.5 py-2 hover:border-[#C4F56B] transition-colors"
                  >
                    <Globe className="h-4 w-4 text-[#C4F56B]" />
                    Official Website
                  </a>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === "posts" && (
          <div className="space-y-4">
            {clubPosts.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-gray-300 dark:border-gray-700 p-10 text-center text-sm text-gray-500 dark:text-gray-400">
                No announcements posted by {club.shortName} yet.
              </div>
            ) : (
              clubPosts.map((post) => <PostCard key={post.id} post={post} />)
            )}
          </div>
        )}

        {activeTab === "events" && (
          <div>
            {clubEvents.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-gray-300 dark:border-gray-700 p-10 text-center text-sm text-gray-500 dark:text-gray-400">
                No upcoming events scheduled for {club.shortName} right now.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {clubEvents.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "members" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {club.members.map((member) => (
              <div
                key={member.id}
                className="flex items-center gap-3.5 rounded-2xl border border-gray-200 dark:border-gray-700/70 bg-white dark:bg-[#252B38] p-4"
              >
                <div
                  className={cn(
                    "flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-heading text-sm font-bold",
                    member.avatarColor
                  )}
                >
                  {member.avatarInitials}
                </div>
                <div className="min-w-0">
                  <p className="font-heading text-sm font-bold truncate">
                    {member.name}
                  </p>
                  <p className="text-xs text-[#A78BFA] font-semibold">
                    {member.role}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                    {member.branch} • {member.year}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AppShell>
  );
}
