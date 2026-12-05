"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import { GORESUME_TEMPLATES_CATALOG } from "@/data/goresumeTemplates";
import RadialCardCarousel from "@/components/ui/radial-card-carousel";

export default function ResumeSubpageShowcase() {
  const templates = GORESUME_TEMPLATES_CATALOG.filter((t) => Boolean(t.thumbnail))
    .slice(0, 10)
    .map((t) => t.thumbnail);

  return (
    <section className="bg-white rounded-3xl border border-black/10 p-6 sm:p-10 shadow-xs overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-5 space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F9E2E1] border border-[#FF5400]/30 text-black text-[11px] font-bold uppercase tracking-[0.14em]">
            <Sparkles className="w-3.5 h-3.5 text-[#FF5400]" />
            <span>3D Template Explorer</span>
          </div>

          <h2
            className="text-3xl sm:text-4xl font-normal text-black tracking-tight leading-[1.1]"
            style={{ fontFamily: '"Source Serif 4", ui-serif, Georgia, serif' }}
          >
            Parser-Tested Layouts Built for{" "}
            <em className="italic text-[#FF5400]">Real ATS Systems</em>
          </h2>

          <p className="text-sm sm:text-base text-[#5c5652] leading-relaxed">
            Drag, scroll, or click any resume card on the wheel to inspect our single-column, recruiter-approved templates.
          </p>

          <ul className="space-y-2.5 text-sm text-black/80">
            {[
              "98%+ keyword parsing accuracy across Workday & Greenhouse",
              "1-click AI bullet tailoring per job description",
              "Clean PDF & DOCX export with zero layout drift",
            ].map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <span className="mt-0.5 w-5 h-5 rounded-full bg-[#F9E2E1] border border-[#FF5400]/25 flex items-center justify-center text-[#FF5400] shrink-0">
                  <Check className="w-3 h-3 stroke-[2.75]" />
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="pt-2">
            <Link
              href="/?tab=JobStudio"
              className="group inline-flex items-center gap-2.5 pl-5 pr-2 py-2 rounded-full bg-black hover:bg-[#FF5400] text-white text-sm font-bold shadow-md transition-all"
            >
              <span>Open Resume Studio</span>
              <span className="w-7 h-7 rounded-full bg-[#FF5400] group-hover:bg-black text-white flex items-center justify-center transition-colors">
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          </div>
        </div>

        <div className="lg:col-span-7 relative h-[420px] sm:h-[500px] w-full">
          <div
            className="pointer-events-none absolute inset-6 rounded-full bg-[#F9E2E1]/80 blur-3xl"
            aria-hidden="true"
          />
          <RadialCardCarousel
            items={templates}
            background="transparent"
            scale={84}
            aspect={136}
            rounded={16}
            speed={55}
          />
        </div>
      </div>
    </section>
  );
}
