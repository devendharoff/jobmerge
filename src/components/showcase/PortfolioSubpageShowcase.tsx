"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Layout, Sparkles } from "lucide-react";
import { PlatformMarquee } from "@/components/portfolios/PlatformMarquee";
import { TiltedGridHero, TiltedGridImage } from "@/components/ui/tilted-grid-hero";

const FALLBACK_IMAGES: TiltedGridImage[] = [
  { src: "/portfolio-showcase/01-devendhar-animated.png", alt: "Devendhar Animated Portfolio" },
  { src: "/portfolio-showcase/02-devendhar-cinematic.png", alt: "Devendhar Cinematic Portfolio" },
  { src: "/portfolio-showcase/03-devendhar-minimal.jpg", alt: "Devendhar Minimal Portfolio" },
  { src: "/portfolio-showcase/05-video-portfolio.png", alt: "Video Portfolio" },
  { src: "/portfolio-showcase/dad-animated-preview.png", alt: "Animated Developer Portfolio" },
  { src: "/portfolio-showcase/dg_live_clone_1440_v4.png", alt: "Modern Interactive Portfolio" },
  { src: "/portfolio-showcase/mons-hero.png", alt: "Creative Studio Portfolio" },
  { src: "/portfolio-showcase/porteix_clone_1440.png", alt: "Porteix Portfolio" },
  { src: "/portfolio-showcase/portfolio-architect-areesh.png", alt: "Architect Portfolio" },
  { src: "/portfolio-showcase/portfolio-eldominico.png", alt: "Eldominico Portfolio" },
  { src: "/portfolio-showcase/portfolio-real-estate-anderson.png", alt: "Real Estate Portfolio" },
  { src: "/portfolio-showcase/viper-clone-v2-top.png", alt: "Viper Portfolio" },
];

export default function PortfolioSubpageShowcase() {
  const [images, setImages] = useState<TiltedGridImage[]>(FALLBACK_IMAGES);

  useEffect(() => {
    let mounted = true;
    fetch("/api/portfolio-showcase-images", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (mounted && json && Array.isArray(json.images) && json.images.length > 0) {
          setImages(json.images);
        }
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="space-y-8">
      <PlatformMarquee isDark={false} />

      <TiltedGridHero
        images={images}
        speed={4}
        tileHeight={24}
        aspectRatio={16 / 9}
        gap={6}
        axis={49}
        curve={78}
        fade={12}
        className="h-[540px] sm:h-[580px] w-full rounded-3xl border border-slate-200/80 bg-white shadow-sm"
      >
        <div className="relative z-10 flex h-full flex-col items-center justify-between py-8 sm:py-10 px-6 text-center">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50/90 border border-indigo-200/80 text-[#4f46e5] text-[11px] font-bold uppercase tracking-[0.14em]">
              <Layout className="w-3.5 h-3.5" />
              <span>Curated Portfolio Showcase</span>
            </div>
            <h2
              className="text-3xl sm:text-4xl font-normal text-slate-900 tracking-tight leading-[1.08]"
              style={{ fontFamily: '"Source Serif 4", ui-serif, Georgia, serif' }}
            >
              Interactive Websites,{" "}
              <em className="italic text-[#4f46e5]">Vibe-Coded in Seconds</em>
            </h2>
          </div>

          <div className="space-y-4 max-w-xl">
            <p className="text-sm font-medium text-slate-600 leading-relaxed">
              Preview live portfolio layouts, copy production prompts, and ship with Cursor, Bolt, or Antigravity.
            </p>
            <Link
              href="/?tab=Portfolios"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#4f46e5] hover:bg-[#4338ca] text-white text-sm font-bold shadow-lg shadow-indigo-500/20 transition-all"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Explore All Portfolios</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </TiltedGridHero>
    </div>
  );
}
