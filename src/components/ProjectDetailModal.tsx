import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Icon } from './ui/icon';
import { ProjectItem } from '../types';
import { MOTION_TOKENS } from '../styles/motion-tokens';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({ project, onClose }) => {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
      requestAnimationFrame(() => {
        dialogRef.current?.focus();
      });
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
      if (project && previouslyFocused && typeof previouslyFocused.focus === 'function') {
        previouslyFocused.focus();
      }
    };
  }, [project, onClose]);

  const highlights = project?.highlights ?? [
    'Engineered with disciplined state boundaries and predictable runtime performance.',
    'Accessible, responsive interface adhering to high-contrast typography standards.',
    'Modular client architecture designed for reliability and maintainability.',
  ];

  return (
    <AnimatePresence>
      {project && (
        <div
          data-lenis-prevent
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-10"
        >
          {/* Scrim / Backdrop with blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: MOTION_TOKENS.duration.fast }}
            onClick={onClose}
            className="absolute inset-0 bg-black/75 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            ref={dialogRef}
            tabIndex={-1}
            data-lenis-prevent
            role="dialog"
            aria-modal="true"
            aria-label={`${project.title} specifications`}
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{
              duration: MOTION_TOKENS.duration.base,
              ease: MOTION_TOKENS.ease.out,
            }}
            className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto overscroll-contain rounded-[2rem] bg-[#121214] border border-white/[0.15] p-8 md:p-10 shadow-[0_24px_80px_rgba(0,0,0,0.8)] z-10 text-white outline-none"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              aria-label="Close details dialog"
              className="apple-pressable absolute top-6 right-6 w-9 h-9 rounded-full bg-white/[0.08] hover:bg-white/[0.16] border border-white/[0.1] flex items-center justify-center text-white/80 hover:text-white transition-colors"
            >
              <Icon name="x" size="action" />
            </button>

            {/* Header Meta */}
            <div className="flex flex-wrap items-center gap-2.5 mb-4 pr-10">
              <span className="text-[11px] font-bold tracking-wider uppercase text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20">
                {project.category}
              </span>
              {project.badge && (
                <span className="text-[11px] font-semibold tracking-wider uppercase text-cyan-300 bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/20">
                  {project.badge}
                </span>
              )}
              <span className="text-xs text-[#86868b] font-mono">{project.year}</span>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">
              {project.title}
            </h2>
            <p className="text-base text-[#a1a1a6] font-medium mb-2">
              {project.tagline}
            </p>
            {project.role && (
              <p className="text-xs font-medium text-[#86868b] mb-6">
                Role: {project.role}
              </p>
            )}

            {/* Full Narrative */}
            <div className="space-y-4 text-sm text-[#a1a1a6] leading-relaxed mb-8">
              <p>{project.description}</p>
            </div>

            {/* Metrics Breakdown */}
            {project.metrics && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8 p-4 rounded-2xl bg-black/40 border border-white/[0.06]">
                {project.metrics.map((m, idx) => (
                  <div key={idx}>
                    <div className="text-[10px] uppercase font-bold tracking-wider text-[#6e6e73]">
                      {m.label}
                    </div>
                    <div className="text-base font-bold text-white mt-1">
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Engineering Highlights */}
            <div className="mb-8">
              <h4 className="text-xs uppercase font-bold tracking-wider text-[#86868b] mb-3">
                Key Architecture & Product Attributes
              </h4>
              <div className="space-y-2.5">
                {highlights.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-[#a1a1a6] leading-relaxed">
                    <Icon name="check-circle-2" size="action" className="text-emerald-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Technologies & Actions */}
            <div className="pt-6 border-t border-white/[0.08] flex flex-col gap-5">
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((t, idx) => (
                  <span key={idx} className="text-xs text-[#86868b] bg-white/[0.04] px-2.5 py-1 rounded-full border border-white/[0.06]">
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {project.caseStudy && (
                  <Link
                    to={`/projects/${project.id}`}
                    onClick={onClose}
                    className="apple-pressable inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black font-semibold text-xs tracking-tight hover:bg-[#e5e5ea]"
                  >
                    <span>Read Full Case Study</span>
                    <Icon name="arrow-right" size="action" />
                  </Link>
                )}

                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open live product for ${project.title}`}
                    className="apple-pressable inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/[0.08] border border-white/[0.12] text-white font-semibold text-xs tracking-tight hover:bg-white/[0.14]"
                  >
                    <span>Live Product</span>
                    <Icon name="external-link" size="action" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
