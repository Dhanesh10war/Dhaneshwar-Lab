import React from 'react';
import { BentoCard } from './BentoCard';
import { PROJECTS } from '../data/portfolio-data';
import { ProjectItem, Category } from '../types';

interface BentoGridProps {
  onSelectProject: (project: ProjectItem) => void;
  selectedCategory: string;
  onCategoryChange: (cat: string) => void;
}

export const BentoGrid: React.FC<BentoGridProps> = ({
  onSelectProject,
  selectedCategory,
  onCategoryChange,
}) => {
  const categories: { id: Category; label: string }[] = [
    { id: 'all', label: 'All Releases' },
    { id: 'products', label: 'Products' },
  ];

  const filteredProjects = PROJECTS.filter((p) => {
    if (selectedCategory === 'all') {
      return true;
    }
    return p.category === selectedCategory;
  });

  const isSingleFeatured = filteredProjects.length === 1;

  return (
    <section id="showcase" className="py-16 border-t border-white/[0.06]">
      {/* Header and Filter Controls */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <div className="text-xs uppercase font-bold tracking-widest text-[#86868b] mb-2">
            Verified Releases
          </div>
          <h2 className="headline-title text-white">
            Shipped Products & Systems.
          </h2>
        </div>

        {/* Filter Pills */}
        {categories.length > 1 && (
          <div className="flex items-center gap-1.5 p-1 rounded-full bg-[#161618] border border-white/[0.08] self-start md:self-auto overflow-x-auto">
            {categories.map((c) => {
              const isActive = selectedCategory === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => onCategoryChange(c.id)}
                  className={`apple-pressable px-4 py-1.5 rounded-full text-xs font-medium tracking-tight whitespace-nowrap transition-colors ${
                    isActive
                      ? 'bg-white text-black font-semibold'
                      : 'text-[#86868b] hover:text-white'
                  }`}
                >
                  {c.label}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Responsive Bento Layout */}
      <div
        className={`grid gap-6 ${
          isSingleFeatured
            ? 'grid-cols-1'
            : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
        }`}
      >
        {filteredProjects.map((project, idx) => (
          <BentoCard
            key={project.id}
            project={project}
            onSelect={onSelectProject}
            isLarge={!isSingleFeatured && Boolean(project.featured && idx === 0)}
            isWide={!isSingleFeatured && selectedCategory === 'all' && idx === 2}
          />
        ))}
      </div>
    </section>
  );
};
