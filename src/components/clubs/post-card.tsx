"use client";

import Link from "next/link";
import { Heart, Lock, MessageCircle } from "lucide-react";
import { ClubPost } from "@/types";
import { Badge } from "@/components/ui/badge";
import { useAppState } from "@/context/app-state-context";
import { cn } from "@/lib/utils";

export function PostCard({ post }: { post: ClubPost }) {
  const { likedPostIds, toggleLikePost, joinedClubIds } = useAppState();
  const isLiked = likedPostIds.includes(post.id);
  const isMember = joinedClubIds.includes(post.clubId);
  const isLocked = post.visibility === "members" && !isMember;

  return (
    <article className="rounded-2xl border border-gray-200 dark:border-gray-700/70 bg-white dark:bg-[#252B38] p-5 shadow-xs transition-colors">
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <Link
            href={`/clubs/${post.clubSlug}`}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#111827] text-[#C4F56B] font-heading text-sm font-bold"
          >
            {post.clubInitials}
          </Link>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <Link
                href={`/clubs/${post.clubSlug}`}
                className="font-heading text-sm font-bold hover:text-[#A78BFA] transition-colors truncate"
              >
                {post.clubName}
              </Link>
              <span className="text-xs text-gray-400">•</span>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                {post.createdAt}
              </span>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
              {post.authorName} • {post.authorRole}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {post.visibility === "members" && (
            <Badge variant="violet">
              <Lock className="h-3 w-3" />
              Members Only
            </Badge>
          )}
          <Badge
            variant={
              post.tag === "Recruitment"
                ? "coral"
                : post.tag === "Event"
                ? "lime"
                : "default"
            }
          >
            {post.tag}
          </Badge>
        </div>
      </div>

      {/* Body */}
      <div className="mt-4 space-y-2.5">
        <h3 className="font-heading text-base font-bold text-gray-900 dark:text-white">
          {post.title}
        </h3>

        {isLocked ? (
          <div className="rounded-xl border border-dashed border-[#A78BFA]/50 bg-[#A78BFA]/10 p-4 text-sm text-gray-700 dark:text-gray-300 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Lock className="h-4 w-4 text-[#A78BFA] shrink-0" />
              <span>
                This update is restricted to approved{" "}
                <strong>{post.clubName}</strong> members.
              </span>
            </div>
            <Link
              href={`/clubs/${post.clubSlug}`}
              className="text-xs font-semibold text-[#A78BFA] hover:underline shrink-0"
            >
              Request Join →
            </Link>
          </div>
        ) : (
          <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
            {post.content}
          </p>
        )}

        {!isLocked && post.bannerGradient && (
          <div
            className={cn(
              "mt-3 flex h-36 items-end rounded-xl bg-gradient-to-r p-4 text-white shadow-inner",
              post.bannerGradient
            )}
          >
            <span className="rounded-lg bg-black/40 backdrop-blur-xs px-3 py-1 font-heading text-xs font-bold tracking-wider uppercase">
              {post.bannerLabel}
            </span>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="mt-4 flex items-center gap-5 border-t border-gray-100 dark:border-gray-700/60 pt-3 text-xs font-medium text-gray-500 dark:text-gray-400">
        <button
          onClick={() => toggleLikePost(post.id)}
          className={cn(
            "inline-flex items-center gap-1.5 transition-colors cursor-pointer",
            isLiked
              ? "text-[#FF8FA3] font-semibold"
              : "hover:text-[#FF8FA3]"
          )}
        >
          <Heart className={cn("h-4 w-4", isLiked && "fill-current")} />
          <span>{post.likes + (isLiked ? 1 : 0)}</span>
        </button>

        <span className="inline-flex items-center gap-1.5">
          <MessageCircle className="h-4 w-4" />
          <span>{post.comments} comments</span>
        </span>
      </div>
    </article>
  );
}
