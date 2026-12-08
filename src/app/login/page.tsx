"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Info, Mail, ShieldCheck, Sparkles } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function LoginPage() {
  const router = useRouter();
  const [step, setStep] = useState<"email" | "otp">("email");
  const [email, setEmail] = useState("aarav.kulkarni24@vit.edu");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [error, setError] = useState("");
  const [verifiedDemo, setVerifiedDemo] = useState(false);

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim().toLowerCase();
    if (!trimmed.endsWith("@vit.edu")) {
      setError("Please enter a valid official @vit.edu email address.");
      return;
    }
    setError("");
    setStep("otp");
  };

  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const next = [...otp];
    next[index] = value.slice(-1);
    setOtp(next);
    setError("");

    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-input-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleVerifyDemo = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.some((d) => d === "")) {
      setError("Enter all 6 digits to preview the verification state.");
      return;
    }
    setVerifiedDemo(true);
    setTimeout(() => {
      router.push("/dashboard");
    }, 650);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F9FAFB] dark:bg-[#111827]">
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md space-y-6">
          <div className="rounded-3xl border border-gray-200 dark:border-gray-700/80 bg-white dark:bg-[#252B38] p-7 sm:p-8 shadow-xl">
            <div className="space-y-2 text-center mb-6">
              <Badge variant="violet" className="mx-auto">
                <Sparkles className="h-3 w-3" />
                VIT Pune Student Access
              </Badge>
              <h1 className="font-heading text-2xl font-bold tracking-tight">
                {step === "email"
                  ? "Sign in to VITVERSE"
                  : "Enter 6-digit OTP"}
              </h1>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                {step === "email"
                  ? "Use your official Vishwakarma Institute of Technology email."
                  : `Preview OTP verification for ${email}`}
              </p>
            </div>

            {/* Honest UI Demo Notice */}
            <div className="mb-6 flex items-start gap-2.5 rounded-2xl border border-[#A78BFA]/40 bg-[#A78BFA]/10 p-3.5 text-xs text-gray-700 dark:text-gray-200">
              <Info className="h-4 w-4 text-[#A78BFA] shrink-0 mt-0.5" />
              <span>
                <strong>Frontend UI Demo:</strong> Real email OTP delivery and
                Supabase verification will be connected in the backend phase.
              </span>
            </div>

            {step === "email" ? (
              <form onSubmit={handleEmailSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="vit-email"
                    className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400"
                  >
                    Official VIT Email
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                      id="vit-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name.surname24@vit.edu"
                      className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-[#111827] py-2.5 pl-10 pr-4 text-sm focus:border-[#A78BFA] focus:outline-none"
                    />
                  </div>
                </div>

                {error && (
                  <p className="text-xs font-medium text-[#FF8FA3]">{error}</p>
                )}

                <Button type="submit" size="lg" className="w-full">
                  Continue to OTP Screen
                </Button>
              </form>
            ) : (
              <form onSubmit={handleVerifyDemo} className="space-y-5">
                <div className="flex justify-between gap-2">
                  {otp.map((digit, index) => (
                    <input
                      key={index}
                      id={`otp-input-${index}`}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(index, e.target.value)}
                      className="h-12 w-12 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-[#111827] text-center font-heading text-lg font-bold focus:border-[#C4F56B] focus:outline-none"
                    />
                  ))}
                </div>

                {error && (
                  <p className="text-xs font-medium text-[#FF8FA3] text-center">
                    {error}
                  </p>
                )}

                {verifiedDemo ? (
                  <div className="flex items-center justify-center gap-2 rounded-xl bg-[#C4F56B]/20 py-3 text-sm font-semibold text-[#365314] dark:text-[#C4F56B]">
                    <ShieldCheck className="h-4 w-4" />
                    Demo preview complete — opening Dashboard...
                  </div>
                ) : (
                  <Button type="submit" size="lg" className="w-full">
                    Preview Verification & Enter
                  </Button>
                )}

                <div className="flex items-center justify-between text-xs">
                  <button
                    type="button"
                    onClick={() => {
                      setStep("email");
                      setError("");
                    }}
                    className="inline-flex items-center gap-1 text-gray-500 hover:text-gray-900 dark:hover:text-white cursor-pointer"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Change email
                  </button>
                  <button
                    type="button"
                    onClick={() => setOtp(["1", "2", "3", "4", "5", "6"])}
                    className="font-semibold text-[#A78BFA] hover:underline cursor-pointer"
                  >
                    Fill sample OTP
                  </button>
                </div>
              </form>
            )}

            <div className="mt-6 border-t border-gray-100 dark:border-gray-700/60 pt-4 text-center">
              <Link
                href="/dashboard"
                className="text-xs font-medium text-gray-500 dark:text-gray-400 hover:text-[#A78BFA] transition-colors"
              >
                Skip to Student Dashboard preview →
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
