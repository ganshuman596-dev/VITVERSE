"use client";

import Link from "next/link";
import { Calendar, CheckCircle2, MapPin, MessageSquare, Users } from "lucide-react";
import { CampusEvent } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAppState } from "@/context/app-state-context";
import { cn } from "@/lib/utils";

export function EventCard({ event }: { event: CampusEvent }) {
  const { registeredEventIds, toggleRegisterEvent } = useAppState();
  const isRegistered = registeredEventIds.includes(event.id);
  const currentCount = event.registeredCount + (isRegistered ? 1 : 0);
  const fillPercent = Math.min(100, Math.round((currentCount / event.capacity) * 100));

  return (
    <div className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-700/70 bg-white dark:bg-[#252B38] shadow-xs transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
      <div>
        {/* Poster Header */}
        <div
          className={cn(
            "relative h-36 bg-gradient-to-br p-4 flex flex-col justify-between text-white",
            event.posterGradient
          )}
        >
          <div className="flex items-center justify-between gap-2">
            <Badge className="bg-black/40 text-white backdrop-blur-xs border-0">
              {event.category}
            </Badge>
            <Badge className="bg-[#C4F56B] text-[#111827] border-0 font-bold">
              {event.priceLabel}
            </Badge>
          </div>

          <div>
            <Link
              href={`/clubs/${event.clubSlug}`}
              className="text-xs font-semibold text-white/85 hover:text-[#C4F56B] transition-colors"
            >
              by {event.clubName}
            </Link>
            <h3 className="font-heading text-lg font-bold leading-snug line-clamp-2 mt-0.5">
              {event.title}
            </h3>
          </div>
        </div>

        {/* Details */}
        <div className="p-5 space-y-3.5">
          <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-2 leading-relaxed">
            {event.description}
          </p>

          <div className="space-y-2 text-xs text-gray-600 dark:text-gray-300">
            <div className="flex items-center gap-2">
              <Calendar className="h-3.5 w-3.5 text-[#A78BFA] shrink-0" />
              <span className="font-medium">
                {event.date} • {event.time}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-[#FF8FA3] shrink-0" />
              <span className="truncate">{event.venue}</span>
            </div>
          </div>

          {/* Capacity bar */}
          <div className="space-y-1.5 pt-1">
            <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
              <span className="inline-flex items-center gap-1">
                <Users className="h-3.5 w-3.5" />
                {currentCount} / {event.capacity} registered
              </span>
              {event.hasGroup && (
                <span className="inline-flex items-center gap-1 text-[#A78BFA] font-medium">
                  <MessageSquare className="h-3 w-3" />
                  Event Group
                </span>
              )}
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#A78BFA] to-[#C4F56B] transition-all duration-300"
                style={{ width: `${fillPercent}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-100 dark:border-gray-700/60 px-5 py-3.5 flex items-center justify-between gap-2">
        <div className="flex gap-1.5 flex-wrap">
          {event.tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-gray-100 dark:bg-gray-800 px-2 py-0.5 text-[11px] font-medium text-gray-600 dark:text-gray-300"
            >
              {tag}
            </span>
          ))}
        </div>

        <Button
          size="sm"
          variant={isRegistered ? "outline" : "default"}
          onClick={() => toggleRegisterEvent(event.id)}
          className="shrink-0"
        >
          {isRegistered ? (
            <>
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
              Registered
            </>
          ) : (
            "Register Now"
          )}
        </Button>
      </div>
    </div>
  );
}
