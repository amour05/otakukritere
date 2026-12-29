import express, { Request, Response } from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import { pool } from './db.js';
import { AuthRequest, optionalAuth, requireAuth, signToken } from './auth.js';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT || 3001);

app.use(
  cors({
    origin: process.env.CORS_ORIGIN || '*',
    credentials: true,
  })
);
app.use(express.json());

const DEFAULT_AVATARS = [
  'https://api.dicebear.com/9.x/adventurer/svg?seed=Naruto',
  'https://api.dicebear.com/9.x/adventurer/svg?seed=Sasuke',
  'https://api.dicebear.com/9.x/adventurer/svg?seed=Gojo',
  'https://api.dicebear.com/9.x/adventurer/svg?seed=Mikasa',
  'https://api.dicebear.com/9.x/adventurer/svg?seed=Luffy',
];

function computeLevel(xp: number): number {
  return Math.max(1, Math.floor(xp / 500) + 1);
}

function getTierName(points: number): string {
  if (points >= 3000) return 'Hokage';
  if (points >= 1500) return 'Jōnin';
  if (points >= 500) return 'Chūnin';
  if (points >= 100) return 'Genin';
  return 'Aspirant';
}

function sanitizeUser(row: any, rank?: number) {
  return {
    id: row.id,
    username: row.username,
    email: row.email,
    avatarUrl: row.avatar_url,
    xp: row.xp,
    level: row.level,
    totalPoints: row.total_points,
    gamesPlayed: row.games_played,
    gamesWon: row.games_won,
    bestStreak: row.best_streak,
    flashAnswers: row.flash_answers,
    rank: rank ?? null,
    tier: getTierName(row.total_points),
    createdAt: row.created_at,
  };
}

// Health check
app.get('/api/health', async (_req: Request, res: Response) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'ok', database: 'connected' });
  } catch (err) {
    res.status(500).json({ status: 'error', message: (err as Error).message });
  }
});

// Register
app.post('/api/auth/register', async (req: Request, res: Response) => {
  try {
    const { username, email, password, avatarUrl } = req.body as {
      username?: string;
      email?: string;
      password?: string;
      avatarUrl?: string;
    };

    const cleanUsername = (username || '').trim();
    const cleanEmail = (email || '').trim().toLowerCase();

    if (cleanUsername.length < 2 || cleanUsername.length > 24) {
      res.status(400).json({ error: 'Le pseudo doit contenir entre 2 et 24 caractères.' });
      return;
    }
    if (!cleanEmail.includes('@')) {
      res.status(400).json({ error: 'Adresse e-mail invalide.' });
      return;
    }
    if (!password || password.length < 6) {
      res.status(400).json({ error: 'Le mot de passe doit contenir au moins 6 caractères.' });
      return;
    }

    const existing = await pool.query(
      'SELECT id FROM users WHERE LOWER(email) = $1 OR LOWER(username) = LOWER($2)',
      [cleanEmail, cleanUsername]
    );
    if (existing.rows.length > 0) {
      res.status(409).json({ error: 'Ce pseudo ou cet e-mail est déjà utilisé.' });
      return;
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const chosenAvatar =
      avatarUrl ||
      `https://api.dicebear.com/9.x/adventurer/svg?seed=${encodeURIComponent(cleanUsername)}` ||
      DEFAULT_AVATARS[0];

    const inserted = await pool.query(
      `INSERT INTO users (username, email, password_hash, avatar_url)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [cleanUsername, cleanEmail, passwordHash, chosenAvatar]
    );

    const userRow = inserted.rows[0];
    const token = signToken({ userId: userRow.id, username: userRow.username });
    res.status(201).json({ token, user: sanitizeUser(userRow, 1) });
  } catch (err) {
    console.error('Register error:', err);
    res.status(500).json({ error: 'Erreur serveur lors de l\'inscription.' });
  }
});

// Login
app.post('/api/auth/login', async (req: Request, res: Response) => {
  try {
    const { identifier, password } = req.body as {
      identifier?: string;
      password?: string;
    };

    const cleanIdentifier = (identifier || '').trim();
    if (!cleanIdentifier || !password) {
      res.status(400).json({ error: 'Identifiant et mot de passe requis.' });
      return;
    }

    const result = await pool.query(
      'SELECT * FROM users WHERE LOWER(email) = LOWER($1) OR LOWER(username) = LOWER($1) LIMIT 1',
      [cleanIdentifier]
    );

    if (result.rows.length === 0) {
      res.status(401).json({ error: 'Identifiants incorrects.' });
      return;
    }

    const userRow = result.rows[0];
    const validPassword = await bcrypt.compare(password, userRow.password_hash);
    if (!validPassword) {
      res.status(401).json({ error: 'Identifiants incorrects.' });
      return;
    }

    const rankRes = await pool.query(
      'SELECT COUNT(*)::int + 1 AS rank FROM users WHERE total_points > $1',
      [userRow.total_points]
    );

    const token = signToken({ userId: userRow.id, username: userRow.username });
    res.json({ token, user: sanitizeUser(userRow, rankRes.rows[0].rank) });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'Erreur serveur lors de la connexion.' });
  }
});

// Current authenticated user
app.get('/api/auth/me', requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const result = await pool.query('SELECT * FROM users WHERE id = $1', [req.user!.userId]);
    if (result.rows.length === 0) {
      res.status(404).json({ error: 'Utilisateur introuvable.' });
      return;
    }
    const userRow = result.rows[0];
    const rankRes = await pool.query(
      'SELECT COUNT(*)::int + 1 AS rank FROM users WHERE total_points > $1',
      [userRow.total_points]
    );
    res.json({ user: sanitizeUser(userRow, rankRes.rows[0].rank) });
  } catch (err) {
    console.error('Me error:', err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// Logout (stateless JWT acknowledgement)
app.post('/api/auth/logout', (_req: Request, res: Response) => {
  res.json({ ok: true });
});

// Real Leaderboard
app.get('/api/leaderboard', optionalAuth, async (req: AuthRequest, res: Response) => {
  try {
    const filter = (req.query.filter as string) || 'global';
    const currentUserId = req.user?.userId || null;

    let rows: any[] = [];
    if (filter === 'weekly') {
      const result = await pool.query(`
        SELECT
          u.id,
          u.username,
          u.avatar_url,
          u.level,
          COALESCE(SUM(CASE WHEN mr.created_at >= NOW() - INTERVAL '7 days' THEN GREATEST(mr.score, 0) ELSE 0 END), 0)::int AS points
        FROM users u
        LEFT JOIN match_results mr ON mr.user_id = u.id
        GROUP BY u.id
        ORDER BY points DESC, u.created_at ASC
        LIMIT 50
      `);
      rows = result.rows;
    } else {
      const result = await pool.query(`
        SELECT
          id,
          username,
          avatar_url,
          level,
          total_points AS points
        FROM users
        ORDER BY total_points DESC, created_at ASC
        LIMIT 50
      `);
      rows = result.rows;
    }

    const totalUsersRes = await pool.query('SELECT COUNT(*)::int AS total FROM users');

    const entries = rows.map((row, idx) => ({
      rank: idx + 1,
      userId: row.id,
      name: row.username,
      avatar: row.avatar_url,
      level: row.level,
      points: row.points,
      tier: getTierName(row.points),
      isCurrentUser: currentUserId === row.id,
    }));

    res.json({
      totalDuelists: totalUsersRes.rows[0].total,
      entries,
    });
  } catch (err) {
    console.error('Leaderboard error:', err);
    res.status(500).json({ error: 'Erreur lors du chargement du classement.' });
  }
});

// Save Match Result & Update User Stats
app.post('/api/matches', optionalAuth, async (req: AuthRequest, res: Response) => {
  const client = await pool.connect();
  try {
    const { mode, difficulty, roundCount, results } = req.body as {
      mode: string;
      difficulty: string;
      roundCount: number;
      results: Array<{
        playerName: string;
        score: number;
        isWinner: boolean;
        bestStreak: number;
        flashCount: number;
        isPrimaryUser?: boolean;
      }>;
    };

    await client.query('BEGIN');

    const matchInsert = await client.query(
      'INSERT INTO matches (mode, difficulty, round_count) VALUES ($1, $2, $3) RETURNING id',
      [mode || 'arcade', difficulty || 'chunin', roundCount || 10]
    );
    const matchId = matchInsert.rows[0].id;

    let updatedUser: any = null;

    for (const r of results || []) {
      const userId = r.isPrimaryUser && req.user ? req.user.userId : null;
      await client.query(
        `INSERT INTO match_results (match_id, user_id, player_name, score, is_winner, best_streak, flash_count)
         VALUES ($1, $2, $3, $4, $5, $6, $7)`,
        [matchId, userId, r.playerName, r.score, r.isWinner, r.bestStreak || 0, r.flashCount || 0]
      );

      if (userId) {
        const gainedPoints = Math.max(0, r.score);
        const gainedXp = gainedPoints * 5 + (r.isWinner ? 50 : 15);
        const userRes = await client.query('SELECT * FROM users WHERE id = $1', [userId]);
        if (userRes.rows.length > 0) {
          const cur = userRes.rows[0];
          const newXp = cur.xp + gainedXp;
          const newLevel = computeLevel(newXp);
          const newTotalPoints = cur.total_points + gainedPoints;
          const newBestStreak = Math.max(cur.best_streak, r.bestStreak || 0);

          const upd = await client.query(
            `UPDATE users
             SET xp = $1,
                 level = $2,
                 total_points = $3,
                 games_played = games_played + 1,
                 games_won = games_won + $4,
                 best_streak = $5,
                 flash_answers = flash_answers + $6
             WHERE id = $7
             RETURNING *`,
            [
              newXp,
              newLevel,
              newTotalPoints,
              r.isWinner ? 1 : 0,
              newBestStreak,
              r.flashCount || 0,
              userId,
            ]
          );
          const rankRes = await client.query(
            'SELECT COUNT(*)::int + 1 AS rank FROM users WHERE total_points > $1',
            [upd.rows[0].total_points]
          );
          updatedUser = sanitizeUser(upd.rows[0], rankRes.rows[0].rank);
        }
      }
    }

    await client.query('COMMIT');
    res.status(201).json({ matchId, user: updatedUser });
  } catch (err) {
    await client.query('ROLLBACK');
    console.error('Match save error:', err);
    res.status(500).json({ error: 'Erreur lors de la sauvegarde du match.' });
  } finally {
    client.release();
  }
});

// Create Lobby
app.post('/api/lobbies', requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const userRes = await pool.query('SELECT id, username, avatar_url, level FROM users WHERE id = $1', [
      req.user!.userId,
    ]);
    if (userRes.rows.length === 0) {
      res.status(404).json({ error: 'Utilisateur introuvable.' });
      return;
    }
    const u = userRes.rows[0];
    const code = `OTK-${Math.floor(1000 + Math.random() * 9000)}`;
    const initialPlayers = [
      {
        id: u.id,
        name: u.username,
        avatar: u.avatar_url,
        level: u.level,
        isHost: true,
        isReady: true,
      },
    ];

    const inserted = await pool.query(
      `INSERT INTO lobbies (code, host_user_id, players_json)
       VALUES ($1, $2, $3::jsonb)
       RETURNING *`,
      [code, u.id, JSON.stringify(initialPlayers)]
    );

    res.status(201).json({ lobby: inserted.rows[0] });
  } catch (err) {
    console.error('Create lobby error:', err);
    res.status(500).json({ error: 'Impossible de créer le salon.' });
  }
});

// Get Lobby
app.get('/api/lobbies/:code', requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const code = String(req.params.code || '').toUpperCase().trim();
    const result = await pool.query('SELECT * FROM lobbies WHERE code = $1', [code]);
    if (result.rows.length === 0) {
      res.status(404).json({ error: 'Salon introuvable.' });
      return;
    }
    res.json({ lobby: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: 'Erreur lors de la récupération du salon.' });
  }
});

// Join Lobby
app.post('/api/lobbies/:code/join', requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const code = String(req.params.code || '').toUpperCase().trim();
    const lobbyRes = await pool.query('SELECT * FROM lobbies WHERE code = $1', [code]);
    if (lobbyRes.rows.length === 0) {
      res.status(404).json({ error: 'Code de salon introuvable.' });
      return;
    }
    const lobby = lobbyRes.rows[0];
    const userRes = await pool.query('SELECT id, username, avatar_url, level FROM users WHERE id = $1', [
      req.user!.userId,
    ]);
    const u = userRes.rows[0];
    const currentPlayers: any[] = Array.isArray(lobby.players_json) ? lobby.players_json : [];

    if (!currentPlayers.some(p => p.id === u.id)) {
      currentPlayers.push({
        id: u.id,
        name: u.username,
        avatar: u.avatar_url,
        level: u.level,
        isHost: false,
        isReady: true,
      });
    }

    const updated = await pool.query(
      'UPDATE lobbies SET players_json = $1::jsonb WHERE code = $2 RETURNING *',
      [JSON.stringify(currentPlayers), code]
    );
    res.json({ lobby: updated.rows[0] });
  } catch (err) {
    res.status(500).json({ error: 'Impossible de rejoindre le salon.' });
  }
});

// Update Lobby settings
app.patch('/api/lobbies/:code', requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const code = String(req.params.code || '').toUpperCase().trim();
    const { difficulty, roundCount, status } = req.body as {
      difficulty?: string;
      roundCount?: number;
      status?: string;
    };

    const updated = await pool.query(
      `UPDATE lobbies
       SET difficulty = COALESCE($1, difficulty),
           round_count = COALESCE($2, round_count),
           status = COALESCE($3, status)
       WHERE code = $4
       RETURNING *`,
      [difficulty || null, roundCount || null, status || null, code]
    );

    if (updated.rows.length === 0) {
      res.status(404).json({ error: 'Salon introuvable.' });
      return;
    }
    res.json({ lobby: updated.rows[0] });
  } catch (err) {
    res.status(500).json({ error: 'Impossible de mettre à jour le salon.' });
  }
});

app.listen(PORT, () => {
  console.log(`Otakukritere API listening on port ${PORT}`);
});
