"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@clerk/nextjs";
import { ArrowRight, LayoutDashboard, Menu, X } from "lucide-react";

export const UNIVERSAL_NAV_ITEMS = [
  { href: "/resume", label: "Resume" },
  { href: "/portfolios", label: "Portfolio" },
  { href: "/readme", label: "README" },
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
    <header className="sticky top-0 z-40 w-full bg-[#EBEAE6]/90 backdrop-blur-xl border-b border-black/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[76px] flex items-center justify-between gap-4">
        {/* Brand */}
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 text-[21px] font-extrabold tracking-tight text-black"
        >
          <img
            src="/jobmerge-icon.svg"
            alt="JobMerge Logo"
            className="w-8 h-8 object-contain"
          />
          <span>JobMerge</span>
        </Link>

        {/* Desktop Universal Navigation — two26 pill style */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-2 text-[13.5px] font-semibold"
        >
          {UNIVERSAL_NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-4 py-1.5 rounded-full border transition-all duration-200 ${
                  active
                    ? "bg-[#FF5400] border-[#FF5400] text-white shadow-sm"
                    : "bg-white border-black/10 text-black hover:bg-[#FF5400] hover:border-[#FF5400] hover:text-white"
                }`}
              >
                {item.label}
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
                className="group inline-flex items-center gap-2 pl-4 pr-2 py-1.5 rounded-full bg-black hover:bg-[#FF5400] text-white text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer"
              >
                <LayoutDashboard className="w-4 h-4" />
                <span>Dashboard</span>
                <span className="w-7 h-7 rounded-full bg-[#FF5400] group-hover:bg-black text-white flex items-center justify-center transition-colors">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>
            ) : (
              <Link
                href="/?tab=Dashboard"
                className="group inline-flex items-center gap-2 pl-4 pr-2 py-1.5 rounded-full bg-black hover:bg-[#FF5400] text-white text-xs sm:text-sm font-semibold transition-all duration-200"
              >
                <LayoutDashboard className="w-4 h-4" />
                <span>Dashboard</span>
                <span className="w-7 h-7 rounded-full bg-[#FF5400] group-hover:bg-black text-white flex items-center justify-center transition-colors">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            )
          ) : (
            <>
              {onSignInClick ? (
                <button
                  type="button"
                  onClick={onSignInClick}
                  className="hidden sm:inline-flex items-center px-4 py-2 rounded-full bg-white/80 hover:bg-white border border-black/10 text-sm font-semibold text-black hover:text-[#FF5400] transition-colors cursor-pointer"
                >
                  Sign in
                </button>
              ) : (
                <Link
                  href="/?auth=signin"
                  className="hidden sm:inline-flex items-center px-4 py-2 rounded-full bg-white/80 hover:bg-white border border-black/10 text-sm font-semibold text-black hover:text-[#FF5400] transition-colors"
                >
                  Sign in
                </Link>
              )}

              {onSignUpClick ? (
                <button
                  type="button"
                  onClick={onSignUpClick}
                  className="group inline-flex items-center gap-2 pl-4 pr-2 py-1.5 rounded-full bg-black hover:bg-[#FF5400] text-white text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer"
                >
                  <span>Get Started Free</span>
                  <span className="w-7 h-7 rounded-full bg-[#FF5400] group-hover:bg-black text-white flex items-center justify-center transition-colors">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </button>
              ) : (
                <Link
                  href="/?auth=signup"
                  className="group inline-flex items-center gap-2 pl-4 pr-2 py-1.5 rounded-full bg-black hover:bg-[#FF5400] text-white text-xs sm:text-sm font-semibold transition-all duration-200"
                >
                  <span>Get Started Free</span>
                  <span className="w-7 h-7 rounded-full bg-[#FF5400] group-hover:bg-black text-white flex items-center justify-center transition-colors">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              )}
            </>
          )}

          {/* Mobile Hamburger */}
          <button
            type="button"
            aria-label="Toggle Menu"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border-2 border-[#FF5400] bg-[#F9E2E1] text-black cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#FF5400]/20 bg-[#F9E2E1] px-4 py-3 space-y-2 shadow-lg">
          {UNIVERSAL_NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-4 py-2.5 rounded-full text-sm font-semibold transition-colors ${
                  active
                    ? "bg-[#FF5400] text-white"
                    : "bg-white text-black hover:bg-[#FF5400] hover:text-white"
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
              className="block px-4 py-2.5 rounded-full bg-white text-sm font-semibold text-black hover:bg-[#FF5400] hover:text-white"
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
