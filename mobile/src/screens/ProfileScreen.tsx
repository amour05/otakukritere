import React from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { Header } from '../components/Header';
import { useGame } from '../context/GameContext';
import { COLORS } from '../theme/colors';

export const ProfileScreen: React.FC = () => {
  const { currentUser, logout } = useGame();
  if (!currentUser) return null;

  const xpForCurrentLevel = (currentUser.level - 1) * 500;
  const xpProgress = currentUser.xp - xpForCurrentLevel;
  const xpPercent = Math.min(100, Math.max(0, (xpProgress / 500) * 100));
  const winRate =
    currentUser.gamesPlayed > 0
      ? Math.round((currentUser.gamesWon / currentUser.gamesPlayed) * 100)
      : 0;

  return (
    <View style={styles.container}>
      <Header title="Profil" showBack />
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.card}>
          <Image source={{ uri: currentUser.avatarUrl }} style={styles.avatar} />
          <Text style={styles.username}>{currentUser.username}</Text>
          <Text style={styles.email}>{currentUser.email}</Text>
          <View style={styles.tierPill}>
            <Text style={styles.tierText}>
              Niveau {currentUser.level} • {currentUser.tier}
            </Text>
          </View>

          <View style={styles.xpRow}>
            <Text style={styles.xpLabel}>Progression rang {currentUser.level + 1}</Text>
            <Text style={styles.xpVal}>{xpProgress} / 500 XP</Text>
          </View>
          <View style={styles.xpBarBg}>
            <View style={[styles.xpBarFill, { width: `${xpPercent}%` }]} />
          </View>
        </View>

        <View style={styles.winCard}>
          <Text style={styles.winLabel}>TAUX DE VICTOIRE</Text>
          <Text style={styles.winRate}>{winRate}%</Text>
          <Text style={styles.winSub}>
            {currentUser.gamesWon} victoire(s) sur {currentUser.gamesPlayed} partie(s)
          </Text>
        </View>

        <View style={styles.grid}>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>RECORD DE SÉRIE</Text>
            <Text style={styles.statVal}>🔥 {currentUser.bestStreak}</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>RÉPONSES FLASH</Text>
            <Text style={styles.statVal}>⚡ {currentUser.flashAnswers}</Text>
          </View>
        </View>

        <TouchableOpacity onPress={logout} style={styles.logoutBtn}>
          <Text style={styles.logoutText}>SE DÉCONNECTER</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.surface },
  scroll: { padding: 16, paddingBottom: 40 },
  card: {
    backgroundColor: COLORS.surfaceLowest,
    borderRadius: 22,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.surfaceContainer,
    marginBottom: 14,
  },
  avatar: { width: 88, height: 88, borderRadius: 44, borderWidth: 3, borderColor: COLORS.primary, marginBottom: 12 },
  username: { fontSize: 22, fontWeight: '900', color: COLORS.onSurface },
  email: { fontSize: 12, color: COLORS.onSurfaceVariant, marginTop: 2 },
  tierPill: {
    backgroundColor: COLORS.surfaceHigh,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 999,
    marginTop: 10,
    marginBottom: 16,
  },
  tierText: { color: COLORS.primary, fontWeight: '800', fontSize: 12 },
  xpRow: { width: '100%', flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  xpLabel: { fontSize: 11, color: COLORS.onSurfaceVariant },
  xpVal: { fontSize: 11, fontWeight: '800', color: COLORS.primary },
  xpBarBg: { width: '100%', height: 10, borderRadius: 5, backgroundColor: COLORS.surfaceContainer, overflow: 'hidden' },
  xpBarFill: { height: '100%', backgroundColor: COLORS.primary },
  winCard: {
    backgroundColor: COLORS.primary,
    borderRadius: 20,
    padding: 18,
    marginBottom: 12,
  },
  winLabel: { fontSize: 10, fontWeight: '800', color: 'rgba(255,255,255,0.8)' },
  winRate: { fontSize: 32, fontWeight: '900', color: COLORS.onPrimary, marginVertical: 2 },
  winSub: { fontSize: 12, color: 'rgba(255,255,255,0.9)' },
  grid: { flexDirection: 'row', gap: 10, marginBottom: 20 },
  statBox: {
    flex: 1,
    backgroundColor: COLORS.surfaceLowest,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.surfaceContainer,
  },
  statLabel: { fontSize: 10, fontWeight: '800', color: COLORS.onSurfaceVariant, marginBottom: 6 },
  statVal: { fontSize: 22, fontWeight: '900', color: COLORS.onSurface },
  logoutBtn: {
    height: 48,
    borderRadius: 999,
    backgroundColor: COLORS.errorContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoutText: { color: COLORS.onErrorContainer, fontWeight: '800', fontSize: 12, letterSpacing: 1 },
});
