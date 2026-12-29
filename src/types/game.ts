export type GameMode = 'arcade' | 'pass_and_play' | 'multiplayer';

export type DifficultyLevel = 'genin' | 'chunin' | 'jonin' | 'hokage' | 'insane';

export interface AuthUser {
  id: string;
  username: string;
  email: string;
  avatarUrl: string;
  xp: number;
  level: number;
  totalPoints: number;
  gamesPlayed: number;
  gamesWon: number;
  bestStreak: number;
  flashAnswers: number;
  rank: number | null;
  tier: string;
  createdAt: string;
}

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  name: string;
  avatar: string;
  level: number;
  points: number;
  tier: string;
  isCurrentUser: boolean;
}

export interface LeaderboardResponse {
  totalDuelists: number;
  entries: LeaderboardEntry[];
}

export interface Character {
  id: string;
  name: string;
  romajiName?: string;
  anime: string;
  role: 'protagonist' | 'antagonist' | 'mentor' | 'secondary' | 'rival';
  gender: 'male' | 'female' | 'other';
  hairColor: string;
  tags: string[];
  mainPower: string;
  imageUrl: string;
  isAlive: boolean;
  hasWings?: boolean;
  usesSword?: boolean;
  usesFire?: boolean;
  usesElectricity?: boolean;
  canFly?: boolean;
  eatsHugeAmount?: boolean;
  studio?: string;
  releaseYear?: number;
}

export type CriteriaCategory = 'universe' | 'physical' | 'power' | 'role' | 'chaos';

export interface Criteria {
  id: string;
  label: string;
  category: CriteriaCategory;
  difficulty: 1 | 2 | 3 | 4 | 5;
  icon: string;
  validator: (char: Character) => boolean;
  explanation: string;
}

export type CardType = 'double' | 'sabotage' | 'steal' | 'reset' | 'shield' | 'chaos';

export interface SpecialCard {
  id: CardType;
  name: string;
  icon: string;
  description: string;
  available: boolean;
  consumed: boolean;
  badge: string;
}

export interface Player {
  id: string;
  name: string;
  avatar: string;
  score: number;
  isHost?: boolean;
  isReady?: boolean;
  cards: SpecialCard[];
  streak: number;
  bestStreak?: number;
  flashCount?: number;
  isPrimaryUser?: boolean;
  lives?: number; // for solo arcade mode (defaults to 3)
}

export interface RoundResult {
  roundNumber: number;
  player: Player;
  criteria: Criteria[];
  submittedAnswer: string;
  matchedCharacter: Character | null;
  isValid: boolean;
  pointsAwarded: number;
  timeSpent: number; // in seconds
  isTimeout: boolean;
  isSurrender: boolean;
  isFlash: boolean;
  cardUsed?: CardType;
  reason?: string;
}

export interface GameSettings {
  roundCount: number;
  timerDuration: number; // 10s by default
  difficulty: DifficultyLevel;
  allowSpecialCards: boolean;
  roomCode?: string;
}
