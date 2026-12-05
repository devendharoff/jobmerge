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
      palette={{ background: "#FF5400", ink: "#EBEAE6", accent: "#000000" }}
      className="border-t border-black/10"
      columns={[
        {
          title: "Product",
          links: [
            { label: "Resume", href: "/resume" },
            { label: "Portfolio", href: "/portfolios" },
            { label: "README", href: "/readme" },
            { label: "AutoPlay", href: "/auto-apply" },
          ],
        },
        {
          title: "Explore",
          links: [
            { label: "Job Search", href: "/job-search" },
            { label: "Home", href: "/" },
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
          label: "Build GitHub README",
          icon: "bolt",
          href: "/readme",
        },
      ]}
    />
  );
}

export default UniversalFooter;
