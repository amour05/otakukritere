import React, { useEffect, useState } from 'react';
import { useGame } from '../context/GameContext';
import { Header } from '../components/Header';
import { DifficultyLevel, Player } from '../types/game';
import { api } from '../services/api';

export const Lobby: React.FC = () => {
  const { settings, updateSettings, players, setPlayers, currentUser, launchMatch } = useGame();
  const [copied, setCopied] = useState(false);

  // Poll real lobby state every 3s so joining friends appear automatically
  useEffect(() => {
    if (!settings.roomCode) return;
    const interval = setInterval(async () => {
      try {
        const res = await api.getLobby(settings.roomCode!);
        const lobby = res.lobby;
        if (lobby && Array.isArray(lobby.players_json)) {
          setPlayers(prev =>
            lobby.players_json.map((lp: any) => {
              const existing = prev.find(p => p.id === lp.id);
              return (
                existing || {
                  id: lp.id,
                  name: lp.name,
                  avatar: lp.avatar,
                  score: 0,
                  isHost: lp.isHost,
                  isReady: lp.isReady,
                  cards: prev[0]?.cards ? JSON.parse(JSON.stringify(prev[0].cards)) : [],
                  streak: 0,
                  bestStreak: 0,
                  flashCount: 0,
                  isPrimaryUser: currentUser ? lp.id === currentUser.id : false,
                }
              );
            }) as Player[]
          );
        }
      } catch {
        // Ignore transient poll errors
      }
    }, 3000);
    return () => clearInterval(interval);
  }, [settings.roomCode, currentUser, setPlayers]);

  const handleCopyCode = () => {
    if (settings.roomCode) {
      navigator.clipboard.writeText(settings.roomCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDifficultyChange = (d: DifficultyLevel) => {
    updateSettings({ difficulty: d });
    if (settings.roomCode) {
      api.updateLobby(settings.roomCode, { difficulty: d }).catch(() => {});
    }
  };

  const handleRoundCountChange = (cnt: number) => {
    updateSettings({ roundCount: cnt });
    if (settings.roomCode) {
      api.updateLobby(settings.roomCode, { roundCount: cnt }).catch(() => {});
    }
  };

  const difficulties: { id: DifficultyLevel; label: string }[] = [
    { id: 'genin', label: 'Genin (Facile)' },
    { id: 'chunin', label: 'Chūnin (Normal)' },
    { id: 'jonin', label: 'Jōnin (Difficile)' },
    { id: 'hokage', label: 'Hokage (Expert)' },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-surface">
      <Header title="Salle d'attente" showBack />

      <main className="flex-1 pt-16 pb-20 px-space-md sm:px-space-lg max-w-lg mx-auto w-full flex flex-col justify-between">
        <div className="w-full">
          <div className="flex flex-col mb-space-md mt-space-xs">
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center gap-space-xs px-space-sm py-1 rounded-full bg-surface-container text-primary">
                <span className="w-2 h-2 rounded-full bg-tertiary-container animate-pulse" />
                <span className="font-montserrat font-bold text-[10px] uppercase tracking-wider">
                  Session Active
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-on-surface-variant">
                <span className="material-symbols-outlined text-[18px]">group</span>
                <span className="font-jakarta text-xs font-bold text-primary">
                  {players.length} {players.length > 1 ? 'Joueurs' : 'Joueur'}
                </span>
              </div>
            </div>
            <h1 className="font-montserrat font-extrabold text-2xl text-on-surface mt-space-xs">
              Salon Multijoueur
            </h1>
            <p className="font-jakarta text-xs text-on-surface-variant">
              Partagez le code de salle pour inviter vos amis
            </p>
          </div>

          <div className="bg-surface-container-lowest rounded-2xl p-space-md shadow-sm border border-surface-container relative overflow-hidden mb-space-md">
            <div className="flex items-center justify-between">
              <div className="flex flex-col">
                <span className="font-montserrat font-bold text-[10px] uppercase text-on-surface-variant tracking-wider">
                  Code de la partie
                </span>
                <span className="font-montserrat font-extrabold text-2xl text-on-surface tracking-widest mt-0.5">
                  {settings.roomCode}
                </span>
              </div>
              <button
                onClick={handleCopyCode}
                className="flex items-center gap-1 px-4 py-2 rounded-full bg-surface-container-low text-primary active:scale-95 transition-transform shadow-xs text-xs font-montserrat font-bold"
              >
                <span className="material-symbols-outlined text-[18px]">
                  {copied ? 'check' : 'content_copy'}
                </span>
                <span>{copied ? 'Copié !' : 'Copier'}</span>
              </button>
            </div>
            {copied && (
              <div className="mt-2 flex items-center gap-1.5 text-tertiary text-xs font-jakarta animate-fadeIn">
                <span className="material-symbols-outlined text-[16px]">check_circle</span>
                <span>Code copié dans le presse-papier !</span>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-2 mb-space-md">
            <div className="flex items-center justify-between px-1">
              <span className="font-montserrat font-bold text-[10px] uppercase text-on-surface-variant">
                Membres de l'escouade
              </span>
              <span className="font-jakarta text-xs text-tertiary font-medium">
                {players.length} {players.length > 1 ? 'prêts' : 'prêt'}
              </span>
            </div>

            {players.map((p, i) => (
              <div
                key={p.id}
                className="bg-surface-container-lowest rounded-xl p-3 flex items-center justify-between shadow-xs border border-surface-container"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="relative">
                    <img
                      src={p.avatar}
                      alt={p.name}
                      className="w-10 h-10 rounded-full object-cover shadow-sm bg-surface-container"
                    />
                    {p.isHost && (
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-secondary text-on-secondary flex items-center justify-center text-[9px] shadow-sm">
                        <span className="material-symbols-outlined text-[10px]">star</span>
                      </div>
                    )}
                  </div>
                  <div className="flex flex-col min-w-0">
                    <div className="flex items-center gap-1">
                      <span className="font-montserrat font-bold text-sm text-on-surface truncate">
                        {p.name}
                      </span>
                      {p.isHost && (
                        <span className="px-1.5 py-0.2 rounded bg-secondary-fixed text-on-secondary-fixed font-montserrat font-bold text-[9px]">
                          Hôte
                        </span>
                      )}
                    </div>
                    <span className="font-jakarta text-[11px] text-on-surface-variant">
                      Joueur #{i + 1}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed text-xs font-montserrat font-bold">
                  <span className="material-symbols-outlined text-[15px]">check_circle</span>
                  <span>Prêt</span>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-surface-container-lowest rounded-2xl p-space-md shadow-xs border border-surface-container mb-space-lg">
            <span className="font-montserrat font-bold text-[10px] uppercase text-on-surface-variant tracking-wider block mb-2">
              Paramètres de la partie
            </span>

            <div className="space-y-3">
              <div>
                <label className="font-jakarta text-xs text-on-surface-variant block mb-1">
                  Niveau des critères
                </label>
                <div className="grid grid-cols-2 gap-1.5">
                  {difficulties.map(d => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => handleDifficultyChange(d.id)}
                      className={`py-1.5 px-2 rounded-xl text-xs font-montserrat font-bold border transition-all ${
                        settings.difficulty === d.id
                          ? 'bg-primary text-on-primary border-primary shadow-xs'
                          : 'bg-surface-container-low text-on-surface border-surface-container hover:border-primary/40'
                      }`}
                    >
                      {d.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="font-jakarta text-xs text-on-surface-variant block mb-1">
                  Nombre de manches
                </label>
                <div className="flex gap-2">
                  {[5, 10, 15].map(cnt => (
                    <button
                      key={cnt}
                      type="button"
                      onClick={() => handleRoundCountChange(cnt)}
                      className={`flex-1 py-1.5 rounded-xl text-xs font-montserrat font-bold border transition-all ${
                        settings.roundCount === cnt
                          ? 'bg-secondary text-on-secondary border-secondary shadow-xs'
                          : 'bg-surface-container-low text-on-surface border-surface-container'
                      }`}
                    >
                      {cnt} Manches
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <button
          onClick={launchMatch}
          className="w-full h-14 rounded-full flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-secondary text-on-primary font-montserrat font-extrabold text-sm tracking-wider uppercase shadow-xl active:scale-95 transition-transform"
        >
          <span className="material-symbols-outlined text-[24px]">play_arrow</span>
          <span>Lancer la Partie ({players.length} {players.length > 1 ? 'Joueurs' : 'Joueur'})</span>
        </button>
      </main>
    </div>
  );
};
