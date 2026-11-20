'use client';

import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  Check, 
  Star, 
  ChevronDown, 
  Activity, 
  Award, 
  Calendar, 
  Clock, 
  Dumbbell, 
  Flame, 
  ShieldCheck, 
  Target, 
  Zap, 
  Menu, 
  X,
  PhoneCall
} from 'lucide-react';

export default function View_personal_gym_trainer_landing_page_morrison() {
  const [activeAccordion, setActiveAccordion] = useState<number | null>(1);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    // Inject fonts
    const linkId = 'morrison-fonts';
    if (!document.getElementById(linkId)) {
      const link = document.createElement('link');
      link.id = linkId;
      link.rel = 'stylesheet';
      link.href = 'https://fonts.googleapis.com/css2?family=Anton&family=Inter+Tight:wght@400;500;600;700&display=swap';
      document.head.appendChild(link);
    }
  }, []);

  const metrics = [
    { value: '+185%', label: 'Strength Increase' },
    { value: '+320%', label: 'Active Clients' },
    { value: '240%', label: 'Fat Loss Rate' },
    { value: '500K+', label: 'Reps Tracked' },
    { value: '4.9/5', label: 'Client Rating' },
    { value: '95%', label: 'Goal Retention' }
  ];

  const programs = [
    {
      title: 'Hypertrophy & Mass',
      desc: 'Scientific progressive overload program tailored for lean muscle hypertrophy and joint resilience.',
      duration: '12 Weeks',
      intensity: 'High Intensity',
      image: 'https://cdn.jiro.build/Morrison/image/p1.png'
    },
    {
      title: 'Metabolic Conditioning',
      desc: 'High-octane interval conditioning designed to incinerate fat while preserving dense muscle mass.',
      duration: '8 Weeks',
      intensity: 'Maximum Burn',
      image: 'https://cdn.jiro.build/Morrison/image/p2.png'
    },
    {
      title: '1-on-1 Elite Coaching',
      desc: 'Comprehensive custom periodization, daily macro feedback, biometric tracking, and direct 24/7 access.',
      duration: 'Continuous',
      intensity: 'Bespoke VIP',
      image: 'https://cdn.jiro.build/Morrison/image/p3.png'
    },
    {
      title: 'Athletic Mobility & Core',
      desc: 'Bulletproof your shoulders, hips, and lower back with functional mobility and deep rotational strength.',
      duration: '6 Weeks',
      intensity: 'Restorative',
      image: 'https://cdn.jiro.build/Morrison/image/p4.png'
    }
  ];

  const pricingPlans = [
    {
      name: 'Foundation Phase',
      tagline: 'Ideal for establishing strict biomechanical form and steady initial body recomposition.',
      price: '$149',
      frequency: '/ month',
      features: [
        'Personalized 3-day workout split',
        'Custom macro targets & grocery list',
        'Weekly form check via video analysis',
        'Private member community portal'
      ]
    },
    {
      name: 'Total Transformation',
      tagline: 'Our premier flagship program for serious muscle gain and body recomposition.',
      price: '$289',
      frequency: '/ month',
      popular: true,
      features: [
        'Full 5-day periodized hypertrophy plan',
        'Dynamic weekly nutrition adjustments',
        'Bi-weekly 1-on-1 private strategy call',
        'Real-time WhatsApp form audits',
        'Exclusive recovery & supplementation protocols'
      ]
    },
    {
      name: 'VIP Executive 1-on-1',
      tagline: 'Full concierge training for executives, athletes, and high-performance individuals.',
      price: '$549',
      frequency: '/ month',
      features: [
        'Private in-person or live virtual sessions',
        'Bespoke travel & hotel training adaptations',
        'Direct 24/7 priority line with Coach Morrison',
        'Monthly bloodwork & biometric review sync'
      ]
    }
  ];

  const testimonials = [
    {
      name: 'Marcus Vance',
      role: 'Tech Executive',
      result: '-28 lbs Fat & +12 lbs Muscle in 16 Weeks',
      quote: 'Morrison eliminated all the guesswork. For the first time in ten years, I look and feel stronger in my 40s than I ever did in college.',
      avatar: 'https://cdn.jiro.build/Morrison/image/t1.png'
    },
    {
      name: 'Sarah Jenkins',
      role: 'Marathoner & Designer',
      result: '+45 lbs Deadlift PR & Zero Back Pain',
      quote: 'I had nagging lower back pain from sitting at a desk all day. Morrison rebuilt my core and glute activation from the ground up.',
      avatar: 'https://cdn.jiro.build/Morrison/image/t2.png'
    },
    {
      name: 'David Sterling',
      role: 'Founder',
      result: '18% Body Fat to 9.5% Shred',
      quote: 'The periodized nutrition and hypertrophy splits are second to none. The accountability alone is worth ten times the investment.',
      avatar: 'https://cdn.jiro.build/Morrison/image/t3.png'
    }
  ];

  return (
    <div className="min-h-screen bg-[#F4F5F2] text-[#2E332C] font-['Inter_Tight',Inter,system-ui,sans-serif] antialiased selection:bg-[#6F7D5F] selection:text-white">
      {/* Navigation */}
      <header className="sticky top-0 z-40 bg-[#F4F5F2]/90 backdrop-blur-md border-b border-[#2E332C]/10 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="font-['Anton',Impact,sans-serif] text-3xl tracking-wider text-[#2E332C] uppercase">
              MORRISON
            </span>
            <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-widest bg-[#6F7D5F]/15 text-[#2E332C] border border-[#6F7D5F]/30">
              Personal Trainer & Coach
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-xs uppercase font-bold tracking-widest text-[#2E332C]/70">
            <a href="#about" className="hover:text-[#2E332C] transition-colors">About</a>
            <a href="#programs" className="hover:text-[#2E332C] transition-colors">Programs</a>
            <a href="#pricing" className="hover:text-[#2E332C] transition-colors">Pricing</a>
            <a href="#results" className="hover:text-[#2E332C] transition-colors">Results</a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setModalOpen(true)}
              className="min-h-[44px] px-5 py-2.5 rounded-full bg-[#2E332C] hover:bg-[#1d211c] text-white text-xs font-bold uppercase tracking-widest transition-all shadow-md active:scale-95 flex items-center justify-center cursor-pointer"
            >
              Book Session
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden min-h-[44px] min-w-[44px] flex items-center justify-center p-2 text-[#2E332C] rounded-lg hover:bg-[#2E332C]/5 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden pt-4 pb-2 space-y-1 border-t border-[#2E332C]/10 mt-3 text-xs uppercase font-bold tracking-widest">
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="min-h-[44px] flex items-center px-2 py-1 text-[#2E332C] hover:bg-[#2E332C]/5 rounded-lg transition-colors">About</a>
            <a href="#programs" onClick={() => setMobileMenuOpen(false)} className="min-h-[44px] flex items-center px-2 py-1 text-[#2E332C] hover:bg-[#2E332C]/5 rounded-lg transition-colors">Programs</a>
            <a href="#pricing" onClick={() => setMobileMenuOpen(false)} className="min-h-[44px] flex items-center px-2 py-1 text-[#2E332C] hover:bg-[#2E332C]/5 rounded-lg transition-colors">Pricing</a>
            <a href="#results" onClick={() => setMobileMenuOpen(false)} className="min-h-[44px] flex items-center px-2 py-1 text-[#2E332C] hover:bg-[#2E332C]/5 rounded-lg transition-colors">Results</a>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="pt-12 sm:pt-20 pb-16 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#6F7D5F]/15 border border-[#6F7D5F]/30 text-[#2E332C] text-xs font-bold uppercase tracking-wider">
              <Flame className="w-3.5 h-3.5 text-[#6F7D5F]" />
              <span>Elite Personal Coaching & Nutrition</span>
            </div>

            <h1 className="font-['Anton',Impact,sans-serif] text-5xl sm:text-7xl md:text-8xl leading-[0.92] uppercase text-[#2E332C] tracking-tight">
              TRANSFORM YOUR BODY.<br />
              <span className="text-[#6F7D5F]">ELEVATE YOUR LIFE.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#2E332C]/80 max-w-xl font-normal leading-relaxed">
              No generic routines or fad diets. We build iron-clad strength, accelerate metabolic fat loss, and establish sustainable habits that last for life.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => setModalOpen(true)}
                className="px-8 py-4 rounded-full bg-[#2E332C] hover:bg-[#1a1e19] text-white font-bold text-sm uppercase tracking-wider flex items-center gap-2 transition-all shadow-lg active:scale-95"
              >
                <span>Claim Free Assessment</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="#programs"
                className="px-7 py-4 rounded-full border border-[#2E332C]/30 text-[#2E332C] hover:border-[#2E332C] font-bold text-sm uppercase tracking-wider transition-colors"
              >
                View Training Plans
              </a>
            </div>

            <div className="pt-6 flex items-center gap-6 text-xs text-[#2E332C]/70">
              <div className="flex items-center gap-1.5 font-bold">
                <Check className="w-4 h-4 text-[#6F7D5F]" />
                <span>NSCA-CPT Certified</span>
              </div>
              <div className="flex items-center gap-1.5 font-bold">
                <Check className="w-4 h-4 text-[#6F7D5F]" />
                <span>Precision Nutrition L2</span>
              </div>
              <div className="flex items-center gap-1.5 font-bold">
                <Check className="w-4 h-4 text-[#6F7D5F]" />
                <span>12+ Years Experience</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-[#2E332C] aspect-[4/5] border border-[#2E332C]/20">
              <img
                src="https://cdn.jiro.build/Morrison/image/h1.png"
                alt="Coach Morrison"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2E332C]/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="text-xs uppercase tracking-widest font-mono text-[#6F7D5F] font-bold block mb-1">
                  HEAD COACH & FOUNDER
                </span>
                <h3 className="font-['Anton',Impact,sans-serif] text-3xl uppercase tracking-wider">
                  COACH D. MORRISON
                </h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Infinite Metrics Marquee */}
      <section className="bg-[#2E332C] text-white py-8 overflow-hidden border-y border-[#2E332C]">
        <div className="flex items-center gap-12 whitespace-nowrap animate-marquee">
          {[...metrics, ...metrics].map((m, idx) => (
            <div key={idx} className="flex items-baseline gap-2">
              <span className="font-['Anton',Impact,sans-serif] text-4xl text-[#6F7D5F]">
                {m.value}
              </span>
              <span className="text-sm font-medium text-[#C6C6C6] uppercase tracking-wider">
                / {m.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Programs Section */}
      <section id="programs" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="max-w-2xl mb-16">
          <span className="text-xs uppercase font-bold tracking-widest text-[#6F7D5F] block mb-2">
            TAILORED PERFORMANCE
          </span>
          <h2 className="font-['Anton',Impact,sans-serif] text-4xl sm:text-6xl uppercase tracking-tight text-[#2E332C]">
            BUILT FOR YOUR SPECIFIC GOALS.
          </h2>
          <p className="text-base text-[#2E332C]/80 mt-3">
            Every body is unique. We conduct comprehensive biomechanical movement screens to construct programs tailored to your anatomy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {programs.map((p, idx) => (
            <div 
              key={idx}
              className="group bg-white rounded-2xl border border-[#2E332C]/10 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
            >
              <div className="relative aspect-[4/3] bg-zinc-200 overflow-hidden">
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#2E332C]/80 text-white text-[10px] font-bold uppercase tracking-wider backdrop-blur-sm">
                  {p.intensity}
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <span className="text-xs font-mono font-bold text-[#6F7D5F] block mb-1">
                    {p.duration}
                  </span>
                  <h3 className="font-['Anton',Impact,sans-serif] text-2xl uppercase tracking-wider text-[#2E332C]">
                    {p.title}
                  </h3>
                  <p className="text-xs text-[#2E332C]/70 mt-2 leading-relaxed">
                    {p.desc}
                  </p>
                </div>

                <button
                  onClick={() => setModalOpen(true)}
                  className="w-full py-2.5 rounded-xl border border-[#2E332C]/20 hover:border-[#2E332C] text-xs font-bold uppercase tracking-wider text-[#2E332C] hover:bg-[#2E332C] hover:text-white transition-colors"
                >
                  Learn More →
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Section (Accordion Style) */}
      <section id="pricing" className="py-24 px-6 bg-white border-t border-[#2E332C]/10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-xs uppercase font-bold tracking-widest text-[#6F7D5F] block mb-2">
              CLEAR & TRANSPARENT
            </span>
            <h2 className="font-['Anton',Impact,sans-serif] text-4xl sm:text-6xl uppercase tracking-tight text-[#2E332C]">
              MEMBERSHIP & TRAINING PACKAGES
            </h2>
            <p className="text-sm text-[#2E332C]/70 mt-3 max-w-xl mx-auto">
              Choose the level of accountability and frequency that aligns with your schedule and transformation goals.
            </p>
          </div>

          <div className="space-y-4">
            {pricingPlans.map((plan, idx) => (
              <div
                key={idx}
                className={`rounded-2xl border transition-all ${
                  activeAccordion === idx
                    ? 'border-[#2E332C] bg-[#F4F5F2]/50 shadow-md'
                    : 'border-[#2E332C]/10 bg-white hover:border-[#2E332C]/30'
                }`}
              >
                <button
                  onClick={() => setActiveAccordion(activeAccordion === idx ? null : idx)}
                  className="w-full p-6 sm:p-8 flex items-center justify-between text-left cursor-pointer"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                    <h3 className="font-['Anton',Impact,sans-serif] text-2xl uppercase tracking-wider text-[#2E332C]">
                      {plan.name}
                    </h3>
                    {plan.popular && (
                      <span className="inline-block px-3 py-1 rounded-full bg-[#6F7D5F] text-white text-[10px] font-bold uppercase tracking-widest self-start">
                        Most Popular
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <span className="font-['Anton',Impact,sans-serif] text-3xl text-[#2E332C]">
                        {plan.price}
                      </span>
                      <span className="text-xs text-[#2E332C]/60 block">{plan.frequency}</span>
                    </div>
                    <ChevronDown className={`w-5 h-5 text-[#2E332C] transition-transform ${activeAccordion === idx ? 'rotate-180' : ''}`} />
                  </div>
                </button>

                {activeAccordion === idx && (
                  <div className="px-6 sm:px-8 pb-8 pt-2 border-t border-[#2E332C]/10 space-y-6">
                    <p className="text-sm text-[#2E332C]/80">
                      {plan.tagline}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {plan.features.map((f, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs font-semibold text-[#2E332C]">
                          <Check className="w-4 h-4 text-[#6F7D5F] shrink-0" />
                          <span>{f}</span>
                        </div>
                      ))}
                    </div>

                    <button
                      onClick={() => setModalOpen(true)}
                      className="px-6 py-3 rounded-full bg-[#2E332C] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#1c201b] transition-colors"
                    >
                      Enroll in {plan.name} →
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="results" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="max-w-2xl mb-16">
          <span className="text-xs uppercase font-bold tracking-widest text-[#6F7D5F] block mb-2">
            PROVEN RESULTS
          </span>
          <h2 className="font-['Anton',Impact,sans-serif] text-4xl sm:text-6xl uppercase tracking-tight text-[#2E332C]">
            REAL CLIENT TRANSFORMATIONS.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div 
              key={idx}
              className="p-8 rounded-2xl bg-white border border-[#2E332C]/10 shadow-sm flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-1 text-[#6F7D5F]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#6F7D5F]">
                  {t.result}
                </div>
                <p className="text-sm text-[#2E332C]/80 leading-relaxed italic">
                  "{t.quote}"
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-[#2E332C]/10">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover border border-[#2E332C]/10"
                />
                <div>
                  <h4 className="font-bold text-sm text-[#2E332C]">{t.name}</h4>
                  <span className="text-[11px] text-[#2E332C]/60 block">{t.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA Banner */}
      <section className="bg-[#2E332C] text-white py-20 px-6 text-center">
        <div className="max-w-3xl mx-auto space-y-6">
          <span className="text-xs font-bold uppercase tracking-widest text-[#6F7D5F] block">
            LIMITED SESSIONS AVAILABLE
          </span>
          <h2 className="font-['Anton',Impact,sans-serif] text-4xl sm:text-6xl md:text-7xl uppercase tracking-tight">
            STOP WAITING. START TRAINING TODAY.
          </h2>
          <p className="text-[#C6C6C6] text-base max-w-xl mx-auto">
            Book a complimentary 20-minute fitness consultation and movement evaluation with Coach Morrison.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => setModalOpen(true)}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#6F7D5F] hover:bg-[#5e6b50] text-white font-bold text-sm uppercase tracking-wider transition-colors shadow-lg"
            >
              Book Complimentary Consultation
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 px-6 border-t border-[#2E332C]/10 text-xs font-medium text-[#2E332C]/60 max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>© 2026 Morrison Performance Coaching. All rights reserved.</div>
        <div className="flex items-center gap-6">
          <a href="#about" className="hover:text-[#2E332C]">About</a>
          <a href="#programs" className="hover:text-[#2E332C]">Programs</a>
          <a href="#pricing" className="hover:text-[#2E332C]">Pricing</a>
        </div>
      </footer>

      {/* Booking Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-md p-8 rounded-3xl bg-white text-[#2E332C] shadow-2xl">
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-5 right-5 text-zinc-400 hover:text-black font-bold text-lg"
            >
              ✕
            </button>
            <span className="text-xs font-bold uppercase tracking-widest text-[#6F7D5F] block mb-1">
              CONSULTATION INTAKE
            </span>
            <h3 className="font-['Anton',Impact,sans-serif] text-2xl uppercase tracking-wider mb-2">
              Book Your Free Assessment
            </h3>
            <p className="text-xs text-[#2E332C]/70 mb-6">
              Coach Morrison will review your athletic history and contact you to schedule your session.
            </p>
            <form onSubmit={(e) => { e.preventDefault(); alert('Session requested! Coach Morrison will contact you shortly.'); setModalOpen(false); }} className="space-y-4">
              <div>
                <label className="text-xs font-bold uppercase block mb-1">Full Name</label>
                <input required placeholder="Alex Turner" className="w-full px-4 py-2.5 rounded-xl border border-[#2E332C]/20 text-sm focus:outline-none focus:border-[#2E332C]" />
              </div>
              <div>
                <label className="text-xs font-bold uppercase block mb-1">Phone or Email</label>
                <input required placeholder="alex@email.com" className="w-full px-4 py-2.5 rounded-xl border border-[#2E332C]/20 text-sm focus:outline-none focus:border-[#2E332C]" />
              </div>
              <div>
                <label className="text-xs font-bold uppercase block mb-1">Primary Goal</label>
                <select className="w-full px-4 py-2.5 rounded-xl border border-[#2E332C]/20 text-sm focus:outline-none focus:border-[#2E332C]">
                  <option>Muscle Hypertrophy & Strength</option>
                  <option>Fat Loss & Body Recomposition</option>
                  <option>Mobility & Injury Rehabilitation</option>
                  <option>Executive VIP 1-on-1 Coaching</option>
                </select>
              </div>
              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-[#2E332C] text-white font-bold text-xs uppercase tracking-widest hover:bg-[#1a1e19] transition-colors mt-2"
              >
                Submit Consultation Request →
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
