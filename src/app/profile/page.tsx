"use client";

import Link from "next/link";
import {
  BadgeCheck,
  BookOpen,
  Clock,
  GraduationCap,
  Mail,
  Sparkles,
  UserCheck,
  Users,
} from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAppState } from "@/context/app-state-context";
import { MOCK_CLUBS } from "@/data/mock-clubs";
import { MOCK_EVENTS } from "@/data/mock-events";
import { MOCK_STUDENT } from "@/data/mock-student";

export default function StudentProfilePage() {
  const {
    followedClubIds,
    joinedClubIds,
    pendingClubIds,
    registeredEventIds,
    toggleFollowClub,
  } = useAppState();

  const followedClubs = MOCK_CLUBS.filter((c) =>
    followedClubIds.includes(c.id)
  );
  const joinedClubs = MOCK_CLUBS.filter((c) => joinedClubIds.includes(c.id));
  const pendingClubs = MOCK_CLUBS.filter((c) => pendingClubIds.includes(c.id));
  const registeredEvents = MOCK_EVENTS.filter((e) =>
    registeredEventIds.includes(e.id)
  );

  return (
    <AppShell
      title="Student Profile"
      subtitle="Your academic details, skills, and campus circles"
    >
      <div className="space-y-6">
        {/* Profile Header Card */}
        <section className="overflow-hidden rounded-3xl border border-gray-200 dark:border-gray-700/70 bg-white dark:bg-[#252B38] shadow-sm">
          <div className="h-32 bg-gradient-to-r from-[#111827] via-[#4C1D95] to-[#C4F56B]" />

          <div className="px-6 pb-6">
            <div className="-mt-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="flex items-end gap-4">
                <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-3xl border-4 border-white dark:border-[#252B38] bg-[#A78BFA] text-white font-heading text-3xl font-bold shadow-lg">
                  {MOCK_STUDENT.avatarInitials}
                </div>
                <div className="pb-1">
                  <div className="flex items-center gap-2">
                    <h2 className="font-heading text-2xl font-bold">
                      {MOCK_STUDENT.name}
                    </h2>
                    <BadgeCheck className="h-5 w-5 text-[#C4F56B] fill-[#111827]" />
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    {MOCK_STUDENT.branch} • {MOCK_STUDENT.year}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <Badge variant="lime">PRN: {MOCK_STUDENT.prn}</Badge>
                <Badge variant="outline" className="gap-1.5">
                  <Mail className="h-3 w-3 text-[#A78BFA]" />
                  {MOCK_STUDENT.email}
                </Badge>
              </div>
            </div>

            <p className="mt-5 text-sm text-gray-600 dark:text-gray-300 max-w-3xl leading-relaxed">
              {MOCK_STUDENT.bio}
            </p>

            {/* Skills & Interests */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-gray-100 dark:border-gray-700/60 pt-5">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2.5 flex items-center gap-1.5">
                  <BookOpen className="h-3.5 w-3.5 text-[#A78BFA]" />
                  Skills
                </h3>
                <div className="flex flex-wrap gap-2">
                  {MOCK_STUDENT.skills.map((skill) => (
                    <Badge key={skill} variant="violet">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2.5 flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-[#FF8FA3]" />
                  Interests
                </h3>
                <div className="flex flex-wrap gap-2">
                  {MOCK_STUDENT.interests.map((interest) => (
                    <Badge key={interest} variant="coral">
                      {interest}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Clubs & Memberships Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Joined Clubs */}
          <section className="rounded-2xl border border-gray-200 dark:border-gray-700/70 bg-white dark:bg-[#252B38] p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <UserCheck className="h-4 w-4 text-[#C4F56B]" />
                <h3 className="font-heading text-lg font-bold">
                  Joined Clubs ({joinedClubs.length})
                </h3>
              </div>
              <Link
                href="/clubs"
                className="text-xs font-semibold text-[#A78BFA] hover:underline"
              >
                Browse clubs
              </Link>
            </div>

            {joinedClubs.length === 0 ? (
              <p className="text-sm text-gray-500 dark:text-gray-400">
                You haven&apos;t joined any clubs as a member yet.
              </p>
            ) : (
              <div className="space-y-3">
                {joinedClubs.map((club) => (
                  <Link
                    key={club.id}
                    href={`/clubs/${club.slug}`}
                    className="flex items-center justify-between gap-3 rounded-xl border border-gray-100 dark:border-gray-700/60 bg-gray-50 dark:bg-[#1F2937]/60 p-3.5 hover:border-[#C4F56B] transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#111827] text-[#C4F56B] font-heading text-xs font-bold">
                        {club.logoInitials}
                      </div>
                      <div className="min-w-0">
                        <p className="font-heading text-sm font-bold truncate">
                          {club.shortName}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {club.category} • Approved Member
                        </p>
                      </div>
                    </div>
                    <Badge variant="lime">Member</Badge>
                  </Link>
                ))}
              </div>
            )}

            {pendingClubs.length > 0 && (
              <div className="pt-3 border-t border-gray-100 dark:border-gray-700/60 space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-[#FF8FA3]" />
                  Pending Membership Requests
                </p>
                {pendingClubs.map((club) => (
                  <Link
                    key={club.id}
                    href={`/clubs/${club.slug}`}
                    className="flex items-center justify-between rounded-xl bg-[#FF8FA3]/10 border border-[#FF8FA3]/30 px-3.5 py-2.5 text-sm"
                  >
                    <span className="font-semibold">{club.shortName}</span>
                    <Badge variant="coral">Pending Approval</Badge>
                  </Link>
                ))}
              </div>
            )}
          </section>

          {/* Followed Clubs */}
          <section className="rounded-2xl border border-gray-200 dark:border-gray-700/70 bg-white dark:bg-[#252B38] p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-[#A78BFA]" />
                <h3 className="font-heading text-lg font-bold">
                  Followed Clubs ({followedClubs.length})
                </h3>
              </div>
              <Link
                href="/clubs"
                className="text-xs font-semibold text-[#A78BFA] hover:underline"
              >
                Find more
              </Link>
            </div>

            {followedClubs.length === 0 ? (
              <p className="text-sm text-gray-500 dark:text-gray-400">
                You aren&apos;t following any clubs yet.
              </p>
            ) : (
              <div className="space-y-3">
                {followedClubs.map((club) => (
                  <div
                    key={club.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-gray-100 dark:border-gray-700/60 bg-gray-50 dark:bg-[#1F2937]/60 p-3.5"
                  >
                    <Link
                      href={`/clubs/${club.slug}`}
                      className="flex items-center gap-3 min-w-0"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#111827] text-[#C4F56B] font-heading text-xs font-bold">
                        {club.logoInitials}
                      </div>
                      <div className="min-w-0">
                        <p className="font-heading text-sm font-bold truncate hover:text-[#A78BFA]">
                          {club.shortName}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {club.category} • {club.followersCount + 1} followers
                        </p>
                      </div>
                    </Link>

                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => toggleFollowClub(club.id)}
                    >
                      Unfollow
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* Registered Events */}
        <section className="rounded-2xl border border-gray-200 dark:border-gray-700/70 bg-white dark:bg-[#252B38] p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <GraduationCap className="h-4 w-4 text-[#C4F56B]" />
              <h3 className="font-heading text-lg font-bold">
                Registered Events ({registeredEvents.length})
              </h3>
            </div>
            <Link
              href="/events"
              className="text-xs font-semibold text-[#A78BFA] hover:underline"
            >
              Explore events
            </Link>
          </div>

          {registeredEvents.length === 0 ? (
            <p className="text-sm text-gray-500 dark:text-gray-400">
              No event registrations yet.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {registeredEvents.map((evt) => (
                <Link
                  key={evt.id}
                  href="/events"
                  className="rounded-xl border border-gray-100 dark:border-gray-700/60 bg-gray-50 dark:bg-[#1F2937]/60 p-4 hover:border-[#A78BFA] transition-colors space-y-1.5"
                >
                  <Badge variant="lime">{evt.date}</Badge>
                  <p className="font-heading text-sm font-bold line-clamp-1 pt-1">
                    {evt.title}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {evt.venue}
                  </p>
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>
    </AppShell>
  );
}
