import React from 'react';
import { useGame } from '../context/GameContext';

export const GameOverModal: React.FC = () => {
  const { isGameOver, players, restartGame, setCurrentPage } = useGame();

  if (!isGameOver) return null;

  // Sort players by score descending
  const ranked = [...players].sort((a, b) => b.score - a.score);
  const winner = ranked[0];
  const runnerUp = ranked[1];
  const third = ranked[2];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-on-surface/50 backdrop-blur-lg p-4 animate-fadeIn">
      <div className="w-full max-w-md bg-surface rounded-3xl shadow-2xl p-space-lg flex flex-col max-h-[92vh] overflow-y-auto border border-surface-container-high/60 relative">
        {/* Luminous glow */}
        <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-64 h-48 bg-primary/20 rounded-full blur-3xl pointer-events-none" />

        <div className="text-center mt-space-xs mb-space-md relative z-10">
          <div className="inline-flex items-center gap-1 px-space-md py-1 rounded-full bg-surface-container-high text-on-surface-variant font-montserrat font-bold text-[11px] uppercase tracking-wider mb-2">
            <span className="material-symbols-outlined text-[15px] text-tertiary">check_circle</span>
            <span>Partie Terminée</span>
          </div>
          <h2 className="font-montserrat font-extrabold text-3xl text-on-surface tracking-tight">
            Podium Final
          </h2>
          <p className="font-jakarta text-xs text-on-surface-variant mt-1">
            Victoire légendaire dans l'arène des critères !
          </p>
        </div>

        {/* Podium Top 3 */}
        <div className="relative bg-surface-container-lowest rounded-2xl p-space-md shadow-md mb-space-md border border-surface-container">
          <div className="grid grid-cols-3 gap-2 items-end pt-4 pb-1">
            {/* 2nd Place */}
            {runnerUp ? (
              <div className="flex flex-col items-center text-center">
                <div className="relative mb-1">
                  <div className="w-14 h-14 rounded-full overflow-hidden shadow-sm bg-surface-container p-0.5">
                    <img src={runnerUp.avatar} alt={runnerUp.name} className="w-full h-full rounded-full object-cover" />
                  </div>
                  <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-surface-container-highest text-on-surface flex items-center justify-center font-montserrat font-bold text-[10px] shadow-sm">
                    2
                  </span>
                </div>
                <p className="font-jakarta font-bold text-xs text-on-surface truncate w-full px-1">
                  {runnerUp.name}
                </p>
                <span className="font-montserrat font-extrabold text-sm text-on-surface mt-0.5">
                  {runnerUp.score} <span className="text-[10px] font-normal text-on-surface-variant">pts</span>
                </span>
                <div className="w-full h-14 bg-surface-container-low rounded-t-lg mt-2 flex items-center justify-center">
                  <span className="material-symbols-outlined text-outline-variant text-[20px]">military_tech</span>
                </div>
              </div>
            ) : <div />}

            {/* 1st Place Champion */}
            {winner && (
              <div className="flex flex-col items-center text-center relative -top-3">
                <div className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-gradient-to-tr from-primary to-secondary text-on-primary shadow-md mb-1 animate-bounce">
                  <span className="material-symbols-outlined text-[18px]">workspace_premium</span>
                </div>
                <div className="relative mb-1">
                  <div className="w-18 h-18 rounded-full overflow-hidden shadow-lg p-0.5 bg-gradient-to-tr from-primary to-secondary">
                    <img src={winner.avatar} alt={winner.name} className="w-full h-full rounded-full object-cover bg-surface-container" />
                  </div>
                  <span className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-secondary text-on-secondary flex items-center justify-center font-montserrat font-extrabold text-xs shadow-md">
                    1
                  </span>
                </div>
                <p className="font-jakarta font-extrabold text-sm text-on-surface truncate w-full px-1">
                  {winner.name}
                </p>
                <span className="font-montserrat font-extrabold text-lg text-primary mt-0.5">
                  {winner.score} <span className="text-xs font-normal text-on-surface-variant">pts</span>
                </span>
                <div className="w-full h-20 bg-gradient-to-t from-primary/20 to-surface-container-high rounded-t-xl mt-2 flex items-center justify-center shadow-inner">
                  <span className="material-symbols-outlined text-primary text-[26px]">emoji_events</span>
                </div>
              </div>
            )}

            {/* 3rd Place */}
            {third ? (
              <div className="flex flex-col items-center text-center">
                <div className="relative mb-1">
                  <div className="w-14 h-14 rounded-full overflow-hidden shadow-sm bg-surface-container p-0.5">
                    <img src={third.avatar} alt={third.name} className="w-full h-full rounded-full object-cover" />
                  </div>
                  <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-surface-container-highest text-on-surface flex items-center justify-center font-montserrat font-bold text-[10px] shadow-sm">
                    3
                  </span>
                </div>
                <p className="font-jakarta font-bold text-xs text-on-surface truncate w-full px-1">
                  {third.name}
                </p>
                <span className="font-montserrat font-extrabold text-sm text-on-surface mt-0.5">
                  {third.score} <span className="text-[10px] font-normal text-on-surface-variant">pts</span>
                </span>
                <div className="w-full h-10 bg-surface-container-low rounded-t-lg mt-2 flex items-center justify-center">
                  <span className="material-symbols-outlined text-outline-variant text-[18px]">military_tech</span>
                </div>
              </div>
            ) : <div />}
          </div>
        </div>

        {/* Full Player Ranking List if more than 3 */}
        {ranked.length > 3 && (
          <div className="space-y-1.5 mb-space-md">
            {ranked.slice(3).map((p, i) => (
              <div key={p.id} className="flex items-center justify-between p-2 rounded-xl bg-surface-container-lowest border border-surface-container shadow-xs">
                <div className="flex items-center gap-2">
                  <span className="font-montserrat font-bold text-xs text-on-surface-variant w-4">
                    #{i + 4}
                  </span>
                  <img src={p.avatar} alt={p.name} className="w-7 h-7 rounded-full object-cover" />
                  <span className="font-jakarta text-xs font-semibold">{p.name}</span>
                </div>
                <span className="font-montserrat font-bold text-xs text-primary">{p.score} pts</span>
              </div>
            ))}
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-col gap-2 pt-2">
          <button
            onClick={restartGame}
            className="w-full h-12 rounded-full flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-secondary text-on-primary font-montserrat font-bold text-sm tracking-wider uppercase shadow-lg active:scale-95 transition-transform"
          >
            <span className="material-symbols-outlined text-[18px]">replay</span>
            <span>Rejouer une partie</span>
          </button>

          <button
            onClick={() => setCurrentPage('home')}
            className="w-full h-12 rounded-full flex items-center justify-center gap-2 bg-surface-container text-on-surface font-montserrat font-bold text-sm active:scale-95 transition-transform"
          >
            <span className="material-symbols-outlined text-[18px]">home</span>
            <span>Menu Principal</span>
          </button>
        </div>
      </div>
    </div>
  );
};
