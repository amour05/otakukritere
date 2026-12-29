import React, { useState, useEffect, useRef } from 'react';
import { useGame } from '../context/GameContext';
import { Header } from '../components/Header';
import { ScoreboardRibbon } from '../components/ScoreboardRibbon';
import { TimerRing } from '../components/TimerRing';
import { CriteriaCard } from '../components/CriteriaCard';
import { SpecialCardsDock } from '../components/SpecialCardsDock';
import { ResultModal } from '../components/ResultModal';
import { GameOverModal } from '../components/GameOverModal';
import { matchesCharacterName } from '../utils/fuzzyMatch';

export const Arena: React.FC = () => {
  const {
    players,
    activePlayerIndex,
    currentRound,
    settings,
    criteria,
    timer,
    isTimerActive,
    activeCard,
    useSpecialCard,
    submitAnswer,
    surrender,
    gameMode,
    currentUser,
    allCharacters
  } = useGame();

  const [inputVal, setInputVal] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  const activePlayer = players[activePlayerIndex];
  const isMyTurn = gameMode !== 'multiplayer' || activePlayer?.id === currentUser?.id;

  // Auto focus input when round starts
  useEffect(() => {
    if (isTimerActive && inputRef.current) {
      inputRef.current.focus();
    }
    setInputVal('');
    setSuggestions([]);
  }, [currentRound, activePlayerIndex, isTimerActive]);

  // Suggestions on keystroke (after 2 chars)
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setInputVal(val);

    if (val.trim().length >= 2) {
      const query = val.toLowerCase().trim();
      const matches = allCharacters
        .filter(c => c.name.toLowerCase().includes(query) || (c.romajiName && c.romajiName.toLowerCase().includes(query)))
        .map(c => c.name)
        .slice(0, 5);
      setSuggestions(matches);
    } else {
      setSuggestions([]);
    }
  };

  const handleSelectSuggestion = (name: string) => {
    setInputVal(name);
    setSuggestions([]);
    if (inputRef.current) inputRef.current.focus();
  };

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (inputVal.trim() && isTimerActive) {
      submitAnswer(inputVal.trim());
      setInputVal('');
      setSuggestions([]);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-surface">
      <Header title="Session De Quiz" showBack />

      <main className="flex-1 pt-16 pb-safe bg-surface px-space-md sm:px-space-lg max-w-lg mx-auto w-full flex flex-col justify-between">
        <div className="w-full pb-space-lg">
          {/* Top Status & Round Header */}
          <div className="flex items-center justify-between mt-space-sm mb-space-sm">
            <div className="flex items-center gap-space-xs bg-surface-container-lowest px-space-md py-1.5 rounded-full shadow-xs border border-surface-container">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
              </span>
              <span className="font-montserrat font-bold text-[10px] tracking-wider text-on-surface uppercase">
                Tour de {activePlayer?.name || 'Joueur'}
              </span>
            </div>

            <div className="flex items-center gap-2">
              {/* Solo Arcade Lives */}
              {gameMode === 'arcade' && activePlayer?.lives !== undefined && (
                <div className="flex items-center gap-0.5 bg-surface-container-low px-2 py-1 rounded-full text-xs">
                  {Array.from({ length: 3 }).map((_, i) => (
                    <span
                      key={i}
                      className={i < activePlayer.lives! ? 'text-error' : 'text-outline/40'}
                    >
                      ❤️
                    </span>
                  ))}
                </div>
              )}

              {/* Round indicator */}
              <div className="bg-surface-container-high/60 px-space-md py-1 rounded-full">
                <span className="font-jakarta text-xs text-on-surface-variant font-semibold">
                  Manche <span className="text-primary font-bold">{currentRound}</span> / {settings.roundCount}
                </span>
              </div>
            </div>
          </div>

          {/* Live Scoreboard Ribbon */}
          <ScoreboardRibbon players={players} activePlayerIndex={activePlayerIndex} />

          {/* Animated Circular Countdown & Stakes */}
          <TimerRing timer={timer} totalDuration={settings.timerDuration} />

          {/* 3 Criteria Cards */}
          <div className="space-y-space-xs mt-space-sm mb-space-sm">
            {criteria.map((c, i) => (
              <CriteriaCard key={c.id} criterion={c} index={i} />
            ))}
          </div>

          {/* Special Tactical Cards Dock */}
          {settings.allowSpecialCards && activePlayer && isMyTurn && (
            <SpecialCardsDock
              cards={activePlayer.cards}
              activeCard={activeCard}
              onUseCard={useSpecialCard}
              disabled={!isTimerActive}
            />
          )}

          {/* Answer Form & Suggestions */}
          {isMyTurn ? (
            <div className="relative mt-space-md">
              {/* Real-time suggestions popup */}
              {suggestions.length > 0 && (
                <div className="absolute bottom-full mb-2 inset-x-0 bg-surface-container-lowest rounded-2xl shadow-xl border border-surface-container overflow-hidden z-30 animate-fadeIn">
                  <div className="p-1">
                    {suggestions.map((s, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleSelectSuggestion(s)}
                        className="w-full text-left px-3 py-2 text-xs font-jakarta hover:bg-surface-container-low rounded-xl transition-colors flex items-center justify-between"
                      >
                        <span className="font-semibold text-on-surface">{s}</span>
                        <span className="material-symbols-outlined text-outline text-[16px]">
                          north_west
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="flex flex-col gap-2">
                <div className="relative flex items-center">
                  <input
                    ref={inputRef}
                    type="text"
                    placeholder="Ex: Sasuke Uchiha, Eren, Gojo..."
                    value={inputVal}
                    onChange={handleInputChange}
                    disabled={!isTimerActive}
                    className="w-full h-14 pl-4 pr-12 rounded-2xl bg-surface-container-lowest border border-surface-container text-sm font-jakarta text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary shadow-sm"
                  />
                  <button
                    type="submit"
                    disabled={!isTimerActive || !inputVal.trim()}
                    className="absolute right-2 w-10 h-10 rounded-xl bg-gradient-to-tr from-primary to-secondary text-on-primary flex items-center justify-center disabled:opacity-40 shadow-sm transition-transform active:scale-95"
                  >
                    <span className="material-symbols-outlined text-[20px]">send</span>
                  </button>
                </div>

                {/* Action Buttons: Surrender & Quick Clue */}
                <div className="flex items-center justify-between px-1 pt-1">
                  <button
                    type="button"
                    onClick={surrender}
                    disabled={!isTimerActive}
                    className="text-error/80 hover:text-error text-xs font-montserrat font-bold flex items-center gap-1 active:scale-95 transition-transform"
                  >
                    <span className="material-symbols-outlined text-[16px]">flag</span>
                    <span>Abandonner (-5 pts)</span>
                  </button>

                  <span className="font-montserrat font-bold text-[10px] text-on-surface-variant uppercase tracking-wider">
                    {inputVal.trim().length > 0 ? 'Touche Entrée pour valider' : 'Tape le nom du perso'}
                  </span>
                </div>
              </form>
            </div>
          ) : (
            <div className="mt-space-md p-4 rounded-2xl bg-surface-container-lowest border border-surface-container text-center">
              <span className="font-montserrat font-bold text-xs text-primary">
                ⏳ {activePlayer?.name} est en train de répondre...
              </span>
            </div>
          )}
        </div>
      </main>

      {/* Result feedback modal */}
      <ResultModal />

      {/* Game Over & Podium Modal */}
      <GameOverModal />
    </div>
  );
};
