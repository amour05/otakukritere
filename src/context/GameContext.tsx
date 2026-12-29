import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import {
  AuthUser,
  Character,
  Criteria,
  Player,
  RoundResult,
  GameMode,
  GameSettings,
  CardType,
  SpecialCard,
} from '../types/game';
import { CHARACTERS } from '../data/characters';
import { CRITERIA_LIST, pickRandomTriad } from '../data/criteria';
import { matchesCharacterName } from '../utils/fuzzyMatch';
import { soundManager } from '../utils/audio';
import { fireCorrectBurst, fireVictoryConfetti } from '../utils/confetti';
import { io, Socket } from 'socket.io-client';
import { api, getStoredToken, setStoredToken } from '../services/api';

const SOCKET_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '') || undefined;

if (typeof window !== 'undefined') {
  (window as unknown as { __CHARACTERS_CACHE__?: Character[] }).__CHARACTERS_CACHE__ = CHARACTERS;
}

const DEFAULT_CARDS: SpecialCard[] = [
  { id: 'double', name: 'DOUBLE', icon: 'bolt', description: 'Points x2 ce tour', available: true, consumed: false, badge: 'x2' },
  { id: 'sabotage', name: 'SABOTAGE', icon: 'timer_10', description: 'Chrono à 5s', available: true, consumed: false, badge: '5s' },
  { id: 'steal', name: 'VOL', icon: 'shield_person', description: 'Vole 5 pts en cas d\'échec', available: true, consumed: false, badge: 'VOL' },
  { id: 'reset', name: 'RESET', icon: 'autorenew', description: 'Change le 3e critère', available: true, consumed: false, badge: 'RST' },
  { id: 'shield', name: 'BOUCLIER', icon: 'shield', description: 'Annule la pénalité', available: true, consumed: false, badge: 'PROT' },
  { id: 'chaos', name: 'CHAOS', icon: 'shuffle', description: 'Intervertit le joueur', available: true, consumed: false, badge: 'SWAP' },
];

export type AppPage = 'home' | 'lobby' | 'arena' | 'leaderboard' | 'profile' | 'encyclopedia';

interface GameContextType {
  currentPage: AppPage;
  setCurrentPage: (p: AppPage) => void;
  currentUser: AuthUser | null;
  authChecked: boolean;
  authLoading: boolean;
  login: (identifier: string, password: string) => Promise<void>;
  register: (username: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
  gameMode: GameMode;
  settings: GameSettings;
  updateSettings: (s: Partial<GameSettings>) => void;
  players: Player[];
  setPlayers: React.Dispatch<React.SetStateAction<Player[]>>;
  activePlayerIndex: number;
  currentRound: number;
  criteria: Criteria[];
  timer: number;
  isTimerActive: boolean;
  activeCard: CardType | null;
  lastResult: RoundResult | null;
  isResultModalOpen: boolean;
  isGameOver: boolean;
  soundEnabled: boolean;
  toggleSound: () => void;
  startSoloArcade: () => void;
  startPassAndPlay: (names: string[]) => void;
  startLobby: (joinCode?: string) => Promise<void>;
  launchMatch: () => void;
  submitAnswer: (answer: string) => void;
  surrender: () => void;
  useSpecialCard: (cardId: CardType) => void;
  nextRound: () => void;
  restartGame: () => void;
  allCharacters: Character[];
}

const GameContext = createContext<GameContextType | null>(null);

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentPage, setCurrentPage] = useState<AppPage>('home');
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);

  const [gameMode, setGameMode] = useState<GameMode>('arcade');
  const [soundEnabled, setSoundEnabled] = useState(true);

  const [settings, setSettings] = useState<GameSettings>({
    roundCount: 10,
    timerDuration: 10,
    difficulty: 'chunin',
    allowSpecialCards: true,
    roomCode: '',
  });

  const [players, setPlayers] = useState<Player[]>([]);
  const [activePlayerIndex, setActivePlayerIndex] = useState(0);
  const [currentRound, setCurrentRound] = useState(1);
  const [criteria, setCriteria] = useState<Criteria[]>([]);
  const [timer, setTimer] = useState<number>(10);
  const [isTimerActive, setIsTimerActive] = useState<boolean>(false);
  const [activeCard, setActiveCard] = useState<CardType | null>(null);
  const [lastResult, setLastResult] = useState<RoundResult | null>(null);
  const [isResultModalOpen, setIsResultModalOpen] = useState(false);
  const [isGameOver, setIsGameOver] = useState(false);

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const socketRef = useRef<Socket | null>(null);
  const roundStartTimeRef = useRef<number>(Date.now());

  // Restore session on app load
  useEffect(() => {
    const restoreSession = async () => {
      const token = getStoredToken();
      if (!token) {
        setAuthChecked(true);
        return;
      }
      try {
        const { user } = await api.me();
        setCurrentUser(user);
      } catch {
        setStoredToken(null);
        setCurrentUser(null);
      } finally {
        setAuthChecked(true);
      }
    };
    restoreSession();
    return () => {
      socketRef.current?.disconnect();
    };
  }, []);

  const connectSocketToRoom = (roomCode: string) => {
    socketRef.current?.disconnect();
    const socket = io(SOCKET_URL as string, { transports: ['websocket', 'polling'] });
    socketRef.current = socket;

    const applyRoomState = (state: any) => {
      if (!state) return;
      setSettings(prev => ({
        ...prev,
        roomCode: state.code,
        difficulty: state.difficulty || prev.difficulty,
        roundCount: state.roundCount || prev.roundCount,
      }));
      setPlayers(
        (state.players || []).map((sp: any) => ({
          id: sp.id,
          name: sp.name,
          avatar: sp.avatar,
          score: sp.score || 0,
          isHost: Boolean(sp.isHost),
          isReady: Boolean(sp.isReady),
          cards: DEFAULT_CARDS.map(c => ({
            ...c,
            consumed: (sp.usedCards || []).includes(c.id),
            available: !(sp.usedCards || []).includes(c.id),
          })),
          streak: sp.streak || 0,
          bestStreak: sp.bestStreak || 0,
          flashCount: sp.flashCount || 0,
          isPrimaryUser: currentUser ? sp.id === currentUser.id : false,
        }))
      );
      setActivePlayerIndex(state.activePlayerIndex ?? 0);
      setCurrentRound(state.currentRound ?? 1);
      if (Array.isArray(state.criteria) && state.criteria.length > 0) {
        setCriteria(state.criteria);
      }
      setTimer(state.timer ?? 10);
      setIsTimerActive(Boolean(state.isTimerActive));
      setActiveCard(state.activeCard || null);
    };

    socket.on('connect', () => {
      socket.emit('join_room', { code: roomCode });
    });
    socket.on('room_state', applyRoomState);
    socket.on('match_started', state => {
      applyRoomState(state);
      setIsGameOver(false);
      setIsResultModalOpen(false);
      setCurrentPage('arena');
    });
    socket.on('round_started', state => {
      applyRoomState(state);
      setIsResultModalOpen(false);
      soundManager.playGong();
    });
    socket.on('timer_tick', ({ timer: srvTimer }: { timer: number }) => {
      setTimer(srvTimer);
      soundManager.playTick();
      if (srvTimer <= 3) soundManager.playHeartbeat();
    });
    socket.on('round_result', ({ roomState, result }: { roomState: any; result: any }) => {
      applyRoomState(roomState);
      setLastResult(result);
      setIsResultModalOpen(true);
      if (result.isValid) {
        soundManager.playSuccess();
        fireCorrectBurst();
      } else {
        soundManager.playBuzzer();
      }
    });
    socket.on('game_over', async state => {
      applyRoomState(state);
      setIsResultModalOpen(false);
      setIsGameOver(true);
      fireVictoryConfetti();
      soundManager.playSuccess();
      await refreshUser();
    });
  };

  const login = async (identifier: string, password: string) => {
    setAuthLoading(true);
    try {
      const { token, user } = await api.login({ identifier, password });
      setStoredToken(token);
      setCurrentUser(user);
      setCurrentPage('home');
    } finally {
      setAuthLoading(false);
    }
  };

  const register = async (username: string, email: string, password: string) => {
    setAuthLoading(true);
    try {
      const { token, user } = await api.register({ username, email, password });
      setStoredToken(token);
      setCurrentUser(user);
      setCurrentPage('home');
    } finally {
      setAuthLoading(false);
    }
  };

  const logout = async () => {
    try {
      await api.logout();
    } catch {
      // Ignore network errors on logout
    }
    setStoredToken(null);
    setCurrentUser(null);
    setIsTimerActive(false);
    setIsResultModalOpen(false);
    setIsGameOver(false);
    setCurrentPage('home');
  };

  const refreshUser = async () => {
    if (!getStoredToken()) return;
    try {
      const { user } = await api.me();
      setCurrentUser(user);
    } catch {
      // Keep current state if refresh fails
    }
  };

  const toggleSound = () => {
    soundManager.enabled = !soundEnabled;
    setSoundEnabled(!soundEnabled);
  };

  const updateSettings = (newSettings: Partial<GameSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  const prepareRound = (roundNum: number) => {
    const newCriteria = pickRandomTriad(settings.difficulty);
    setCriteria(newCriteria);
    setCurrentRound(roundNum);
    setActiveCard(null);
    setTimer(settings.timerDuration);
    setIsResultModalOpen(false);
    setIsTimerActive(true);
    roundStartTimeRef.current = Date.now();
    soundManager.playGong();
  };

  // Solo Arcade
  const startSoloArcade = () => {
    if (!currentUser) return;
    setGameMode('arcade');
    const p: Player = {
      id: currentUser.id,
      name: currentUser.username,
      avatar: currentUser.avatarUrl,
      score: 0,
      cards: JSON.parse(JSON.stringify(DEFAULT_CARDS)),
      streak: 0,
      bestStreak: 0,
      flashCount: 0,
      isPrimaryUser: true,
      lives: 3,
    };
    setPlayers([p]);
    setActivePlayerIndex(0);
    setIsGameOver(false);
    prepareRound(1);
    setCurrentPage('arena');
  };

  // Pass & Play
  const startPassAndPlay = (names: string[]) => {
    setGameMode('pass_and_play');
    const newPlayers: Player[] = names.map((name, i) => {
      const isMe = i === 0 && currentUser && name.trim().toLowerCase() === currentUser.username.toLowerCase();
      return {
        id: isMe && currentUser ? currentUser.id : `p-${i + 1}`,
        name,
        avatar:
          isMe && currentUser
            ? currentUser.avatarUrl
            : `https://api.dicebear.com/9.x/adventurer/svg?seed=${encodeURIComponent(name)}`,
        score: 0,
        cards: JSON.parse(JSON.stringify(DEFAULT_CARDS)),
        streak: 0,
        bestStreak: 0,
        flashCount: 0,
        isPrimaryUser: Boolean(isMe),
      };
    });
    setPlayers(newPlayers);
    setActivePlayerIndex(0);
    setIsGameOver(false);
    prepareRound(1);
    setCurrentPage('arena');
  };

  // Create or Join real Lobby in Neon PostgreSQL
  const startLobby = async (joinCode?: string) => {
    setGameMode('multiplayer');
    const res = joinCode ? await api.joinLobby(joinCode) : await api.createLobby();
    const lobby = res.lobby;
    setSettings(prev => ({
      ...prev,
      roomCode: lobby.code,
      difficulty: lobby.difficulty || 'chunin',
      roundCount: lobby.round_count || 10,
    }));
    const lobbyPlayers: Player[] = (lobby.players_json || []).map((lp: any) => ({
      id: lp.id,
      name: lp.name,
      avatar: lp.avatar,
      score: 0,
      isHost: lp.isHost,
      isReady: lp.isReady,
      cards: JSON.parse(JSON.stringify(DEFAULT_CARDS)),
      streak: 0,
      bestStreak: 0,
      flashCount: 0,
      isPrimaryUser: currentUser ? lp.id === currentUser.id : false,
    }));
    setPlayers(lobbyPlayers);
    connectSocketToRoom(lobby.code);
    setCurrentPage('lobby');
  };

  const launchMatch = () => {
    if (gameMode === 'multiplayer' && settings.roomCode && socketRef.current) {
      socketRef.current.emit('start_match', { code: settings.roomCode });
      return;
    }
    setActivePlayerIndex(0);
    setIsGameOver(false);
    prepareRound(1);
    setCurrentPage('arena');
  };

  // Timer interval
  useEffect(() => {
    if (gameMode === 'multiplayer') return;
    if (!isTimerActive) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      setTimer(prev => {
        if (prev <= 1) {
          if (timerRef.current) clearInterval(timerRef.current);
          handleTimeout();
          return 0;
        }
        soundManager.playTick();
        if (prev <= 4) {
          soundManager.playHeartbeat();
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isTimerActive, gameMode]);

  const handleTimeout = () => {
    setIsTimerActive(false);
    soundManager.playBuzzer();

    const activePlayer = players[activePlayerIndex];
    let penalty = -7;
    if (activeCard === 'double') penalty *= 2;
    if (activeCard === 'shield') penalty = 0;

    const updatedPlayers = [...players];
    updatedPlayers[activePlayerIndex] = {
      ...activePlayer,
      score: activePlayer.score + penalty,
      streak: 0,
      lives: activePlayer.lives !== undefined ? activePlayer.lives - 1 : undefined,
    };
    setPlayers(updatedPlayers);

    setLastResult({
      roundNumber: currentRound,
      player: activePlayer,
      criteria,
      submittedAnswer: '',
      matchedCharacter: null,
      isValid: false,
      pointsAwarded: penalty,
      timeSpent: settings.timerDuration,
      isTimeout: true,
      isSurrender: false,
      isFlash: false,
      cardUsed: activeCard || undefined,
      reason: 'Le temps imparti de 10 secondes est écoulé sans proposition.',
    });

    setIsResultModalOpen(true);
  };

  const surrender = () => {
    if (!isTimerActive) return;
    if (gameMode === 'multiplayer' && settings.roomCode && socketRef.current) {
      socketRef.current.emit('surrender_turn', { code: settings.roomCode, userId: currentUser?.id });
      return;
    }
    setIsTimerActive(false);
    soundManager.playBuzzer();

    const activePlayer = players[activePlayerIndex];
    let penalty = -5;
    if (activeCard === 'double') penalty *= 2;
    if (activeCard === 'shield') penalty = 0;

    const updatedPlayers = [...players];
    updatedPlayers[activePlayerIndex] = {
      ...activePlayer,
      score: activePlayer.score + penalty,
      streak: 0,
      lives: activePlayer.lives !== undefined ? activePlayer.lives - 1 : undefined,
    };
    setPlayers(updatedPlayers);

    setLastResult({
      roundNumber: currentRound,
      player: activePlayer,
      criteria,
      submittedAnswer: 'Abandon',
      matchedCharacter: null,
      isValid: false,
      pointsAwarded: penalty,
      timeSpent: settings.timerDuration - timer,
      isTimeout: false,
      isSurrender: true,
      isFlash: false,
      cardUsed: activeCard || undefined,
      reason: 'Abandon volontaire du joueur face aux critères.',
    });

    setIsResultModalOpen(true);
  };

  const submitAnswer = (userInput: string) => {
    if (!isTimerActive) return;
    if (gameMode === 'multiplayer' && settings.roomCode && socketRef.current) {
      socketRef.current.emit('submit_answer', {
        code: settings.roomCode,
        answer: userInput,
        userId: currentUser?.id,
      });
      return;
    }
    const timeSpent = Math.max(1, settings.timerDuration - timer);
    setIsTimerActive(false);

    const matched = CHARACTERS.find(c => matchesCharacterName(userInput, c.name, c.romajiName));
    const activePlayer = players[activePlayerIndex];
    let isValid = false;
    let reason = '';

    if (!matched) {
      isValid = false;
      reason = `Personnage "${userInput}" introuvable dans la base anime.`;
    } else {
      const failedCriteria = criteria.filter(crit => !crit.validator(matched));
      if (failedCriteria.length === 0) {
        isValid = true;
      } else {
        isValid = false;
        reason = `${matched.name} ne respecte pas : "${failedCriteria.map(c => c.label).join('", "')}".`;
      }
    }

    let pts = 0;
    const isFlash = timeSpent <= 3;

    if (isValid) {
      pts = 5;
      if (isFlash) pts += 2;
      if (activeCard === 'double') pts *= 2;
      soundManager.playSuccess();
      fireCorrectBurst();
    } else {
      pts = -5;
      if (activeCard === 'double') pts *= 2;
      if (activeCard === 'shield') pts = 0;
      soundManager.playBuzzer();
    }

    const nextStreak = isValid ? activePlayer.streak + 1 : 0;
    const updatedPlayers = [...players];
    updatedPlayers[activePlayerIndex] = {
      ...activePlayer,
      score: activePlayer.score + pts,
      streak: nextStreak,
      bestStreak: Math.max(activePlayer.bestStreak || 0, nextStreak),
      flashCount: (activePlayer.flashCount || 0) + (isValid && isFlash ? 1 : 0),
      lives: !isValid && activePlayer.lives !== undefined ? activePlayer.lives - 1 : activePlayer.lives,
    };

    setPlayers(updatedPlayers);

    setLastResult({
      roundNumber: currentRound,
      player: activePlayer,
      criteria,
      submittedAnswer: userInput,
      matchedCharacter: matched || null,
      isValid,
      pointsAwarded: pts,
      timeSpent,
      isTimeout: false,
      isSurrender: false,
      isFlash,
      cardUsed: activeCard || undefined,
      reason,
    });

    setIsResultModalOpen(true);
  };

  const useSpecialCard = (cardId: CardType) => {
    if (gameMode === 'multiplayer' && settings.roomCode && socketRef.current) {
      socketRef.current.emit('use_card', {
        code: settings.roomCode,
        cardId,
        userId: currentUser?.id,
      });
      return;
    }
    soundManager.playCardSwoosh();
    setActiveCard(cardId);

    const updatedPlayers = [...players];
    const player = updatedPlayers[activePlayerIndex];
    player.cards = player.cards.map(c => (c.id === cardId ? { ...c, consumed: true, available: false } : c));
    setPlayers(updatedPlayers);

    if (cardId === 'sabotage') {
      setTimer(prev => Math.min(prev, 5));
    } else if (cardId === 'reset') {
      const remainingCriteria = CRITERIA_LIST.filter(c => !criteria.some(cur => cur.id === c.id));
      const newCrit = remainingCriteria[Math.floor(Math.random() * remainingCriteria.length)];
      setCriteria([criteria[0], criteria[1], newCrit]);
    } else if (cardId === 'chaos') {
      setActivePlayerIndex(prev => (prev + 1) % players.length);
    }
  };

  const persistMatchToBackend = async (finalPlayers: Player[], isArcadeWin: boolean) => {
    try {
      const maxScore = Math.max(...finalPlayers.map(p => p.score));
      const payload = {
        mode: gameMode,
        difficulty: settings.difficulty,
        roundCount: currentRound,
        results: finalPlayers.map(p => ({
          playerName: p.name,
          score: p.score,
          isWinner: gameMode === 'arcade' ? isArcadeWin : p.score === maxScore,
          bestStreak: p.bestStreak || 0,
          flashCount: p.flashCount || 0,
          isPrimaryUser: Boolean(p.isPrimaryUser),
        })),
      };
      const res = await api.saveMatch(payload);
      if (res.user) {
        setCurrentUser(res.user);
      }
    } catch (err) {
      console.error('Failed to persist match:', err);
    }
  };

  const nextRound = () => {
    if (gameMode === 'multiplayer' && settings.roomCode && socketRef.current) {
      socketRef.current.emit('next_round', { code: settings.roomCode });
      return;
    }
    setIsResultModalOpen(false);

    const activePlayer = players[activePlayerIndex];
    if (gameMode === 'arcade' && activePlayer.lives !== undefined && activePlayer.lives <= 0) {
      setIsGameOver(true);
      soundManager.playBuzzer();
      persistMatchToBackend(players, false);
      return;
    }

    if (currentRound >= settings.roundCount) {
      setIsGameOver(true);
      fireVictoryConfetti();
      soundManager.playSuccess();
      persistMatchToBackend(players, true);
      return;
    }

    const nextPlayerIndex = (activePlayerIndex + 1) % players.length;
    setActivePlayerIndex(nextPlayerIndex);
    prepareRound(currentRound + 1);
  };

  const restartGame = () => {
    setIsGameOver(false);
    setIsResultModalOpen(false);
    if (gameMode === 'arcade') {
      startSoloArcade();
    } else {
      setPlayers(prev =>
        prev.map(p => ({
          ...p,
          score: 0,
          streak: 0,
          bestStreak: 0,
          flashCount: 0,
          cards: JSON.parse(JSON.stringify(DEFAULT_CARDS)),
        }))
      );
      setActivePlayerIndex(0);
      prepareRound(1);
    }
  };

  return (
    <GameContext.Provider
      value={{
        currentPage,
        setCurrentPage,
        currentUser,
        authChecked,
        authLoading,
        login,
        register,
        logout,
        refreshUser,
        gameMode,
        settings,
        updateSettings,
        players,
        setPlayers,
        activePlayerIndex,
        currentRound,
        criteria,
        timer,
        isTimerActive,
        activeCard,
        lastResult,
        isResultModalOpen,
        isGameOver,
        soundEnabled,
        toggleSound,
        startSoloArcade,
        startPassAndPlay,
        startLobby,
        launchMatch,
        submitAnswer,
        surrender,
        useSpecialCard,
        nextRound,
        restartGame,
        allCharacters: CHARACTERS,
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) throw new Error('useGame must be used within a GameProvider');
  return context;
};
