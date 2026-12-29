import React, { useState } from 'react';
import { useGame } from '../context/GameContext';
import { Header } from '../components/Header';
import { RulesModal } from '../components/RulesModal';

export const Home: React.FC = () => {
  const { currentUser, startSoloArcade, startPassAndPlay, startLobby, setCurrentPage } = useGame();
  const [isRulesOpen, setIsRulesOpen] = useState(false);
  const [isPassPlayModalOpen, setIsPassPlayModalOpen] = useState(false);
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);
  const [joinCode, setJoinCode] = useState('');
  const [lobbyError, setLobbyError] = useState<string | null>(null);
  const [passPlayPlayers, setPassPlayPlayers] = useState<string[]>([
    currentUser?.username || 'Joueur 1',
    'Joueur 2',
  ]);
  const [newPlayerName, setNewPlayerName] = useState('');

  const handleAddPassPlayPlayer = () => {
    if (newPlayerName.trim() && passPlayPlayers.length < 8) {
      setPassPlayPlayers([...passPlayPlayers, newPlayerName.trim()]);
      setNewPlayerName('');
    }
  };

  const handleRemovePassPlayPlayer = (index: number) => {
    if (passPlayPlayers.length > 2) {
      setPassPlayPlayers(passPlayPlayers.filter((_, i) => i !== index));
    }
  };

  const handleStartPassAndPlay = () => {
    setIsPassPlayModalOpen(false);
    startPassAndPlay(passPlayPlayers);
  };

  const handleCreateLobby = async () => {
    setLobbyError(null);
    try {
      await startLobby();
    } catch (err) {
      setLobbyError((err as Error).message);
    }
  };

  const handleJoinLobby = async (e: React.FormEvent) => {
    e.preventDefault();
    setLobbyError(null);
    if (!joinCode.trim()) return;
    try {
      await startLobby(joinCode.trim().toUpperCase());
      setIsJoinModalOpen(false);
    } catch (err) {
      setLobbyError((err as Error).message);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-surface">
      <Header title="Accueil" />

      <main className="flex-1 pt-16 pb-20 px-space-md sm:px-space-lg max-w-lg mx-auto w-full flex flex-col justify-between">
        <div className="relative">
          <div className="absolute -top-10 -right-10 w-56 h-56 bg-gradient-to-br from-primary/10 to-secondary/15 rounded-full blur-3xl pointer-events-none -z-10" />
          <div className="absolute top-1/3 -left-16 w-48 h-48 bg-secondary/10 rounded-full blur-2xl pointer-events-none -z-10" />

          {/* Hero Identity */}
          <section className="flex flex-col items-center text-center mt-3 mb-6">
            <div className="relative group cursor-pointer transition-transform duration-300 active:scale-95 mb-4">
              <div className="absolute -inset-2 bg-gradient-to-r from-primary to-secondary rounded-3xl blur-md opacity-25 group-hover:opacity-40 transition-opacity" />
              <div className="relative w-20 h-20 rounded-3xl bg-surface-container-lowest shadow-xl flex items-center justify-center border border-surface-container">
                <span className="font-montserrat font-extrabold text-3xl bg-gradient-to-tr from-primary via-primary-container to-secondary bg-clip-text text-transparent select-none tracking-tight">
                  MP
                </span>
                <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-secondary text-on-secondary flex items-center justify-center shadow-sm">
                  <span className="material-symbols-outlined text-[13px]">bolt</span>
                </div>
              </div>
            </div>

            <h1 className="font-montserrat font-extrabold text-3xl text-on-surface tracking-tight mb-1">
              Otakukritere
            </h1>
            <p className="font-jakarta text-sm text-on-surface-variant max-w-[280px] leading-relaxed">
              Bienvenue <strong className="text-on-surface">{currentUser?.username}</strong> !
              <br />
              <strong className="text-primary font-semibold">3 critères. 1 perso. 10 secondes.</strong>
            </p>

            {/* User Rank Pill */}
            <div className="inline-flex items-center gap-2 mt-3 px-3 py-1 rounded-full bg-surface-container-high/60 shadow-xs">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-tertiary opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-tertiary" />
              </span>
              <span className="font-montserrat font-bold text-[10px] text-on-surface-variant tracking-wider uppercase">
                Niv. {currentUser?.level || 1} • {currentUser?.tier || 'Aspirant'}
              </span>
            </div>
          </section>

          {lobbyError && (
            <div className="mb-3 p-3 rounded-xl bg-error-container text-on-error-container text-xs font-jakarta">
              {lobbyError}
            </div>
          )}

          {/* Central Gameplay Actions */}
          <section className="flex flex-col gap-3 mb-6">
            <button
              onClick={startSoloArcade}
              className="relative group block w-full overflow-hidden rounded-full bg-gradient-to-r from-primary via-[#6366F1] to-secondary p-[1px] shadow-[0_12px_28px_-4px_rgba(70,72,212,0.38)] active:translate-y-0.5 transition-all duration-200"
            >
              <div className="w-full h-14 rounded-full flex items-center justify-center gap-3 px-6 bg-gradient-to-r from-primary to-secondary text-on-primary">
                <span className="material-symbols-outlined text-[26px] transition-transform duration-300 group-hover:scale-110">
                  play_arrow
                </span>
                <span className="font-montserrat font-extrabold text-base tracking-wider uppercase text-on-primary">
                  MODE ARCADE SOLO
                </span>
                <span className="material-symbols-outlined text-[20px] text-on-primary/80 ml-auto group-hover:translate-x-1 transition-transform">
                  arrow_forward
                </span>
              </div>
            </button>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <button
                onClick={() => setIsPassPlayModalOpen(true)}
                className="group flex flex-col items-start p-4 rounded-2xl bg-surface-container-lowest shadow-[0_4px_20px_-2px_rgba(22,27,43,0.04)] active:scale-[0.98] transition-all text-left border border-surface-container"
              >
                <div className="w-10 h-10 rounded-xl bg-surface-container-low text-primary flex items-center justify-center mb-3 group-hover:bg-primary-fixed transition-colors">
                  <span className="material-symbols-outlined text-[22px]">phone_android</span>
                </div>
                <span className="font-montserrat font-bold text-sm text-on-surface leading-snug">
                  Pass & Play
                </span>
                <span className="font-jakarta text-xs text-on-surface-variant mt-0.5">
                  1 tél • 2 à 8 joueurs
                </span>
              </button>

              <button
                onClick={handleCreateLobby}
                className="group flex flex-col items-start p-4 rounded-2xl bg-surface-container-lowest shadow-[0_4px_20px_-2px_rgba(22,27,43,0.04)] active:scale-[0.98] transition-all text-left border border-surface-container"
              >
                <div className="w-10 h-10 rounded-xl bg-surface-container-low text-secondary flex items-center justify-center mb-3 group-hover:bg-secondary-fixed transition-colors">
                  <span className="material-symbols-outlined text-[22px]">add_circle</span>
                </div>
                <span className="font-montserrat font-bold text-sm text-on-surface leading-snug">
                  Créer un salon
                </span>
                <span className="font-jakarta text-xs text-on-surface-variant mt-0.5">
                  Code partagé en ligne
                </span>
              </button>
            </div>

            <button
              onClick={() => {
                setLobbyError(null);
                setIsJoinModalOpen(true);
              }}
              className="w-full py-3 rounded-2xl bg-surface-container-lowest border border-surface-container flex items-center justify-center gap-2 text-xs font-montserrat font-bold text-on-surface hover:border-primary/40 active:scale-[0.99] transition-all"
            >
              <span className="material-symbols-outlined text-[18px] text-secondary">key</span>
              <span>Rejoindre un salon avec un code</span>
            </button>
          </section>

          {/* Quick Access Cards */}
          <section className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between px-1">
              <span className="font-montserrat font-bold text-[10px] tracking-wider uppercase text-on-surface-variant">
                HUB COMMUNAUTAIRE
              </span>
              <span className="font-montserrat font-bold text-[10px] text-primary uppercase">
                En direct
              </span>
            </div>

            <div
              onClick={() => setCurrentPage('leaderboard')}
              className="cursor-pointer group flex items-center justify-between p-3.5 rounded-2xl bg-surface-container-lowest shadow-[0_4px_16px_rgba(22,27,43,0.03)] border border-surface-container active:bg-surface-container-low transition-all"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-surface-container-high flex items-center justify-center text-primary shrink-0 shadow-sm">
                  <span className="material-symbols-outlined text-[22px]">emoji_events</span>
                </div>
                <div className="flex flex-col min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-montserrat font-bold text-sm text-on-surface truncate">
                      Classement Global
                    </span>
                    {currentUser?.rank && (
                      <span className="px-1.5 py-0.2 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-montserrat font-extrabold text-[10px]">
                        #{currentUser.rank}
                      </span>
                    )}
                  </div>
                  <span className="font-jakarta text-xs text-on-surface-variant truncate">
                    {currentUser?.totalPoints ?? 0} pts • {currentUser?.gamesPlayed ?? 0} parties
                  </span>
                </div>
              </div>
              <span className="material-symbols-outlined text-outline text-[20px] group-hover:text-primary transition-colors">
                chevron_right
              </span>
            </div>

            <div
              onClick={() => setCurrentPage('encyclopedia')}
              className="cursor-pointer group flex items-center justify-between p-3.5 rounded-2xl bg-surface-container-lowest shadow-[0_4px_16px_rgba(22,27,43,0.03)] border border-surface-container active:bg-surface-container-low transition-all"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-surface-container-high flex items-center justify-center text-secondary shrink-0 shadow-sm">
                  <span className="material-symbols-outlined text-[22px]">menu_book</span>
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-montserrat font-bold text-sm text-on-surface truncate">
                    Encyclopédie Anime
                  </span>
                  <span className="font-jakarta text-xs text-on-surface-variant truncate">
                    Personnages & critères disponibles
                  </span>
                </div>
              </div>
              <span className="material-symbols-outlined text-outline text-[20px] group-hover:text-secondary transition-colors">
                chevron_right
              </span>
            </div>

            <button
              onClick={() => setIsRulesOpen(true)}
              className="flex items-center justify-center gap-1.5 py-2 text-on-surface-variant hover:text-primary font-montserrat font-bold text-xs uppercase tracking-wider transition-colors"
            >
              <span className="material-symbols-outlined text-[16px]">help</span>
              <span>Comment jouer ? (Règles & Cartes)</span>
            </button>
          </section>
        </div>
      </main>

      <RulesModal isOpen={isRulesOpen} onClose={() => setIsRulesOpen(false)} />

      {/* Join Lobby Modal */}
      {isJoinModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-on-surface/40 backdrop-blur-md p-4 animate-fadeIn">
          <form
            onSubmit={handleJoinLobby}
            className="w-full max-w-sm bg-surface rounded-2xl shadow-2xl p-space-lg flex flex-col border border-surface-container-high/60"
          >
            <h2 className="font-montserrat font-bold text-lg text-on-surface mb-1">
              Rejoindre un salon
            </h2>
            <p className="font-jakarta text-xs text-on-surface-variant mb-4">
              Entre le code partagé par l'hôte (ex: OTK-4821).
            </p>
            <input
              type="text"
              required
              placeholder="OTK-XXXX"
              value={joinCode}
              onChange={e => setJoinCode(e.target.value.toUpperCase())}
              className="w-full h-12 px-4 rounded-xl bg-surface-container-lowest border border-surface-container text-center font-montserrat font-extrabold tracking-widest uppercase text-base mb-4 focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setIsJoinModalOpen(false)}
                className="flex-1 py-2.5 rounded-full bg-surface-container text-on-surface-variant font-montserrat font-bold text-xs uppercase"
              >
                Annuler
              </button>
              <button
                type="submit"
                className="flex-1 py-2.5 rounded-full bg-gradient-to-r from-primary to-secondary text-on-primary font-montserrat font-bold text-xs uppercase shadow-md"
              >
                Rejoindre
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Pass & Play Configuration Modal */}
      {isPassPlayModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-on-surface/40 backdrop-blur-md p-4 animate-fadeIn">
          <div className="w-full max-w-sm bg-surface rounded-2xl shadow-2xl p-space-lg flex flex-col border border-surface-container-high/60">
            <h2 className="font-montserrat font-bold text-lg text-on-surface mb-1">
              Configuration Pass & Play
            </h2>
            <p className="font-jakarta text-xs text-on-surface-variant mb-4">
              Ajoutez les prénoms des joueurs qui partageront le téléphone (2 à 8 joueurs).
            </p>

            <div className="space-y-2 mb-4 max-h-48 overflow-y-auto">
              {passPlayPlayers.map((name, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-2 rounded-xl bg-surface-container-lowest border border-surface-container shadow-xs"
                >
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-primary/10 text-primary font-montserrat font-bold text-xs flex items-center justify-center">
                      {i + 1}
                    </span>
                    <span className="font-jakarta text-sm font-semibold text-on-surface">
                      {name}
                    </span>
                  </div>
                  {passPlayPlayers.length > 2 && (
                    <button
                      onClick={() => handleRemovePassPlayPlayer(i)}
                      className="text-error hover:text-error/80 p-1"
                    >
                      <span className="material-symbols-outlined text-[18px]">delete</span>
                    </button>
                  )}
                </div>
              ))}
            </div>

            {passPlayPlayers.length < 8 && (
              <div className="flex gap-2 mb-4">
                <input
                  type="text"
                  placeholder="Nom du joueur..."
                  value={newPlayerName}
                  onChange={e => setNewPlayerName(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleAddPassPlayPlayer()}
                  className="flex-1 px-3 py-2 rounded-xl bg-surface-container-lowest border border-surface-container text-xs font-jakarta focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <button
                  onClick={handleAddPassPlayPlayer}
                  className="px-3 py-2 rounded-xl bg-surface-container-high text-primary font-montserrat font-bold text-xs"
                >
                  Ajouter
                </button>
              </div>
            )}

            <div className="flex gap-2">
              <button
                onClick={() => setIsPassPlayModalOpen(false)}
                className="flex-1 py-2.5 rounded-full bg-surface-container text-on-surface-variant font-montserrat font-bold text-xs uppercase"
              >
                Annuler
              </button>
              <button
                onClick={handleStartPassAndPlay}
                className="flex-1 py-2.5 rounded-full bg-gradient-to-r from-primary to-secondary text-on-primary font-montserrat font-bold text-xs uppercase shadow-md"
              >
                Lancer ({passPlayPlayers.length})
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
