"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Phone, ShieldCheck, Scale, Award, CheckCircle2 } from "lucide-react"

export function EnterpriseHero() {
  return (
    <section className="relative min-h-[calc(100vh-5rem)] lg:h-[calc(100vh-5rem)] lg:max-h-[780px] flex items-center bg-[#070f1a] text-white overflow-hidden border-b border-slate-800">
      {/* ========================================================================= */}
      {/* 1. DESKTOP LOGIPORT-STYLE DIAGONAL GEOMETRIC SPLIT (lg:block)             */}
      {/* ========================================================================= */}
      <div className="hidden lg:block absolute top-0 right-0 w-[56%] h-full z-0 overflow-hidden pointer-events-none">
        {/* Angled Photographic Canvas with Logiport polygon clip-path */}
        <div
          className="relative w-full h-full"
          style={{
            clipPath: "polygon(22% 0%, 100% 0%, 100% 100%, 0% 100%)",
          }}
        >
          <Image
            src="/assets/branding/hero-official.png"
            alt="Radiance Trucking Solutions Official Logistics Fleet"
            fill
            priority
            className="object-cover object-right-bottom scale-[1.02] transition-transform duration-1000 ease-out hover:scale-105"
          />
          {/* Subtle inner depth gradient along the diagonal edge */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#070f1a]/60 via-transparent to-black/20" />
        </div>

        {/* Dynamic Skewed Accent Bars along the seam (Logiport brand signature) */}
        <div
          className="absolute top-0 left-[20%] w-3 h-full bg-[#e31837] shadow-xl shadow-red-600/50 -skew-x-[12deg] z-10"
          style={{ transformOrigin: "top left" }}
        />
        <div
          className="absolute top-0 left-[18%] w-1.5 h-full bg-slate-700/80 -skew-x-[12deg] z-10"
          style={{ transformOrigin: "top left" }}
        />
      </div>

      {/* ========================================================================= */}
      {/* 2. MOBILE / TABLET FULL-BLEED BACKGROUND WITH OVERLAY (lg:hidden)        */}
      {/* ========================================================================= */}
      <div className="lg:hidden absolute inset-0 z-0">
        <Image
          src="/assets/branding/hero-official.png"
          alt="Radiance Trucking Solutions Official Logistics Fleet"
          fill
          priority
          className="object-cover object-right-bottom opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#070f1a] via-[#070f1a]/90 to-[#070f1a]/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070f1a] via-transparent to-[#070f1a]/40" />
      </div>

      {/* ========================================================================= */}
      {/* 3. HERO CONTENT CONTAINER (Gliding entrance with strict compliance)       */}
      {/* ========================================================================= */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-12 w-full">
        <div className="max-w-2xl lg:max-w-2xl animate-in fade-in slide-in-from-left-4 duration-700 ease-out">
          {/* Active 24/7 Dispatch Desk Status Beacon */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-red-500/30 bg-red-500/10 text-red-400 text-xs font-black tracking-wider uppercase mb-5 backdrop-blur-md shadow-sm">
            <span className="w-2.5 h-2.5 rounded-full bg-[#e31837] animate-pulse shadow-sm shadow-red-500" />
            <span>Active 24/7 Operations Desk • Kitchener, ON</span>
          </div>

          {/* Official Slogan Divider Bar (From Company Packet) */}
          <div className="flex items-center gap-3 mb-3.5">
            <div className="h-0.5 w-8 sm:w-12 bg-[#e31837] rounded-full" />
            <span className="text-xs sm:text-sm font-black tracking-widest uppercase text-slate-200">
              YOUR PARTNER BEHIND EVERY MILE.
            </span>
            <div className="h-0.5 w-8 sm:w-12 bg-slate-600 rounded-full" />
          </div>

          {/* High-Impact Headline (From Company Packet Page 1) */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.08] mb-4">
            SIMPLIFY OPERATIONS.<br />
            <span className="text-[#e31837]">
              FOCUS ON WHAT MOVES YOU FORWARD.
            </span>
          </h1>

          {/* Strict Operational Compliance Statement */}
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-6 max-w-xl font-normal">
            Professional dispatch coordination, broker administration, and billing support helping owner-operators and small fleets run smoothly and profitably.
            <strong className="block text-white font-semibold mt-1">
              We are not a freight broker. We are your trusted back-office operations partner.
            </strong>
          </p>

          {/* 3 Core Compliance Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-8 text-xs font-bold text-slate-200">
            <div className="flex items-center gap-2 bg-slate-900/80 border border-slate-800 rounded-xl p-2.5 backdrop-blur-sm">
              <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>100% Rate Con Proof</span>
            </div>
            <div className="flex items-center gap-2 bg-slate-900/80 border border-slate-800 rounded-xl p-2.5 backdrop-blur-sm">
              <Scale className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>0% Forced Dispatch</span>
            </div>
            <div className="flex items-center gap-2 bg-slate-900/80 border border-slate-800 rounded-xl p-2.5 backdrop-blur-sm">
              <Award className="w-4 h-4 text-[#e31837] flex-shrink-0" />
              <span>CVOR &amp; NSC Audit Ready</span>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#e31837] hover:bg-[#c41430] text-white font-black text-xs uppercase tracking-wider transition-all shadow-lg shadow-red-600/30 hover:shadow-red-600/50"
            >
              <span>Request Dispatch Rate</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="tel:15199376622"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider border border-slate-700 transition backdrop-blur-sm"
            >
              <Phone className="w-4 h-4 text-[#e31837]" />
              <span>Call Operations: +1 (519) 937-6622</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
