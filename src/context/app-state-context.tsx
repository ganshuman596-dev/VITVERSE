"use client";

import React, { createContext, useContext, useState } from "react";
import { MOCK_NOTIFICATIONS, MOCK_STUDENT } from "@/data/mock-student";
import { NotificationItem } from "@/types";

interface AppStateContextValue {
  followedClubIds: string[];
  joinedClubIds: string[];
  pendingClubIds: string[];
  registeredEventIds: string[];
  likedPostIds: string[];
  notifications: NotificationItem[];
  toggleFollowClub: (clubId: string) => void;
  toggleJoinClub: (clubId: string, approvalMode: "manual" | "auto") => void;
  toggleRegisterEvent: (eventId: string) => void;
  toggleLikePost: (postId: string) => void;
  markAllNotificationsRead: () => void;
}

const AppStateContext = createContext<AppStateContextValue | undefined>(
  undefined
);

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [followedClubIds, setFollowedClubIds] = useState<string[]>(
    MOCK_STUDENT.initialFollowedClubIds
  );
  const [joinedClubIds, setJoinedClubIds] = useState<string[]>(
    MOCK_STUDENT.initialJoinedClubIds
  );
  const [pendingClubIds, setPendingClubIds] = useState<string[]>(
    MOCK_STUDENT.initialPendingClubIds
  );
  const [registeredEventIds, setRegisteredEventIds] = useState<string[]>(
    MOCK_STUDENT.initialRegisteredEventIds
  );
  const [likedPostIds, setLikedPostIds] = useState<string[]>([]);
  const [notifications, setNotifications] =
    useState<NotificationItem[]>(MOCK_NOTIFICATIONS);

  const toggleFollowClub = (clubId: string) => {
    setFollowedClubIds((prev) =>
      prev.includes(clubId)
        ? prev.filter((id) => id !== clubId)
        : [...prev, clubId]
    );
  };

  const toggleJoinClub = (clubId: string, approvalMode: "manual" | "auto") => {
    if (joinedClubIds.includes(clubId)) {
      setJoinedClubIds((prev) => prev.filter((id) => id !== clubId));
      return;
    }
    if (pendingClubIds.includes(clubId)) {
      setPendingClubIds((prev) => prev.filter((id) => id !== clubId));
      return;
    }
    if (approvalMode === "auto") {
      setJoinedClubIds((prev) => [...prev, clubId]);
    } else {
      setPendingClubIds((prev) => [...prev, clubId]);
    }
  };

  const toggleRegisterEvent = (eventId: string) => {
    setRegisteredEventIds((prev) =>
      prev.includes(eventId)
        ? prev.filter((id) => id !== eventId)
        : [...prev, eventId]
    );
  };

  const toggleLikePost = (postId: string) => {
    setLikedPostIds((prev) =>
      prev.includes(postId)
        ? prev.filter((id) => id !== postId)
        : [...prev, postId]
    );
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  return (
    <AppStateContext.Provider
      value={{
        followedClubIds,
        joinedClubIds,
        pendingClubIds,
        registeredEventIds,
        likedPostIds,
        notifications,
        toggleFollowClub,
        toggleJoinClub,
        toggleRegisterEvent,
        toggleLikePost,
        markAllNotificationsRead,
      }}
    >
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  const ctx = useContext(AppStateContext);
  if (!ctx) {
    throw new Error("useAppState must be used within AppStateProvider");
  }
  return ctx;
}
