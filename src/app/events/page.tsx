"use client";

import React, { useMemo, useState } from "react";
import { Calendar, Search } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { EventCard } from "@/components/events/event-card";
import { Button } from "@/components/ui/button";
import { useAppState } from "@/context/app-state-context";
import { MOCK_EVENTS } from "@/data/mock-events";
import { ClubCategory } from "@/types";
import { cn } from "@/lib/utils";

const CATEGORIES: Array<"All" | ClubCategory> = [
  "All",
  "Technical",
  "Cultural",
  "Sports",
  "Social",
  "Other",
];

export default function EventsPage() {
  const { registeredEventIds } = useAppState();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"All" | ClubCategory>(
    "All"
  );
  const [onlyRegistered, setOnlyRegistered] = useState(false);

  const filteredEvents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MOCK_EVENTS.filter((evt) => {
      const matchesCategory =
        selectedCategory === "All" || evt.category === selectedCategory;
      const matchesRegistered =
        !onlyRegistered || registeredEventIds.includes(evt.id);
      const matchesSearch =
        !q ||
        evt.title.toLowerCase().includes(q) ||
        evt.clubName.toLowerCase().includes(q) ||
        evt.venue.toLowerCase().includes(q) ||
        evt.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesRegistered && matchesSearch;
    });
  }, [searchQuery, selectedCategory, onlyRegistered, registeredEventIds]);

  return (
    <AppShell
      title="Campus Events"
      subtitle="Workshops, hackathons, tournaments, and cultural nights across VIT Pune"
    >
      <div className="space-y-6">
        {/* Filter Bar */}
        <div className="rounded-2xl border border-gray-200 dark:border-gray-700/70 bg-white dark:bg-[#252B38] p-4 sm:p-5 space-y-4 shadow-xs">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search events by title, club, or venue..."
                className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-[#111827] py-2.5 pl-10 pr-4 text-sm focus:border-[#A78BFA] focus:outline-none"
              />
            </div>

            <Button
              variant={onlyRegistered ? "secondary" : "outline"}
              onClick={() => setOnlyRegistered((prev) => !prev)}
              className="shrink-0"
            >
              <Calendar className="h-4 w-4" />
              My Registrations ({registeredEventIds.length})
            </Button>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    "shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer",
                    active
                      ? "bg-[#C4F56B] text-[#111827] shadow-xs"
                      : "bg-gray-100 dark:bg-[#1F2937] text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Events Grid */}
        {filteredEvents.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-gray-300 dark:border-gray-700 p-12 text-center space-y-3">
            <p className="font-heading text-lg font-bold">
              No matching events found
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Try clearing your filters or exploring all categories.
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
                setOnlyRegistered(false);
              }}
            >
              Reset Filters
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </div>
    </AppShell>
  );
}
