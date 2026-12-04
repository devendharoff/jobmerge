"use client";

import React from "react";
import DoodleCrewFooter from "../ui/doodle-crew-footer";

export function UniversalFooter({
  onOpenEmployers,
  onOpenSecurity,
  onOpenContact,
}: {
  onOpenEmployers?: () => void;
  onOpenSecurity?: () => void;
  onOpenContact?: () => void;
} = {}) {
  return (
    <DoodleCrewFooter
      wordmark="JOBMERGE"
      brand="JobMerge"
      blurb="Simplifying the job search by aggregating the world's best opportunities into one powerful interface."
      tagline="Craft your resume, ship your portfolio, and land your next role."
      preset="jobmerge"
      palette={{ background: "#F8F7FF", ink: "#111827", accent: "#4f46e5" }}
      className="border-t border-[#E8E8F3]"
      columns={[
        {
          title: "Product",
          links: [
            { label: "Resume", href: "/resume" },
            { label: "Portfolio", href: "/portfolios" },
            { label: "Rate Me", href: "/rate-me" },
            { label: "AutoPlay", href: "/auto-apply" },
          ],
        },
        {
          title: "Explore",
          links: [
            { label: "Job Search", href: "/job-search" },
            { label: "README Studio", href: "/readme" },
            ...(onOpenEmployers ? [{ label: "For Employers", onClick: onOpenEmployers }] : []),
            ...(onOpenSecurity ? [{ label: "Security Shield", onClick: onOpenSecurity }] : []),
          ],
        },
        {
          title: "Legal",
          links: [
            { label: "Privacy Policy", href: "/privacy" },
            { label: "Terms of Service", href: "/terms" },
            { label: "Refund Policy", href: "/refund-policy" },
            { label: "Cookie Settings", href: "/cookies" },
          ],
        },
        {
          title: "Support",
          links: [
            { label: "Contact Support", href: "/contact" },
            ...(onOpenContact ? [{ label: "Support Mail", onClick: onOpenContact }] : []),
          ],
        },
      ]}
      actions={[
        {
          label: "Explore Portfolios",
          icon: "sparkle",
          href: "/portfolios",
        },
        {
          label: "Check Resume Score",
          icon: "bolt",
          href: "/rate-me",
        },
      ]}
    />
  );
}

export default UniversalFooter;
