"use client";

import Link from "next/link";
import { BadgeCheck, Check, Plus, Users } from "lucide-react";
import { Club } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAppState } from "@/context/app-state-context";
import { cn } from "@/lib/utils";

const CATEGORY_VARIANT: Record<
  Club["category"],
  "lime" | "violet" | "coral" | "default"
> = {
  Technical: "violet",
  Cultural: "coral",
  Sports: "lime",
  Social: "lime",
  Other: "default",
};

export function ClubCard({ club }: { club: Club }) {
  const { followedClubIds, joinedClubIds, toggleFollowClub } = useAppState();
  const isFollowed = followedClubIds.includes(club.id);
  const isJoined = joinedClubIds.includes(club.id);

  const displayedFollowers =
    club.followersCount + (isFollowed ? 1 : 0);

  return (
    <div className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-700/70 bg-white dark:bg-[#252B38] shadow-xs transition-all duration-200 hover:-translate-y-1 hover:shadow-lg dark:hover:border-gray-600">
      <div>
        {/* Cover */}
        <Link href={`/clubs/${club.slug}`} className="block relative h-24 overflow-hidden">
          <div
            className={cn(
              "h-full w-full bg-gradient-to-br transition-transform duration-300 group-hover:scale-105",
              club.coverGradient
            )}
          />
          <div className="absolute right-3 top-3">
            <Badge variant={CATEGORY_VARIANT[club.category]}>
              {club.category}
            </Badge>
          </div>
        </Link>

        {/* Logo + Content */}
        <div className="px-5 pb-4">
          <div className="-mt-8 mb-3 flex items-end justify-between">
            <Link
              href={`/clubs/${club.slug}`}
              className="flex h-14 w-14 items-center justify-center rounded-2xl border-4 border-white dark:border-[#252B38] bg-[#111827] text-[#C4F56B] font-heading text-lg font-bold shadow-md"
            >
              {club.logoInitials}
            </Link>

            {isJoined && (
              <Badge variant="lime" className="mb-1">
                Member
              </Badge>
            )}
          </div>

          <Link href={`/clubs/${club.slug}`} className="block group/title">
            <div className="flex items-center gap-1.5">
              <h3 className="font-heading text-base font-bold text-gray-900 dark:text-white group-hover/title:text-[#A78BFA] transition-colors truncate">
                {club.shortName}
              </h3>
              {club.verified && (
                <BadgeCheck className="h-4 w-4 shrink-0 text-[#A78BFA]" />
              )}
            </div>
            <p className="mt-1.5 line-clamp-2 text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
              {club.tagline}
            </p>
          </Link>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {club.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-gray-100 dark:bg-gray-800/80 px-2 py-0.5 text-[11px] font-medium text-gray-600 dark:text-gray-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-gray-100 dark:border-gray-700/60 px-5 py-3.5">
        <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400 font-medium">
          <Users className="h-3.5 w-3.5" />
          <span>{displayedFollowers.toLocaleString()} followers</span>
        </div>

        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant={isFollowed ? "outline" : "default"}
            onClick={() => toggleFollowClub(club.id)}
          >
            {isFollowed ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#A78BFA]" />
                Following
              </>
            ) : (
              <>
                <Plus className="h-3.5 w-3.5" />
                Follow
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
