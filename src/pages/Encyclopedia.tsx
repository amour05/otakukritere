import React, { useState } from 'react';
import { useGame } from '../context/GameContext';
import { Header } from '../components/Header';

export const Encyclopedia: React.FC = () => {
  const { allCharacters } = useGame();
  const [search, setSearch] = useState('');
  const [selectedAnime, setSelectedAnime] = useState<string>('all');

  const animeList = ['all', ...Array.from(new Set(allCharacters.map(c => c.anime)))];

  const filteredCharacters = allCharacters.filter(char => {
    const matchesSearch =
      char.name.toLowerCase().includes(search.toLowerCase()) ||
      (char.romajiName && char.romajiName.toLowerCase().includes(search.toLowerCase())) ||
      char.tags.some(t => t.toLowerCase().includes(search.toLowerCase()));

    const matchesAnime = selectedAnime === 'all' || char.anime === selectedAnime;

    return matchesSearch && matchesAnime;
  });

  return (
    <div className="flex flex-col min-h-screen bg-surface">
      <Header title="Encyclopédie" showBack />

      <main className="flex-1 pt-16 pb-20 px-space-md sm:px-space-lg max-w-lg mx-auto w-full">
        {/* Header */}
        <section className="mt-space-sm mb-space-md">
          <h1 className="font-montserrat font-extrabold text-2xl text-on-surface tracking-tight">
            Base de Données Personnages
          </h1>
          <p className="font-jakarta text-xs text-on-surface-variant">
            Explore les personnages, leurs critères et spécificités pour t'entraîner
          </p>
        </section>

        {/* Search Bar */}
        <div className="relative mb-3">
          <input
            type="text"
            placeholder="Rechercher un personnage, pouvoir, tag..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full h-12 pl-10 pr-4 rounded-2xl bg-surface-container-lowest border border-surface-container text-xs font-jakarta text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary shadow-xs"
          />
          <span className="material-symbols-outlined text-outline absolute left-3 top-3 text-[20px]">
            search
          </span>
          {search && (
            <button
              onClick={() => setSearch('')}
              className="absolute right-3 top-3 text-outline hover:text-on-surface"
            >
              <span className="material-symbols-outlined text-[18px]">close</span>
            </button>
          )}
        </div>

        {/* Anime Filter Pills */}
        <div className="flex gap-1.5 overflow-x-auto no-scrollbar mb-space-md pb-1">
          {animeList.map(anime => (
            <button
              key={anime}
              onClick={() => setSelectedAnime(anime)}
              className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-montserrat font-bold border transition-all ${
                selectedAnime === anime
                  ? 'bg-primary text-on-primary border-primary shadow-xs'
                  : 'bg-surface-container-lowest text-on-surface border-surface-container hover:border-primary/40'
              }`}
            >
              {anime === 'all' ? 'Tous les anime' : anime}
            </button>
          ))}
        </div>

        {/* Count indicator */}
        <div className="flex items-center justify-between px-1 mb-2">
          <span className="font-montserrat font-bold text-[10px] uppercase text-on-surface-variant">
            {filteredCharacters.length} personnages trouvés
          </span>
        </div>

        {/* Character Grid */}
        <div className="space-y-3">
          {filteredCharacters.map(char => (
            <div
              key={char.id}
              className="bg-surface-container-lowest rounded-2xl p-space-md shadow-xs border border-surface-container flex gap-3.5 items-start hover:shadow-md transition-shadow"
            >
              <div className="relative flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden shadow-sm bg-surface-container">
                <img src={char.imageUrl} alt={char.name} className="w-full h-full object-cover" />
              </div>

              <div className="flex flex-col min-w-0 flex-1">
                <div className="flex items-center gap-1.5 mb-0.5">
                  <span className="px-2 py-0.5 rounded-md bg-surface-container-low text-primary font-montserrat font-bold text-[10px] uppercase">
                    {char.anime}
                  </span>
                  <span className="px-1.5 py-0.5 rounded-md bg-surface-container text-on-surface-variant font-jakarta text-[10px]">
                    {char.role}
                  </span>
                </div>

                <h3 className="font-montserrat font-bold text-base text-on-surface truncate">
                  {char.name}
                </h3>
                <p className="font-jakarta text-xs text-on-surface-variant mb-1.5 truncate">
                  {char.mainPower}
                </p>

                {/* Tags / attributes badges */}
                <div className="flex flex-wrap gap-1">
                  <span className="px-1.5 py-0.2 rounded bg-surface-container-low text-[10px] font-semibold text-on-surface-variant">
                    {char.hairColor}
                  </span>
                  {char.usesSword && (
                    <span className="px-1.5 py-0.2 rounded bg-secondary-fixed text-on-secondary-fixed text-[10px] font-bold">
                      ⚔️ Épéiste
                    </span>
                  )}
                  {char.usesFire && (
                    <span className="px-1.5 py-0.2 rounded bg-error-container text-on-error-container text-[10px] font-bold">
                      🔥 Feu
                    </span>
                  )}
                  {char.usesElectricity && (
                    <span className="px-1.5 py-0.2 rounded bg-tertiary-fixed text-on-tertiary-fixed text-[10px] font-bold">
                      ⚡ Éclair
                    </span>
                  )}
                  {char.canFly && (
                    <span className="px-1.5 py-0.2 rounded bg-primary-fixed text-on-primary-fixed text-[10px] font-bold">
                      🕊️ Vole
                    </span>
                  )}
                  {!char.isAlive && (
                    <span className="px-1.5 py-0.2 rounded bg-surface-container-highest text-outline text-[10px] font-bold">
                      💀 Mort canon
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};
