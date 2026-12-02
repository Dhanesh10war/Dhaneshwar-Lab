import React, { useState, useRef } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Icon } from '../components/ui/icon';
import { PROJECTS } from '../data/portfolio-data';
import { MOTION_TOKENS } from '../styles/motion-tokens';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export const CaseStudyPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const project = PROJECTS.find((p) => p.id === id);
  const shouldReduceMotion = useReducedMotion();
  const pageScopeRef = useRef<HTMLDivElement>(null);

  const [activeTradeoffIdx, setActiveTradeoffIdx] = useState<number>(0);

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
      }

      const sections = gsap.utils.toArray<HTMLElement>('.cs-reveal');
      sections.forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: MOTION_TOKENS.duration.base,
            ease: MOTION_TOKENS.ease.gsapOut,
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });
    },
    { scope: pageScopeRef, dependencies: [id] }
  );

  if (!project || !project.caseStudy) {
    return <Navigate to="/lab" replace />;
  }

  const cs = project.caseStudy;
  const activeTradeoff = cs.tradeoffs[activeTradeoffIdx] ?? cs.tradeoffs[0];

  return (
    <div ref={pageScopeRef} className="pt-28 pb-24 px-6 max-w-6xl mx-auto">
      {/* Top Breadcrumb */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <Link
          to="/lab"
          className="apple-pressable inline-flex items-center gap-2 text-xs font-medium text-[#86868b] hover:text-white transition-colors duration-150"
        >
          <Icon name="arrow-left" size="action" />
          <span>Back to Innovation Lab</span>
        </Link>

        <div className="flex items-center gap-2 text-xs text-[#6e6e73] font-mono">
          <span>{cs.version}</span>
          <span>/</span>
          <span>{cs.license} License</span>
        </div>
      </div>

      {/* Hero Header */}
      <header className="relative overflow-hidden rounded-[2.5rem] bg-[#0e1015] border border-white/[0.08] p-8 md:p-12 mb-12">
        <div className="absolute -top-40 -right-40 w-[520px] h-[520px] rounded-full bg-gradient-to-br from-sky-500/20 via-cyan-500/10 to-transparent blur-[120px] pointer-events-none" />

        <div className="relative z-10 max-w-4xl">
          <div className="flex flex-wrap items-center gap-2.5 mb-5">
            {project.badge && (
              <span className="text-[11px] font-bold tracking-wider uppercase text-sky-300 bg-sky-500/10 px-3 py-1 rounded-full border border-sky-500/20">
                {project.badge}
              </span>
            )}
            <span className="text-[11px] font-medium text-[#a1a1a6] bg-white/[0.05] px-3 py-1 rounded-full border border-white/[0.08]">
              {cs.role}
            </span>
            <span className="text-xs font-mono text-[#6e6e73]">{project.year}</span>
          </div>

          <h1 className="headline-title text-white tracking-tight font-semibold mb-4">
            {project.title}
          </h1>

          <p className="text-lg md:text-xl text-sky-300/90 font-medium mb-6 leading-snug">
            {project.tagline}
          </p>

          <p className="text-sm md:text-base text-[#a1a1a6] leading-relaxed mb-8 max-w-3xl">
            {cs.executivePitch}
          </p>

          {/* Primary External & Action Links */}
          <div className="flex flex-wrap items-center gap-3 mb-10">
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="apple-pressable inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black font-semibold text-xs tracking-tight hover:bg-[#e5e5ea]"
              >
                <span>Open Live Workbench</span>
                <Icon name="external-link" size="action" />
              </a>
            )}
          </div>

          {/* Tech Stack Tags */}
          <div className="flex flex-wrap gap-2 pt-6 border-t border-white/[0.07]">
            {project.tags.map((tag, idx) => (
              <span
                key={idx}
                className="text-xs text-[#a1a1a6] bg-white/[0.04] px-3 py-1 rounded-full border border-white/[0.06]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </header>

      {/* KPI Strip */}
      <section className="cs-reveal grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
        <div className="rounded-2xl bg-[#121214] border border-white/[0.08] p-5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#6e6e73] mb-1">
            Verification Depth
          </div>
          <div className="text-2xl font-bold text-white tracking-tight">433 Tests</div>
          <div className="text-xs text-[#86868b] mt-1">Across 44 automated suites</div>
        </div>
        <div className="rounded-2xl bg-[#121214] border border-white/[0.08] p-5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#6e6e73] mb-1">
            Entry Bundle
          </div>
          <div className="text-2xl font-bold text-white tracking-tight">12.58 kB gz</div>
          <div className="text-xs text-[#86868b] mt-1">36.57 kB raw entry chunk</div>
        </div>
        <div className="rounded-2xl bg-[#121214] border border-white/[0.08] p-5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#6e6e73] mb-1">
            Interactive Learning
          </div>
          <div className="text-2xl font-bold text-white tracking-tight">29 Lessons</div>
          <div className="text-xs text-[#86868b] mt-1">RAG Academy modules M0 to M8</div>
        </div>
        <div className="rounded-2xl bg-[#121214] border border-white/[0.08] p-5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#6e6e73] mb-1">
            Data Privacy
          </div>
          <div className="text-2xl font-bold text-emerald-400 tracking-tight">0 Server Egress</div>
          <div className="text-xs text-[#86868b] mt-1">100% browser Web Worker & WASM</div>
        </div>
      </section>

      {/* Product Workbench Showcase */}
      {project.image && (
        <section className="cs-reveal mb-16">
          <div className="rounded-[2rem] bg-[#0b0c10] border border-white/[0.08] p-3 md:p-5 shadow-2xl overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-2 px-2 pb-3 mb-3 border-b border-white/[0.06] text-xs text-[#86868b]">
              <span className="font-medium text-white">ChunkLens Product Overview</span>
              <span className="font-mono text-[11px] text-emerald-400">
                100% client-side execution
              </span>
            </div>
            <img
              src={project.image}
              alt={`${project.title} landing interface showing live RecursiveCharacter splitting and BPE token distribution`}
              loading="lazy"
              className="w-full h-auto rounded-xl border border-white/[0.06] block"
            />
          </div>
        </section>
      )}

      {/* 1. Problem Discovery & Market Insight */}
      <section className="cs-reveal mb-16">
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 text-xs uppercase font-bold tracking-widest text-[#86868b] mb-2">
            <Icon name="compass" size="action" className="text-sky-400" />
            <span>01 Problem Discovery</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-semibold text-white tracking-tight">
            Market Insight & Pipeline Pain Points
          </h2>
        </div>

        <div className="space-y-3">
          {cs.problems.map((row, idx) => (
            <div
              key={idx}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 rounded-2xl bg-[#121214] border border-white/[0.08] p-5 md:p-6"
            >
              <div className="md:col-span-3">
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#6e6e73] mb-1">
                  Pain Point
                </div>
                <h3 className="text-sm font-semibold text-white">{row.painPoint}</h3>
              </div>
              <div className="md:col-span-4">
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#6e6e73] mb-1">
                  Root Cause
                </div>
                <p className="text-xs text-[#86868b] leading-relaxed">{row.rootCause}</p>
              </div>
              <div className="md:col-span-5">
                <div className="text-[10px] font-bold uppercase tracking-wider text-sky-400 mb-1">
                  ChunkLens Product Solution
                </div>
                <p className="text-xs text-[#d1d1d6] leading-relaxed">{row.solution}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Product Strategy & Key Tradeoffs */}
      <section className="cs-reveal mb-16">
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 text-xs uppercase font-bold tracking-widest text-[#86868b] mb-2">
            <Icon name="target" size="action" className="text-purple-400" />
            <span>02 Product Strategy</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-semibold text-white tracking-tight">
            Architectural & Scope Tradeoffs
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Selector List */}
          <div
            role="tablist"
            aria-label="Product strategy tradeoffs"
            className="lg:col-span-5 flex flex-col gap-2"
          >
            {cs.tradeoffs.map((t, idx) => {
              const isSelected = idx === activeTradeoffIdx;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTradeoffIdx(idx)}
                  className={`apple-pressable text-left rounded-2xl p-4 border transition-colors duration-150 ${
                    isSelected
                      ? 'bg-[#181a22] border-sky-500/40 text-white'
                      : 'bg-[#121214] border-white/[0.07] text-[#86868b] hover:text-white hover:border-white/[0.15]'
                  }`}
                >
                  <div className="text-[10px] font-mono uppercase tracking-wider text-[#6e6e73] mb-1">
                    Tradeoff 0{idx + 1}
                  </div>
                  <div className="text-sm font-semibold tracking-tight">{t.title}</div>
                </button>
              );
            })}
          </div>

          {/* Detail Card */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTradeoff.id}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
                transition={{
                  duration: MOTION_TOKENS.duration.fast,
                  ease: MOTION_TOKENS.ease.out,
                }}
                className="rounded-[2rem] bg-[#121214] border border-white/[0.09] p-7 md:p-8 space-y-6"
              >
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-sky-400 bg-sky-500/10 px-3 py-1 rounded-full border border-sky-500/20">
                    Strategic Decision
                  </span>
                  <h3 className="text-xl font-semibold text-white tracking-tight mt-4 mb-2">
                    {activeTradeoff.title}
                  </h3>
                  <p className="text-sm text-[#d1d1d6] leading-relaxed">
                    {activeTradeoff.decision}
                  </p>
                </div>

                <div className="pt-5 border-t border-white/[0.06]">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#86868b] mb-2">
                    Why This Wins
                  </div>
                  <p className="text-sm text-[#a1a1a6] leading-relaxed">
                    {activeTradeoff.rationale}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-black/40 border border-white/[0.06]">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-amber-400 mb-1">
                    Guardrail & Honest Scope
                  </div>
                  <p className="text-xs text-[#a1a1a6] leading-relaxed">
                    {activeTradeoff.guardrail}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 3. Core Product Capabilities */}
      <section className="cs-reveal mb-16">
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 text-xs uppercase font-bold tracking-widest text-[#86868b] mb-2">
            <Icon name="layers" size="action" className="text-emerald-400" />
            <span>03 Core Capabilities</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-semibold text-white tracking-tight">
            System Modules & Workbench Features
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cs.capabilities.map((cap) => (
            <div
              key={cap.id}
              className="rounded-[2rem] bg-[#121214] border border-white/[0.08] p-7 flex flex-col justify-between"
            >
              <div>
                <div className="w-11 h-11 rounded-2xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center mb-5 text-sky-400">
                  <Icon name={cap.icon} size="standard" />
                </div>
                <h3 className="text-lg font-semibold text-white tracking-tight mb-2">
                  {cap.title}
                </h3>
                <p className="text-xs text-[#86868b] leading-relaxed mb-5">
                  {cap.summary}
                </p>
              </div>

              <ul className="space-y-2 pt-4 border-t border-white/[0.06]">
                {cap.details.map((detail, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-xs text-[#a1a1a6] leading-relaxed"
                  >
                    <Icon
                      name="check"
                      size={14}
                      className="text-emerald-400 shrink-0 mt-0.5"
                    />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Product Rigor, Iteration & Verified Outcomes */}
      <section className="cs-reveal mb-16">
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 text-xs uppercase font-bold tracking-widest text-[#86868b] mb-2">
            <Icon name="gauge" size="action" className="text-cyan-400" />
            <span>04 Verification & Hardening</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-semibold text-white tracking-tight">
            Audited Outcomes Across v0.1.0 to v1.0.0
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {cs.outcomes.map((outcome, idx) => (
            <div
              key={idx}
              className="rounded-[2rem] bg-[#121214] border border-white/[0.08] p-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#86868b]">
                  {outcome.category}
                </span>
                <span className="text-[11px] font-mono font-semibold text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-full">
                  {outcome.metricBadge}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-white tracking-tight mb-3">
                {outcome.headline}
              </h3>
              <p className="text-xs text-[#a1a1a6] leading-relaxed">
                {outcome.details}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Three-Surface Architecture & Next Horizon */}
      <section className="cs-reveal grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Three Surfaces */}
        <div className="lg:col-span-7 rounded-[2rem] bg-[#121214] border border-white/[0.08] p-7 md:p-8">
          <div className="flex items-center gap-2 text-xs uppercase font-bold tracking-widest text-[#86868b] mb-4">
            <Icon name="blocks" size="action" className="text-sky-400" />
            <span>Three-Surface Architecture</span>
          </div>
          <div className="space-y-4">
            {cs.surfaces.map((surface, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-black/40 border border-white/[0.06] p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                  <span className="text-sm font-semibold text-white">{surface.title}</span>
                  <code className="text-[11px] font-mono text-sky-300 bg-sky-500/10 px-2 py-0.5 rounded">
                    {surface.route}
                  </code>
                </div>
                <p className="text-xs text-[#86868b] leading-relaxed">
                  {surface.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* GTM & Roadmap */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-[2rem] bg-[#121214] border border-white/[0.08] p-7">
            <div className="flex items-center gap-2 text-xs uppercase font-bold tracking-widest text-[#86868b] mb-4">
              <Icon name="rocket" size="action" className="text-amber-400" />
              <span>Launch & Distribution Readiness</span>
            </div>
            <ul className="space-y-2.5">
              {cs.distributionAssets.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-xs text-[#a1a1a6] leading-relaxed"
                >
                  <Icon
                    name="check-circle-2"
                    size={15}
                    className="text-sky-400 shrink-0 mt-0.5"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[2rem] bg-[#121214] border border-white/[0.08] p-7">
            <div className="flex items-center gap-2 text-xs uppercase font-bold tracking-widest text-[#86868b] mb-4">
              <Icon name="terminal" size="action" className="text-purple-400" />
              <span>Next Horizon Roadmap</span>
            </div>
            <ul className="space-y-2.5">
              {cs.nextHorizon.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-xs text-[#a1a1a6] leading-relaxed"
                >
                  <span className="text-[11px] font-mono text-purple-300 font-bold mt-0.5">
                    0{idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};
