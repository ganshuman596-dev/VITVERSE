"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  Calendar,
  Compass,
  LayoutDashboard,
  LogIn,
  Menu,
  User,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";
import { useAppState } from "@/context/app-state-context";
import { MOCK_STUDENT } from "@/data/mock-student";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/clubs", label: "Explore Clubs", icon: Compass },
  { href: "/events", label: "Events", icon: Calendar },
  { href: "/profile", label: "My Profile", icon: User },
];

function SidebarContent({
  pathname,
  followedCount,
  joinedCount,
  onNavigate,
}: {
  pathname: string;
  followedCount: number;
  joinedCount: number;
  onNavigate: () => void;
}) {
  return (
    <div className="flex h-full flex-col justify-between p-4">
      <div className="space-y-6">
        <Link href="/" className="flex items-center gap-2.5 px-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#C4F56B] text-[#111827] font-heading font-bold text-lg shadow-sm">
            V
          </div>
          <div>
            <span className="font-heading text-lg font-bold tracking-tight block leading-none">
              VITVERSE
            </span>
            <span className="text-[10px] font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
              Campus Hub
            </span>
          </div>
        </Link>

        <nav className="space-y-1.5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active =
              pathname === item.href ||
              (item.href !== "/dashboard" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onNavigate}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all",
                  active
                    ? "bg-[#C4F56B] text-[#111827] font-semibold shadow-sm"
                    : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-[#252B38]"
                )}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="rounded-2xl border border-gray-200 dark:border-gray-700/70 bg-gray-50 dark:bg-[#1F2937]/70 p-3.5 space-y-2">
          <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
            Your Circle
          </p>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600 dark:text-gray-300">Following</span>
            <span className="font-heading font-bold text-[#A78BFA]">
              {followedCount} clubs
            </span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600 dark:text-gray-300">Joined</span>
            <span className="font-heading font-bold text-[#C4F56B] bg-[#111827] dark:bg-transparent px-1.5 rounded">
              {joinedCount} clubs
            </span>
          </div>
        </div>
      </div>

      <div className="space-y-3 border-t border-gray-200 dark:border-gray-800 pt-4">
        <Link
          href="/profile"
          onClick={onNavigate}
          className="flex items-center gap-3 rounded-xl p-2 hover:bg-gray-100 dark:hover:bg-[#252B38] transition-colors"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#A78BFA] text-white font-heading text-xs font-bold">
            {MOCK_STUDENT.avatarInitials}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold">{MOCK_STUDENT.name}</p>
            <p className="truncate text-xs text-gray-500 dark:text-gray-400">
              {MOCK_STUDENT.branch}
            </p>
          </div>
        </Link>

        <Link href="/login" onClick={onNavigate}>
          <Button variant="outline" size="sm" className="w-full justify-start">
            <LogIn className="h-3.5 w-3.5" />
            Switch / Login UI
          </Button>
        </Link>
      </div>
    </div>
  );
}

export function AppShell({
  children,
  title,
  subtitle,
}: {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
}) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { notifications, followedClubIds, joinedClubIds } = useAppState();
  const unreadCount = notifications.filter((n) => n.unread).length;

  return (
    <div className="min-h-screen flex bg-[#F9FAFB] dark:bg-[#111827]">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 border-r border-gray-200 dark:border-gray-800 bg-white dark:bg-[#161C27] sticky top-0 h-screen">
        <SidebarContent
          pathname={pathname}
          followedCount={followedClubIds.length}
          joinedCount={joinedClubIds.length}
          onNavigate={() => setSidebarOpen(false)}
        />
      </aside>

      {/* Mobile Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 w-72 max-w-[80vw] bg-white dark:bg-[#161C27] h-full shadow-2xl">
            <button
              onClick={() => setSidebarOpen(false)}
              className="absolute right-3 top-4 rounded-lg p-1.5 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800"
              aria-label="Close sidebar"
            >
              <X className="h-5 w-5" />
            </button>
            <SidebarContent
              pathname={pathname}
              followedCount={followedClubIds.length}
              joinedCount={joinedClubIds.length}
              onNavigate={() => setSidebarOpen(false)}
            />
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-gray-200/80 dark:border-gray-800/80 bg-[#F9FAFB]/85 dark:bg-[#111827]/85 backdrop-blur-md px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 min-w-0">
            <Button
              variant="outline"
              size="icon"
              className="lg:hidden shrink-0"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation"
            >
              <Menu className="h-4 w-4" />
            </Button>
            <div className="min-w-0">
              {title && (
                <h1 className="font-heading text-lg sm:text-xl font-bold truncate">
                  {title}
                </h1>
              )}
              {subtitle && (
                <p className="hidden sm:block text-xs text-gray-500 dark:text-gray-400 truncate">
                  {subtitle}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/dashboard#notifications"
              className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#252B38] hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              aria-label="Notifications"
            >
              <Bell className="h-4 w-4" />
              {unreadCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#FF8FA3] text-[10px] font-bold text-[#111827]">
                  {unreadCount}
                </span>
              )}
            </Link>
            <ThemeToggle />
          </div>
        </header>

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
