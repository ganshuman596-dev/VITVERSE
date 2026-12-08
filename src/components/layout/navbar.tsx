"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, Sparkles, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/layout/theme-toggle";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-gray-200/80 dark:border-gray-800/80 bg-[#F9FAFB]/85 dark:bg-[#111827]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#C4F56B] text-[#111827] font-heading font-bold text-lg shadow-sm transition-transform group-hover:scale-105">
            V
          </div>
          <div className="flex flex-col">
            <span className="font-heading text-lg font-bold tracking-tight leading-none">
              VITVERSE
            </span>
            <span className="text-[10px] font-medium text-gray-500 dark:text-gray-400 tracking-wider uppercase">
              VIT Pune
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-gray-600 dark:text-gray-300">
          <Link
            href="/clubs"
            className="hover:text-[#111827] dark:hover:text-white transition-colors"
          >
            Explore Clubs
          </Link>
          <Link
            href="/events"
            className="hover:text-[#111827] dark:hover:text-white transition-colors"
          >
            Events
          </Link>
          <Link
            href="/dashboard"
            className="hover:text-[#111827] dark:hover:text-white transition-colors"
          >
            Student Dashboard
          </Link>
          <Link
            href="/profile"
            className="hover:text-[#111827] dark:hover:text-white transition-colors"
          >
            Profile
          </Link>
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <ThemeToggle />
          <Link href="/login">
            <Button variant="outline" size="sm">
              Sign In
            </Button>
          </Link>
          <Link href="/dashboard">
            <Button size="sm">
              <Sparkles className="h-3.5 w-3.5" />
              Open App
            </Button>
          </Link>
        </div>

        <div className="flex md:hidden items-center gap-2">
          <ThemeToggle />
          <Button
            variant="outline"
            size="icon"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </Button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-[#111827] px-4 py-4 space-y-3">
          <div className="flex flex-col space-y-2 text-sm font-medium">
            <Link
              href="/clubs"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2 hover:bg-gray-100 dark:hover:bg-[#252B38]"
            >
              Explore Clubs
            </Link>
            <Link
              href="/events"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2 hover:bg-gray-100 dark:hover:bg-[#252B38]"
            >
              Events
            </Link>
            <Link
              href="/dashboard"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2 hover:bg-gray-100 dark:hover:bg-[#252B38]"
            >
              Student Dashboard
            </Link>
            <Link
              href="/profile"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2 hover:bg-gray-100 dark:hover:bg-[#252B38]"
            >
              Student Profile
            </Link>
          </div>
          <div className="flex gap-2 pt-2 border-t border-gray-200 dark:border-gray-800">
            <Link
              href="/login"
              className="flex-1"
              onClick={() => setMobileOpen(false)}
            >
              <Button variant="outline" className="w-full">
                Sign In
              </Button>
            </Link>
            <Link
              href="/dashboard"
              className="flex-1"
              onClick={() => setMobileOpen(false)}
            >
              <Button className="w-full">Open App</Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
