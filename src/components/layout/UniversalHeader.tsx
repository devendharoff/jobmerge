"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@clerk/nextjs";
import { ArrowRight, LayoutDashboard, Menu, X } from "lucide-react";

export const UNIVERSAL_NAV_ITEMS = [
  { href: "/resume", label: "Resume" },
  { href: "/portfolios", label: "Portfolio" },
  { href: "/rate-me", label: "Rate Me" },
  { href: "/auto-apply", label: "AutoPlay" },
] as const;

interface UniversalHeaderProps {
  isSignedIn?: boolean;
  onSignInClick?: () => void;
  onSignUpClick?: () => void;
  onDashboardClick?: () => void;
}

export function UniversalHeader({
  isSignedIn: isSignedInProp,
  onSignInClick,
  onSignUpClick,
  onDashboardClick,
}: UniversalHeaderProps) {
  const pathname = usePathname();
  const { isSignedIn: clerkSignedIn } = useAuth();
  const isSignedIn = isSignedInProp ?? Boolean(clerkSignedIn);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-white/85 backdrop-blur-xl border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">
        {/* Brand */}
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 text-[21px] font-extrabold tracking-tight text-slate-900"
        >
          <img
            src="/jobmerge-icon.svg"
            alt="JobMerge Logo"
            className="w-8 h-8 object-contain"
          />
          <span>JobMerge</span>
        </Link>

        {/* Desktop Universal Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-semibold text-slate-600"
        >
          {UNIVERSAL_NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-1.5 transition-colors ${
                  active
                    ? "text-[#4f46e5] font-bold"
                    : "text-slate-600 hover:text-[#4f46e5]"
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-[#4f46e5]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          {isSignedIn ? (
            onDashboardClick ? (
              <button
                type="button"
                onClick={onDashboardClick}
                className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl bg-[#4f46e5] hover:bg-[#4338ca] text-white text-xs sm:text-sm font-semibold shadow-sm shadow-indigo-500/25 transition-all cursor-pointer"
              >
                <LayoutDashboard className="w-4 h-4" />
                <span>Dashboard</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <Link
                href="/?tab=Dashboard"
                className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl bg-[#4f46e5] hover:bg-[#4338ca] text-white text-xs sm:text-sm font-semibold shadow-sm shadow-indigo-500/25 transition-all"
              >
                <LayoutDashboard className="w-4 h-4" />
                <span>Dashboard</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            )
          ) : (
            <>
              {onSignInClick ? (
                <button
                  type="button"
                  onClick={onSignInClick}
                  className="hidden sm:inline-flex items-center px-3.5 py-2 rounded-xl text-sm font-semibold text-slate-600 hover:text-[#4f46e5] hover:bg-indigo-50/60 transition-colors cursor-pointer"
                >
                  Sign in
                </button>
              ) : (
                <Link
                  href="/?auth=signin"
                  className="hidden sm:inline-flex items-center px-3.5 py-2 rounded-xl text-sm font-semibold text-slate-600 hover:text-[#4f46e5] hover:bg-indigo-50/60 transition-colors"
                >
                  Sign in
                </Link>
              )}

              {onSignUpClick ? (
                <button
                  type="button"
                  onClick={onSignUpClick}
                  className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2.5 rounded-xl bg-[#4f46e5] hover:bg-[#4338ca] text-white text-xs sm:text-sm font-semibold shadow-sm shadow-indigo-500/25 transition-all cursor-pointer"
                >
                  <span>Get Started Free</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <Link
                  href="/?auth=signup"
                  className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2.5 rounded-xl bg-[#4f46e5] hover:bg-[#4338ca] text-white text-xs sm:text-sm font-semibold shadow-sm shadow-indigo-500/25 transition-all"
                >
                  <span>Get Started Free</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              )}
            </>
          )}

          {/* Mobile Hamburger */}
          <button
            type="button"
            aria-label="Toggle Menu"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-slate-200 bg-white text-slate-700 hover:text-slate-900 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200/80 bg-white px-4 py-3 space-y-1 shadow-lg">
          {UNIVERSAL_NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                  active
                    ? "bg-indigo-50 text-[#4f46e5]"
                    : "text-slate-700 hover:bg-slate-50 hover:text-[#4f46e5]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          {!isSignedIn && (
            <Link
              href="/?auth=signin"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Sign in
            </Link>
          )}
        </div>
      )}
    </header>
  );
}

export default UniversalHeader;
