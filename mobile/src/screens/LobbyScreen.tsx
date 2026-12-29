import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, Image, ScrollView, StyleSheet } from 'react-native';
import { useGame } from '../context/GameContext';
import { Header } from '../components/Header';
import { COLORS } from '../theme/colors';
import { DifficultyLevel, Player } from '../types/game';
import { api } from '../services/api';

export const LobbyScreen: React.FC = () => {
  const { settings, updateSettings, players, setPlayers, currentUser, launchMatch } = useGame();
  const [copiedMsg, setCopiedMsg] = useState(false);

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
      } catch {}
    }, 3000);
    return () => clearInterval(interval);
  }, [settings.roomCode, currentUser, setPlayers]);

  const difficulties: { id: DifficultyLevel; label: string }[] = [
    { id: 'genin', label: 'Genin' },
    { id: 'chunin', label: 'Chūnin' },
    { id: 'jonin', label: 'Jōnin' },
    { id: 'hokage', label: 'Hokage' },
  ];

  return (
    <View style={styles.container}>
      <Header title="Salon" showBack />
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.title}>Salle d'attente</Text>
        <Text style={styles.sub}>Partage ce code pour inviter tes amis</Text>

        <View style={styles.codeCard}>
          <View>
            <Text style={styles.codeLabel}>CODE DE LA PARTIE</Text>
            <Text style={styles.codeValue}>{settings.roomCode}</Text>
          </View>
          <TouchableOpacity
            onPress={() => {
              setCopiedMsg(true);
              setTimeout(() => setCopiedMsg(false), 2000);
            }}
            style={styles.copyBtn}
          >
            <Text style={styles.copyText}>{copiedMsg ? '✓ Partage' : 'Partager'}</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionLabel}>JOUEURS ({players.length})</Text>
        {players.map((p, i) => (
          <View key={p.id} style={styles.playerRow}>
            <Image source={{ uri: p.avatar }} style={styles.avatar} />
            <View style={{ flex: 1 }}>
              <Text style={styles.playerName}>
                {p.name} {p.isHost ? '👑' : ''}
              </Text>
              <Text style={styles.playerMeta}>Joueur #{i + 1}</Text>
            </View>
            <View style={styles.readyBadge}>
              <Text style={styles.readyText}>Prêt</Text>
            </View>
          </View>
        ))}

        <Text style={[styles.sectionLabel, { marginTop: 16 }]}>DIFFICULTÉ</Text>
        <View style={styles.pillRow}>
          {difficulties.map(d => (
            <TouchableOpacity
              key={d.id}
              onPress={() => {
                updateSettings({ difficulty: d.id });
                if (settings.roomCode) api.updateLobby(settings.roomCode, { difficulty: d.id }).catch(() => {});
              }}
              style={[styles.pill, settings.difficulty === d.id && styles.pillActive]}
            >
              <Text style={[styles.pillText, settings.difficulty === d.id && styles.pillTextActive]}>
                {d.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={[styles.sectionLabel, { marginTop: 16 }]}>MANCHES</Text>
        <View style={styles.pillRow}>
          {[5, 10, 15].map(cnt => (
            <TouchableOpacity
              key={cnt}
              onPress={() => {
                updateSettings({ roundCount: cnt });
                if (settings.roomCode) api.updateLobby(settings.roomCode, { roundCount: cnt }).catch(() => {});
              }}
              style={[styles.pill, settings.roundCount === cnt && styles.pillActive]}
            >
              <Text style={[styles.pillText, settings.roundCount === cnt && styles.pillTextActive]}>
                {cnt} Manches
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity onPress={launchMatch} style={styles.launchBtn}>
          <Text style={styles.launchText}>▶ LANCER LA PARTIE ({players.length})</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.surface },
  scroll: { padding: 16, paddingBottom: 40 },
  title: { fontSize: 24, fontWeight: '800', color: COLORS.onSurface },
  sub: { fontSize: 12, color: COLORS.onSurfaceVariant, marginBottom: 16 },
  codeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.surfaceLowest,
    padding: 16,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.surfaceContainer,
    marginBottom: 20,
  },
  codeLabel: { fontSize: 10, fontWeight: '700', color: COLORS.onSurfaceVariant },
  codeValue: { fontSize: 24, fontWeight: '900', color: COLORS.onSurface, letterSpacing: 2 },
  copyBtn: {
    backgroundColor: COLORS.surfaceLow,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
  },
  copyText: { color: COLORS.primary, fontWeight: '800', fontSize: 12 },
  sectionLabel: { fontSize: 10, fontWeight: '800', color: COLORS.onSurfaceVariant, marginBottom: 8 },
  playerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: COLORS.surfaceLowest,
    padding: 12,
    borderRadius: 14,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: COLORS.surfaceContainer,
  },
  avatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: COLORS.surfaceContainer },
  playerName: { fontSize: 14, fontWeight: '700', color: COLORS.onSurface },
  playerMeta: { fontSize: 11, color: COLORS.onSurfaceVariant },
  readyBadge: { backgroundColor: COLORS.tertiaryFixed, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999 },
  readyText: { color: COLORS.onTertiaryFixed, fontWeight: '800', fontSize: 11 },
  pillRow: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  pill: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: COLORS.surfaceLow,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.surfaceContainer,
  },
  pillActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  pillText: { fontSize: 12, fontWeight: '700', color: COLORS.onSurface },
  pillTextActive: { color: COLORS.onPrimary },
  launchBtn: {
    height: 54,
    borderRadius: 999,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 28,
  },
  launchText: { color: COLORS.onPrimary, fontSize: 14, fontWeight: '900', letterSpacing: 1 },
});
