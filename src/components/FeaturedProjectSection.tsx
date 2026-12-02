import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Icon } from './ui/icon';
import { ProjectItem } from '../types';
import { MOTION_TOKENS } from '../styles/motion-tokens';

interface FeaturedProjectSectionProps {
  project: ProjectItem;
  onInspect: (project: ProjectItem) => void;
}

interface PreviewPreset {
  id: string;
  label: string;
  algorithm: string;
  chunks: {
    id: string;
    label: string;
    tokens: number;
    chars: number;
    overlapTokens: number;
    cutReason: string;
    snippet: string;
    bandClass: string;
  }[];
  costPer10k: string;
  continuity: string;
}

const CHUNKLENS_PREVIEW_PRESETS: PreviewPreset[] = [
  {
    id: 'recursive',
    label: 'Recursive',
    algorithm: 'LangChain Hierarchy (Double Newline / Sentence)',
    costPer10k: '$0.42',
    continuity: '0.31 Cosine Adj.',
    chunks: [
      {
        id: 'C-01',
        label: 'Chunk 01',
        tokens: 184,
        chars: 812,
        overlapTokens: 0,
        cutReason: 'Paragraph boundary',
        snippet: 'Client-side BPE counting aligns ingestion budgets before vector indexing.',
        bandClass: 'border-sky-500/30 bg-sky-500/10 text-sky-300',
      },
      {
        id: 'C-02',
        label: 'Chunk 02',
        tokens: 196,
        chars: 864,
        overlapTokens: 32,
        cutReason: 'Sentence boundary (32 tok overlap)',
        snippet: 'Overlap ribbons highlight cross-boundary continuity across adjacent segments.',
        bandClass: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-300',
      },
      {
        id: 'C-03',
        label: 'Chunk 03',
        tokens: 171,
        chars: 749,
        overlapTokens: 28,
        cutReason: 'Section termination',
        snippet: 'N x N TF-IDF matrix flags redundant overlap exceeding 70 percent threshold.',
        bandClass: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
      },
    ],
  },
  {
    id: 'markdown',
    label: 'Markdown AST',
    algorithm: 'Header Breadcrumbs + Fenced Code Protection',
    costPer10k: '$0.39',
    continuity: '0.24 Cosine Adj.',
    chunks: [
      {
        id: 'M-01',
        label: 'H1 > H2 Spec',
        tokens: 162,
        chars: 710,
        overlapTokens: 0,
        cutReason: 'Heading H2 boundary',
        snippet: '[Architecture > Tokenization] Exact o200k_base and cl100k_base WebAssembly engine.',
        bandClass: 'border-indigo-500/30 bg-indigo-500/10 text-indigo-300',
      },
      {
        id: 'M-02',
        label: 'Code Fence Safe',
        tokens: 214,
        chars: 902,
        overlapTokens: 0,
        cutReason: 'Atomic fenced block preserved',
        snippet: 'Protected TypeScript splitter block kept intact without mid-syntax shear.',
        bandClass: 'border-sky-500/30 bg-sky-500/10 text-sky-300',
      },
      {
        id: 'M-03',
        label: 'H2 > Security',
        tokens: 148,
        chars: 645,
        overlapTokens: 16,
        cutReason: 'Heading H2 boundary',
        snippet: '[Architecture > CSP] Zero document egress verified via automated Playwright checks.',
        bandClass: 'border-teal-500/30 bg-teal-500/10 text-teal-300',
      },
    ],
  },
  {
    id: 'tabular',
    label: 'Tabular CSV',
    algorithm: 'Schema-Prepended Record Grouping',
    costPer10k: '$0.46',
    continuity: '0.18 Cosine Adj.',
    chunks: [
      {
        id: 'T-01',
        label: 'Rows 1 to 12',
        tokens: 205,
        chars: 880,
        overlapTokens: 18,
        cutReason: 'Schema header prepended',
        snippet: 'Header: model, encoding, isExact, cost_per_1m | Row 1..12 preserved with keys.',
        bandClass: 'border-amber-500/30 bg-amber-500/10 text-amber-300',
      },
      {
        id: 'T-02',
        label: 'Rows 13 to 24',
        tokens: 202,
        chars: 868,
        overlapTokens: 18,
        cutReason: 'Schema header prepended',
        snippet: 'Header: model, encoding, isExact, cost_per_1m | Prevents orphaned tabular values.',
        bandClass: 'border-sky-500/30 bg-sky-500/10 text-sky-300',
      },
      {
        id: 'T-03',
        label: 'Rows 25 to 34',
        tokens: 168,
        chars: 724,
        overlapTokens: 18,
        cutReason: 'EOF clean flush',
        snippet: 'RFC-4180 formula-sanitized export ready for deterministic RAG indexing.',
        bandClass: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
      },
    ],
  },
];

export const FeaturedProjectSection: React.FC<FeaturedProjectSectionProps> = ({
  project,
  onInspect,
}) => {
  const [previewSurface, setPreviewSurface] = useState<'screenshot' | 'simulation'>(
    project.image ? 'screenshot' : 'simulation'
  );
  const [activePresetId, setActivePresetId] = useState<string>('recursive');
  const shouldReduceMotion = useReducedMotion();

  const activePreset =
    CHUNKLENS_PREVIEW_PRESETS.find((p) => p.id === activePresetId) ??
    CHUNKLENS_PREVIEW_PRESETS[0];

  return (
    <section
      id="flagship-release"
      className="py-24 px-6 max-w-6xl mx-auto border-t border-white/[0.06]"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <div className="inline-flex items-center gap-2 text-xs uppercase font-bold tracking-widest text-[#86868b] mb-2">
            <Icon name="rocket" size="action" className="text-sky-400" />
            <span>Shipped Flagship Product</span>
          </div>
          <h2 className="headline-title text-white">
            Featured Case Study
          </h2>
        </div>

        <Link
          to={`/projects/${project.id}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400 hover:text-sky-300 transition-colors apple-pressable"
        >
          <span>Explore Full Case Study</span>
          <Icon name="arrow-right" size="action" />
        </Link>
      </div>

      <div className="relative overflow-hidden rounded-[2.5rem] bg-[#0e1015] border border-white/[0.09] p-8 md:p-11">
        {/* Restrained Ambient Glow */}
        <div className="absolute -top-40 -right-40 w-[520px] h-[520px] rounded-full bg-gradient-to-br from-sky-500/15 via-cyan-500/10 to-transparent blur-[110px] pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Product Overview & Actions */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-2.5 mb-4">
                {project.badge && (
                  <span className="text-[11px] font-bold tracking-wider uppercase text-sky-300 bg-sky-500/10 px-3 py-1 rounded-full border border-sky-500/20">
                    {project.badge}
                  </span>
                )}
                {project.role && (
                  <span className="text-[11px] font-medium text-[#a1a1a6] bg-white/[0.05] px-3 py-1 rounded-full border border-white/[0.08]">
                    {project.role}
                  </span>
                )}
                <span className="text-xs font-mono text-[#6e6e73]">{project.year}</span>
              </div>

              <h3 className="text-3xl md:text-4xl font-semibold tracking-tight text-white mb-3">
                {project.title}
              </h3>

              <p className="text-base font-medium text-sky-300/90 mb-4 leading-snug">
                {project.tagline}
              </p>

              <p className="text-sm text-[#a1a1a6] leading-relaxed mb-6">
                {project.description}
              </p>

              {/* Key Highlights */}
              {project.highlights && (
                <div className="space-y-2.5 mb-7">
                  {project.highlights.slice(0, 3).map((highlight, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 text-xs text-[#86868b] leading-relaxed"
                    >
                      <Icon
                        name="check-circle-2"
                        size="action"
                        className="text-emerald-400 shrink-0 mt-0.5"
                      />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Verified Metric Pills */}
            {project.metrics && (
              <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-black/40 border border-white/[0.06]">
                {project.metrics.map((m, idx) => (
                  <div key={idx}>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-[#6e6e73]">
                      {m.label}
                    </div>
                    <div className="text-sm md:text-base font-bold text-white mt-1">
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to={`/projects/${project.id}`}
                className="apple-pressable inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black font-semibold text-xs tracking-tight hover:bg-[#e5e5ea]"
              >
                <span>Read PM Case Study</span>
                <Icon name="arrow-right" size="action" />
              </Link>

              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="apple-pressable inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/[0.08] border border-white/[0.12] hover:bg-white/[0.14] text-white font-medium text-xs tracking-tight transition-colors duration-150"
                >
                  <span>Live Workbench</span>
                  <Icon name="external-link" size="action" />
                </a>
              )}

              <button
                type="button"
                onClick={() => onInspect(project)}
                className="apple-pressable inline-flex items-center gap-1.5 px-4 py-3 rounded-full bg-transparent border border-white/[0.08] hover:border-white/[0.18] text-[#86868b] hover:text-white font-medium text-xs tracking-tight transition-colors duration-150"
              >
                <Icon name="eye" size="action" />
                <span>Quick Specs</span>
              </button>
            </div>
          </div>

          {/* Right Column: Product UI & Interactive Preview */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl bg-[#07080b] border border-white/[0.08] p-5 md:p-6 shadow-2xl">
              {/* Simulated Workbench Top Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/[0.06]">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-sky-500/10 border border-sky-500/20 flex items-center justify-center">
                    <Icon name="scissors" size={14} className="text-sky-400" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-white tracking-tight">
                      ChunkLens Workbench
                    </div>
                    <div className="text-[11px] text-[#6e6e73]">
                      {previewSurface === 'screenshot'
                        ? 'Production UI Interface'
                        : 'Interactive Splitter Simulation'}
                    </div>
                  </div>
                </div>

                {/* Surface Switcher */}
                {project.image && (
                  <div
                    role="tablist"
                    aria-label="Preview view switcher"
                    className="flex items-center gap-1 p-1 rounded-full bg-[#121318] border border-white/[0.08]"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={previewSurface === 'screenshot'}
                      onClick={() => setPreviewSurface('screenshot')}
                      className={`apple-pressable px-3 py-1 rounded-full text-[11px] font-medium transition-colors duration-150 ${
                        previewSurface === 'screenshot'
                          ? 'bg-white text-black font-semibold'
                          : 'text-[#86868b] hover:text-white'
                      }`}
                    >
                      Product UI
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={previewSurface === 'simulation'}
                      onClick={() => setPreviewSurface('simulation')}
                      className={`apple-pressable px-3 py-1 rounded-full text-[11px] font-medium transition-colors duration-150 ${
                        previewSurface === 'simulation'
                          ? 'bg-white text-black font-semibold'
                          : 'text-[#86868b] hover:text-white'
                      }`}
                    >
                      Splitter Lab
                    </button>
                  </div>
                )}
              </div>

              {previewSurface === 'screenshot' && project.image ? (
                <div className="space-y-4">
                  <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-black">
                    <img
                      src={project.image}
                      alt={`${project.title} editorial landing page with live interactive RAG chunking preview`}
                      loading="lazy"
                      className="w-full h-auto block object-cover"
                    />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#86868b] px-1">
                    <span>Editorial Landing & Live Playground (/)</span>
                    <button
                      type="button"
                      onClick={() => setPreviewSurface('simulation')}
                      className="text-sky-400 hover:text-sky-300 font-medium transition-colors"
                    >
                      Inspect algorithm simulation
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  {/* Algorithm Mode Switcher */}
                  <div
                    role="tablist"
                    aria-label="Chunking algorithm preview modes"
                    className="flex items-center gap-1 p-1 rounded-full bg-[#121318] border border-white/[0.08] mb-4 w-fit"
                  >
                    {CHUNKLENS_PREVIEW_PRESETS.map((preset) => {
                      const isActive = preset.id === activePresetId;
                      return (
                        <button
                          key={preset.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => setActivePresetId(preset.id)}
                          className={`apple-pressable px-3 py-1 rounded-full text-[11px] font-medium transition-colors duration-150 ${
                            isActive
                              ? 'bg-white text-black font-semibold'
                              : 'text-[#86868b] hover:text-white'
                          }`}
                        >
                          {preset.label}
                        </button>
                      );
                    })}
                  </div>

                  {/* Active Strategy Telemetry Row */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4 px-3 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.05] text-[11px]">
                    <span className="text-[#a1a1a6] font-mono truncate">
                      {activePreset.algorithm}
                    </span>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="text-emerald-400 font-semibold">
                        {activePreset.costPer10k} / 10k docs
                      </span>
                      <span className="text-[#86868b] font-mono">
                        {activePreset.continuity}
                      </span>
                    </div>
                  </div>

                  {/* Simulated Chunk Stream */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activePreset.id}
                      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
                      transition={{
                        duration: MOTION_TOKENS.duration.fast,
                        ease: MOTION_TOKENS.ease.out,
                      }}
                      className="space-y-3"
                    >
                      {activePreset.chunks.map((chunk) => (
                        <div
                          key={chunk.id}
                          className="rounded-2xl bg-[#111319] border border-white/[0.07] p-3.5"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                            <div className="flex items-center gap-2">
                              <span
                                className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border ${chunk.bandClass}`}
                              >
                                {chunk.label}
                              </span>
                              <span className="text-[11px] font-mono text-[#6e6e73]">
                                {chunk.cutReason}
                              </span>
                            </div>
                            <div className="flex items-center gap-2 text-[11px] font-mono text-[#a1a1a6]">
                              <span>{chunk.tokens} tok</span>
                              <span className="text-[#6e6e73]">
                                ({chunk.chars} ch)
                              </span>
                            </div>
                          </div>
                          <p className="text-xs text-[#a1a1a6] leading-relaxed font-mono">
                            {chunk.snippet}
                          </p>
                        </div>
                      ))}
                    </motion.div>
                  </AnimatePresence>
                </>
              )}

              {/* Privacy & Client-Side Footer Strip */}
              <div className="mt-4 pt-3 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#6e6e73]">
                <div className="flex items-center gap-1.5 text-emerald-400/90">
                  <Icon name="lock" size={13} />
                  <span>Zero server egress: Web Worker + o200k_base WASM</span>
                </div>
                <span className="font-mono">MIT Open Source</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
