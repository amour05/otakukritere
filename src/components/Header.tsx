import React from 'react';
import { useGame } from '../context/GameContext';

interface HeaderProps {
  title?: string;
  showBack?: boolean;
}

export const Header: React.FC<HeaderProps> = ({ title = 'Mon Perso', showBack = false }) => {
  const { currentPage, setCurrentPage, currentUser, soundEnabled, toggleSound } = useGame();

  const handleBack = () => {
    if (currentPage !== 'home') {
      setCurrentPage('home');
    }
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-surface/85 backdrop-blur-xl shadow-[0_1px_12px_rgba(22,27,43,0.03)] pt-safe">
      <div className="h-16 px-space-md sm:px-space-lg flex items-center justify-between max-w-xl mx-auto">
        <div className="flex items-center gap-space-xs">
          {showBack && (
            <button
              onClick={handleBack}
              className="w-10 h-10 flex items-center justify-center text-on-surface rounded-full transition-colors hover:bg-surface-container-high/40 active:scale-95 mr-1"
              title="Retour au menu"
            >
              <span className="material-symbols-outlined text-[22px]">arrow_back_ios_new</span>
            </button>
          )}

          <div
            onClick={() => setCurrentPage('home')}
            className="cursor-pointer flex items-center gap-2"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-primary via-primary-container to-secondary flex items-center justify-center text-on-primary font-montserrat font-extrabold text-sm shadow-sm">
              MP
            </div>
            <div className="flex flex-col">
              <span className="font-montserrat font-bold text-[10px] text-on-surface-variant tracking-wider uppercase">
                OTAKUKRITERE
              </span>
              <span className="font-montserrat font-bold text-base text-on-surface leading-none">
                {title}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleSound}
            className="w-9 h-9 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors active:scale-95"
            title={soundEnabled ? 'Couper le son' : 'Activer le son'}
          >
            <span className="material-symbols-outlined text-[19px]">
              {soundEnabled ? 'volume_up' : 'volume_off'}
            </span>
          </button>

          <button
            onClick={() => setCurrentPage('encyclopedia')}
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors active:scale-95 ${
              currentPage === 'encyclopedia'
                ? 'bg-primary text-on-primary'
                : 'bg-surface-container-low text-on-surface-variant hover:text-primary'
            }`}
            title="Encyclopédie"
          >
            <span className="material-symbols-outlined text-[20px]">menu_book</span>
          </button>

          <button
            onClick={() => setCurrentPage('profile')}
            className={`w-9 h-9 rounded-full p-0.5 transition-transform active:scale-95 ${
              currentPage === 'profile' ? 'ring-2 ring-primary' : ''
            }`}
            title={currentUser ? `Profil de ${currentUser.username}` : 'Mon Profil'}
          >
            <img
              alt={currentUser?.username || 'Profil Joueur'}
              className="w-full h-full rounded-full object-cover shadow-sm bg-surface-container"
              src={currentUser?.avatarUrl || 'https://api.dicebear.com/9.x/adventurer/svg?seed=Otaku'}
            />
          </button>
        </div>
      </div>
    </header>
  );
};
