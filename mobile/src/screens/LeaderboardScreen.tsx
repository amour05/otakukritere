import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, Image, ScrollView, ActivityIndicator, StyleSheet } from 'react-native';
import { Header } from '../components/Header';
import { COLORS } from '../theme/colors';
import { api } from '../services/api';
import { LeaderboardEntry } from '../types/game';

export const LeaderboardScreen: React.FC = () => {
  const [filter, setFilter] = useState<'global' | 'weekly'>('global');
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [totalDuelists, setTotalDuelists] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await api.getLeaderboard(filter);
        if (active) {
          setEntries(res.entries);
          setTotalDuelists(res.totalDuelists);
        }
      } catch (err) {
        if (active) setError((err as Error).message);
      } finally {
        if (active) setLoading(false);
      }
    };
    load();
    return () => {
      active = false;
    };
  }, [filter]);

  return (
    <View style={styles.container}>
      <Header title="Classement" showBack />
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.topRow}>
          <Text style={styles.title}>Classement Mondial</Text>
          <Text style={styles.count}>{totalDuelists} duellistes</Text>
        </View>

        <View style={styles.switcher}>
          <TouchableOpacity
            onPress={() => setFilter('global')}
            style={[styles.switchBtn, filter === 'global' && styles.switchBtnActive]}
          >
            <Text style={[styles.switchText, filter === 'global' && styles.switchTextActive]}>Global</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setFilter('weekly')}
            style={[styles.switchBtn, filter === 'weekly' && styles.switchBtnActive]}
          >
            <Text style={[styles.switchText, filter === 'weekly' && styles.switchTextActive]}>
              Cette semaine
            </Text>
          </TouchableOpacity>
        </View>

        {loading ? (
          <ActivityIndicator size="large" color={COLORS.primary} style={{ marginTop: 40 }} />
        ) : error ? (
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        ) : entries.length === 0 ? (
          <Text style={styles.empty}>Aucun duelliste classé pour le moment.</Text>
        ) : (
          entries.map(p => (
            <View key={p.userId} style={[styles.row, p.isCurrentUser && styles.rowMe]}>
              <Text style={styles.rank}>#{p.rank}</Text>
              <Image source={{ uri: p.avatar }} style={styles.avatar} />
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>
                  {p.name} {p.isCurrentUser ? '(Toi)' : ''}
                </Text>
                <Text style={styles.meta}>
                  Niv. {p.level} • {p.tier}
                </Text>
              </View>
              <Text style={styles.pts}>{p.points} pts</Text>
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.surface },
  scroll: { padding: 16, paddingBottom: 40 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 12 },
  title: { fontSize: 22, fontWeight: '800', color: COLORS.onSurface },
  count: { fontSize: 12, fontWeight: '700', color: COLORS.primary },
  switcher: { flexDirection: 'row', backgroundColor: COLORS.surfaceLow, borderRadius: 999, padding: 4, marginBottom: 16 },
  switchBtn: { flex: 1, paddingVertical: 8, borderRadius: 999, alignItems: 'center' },
  switchBtnActive: { backgroundColor: COLORS.primary },
  switchText: { fontSize: 12, fontWeight: '700', color: COLORS.onSurfaceVariant },
  switchTextActive: { color: COLORS.onPrimary },
  errorBox: { backgroundColor: COLORS.errorContainer, padding: 14, borderRadius: 12 },
  errorText: { color: COLORS.onErrorContainer, fontSize: 12 },
  empty: { textAlign: 'center', color: COLORS.onSurfaceVariant, marginTop: 30 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: COLORS.surfaceLowest,
    padding: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.surfaceContainer,
    marginBottom: 8,
  },
  rowMe: { borderColor: COLORS.primary, borderWidth: 2 },
  rank: { width: 32, fontSize: 14, fontWeight: '900', color: COLORS.primary, textAlign: 'center' },
  avatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: COLORS.surfaceContainer },
  name: { fontSize: 14, fontWeight: '800', color: COLORS.onSurface },
  meta: { fontSize: 11, color: COLORS.onSurfaceVariant },
  pts: { fontSize: 14, fontWeight: '900', color: COLORS.primary },
});
