import React from 'react';
import { useGame } from './context/GameContext';
import { Auth } from './pages/Auth';
import { Home } from './pages/Home';
import { Lobby } from './pages/Lobby';
import { Arena } from './pages/Arena';
import { Leaderboard } from './pages/Leaderboard';
import { Profile } from './pages/Profile';
import { Encyclopedia } from './pages/Encyclopedia';

export const App: React.FC = () => {
  const { currentPage, currentUser, authChecked } = useGame();

  if (!authChecked) {
    return (
      <div className="flex flex-col min-h-screen bg-surface items-center justify-center gap-3">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-on-primary font-montserrat font-extrabold text-xl animate-pulse shadow-lg">
          MP
        </div>
        <span className="font-jakarta text-xs text-on-surface-variant">
          Connexion au serveur...
        </span>
      </div>
    );
  }

  if (!currentUser) {
    return <Auth />;
  }

  switch (currentPage) {
    case 'home':
      return <Home />;
    case 'lobby':
      return <Lobby />;
    case 'arena':
      return <Arena />;
    case 'leaderboard':
      return <Leaderboard />;
    case 'profile':
      return <Profile />;
    case 'encyclopedia':
      return <Encyclopedia />;
    default:
      return <Home />;
  }
};
