import React from 'react';
import { Player } from '../types/game';

interface ScoreboardRibbonProps {
  players: Player[];
  activePlayerIndex: number;
}

export const ScoreboardRibbon: React.FC<ScoreboardRibbonProps> = ({ players, activePlayerIndex }) => {
  return (
    <div className={`grid gap-space-xs mb-space-md ${players.length === 1 ? 'grid-cols-1' : players.length === 2 ? 'grid-cols-2' : 'grid-cols-3'}`}>
      {players.map((p, idx) => {
        const isActive = idx === activePlayerIndex;
        return (
          <div
            key={p.id}
            className={`relative rounded-xl p-space-sm flex items-center gap-2 overflow-hidden transition-all duration-300 ${
              isActive
                ? 'bg-surface-container-lowest shadow-sm ring-1 ring-primary/30'
                : 'bg-surface-container-lowest/80 opacity-80'
            }`}
          >
            {/* Top gradient highlight for active player */}
            {isActive && (
              <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-primary to-secondary" />
            )}

            <div className="relative flex-shrink-0">
              <img
                src={p.avatar}
                alt={p.name}
                className="w-8 h-8 rounded-full object-cover shadow-sm bg-surface-container"
              />
              {isActive && (
                <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-primary rounded-full ring-2 ring-surface-container-lowest animate-pulse" />
              )}
            </div>

            <div className="min-w-0 flex-1">
              <div className={`font-jakarta text-xs font-semibold truncate ${isActive ? 'text-on-surface' : 'text-on-surface-variant'}`}>
                {p.name}
              </div>
              <div className={`font-montserrat font-bold text-sm leading-none ${isActive ? 'text-primary' : 'text-on-surface'}`}>
                {p.score}
                <span className="font-jakarta text-[10px] text-on-surface-variant ml-0.5 font-normal">pts</span>
              </div>
            </div>

            {/* Streak badge */}
            {p.streak > 1 && (
              <span className="px-1.5 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed text-[9px] font-bold">
                🔥{p.streak}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
};
