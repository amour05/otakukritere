import React, { useState } from 'react';
import { useGame } from '../context/GameContext';

export const Auth: React.FC = () => {
  const { login, register, authLoading } = useGame();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      if (mode === 'login') {
        await login(identifier, password);
      } else {
        await register(username, email, password);
      }
    } catch (err) {
      setError((err as Error).message || 'Une erreur est survenue.');
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-surface px-space-md py-space-xl justify-center items-center relative overflow-hidden">
      <div className="absolute -top-24 -right-24 w-72 h-72 bg-gradient-to-br from-primary/15 to-secondary/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-secondary/10 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-md bg-surface-container-lowest rounded-3xl p-space-lg shadow-xl border border-surface-container relative z-10">
        {/* Brand */}
        <div className="flex flex-col items-center text-center mb-6">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-primary via-primary-container to-secondary flex items-center justify-center text-on-primary font-montserrat font-extrabold text-2xl shadow-lg mb-3">
            MP
          </div>
          <h1 className="font-montserrat font-extrabold text-2xl text-on-surface">
            Otakukritere
          </h1>
          <p className="font-jakarta text-xs text-on-surface-variant mt-1">
            {mode === 'login'
              ? 'Connecte-toi pour retrouver ton rang et tes stats'
              : 'Crée ton compte pour entrer dans le classement mondial'}
          </p>
        </div>

        {/* Mode Switcher */}
        <div className="grid grid-cols-2 gap-1 p-1 bg-surface-container-low rounded-full mb-5">
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setError(null);
            }}
            className={`py-2 rounded-full text-xs font-montserrat font-bold transition-all ${
              mode === 'login'
                ? 'bg-primary text-on-primary shadow-sm'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Connexion
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('register');
              setError(null);
            }}
            className={`py-2 rounded-full text-xs font-montserrat font-bold transition-all ${
              mode === 'register'
                ? 'bg-primary text-on-primary shadow-sm'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Inscription
          </button>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-error-container text-on-error-container text-xs font-jakarta flex items-center gap-2">
            <span className="material-symbols-outlined text-[18px]">error</span>
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3.5">
          {mode === 'register' ? (
            <>
              <div>
                <label className="font-montserrat font-bold text-[11px] uppercase text-on-surface-variant block mb-1">
                  Pseudo Otaku
                </label>
                <input
                  type="text"
                  required
                  minLength={2}
                  maxLength={24}
                  placeholder="Ex: Uchiha_Pro"
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  className="w-full h-12 px-4 rounded-xl bg-surface-container-low border border-surface-container text-sm font-jakarta text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="font-montserrat font-bold text-[11px] uppercase text-on-surface-variant block mb-1">
                  Adresse E-mail
                </label>
                <input
                  type="email"
                  required
                  placeholder="otaku@exemple.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full h-12 px-4 rounded-xl bg-surface-container-low border border-surface-container text-sm font-jakarta text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </>
          ) : (
            <div>
              <label className="font-montserrat font-bold text-[11px] uppercase text-on-surface-variant block mb-1">
                Pseudo ou E-mail
              </label>
              <input
                type="text"
                required
                placeholder="Ton pseudo ou ton e-mail"
                value={identifier}
                onChange={e => setIdentifier(e.target.value)}
                className="w-full h-12 px-4 rounded-xl bg-surface-container-low border border-surface-container text-sm font-jakarta text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          )}

          <div>
            <label className="font-montserrat font-bold text-[11px] uppercase text-on-surface-variant block mb-1">
              Mot de passe
            </label>
            <input
              type="password"
              required
              minLength={6}
              placeholder="Minimum 6 caractères"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full h-12 px-4 rounded-xl bg-surface-container-low border border-surface-container text-sm font-jakarta text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <button
            type="submit"
            disabled={authLoading}
            className="w-full h-12 mt-2 rounded-full bg-gradient-to-r from-primary to-secondary text-on-primary font-montserrat font-extrabold text-xs uppercase tracking-wider shadow-lg active:scale-95 transition-transform disabled:opacity-50"
          >
            {authLoading
              ? 'Chargement...'
              : mode === 'login'
              ? 'Se connecter'
              : 'Créer mon compte'}
          </button>
        </form>
      </div>
    </div>
  );
};
