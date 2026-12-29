import React from 'react';
import { Header } from '../components/Header';
import { useGame } from '../context/GameContext';

export const Profile: React.FC = () => {
  const { currentUser, logout } = useGame();

  if (!currentUser) return null;

  const xpForCurrentLevel = (currentUser.level - 1) * 500;
  const xpProgressInLevel = currentUser.xp - xpForCurrentLevel;
  const xpPercent = Math.min(100, Math.max(0, (xpProgressInLevel / 500) * 100));

  const winRate =
    currentUser.gamesPlayed > 0
      ? Math.round((currentUser.gamesWon / currentUser.gamesPlayed) * 100)
      : 0;

  return (
    <div className="flex flex-col min-h-screen bg-surface">
      <Header title="Profil" showBack />

      <main className="flex-1 pt-16 pb-20 px-space-md sm:px-space-lg max-w-lg mx-auto w-full">
        <div className="flex items-center justify-between py-space-sm mb-space-sm">
          <span className="font-montserrat font-bold text-[10px] text-on-surface-variant tracking-wider uppercase">
            Fiche Personnelle
          </span>
          <div className="flex items-center gap-2">
            {currentUser.rank && (
              <span className="px-2 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed font-montserrat font-bold text-[10px]">
                Rang #{currentUser.rank}
              </span>
            )}
            <span className="px-2 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-montserrat font-bold text-[10px]">
              Connecté
            </span>
          </div>
        </div>

        {/* Player Identity Card */}
        <div className="relative bg-surface-container-lowest rounded-2xl p-space-lg shadow-sm border border-surface-container overflow-hidden mb-space-lg">
          <div className="absolute -right-12 -top-12 w-40 h-40 rounded-full bg-gradient-to-br from-primary/10 via-secondary-container/10 to-transparent blur-2xl pointer-events-none" />

          <div className="flex flex-col items-center text-center relative z-10">
            <div className="relative mb-space-md">
              <div className="w-24 h-24 rounded-full p-1 bg-gradient-to-br from-primary via-primary-container to-secondary shadow-md">
                <img
                  alt={currentUser.username}
                  className="w-full h-full rounded-full object-cover bg-surface-container-low"
                  src={currentUser.avatarUrl}
                />
              </div>
              <div className="absolute bottom-0 right-0 bg-primary text-on-primary font-montserrat font-bold text-[11px] leading-none px-2 py-1 rounded-full shadow-md flex items-center gap-0.5">
                <span>★ {currentUser.level}</span>
              </div>
            </div>

            <h1 className="font-montserrat font-extrabold text-2xl text-on-surface leading-tight">
              {currentUser.username}
            </h1>
            <p className="font-jakarta text-xs text-on-surface-variant mt-0.5">
              {currentUser.email}
            </p>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 mt-2 rounded-full bg-surface-container-high text-primary font-montserrat font-bold text-xs">
              <span className="material-symbols-outlined text-[16px]">workspace_premium</span>
              <span>
                Niveau {currentUser.level} • {currentUser.tier}
              </span>
            </div>

            {/* XP Progress Bar */}
            <div className="w-full mt-space-md pt-space-xs">
              <div className="flex justify-between items-center mb-1.5 px-0.5">
                <span className="font-jakarta text-xs text-on-surface-variant">
                  Progression rang {currentUser.level + 1}
                </span>
                <span className="font-montserrat font-bold text-[11px] text-primary">
                  {xpProgressInLevel} / 500 XP
                </span>
              </div>
              <div className="w-full h-2.5 bg-surface-container rounded-full overflow-hidden p-0.5">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-primary to-secondary transition-all duration-700 ease-out"
                  style={{ width: `${xpPercent}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Combat Stats Bento */}
        <div className="mb-space-lg">
          <div className="flex items-center justify-between mb-space-sm px-1">
            <h2 className="font-montserrat font-bold text-sm text-on-surface">
              Statistiques de combat
            </h2>
            <span className="font-montserrat font-bold text-[10px] text-on-surface-variant uppercase">
              {currentUser.totalPoints} pts au total
            </span>
          </div>

          <div className="grid grid-cols-2 gap-space-sm">
            <div className="col-span-2 bg-gradient-to-r from-primary via-primary-container to-secondary rounded-2xl p-space-md text-on-primary shadow-sm flex items-center justify-between">
              <div className="flex flex-col">
                <span className="font-montserrat font-bold text-[11px] text-on-primary/80 uppercase tracking-wider">
                  Taux de Victoire
                </span>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="font-montserrat font-extrabold text-3xl leading-none">
                    {winRate}%
                  </span>
                  <span className="font-jakarta text-xs text-on-primary/90">
                    {currentUser.gamesWon} {currentUser.gamesWon > 1 ? 'victoires' : 'victoire'}
                  </span>
                </div>
                <span className="font-jakarta text-[11px] text-on-primary/75 mt-1">
                  sur {currentUser.gamesPlayed} {currentUser.gamesPlayed > 1 ? 'parties disputées' : 'partie disputée'}
                </span>
              </div>
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-on-primary">
                <span className="material-symbols-outlined text-[26px]">emoji_events</span>
              </div>
            </div>

            <div className="bg-surface-container-lowest rounded-2xl p-space-md border border-surface-container">
              <span className="font-montserrat font-bold text-[10px] uppercase text-on-surface-variant block mb-1">
                Record de série
              </span>
              <span className="font-montserrat font-extrabold text-2xl text-on-surface">
                🔥 {currentUser.bestStreak}
              </span>
              <p className="font-jakarta text-[11px] text-on-surface-variant mt-0.5">
                Bonnes réponses consécutives
              </p>
            </div>

            <div className="bg-surface-container-lowest rounded-2xl p-space-md border border-surface-container">
              <span className="font-montserrat font-bold text-[10px] uppercase text-on-surface-variant block mb-1">
                Réponses Flash
              </span>
              <span className="font-montserrat font-extrabold text-2xl text-tertiary">
                ⚡ {currentUser.flashAnswers}
              </span>
              <p className="font-jakarta text-[11px] text-on-surface-variant mt-0.5">
                Trouvées en moins de 3s
              </p>
            </div>
          </div>
        </div>

        {/* Logout Button */}
        <button
          onClick={logout}
          className="w-full h-12 rounded-full bg-error-container text-on-error-container font-montserrat font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 active:scale-95 transition-transform"
        >
          <span className="material-symbols-outlined text-[18px]">logout</span>
          <span>Se déconnecter</span>
        </button>
      </main>
    </div>
  );
};
