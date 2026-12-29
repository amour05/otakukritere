import React from 'react';
import { Criteria } from '../types/game';

interface CriteriaCardProps {
  criterion: Criteria;
  index: number;
}

export const CriteriaCard: React.FC<CriteriaCardProps> = ({ criterion, index }) => {
  // Category label translation & colors
  const categoryMeta: Record<string, { label: string; dotColor: string }> = {
    universe: { label: 'Univers / Œuvre', dotColor: 'bg-primary' },
    physical: { label: 'Attribut Physique', dotColor: 'bg-secondary' },
    power: { label: 'Pouvoir & Capacité', dotColor: 'bg-tertiary' },
    role: { label: 'Rôle & Statut', dotColor: 'bg-primary-container' },
    chaos: { label: 'Critère Chaos', dotColor: 'bg-error' },
  };

  const meta = categoryMeta[criterion.category] || { label: 'Critère', dotColor: 'bg-primary' };

  return (
    <div className="relative bg-surface-container-lowest rounded-xl p-space-md shadow-sm transition-all duration-200 active:scale-[0.99] flex items-center justify-between border border-surface-container-high/40">
      <div className="flex flex-col pr-2">
        <div className="flex items-center gap-1.5 mb-1">
          <span className={`w-1.5 h-1.5 rounded-full ${meta.dotColor}`} />
          <span className="font-montserrat font-bold text-[10px] text-on-surface-variant tracking-wider uppercase">
            Critère 0{index + 1} • {meta.label}
          </span>
        </div>
        <span className="font-montserrat font-bold text-base text-on-surface">
          {criterion.label}
        </span>
      </div>

      <div className="w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center text-primary flex-shrink-0 shadow-sm">
        <span className="material-symbols-outlined text-[20px]">{criterion.icon}</span>
      </div>
    </div>
  );
};
