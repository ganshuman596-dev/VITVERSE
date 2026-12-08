import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-[#111827] mt-auto">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#C4F56B] text-[#111827] font-heading font-bold">
                V
              </div>
              <span className="font-heading text-lg font-bold">VITVERSE</span>
            </div>
            <p className="max-w-sm text-sm text-gray-600 dark:text-gray-400">
              Find your people. Build your circle. The unified campus community
              platform for clubs, events, and student groups at Vishwakarma
              Institute of Technology, Pune.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="font-heading text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              Platform
            </h4>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
              <li>
                <Link href="/clubs" className="hover:text-[#A78BFA] transition-colors">
                  Explore Clubs
                </Link>
              </li>
              <li>
                <Link href="/events" className="hover:text-[#A78BFA] transition-colors">
                  Upcoming Events
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-[#A78BFA] transition-colors">
                  Student Dashboard
                </Link>
              </li>
              <li>
                <Link href="/profile" className="hover:text-[#A78BFA] transition-colors">
                  My Profile
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="font-heading text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              Campus
            </h4>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
              <li>
                <Link href="/login" className="inline-flex items-center gap-1 hover:text-[#C4F56B] transition-colors">
                  VIT Email Login <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </li>
              <li className="text-gray-500 dark:text-gray-400">
                Bibwewadi, Pune 411037
              </li>
              <li className="text-gray-500 dark:text-gray-400">
                40+ Active Student Clubs
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-gray-200 dark:border-gray-800 pt-6 text-xs text-gray-500 dark:text-gray-400">
          <p>© {new Date().getFullYear()} VITVERSE • Built for VIT Pune Students.</p>
          <p>Phase 1 Frontend Preview (Mock Data)</p>
        </div>
      </div>
    </footer>
  );
}
