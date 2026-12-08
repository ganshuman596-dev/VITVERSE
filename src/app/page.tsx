import Link from "next/link";
import {
  ArrowRight,
  Bell,
  Calendar,
  Compass,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ClubCard } from "@/components/clubs/club-card";
import { EventCard } from "@/components/events/event-card";
import { MOCK_CLUBS } from "@/data/mock-clubs";
import { MOCK_EVENTS } from "@/data/mock-events";

const FEATURES = [
  {
    icon: Compass,
    title: "Follow vs. Join",
    description:
      "Follow any club for public announcements without commitment, or submit a membership request to unlock member-only spaces.",
    accent: "bg-[#C4F56B]/20 text-[#365314] dark:text-[#C4F56B]",
  },
  {
    icon: Calendar,
    title: "Centralized Campus Events",
    description:
      "No more hunting across 20 Instagram stories. Discover hackathons, cultural nights, and workshops with one-click registration.",
    accent: "bg-[#A78BFA]/20 text-[#5B21B6] dark:text-[#A78BFA]",
  },
  {
    icon: MessageSquare,
    title: "Club & Event Groups",
    description:
      "Dedicated channels for projects, workshops, and event teams — keeping campus discussions organized and distraction-free.",
    accent: "bg-[#FF8FA3]/20 text-[#9F1239] dark:text-[#FF8FA3]",
  },
  {
    icon: ShieldCheck,
    title: "Verified VIT Community",
    description:
      "Built exclusively for Vishwakarma Institute of Technology, Pune students with official @vit.edu onboarding.",
    accent: "bg-[#C4F56B]/20 text-[#365314] dark:text-[#C4F56B]",
  },
];

export default function LandingPage() {
  const featuredClubs = MOCK_CLUBS.slice(0, 3);
  const upcomingEvents = MOCK_EVENTS.slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-gray-200/70 dark:border-gray-800/70">
        <div className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 h-96 w-[44rem] rounded-full bg-gradient-to-tr from-[#A78BFA]/25 via-[#C4F56B]/20 to-[#FF8FA3]/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="mx-auto max-w-3xl text-center space-y-6">
            <Badge variant="lime" className="px-3.5 py-1 text-xs">
              <Sparkles className="h-3.5 w-3.5" />
              VIT Pune • 40+ Student Clubs in One Place
            </Badge>

            <h1 className="font-heading text-4xl font-bold tracking-tight sm:text-6xl leading-[1.08]">
              Find your people.{" "}
              <span className="bg-gradient-to-r from-[#A78BFA] via-[#FF8FA3] to-[#C4F56B] bg-clip-text text-transparent">
                Build your circle.
              </span>
            </h1>

            <p className="mx-auto max-w-2xl text-base sm:text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              VITVERSE brings every technical, cultural, sports, and social club at
              Vishwakarma Institute of Technology, Pune into one modern campus
              community hub.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
              <Link href="/clubs" className="w-full sm:w-auto">
                <Button size="lg" className="w-full sm:w-auto">
                  Explore Clubs
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/login" className="w-full sm:w-auto">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  Sign In with @vit.edu
                </Button>
              </Link>
            </div>

            {/* Quick Stats */}
            <div className="pt-8 grid grid-cols-3 gap-4 max-w-lg mx-auto border-t border-gray-200/80 dark:border-gray-800/80">
              <div>
                <p className="font-heading text-2xl font-bold">40+</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Campus Clubs
                </p>
              </div>
              <div>
                <p className="font-heading text-2xl font-bold text-[#A78BFA]">
                  6,500+
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  VIT Students
                </p>
              </div>
              <div>
                <p className="font-heading text-2xl font-bold text-[#FF8FA3]">
                  120+
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Annual Events
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Clubs */}
      <section className="mx-auto max-w-7xl w-full px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <Badge variant="violet" className="mb-2">
              <Users className="h-3 w-3" />
              Featured Communities
            </Badge>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold">
              Clubs shaping campus life
            </h2>
          </div>
          <Link href="/clubs">
            <Button variant="outline" size="sm">
              View All Clubs
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredClubs.map((club) => (
            <ClubCard key={club.id} club={club} />
          ))}
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="border-y border-gray-200/70 dark:border-gray-800/70 bg-white/60 dark:bg-[#161C27]/60">
        <div className="mx-auto max-w-7xl w-full px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <Badge variant="coral" className="mb-2">
                <Bell className="h-3 w-3" />
                Happening Soon
              </Badge>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold">
                Upcoming campus events
              </h2>
            </div>
            <Link href="/events">
              <Button variant="outline" size="sm">
                Explore All Events
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {upcomingEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </div>
      </section>

      {/* Platform Features */}
      <section className="mx-auto max-w-7xl w-full px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold">
            Built for how VIT students actually connect
          </h2>
          <p className="mt-2 text-gray-600 dark:text-gray-300">
            No cluttered spreadsheets or lost WhatsApp links. Everything your
            club and circle need, designed with clarity.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="rounded-2xl border border-gray-200 dark:border-gray-700/70 bg-white dark:bg-[#252B38] p-6 space-y-3 shadow-xs"
              >
                <div
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${feature.accent}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-heading text-lg font-bold">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <Footer />
    </div>
  );
}
