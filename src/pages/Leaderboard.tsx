import React, { useEffect, useState } from 'react';
import { Header } from '../components/Header';
import { api } from '../services/api';
import { LeaderboardEntry } from '../types/game';

export const Leaderboard: React.FC = () => {
  const [filter, setFilter] = useState<'global' | 'weekly'>('global');
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [totalDuelists, setTotalDuelists] = useState<number>(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await api.getLeaderboard(filter);
        if (active) {
          setEntries(res.entries);
          setTotalDuelists(res.totalDuelists);
        }
      } catch (err) {
        if (active) {
          setError((err as Error).message || 'Impossible de charger le classement.');
        }
      } finally {
        if (active) setLoading(false);
      }
    };
    load();
    return () => {
      active = false;
    };
  }, [filter]);

  const top3 = entries.slice(0, 3);

  return (
    <div className="flex flex-col min-h-screen bg-surface">
      <Header title="Classement" showBack />

      <main className="flex-1 pt-16 pb-20 px-space-md sm:px-space-lg max-w-lg mx-auto w-full">
        <section className="flex flex-col gap-1 mt-space-sm mb-space-md">
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed shadow-xs">
              <span className="material-symbols-outlined text-[14px]">bolt</span>
              <span className="font-montserrat font-bold text-[10px] uppercase tracking-wider">
                Classement Temps Réel
              </span>
            </div>
          </div>
          <div className="flex items-baseline justify-between mt-1">
            <h1 className="font-montserrat font-extrabold text-2xl text-on-surface tracking-tight">
              Classement Mondial
            </h1>
            <span className="font-jakarta text-xs text-primary font-semibold">
              {totalDuelists} {totalDuelists > 1 ? 'duellistes' : 'duelliste'}
            </span>
          </div>
        </section>

        <div className="flex items-center gap-2 p-1 bg-surface-container-low rounded-full mb-space-lg">
          <button
            onClick={() => setFilter('global')}
            className={`flex-1 py-1.5 rounded-full text-xs font-montserrat font-bold transition-all ${
              filter === 'global' ? 'bg-primary text-on-primary shadow-xs' : 'text-on-surface-variant'
            }`}
          >
            Global
          </button>
          <button
            onClick={() => setFilter('weekly')}
            className={`flex-1 py-1.5 rounded-full text-xs font-montserrat font-bold transition-all ${
              filter === 'weekly' ? 'bg-primary text-on-primary shadow-xs' : 'text-on-surface-variant'
            }`}
          >
            Cette semaine
          </button>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-12 gap-2">
            <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
            <span className="font-jakarta text-xs text-on-surface-variant">
              Chargement du classement...
            </span>
          </div>
        ) : error ? (
          <div className="p-4 rounded-2xl bg-error-container text-on-error-container text-xs font-jakarta text-center">
            {error}
          </div>
        ) : entries.length === 0 ? (
          <div className="p-6 rounded-2xl bg-surface-container-lowest border border-surface-container text-center">
            <p className="font-montserrat font-bold text-sm text-on-surface">
              Aucun duelliste classé pour le moment
            </p>
            <p className="font-jakarta text-xs text-on-surface-variant mt-1">
              Joue une partie pour apparaître dans le classement !
            </p>
          </div>
        ) : (
          <>
            {top3.length >= 2 && (
              <section className="relative bg-surface-container-lowest rounded-2xl p-space-md shadow-sm mb-space-lg border border-surface-container">
                <div className="text-center mb-3">
                  <span className="font-montserrat font-bold text-[10px] uppercase tracking-widest text-on-surface-variant">
                    Top Duellistes
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2 items-end pt-2">
                  {/* 2nd Place */}
                  {top3[1] ? (
                    <div className="flex flex-col items-center text-center">
                      <div className="relative mb-1">
                        <div className="w-14 h-14 rounded-full p-0.5 bg-gradient-to-tr from-slate-400 to-slate-200 shadow-md">
                          <img src={top3[1].avatar} alt="" className="w-full h-full rounded-full object-cover bg-surface-container" />
                        </div>
                        <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-surface-container-highest text-on-surface px-1.5 py-0.2 rounded-full font-montserrat font-bold text-[9px] shadow-xs">
                          #2
                        </span>
                      </div>
                      <span className="font-montserrat font-bold text-xs text-on-surface truncate w-full mt-1">
                        {top3[1].name}
                      </span>
                      <span className="font-jakarta text-[11px] text-primary font-bold">
                        {top3[1].points} pts
                      </span>
                    </div>
                  ) : (
                    <div />
                  )}

                  {/* 1st Place */}
                  {top3[0] && (
                    <div className="flex flex-col items-center text-center relative -top-3">
                      <div className="relative mb-1">
                        <div className="w-18 h-18 rounded-full p-0.5 bg-gradient-to-tr from-yellow-400 to-amber-500 shadow-lg">
                          <img src={top3[0].avatar} alt="" className="w-full h-full rounded-full object-cover bg-surface-container" />
                        </div>
                        <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-secondary text-on-secondary px-2 py-0.2 rounded-full font-montserrat font-bold text-[10px] shadow-md">
                          #1
                        </span>
                      </div>
                      <span className="font-montserrat font-extrabold text-sm text-on-surface truncate w-full mt-1">
                        {top3[0].name}
                      </span>
                      <span className="font-jakarta text-xs text-secondary font-extrabold">
                        {top3[0].points} pts
                      </span>
                    </div>
                  )}

                  {/* 3rd Place */}
                  {top3[2] ? (
                    <div className="flex flex-col items-center text-center">
                      <div className="relative mb-1">
                        <div className="w-14 h-14 rounded-full p-0.5 bg-gradient-to-tr from-amber-600 to-amber-700 shadow-md">
                          <img src={top3[2].avatar} alt="" className="w-full h-full rounded-full object-cover bg-surface-container" />
                        </div>
                        <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-surface-container-highest text-on-surface px-1.5 py-0.2 rounded-full font-montserrat font-bold text-[9px] shadow-xs">
                          #3
                        </span>
                      </div>
                      <span className="font-montserrat font-bold text-xs text-on-surface truncate w-full mt-1">
                        {top3[2].name}
                      </span>
                      <span className="font-jakarta text-[11px] text-primary font-bold">
                        {top3[2].points} pts
                      </span>
                    </div>
                  ) : (
                    <div />
                  )}
                </div>
              </section>
            )}

            <div className="space-y-2">
              {entries.map(p => (
                <div
                  key={p.userId}
                  className={`flex items-center justify-between p-3 rounded-2xl border transition-all ${
                    p.isCurrentUser
                      ? 'bg-primary/5 border-primary shadow-sm ring-1 ring-primary/40'
                      : 'bg-surface-container-lowest border-surface-container shadow-xs'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`font-montserrat font-extrabold text-sm w-7 text-center ${
                        p.rank <= 3 ? 'text-primary' : 'text-on-surface-variant'
                      }`}
                    >
                      #{p.rank}
                    </span>
                    <img
                      src={p.avatar}
                      alt={p.name}
                      className="w-10 h-10 rounded-full object-cover shadow-xs bg-surface-container"
                    />
                    <div className="flex flex-col min-w-0">
                      <span className="font-montserrat font-bold text-sm text-on-surface truncate">
                        {p.name} {p.isCurrentUser ? '(Toi)' : ''}
                      </span>
                      <span className="font-jakarta text-[11px] text-on-surface-variant">
                        Niv. {p.level} • {p.tier}
                      </span>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="font-montserrat font-extrabold text-sm text-primary block leading-none">
                      {p.points}
                    </span>
                    <span className="font-montserrat font-bold text-[9px] text-on-surface-variant uppercase">
                      pts
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
};
