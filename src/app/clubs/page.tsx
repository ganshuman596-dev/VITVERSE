"use client";

import React, { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { ClubCard } from "@/components/clubs/club-card";
import { Button } from "@/components/ui/button";
import { MOCK_CLUBS } from "@/data/mock-clubs";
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

export default function ExploreClubsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"All" | ClubCategory>(
    "All"
  );

  const filteredClubs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MOCK_CLUBS.filter((club) => {
      const matchesCategory =
        selectedCategory === "All" || club.category === selectedCategory;
      const matchesSearch =
        !q ||
        club.name.toLowerCase().includes(q) ||
        club.shortName.toLowerCase().includes(q) ||
        club.tagline.toLowerCase().includes(q) ||
        club.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <AppShell
      title="Explore Clubs"
      subtitle="Discover VIT Pune student clubs across technical, cultural, sports, and social domains"
    >
      <div className="space-y-6">
        {/* Search & Filters */}
        <div className="rounded-2xl border border-gray-200 dark:border-gray-700/70 bg-white dark:bg-[#252B38] p-4 sm:p-5 space-y-4 shadow-xs">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search clubs by name, interest, or domain (e.g. Robotics, Dance, AI)..."
                className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-[#111827] py-2.5 pl-10 pr-4 text-sm focus:border-[#A78BFA] focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-2 text-xs font-medium text-gray-500 dark:text-gray-400 shrink-0 px-1">
              <SlidersHorizontal className="h-4 w-4 text-[#A78BFA]" />
              <span>{filteredClubs.length} clubs found</span>
            </div>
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

        {/* Grid */}
        {filteredClubs.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-gray-300 dark:border-gray-700 p-12 text-center space-y-3">
            <p className="font-heading text-lg font-bold">
              No clubs matched &ldquo;{searchQuery}&rdquo;
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Try a different keyword or reset the category filter.
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
              }}
            >
              Reset Filters
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredClubs.map((club) => (
              <ClubCard key={club.id} club={club} />
            ))}
          </div>
        )}
      </div>
    </AppShell>
  );
}
