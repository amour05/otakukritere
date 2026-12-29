import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Modal,
  TextInput,
} from 'react-native';
import { useGame } from '../context/GameContext';
import { Header } from '../components/Header';
import { COLORS } from '../theme/colors';

export const HomeScreen: React.FC = () => {
  const { currentUser, startSoloArcade, startPassAndPlay, startLobby, setCurrentPage } = useGame();
  const [passPlayModal, setPassPlayModal] = useState(false);
  const [joinModal, setJoinModal] = useState(false);
  const [joinCode, setJoinCode] = useState('');
  const [lobbyError, setLobbyError] = useState<string | null>(null);
  const [passPlayPlayers, setPassPlayPlayers] = useState<string[]>([
    currentUser?.username || 'Joueur 1',
    'Joueur 2',
  ]);
  const [newPlayerName, setNewPlayerName] = useState('');

  const handleAddPlayer = () => {
    if (newPlayerName.trim() && passPlayPlayers.length < 8) {
      setPassPlayPlayers([...passPlayPlayers, newPlayerName.trim()]);
      setNewPlayerName('');
    }
  };

  const handleCreateLobby = async () => {
    setLobbyError(null);
    try {
      await startLobby();
    } catch (err) {
      setLobbyError((err as Error).message);
    }
  };

  const handleJoinLobby = async () => {
    setLobbyError(null);
    if (!joinCode.trim()) return;
    try {
      await startLobby(joinCode.trim().toUpperCase());
      setJoinModal(false);
    } catch (err) {
      setLobbyError((err as Error).message);
    }
  };

  return (
    <View style={styles.container}>
      <Header title="Accueil" />
      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Hero */}
        <View style={styles.hero}>
          <View style={styles.heroLogo}>
            <Text style={styles.heroLogoText}>MP</Text>
          </View>
          <Text style={styles.heroTitle}>Otakukritere</Text>
          <Text style={styles.heroSub}>
            Bienvenue <Text style={{ fontWeight: '700', color: COLORS.onSurface }}>{currentUser?.username}</Text> !
          </Text>
          <Text style={styles.heroTagline}>3 critères. 1 perso. 10 secondes.</Text>

          <View style={styles.tierPill}>
            <Text style={styles.tierText}>
              Niv. {currentUser?.level || 1} • {currentUser?.tier || 'Aspirant'}
            </Text>
          </View>
        </View>

        {lobbyError && (
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>{lobbyError}</Text>
          </View>
        )}

        {/* Primary Play */}
        <TouchableOpacity onPress={startSoloArcade} style={styles.arcadeBtn}>
          <Text style={styles.arcadeBtnText}>▶ MODE ARCADE SOLO</Text>
        </TouchableOpacity>

        {/* Secondary Modes */}
        <View style={styles.gridRow}>
          <TouchableOpacity onPress={() => setPassPlayModal(true)} style={styles.modeCard}>
            <Text style={styles.modeEmoji}>📱</Text>
            <Text style={styles.modeTitle}>Pass & Play</Text>
            <Text style={styles.modeDesc}>1 tél • 2 à 8 joueurs</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={handleCreateLobby} style={styles.modeCard}>
            <Text style={styles.modeEmoji}>➕</Text>
            <Text style={styles.modeTitle}>Créer un salon</Text>
            <Text style={styles.modeDesc}>Code partagé en ligne</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          onPress={() => {
            setLobbyError(null);
            setJoinModal(true);
          }}
          style={styles.joinBtn}
        >
          <Text style={styles.joinBtnText}>🔑 Rejoindre un salon avec un code</Text>
        </TouchableOpacity>

        {/* Hub Cards */}
        <Text style={styles.sectionLabel}>HUB COMMUNAUTAIRE</Text>

        <TouchableOpacity onPress={() => setCurrentPage('leaderboard')} style={styles.hubCard}>
          <View style={styles.hubIcon}>
            <Text style={{ fontSize: 20 }}>🏆</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.hubTitle}>
              Classement Global {currentUser?.rank ? `(#${currentUser.rank})` : ''}
            </Text>
            <Text style={styles.hubSub}>
              {currentUser?.totalPoints ?? 0} pts • {currentUser?.gamesPlayed ?? 0} parties
            </Text>
          </View>
          <Text style={styles.chevron}>›</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setCurrentPage('encyclopedia')} style={styles.hubCard}>
          <View style={styles.hubIcon}>
            <Text style={{ fontSize: 20 }}>📚</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.hubTitle}>Encyclopédie Anime</Text>
            <Text style={styles.hubSub}>Personnages & critères disponibles</Text>
          </View>
          <Text style={styles.chevron}>›</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Join Modal */}
      <Modal visible={joinModal} transparent animationType="fade">
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Rejoindre un salon</Text>
            <Text style={styles.modalSub}>Entre le code partagé par l'hôte (ex: OTK-4821)</Text>
            <TextInput
              style={[styles.input, { textAlign: 'center', fontWeight: '800', letterSpacing: 3 }]}
              placeholder="OTK-XXXX"
              value={joinCode}
              onChangeText={t => setJoinCode(t.toUpperCase())}
              autoCapitalize="characters"
            />
            <View style={styles.modalActions}>
              <TouchableOpacity onPress={() => setJoinModal(false)} style={styles.cancelBtn}>
                <Text style={styles.cancelText}>Annuler</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={handleJoinLobby} style={styles.confirmBtn}>
                <Text style={styles.confirmText}>Rejoindre</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Pass & Play Modal */}
      <Modal visible={passPlayModal} transparent animationType="fade">
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Pass & Play (2 à 8 joueurs)</Text>
            {passPlayPlayers.map((name, i) => (
              <View key={i} style={styles.playerItem}>
                <Text style={styles.playerItemText}>
                  {i + 1}. {name}
                </Text>
                {passPlayPlayers.length > 2 && (
                  <TouchableOpacity
                    onPress={() => setPassPlayPlayers(passPlayPlayers.filter((_, idx) => idx !== i))}
                  >
                    <Text style={{ color: COLORS.error, fontWeight: '700' }}>✕</Text>
                  </TouchableOpacity>
                )}
              </View>
            ))}
            {passPlayPlayers.length < 8 && (
              <View style={styles.addRow}>
                <TextInput
                  style={[styles.input, { flex: 1, marginBottom: 0 }]}
                  placeholder="Nom du joueur..."
                  value={newPlayerName}
                  onChangeText={setNewPlayerName}
                />
                <TouchableOpacity onPress={handleAddPlayer} style={styles.addBtn}>
                  <Text style={styles.addBtnText}>+</Text>
                </TouchableOpacity>
              </View>
            )}
            <View style={styles.modalActions}>
              <TouchableOpacity onPress={() => setPassPlayModal(false)} style={styles.cancelBtn}>
                <Text style={styles.cancelText}>Annuler</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => {
                  setPassPlayModal(false);
                  startPassAndPlay(passPlayPlayers);
                }}
                style={styles.confirmBtn}
              >
                <Text style={styles.confirmText}>Lancer ({passPlayPlayers.length})</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.surface },
  scroll: { padding: 16, paddingBottom: 40 },
  hero: { alignItems: 'center', marginVertical: 16 },
  heroLogo: {
    width: 76,
    height: 76,
    borderRadius: 22,
    backgroundColor: COLORS.surfaceLowest,
    borderWidth: 1,
    borderColor: COLORS.surfaceContainer,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    elevation: 4,
  },
  heroLogoText: { fontSize: 28, fontWeight: '900', color: COLORS.primary },
  heroTitle: { fontSize: 28, fontWeight: '900', color: COLORS.onSurface },
  heroSub: { fontSize: 14, color: COLORS.onSurfaceVariant, marginTop: 4 },
  heroTagline: { fontSize: 14, fontWeight: '700', color: COLORS.primary, marginTop: 2 },
  tierPill: {
    marginTop: 10,
    backgroundColor: COLORS.surfaceHigh,
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: 999,
  },
  tierText: { fontSize: 11, fontWeight: '800', color: COLORS.onSurfaceVariant },
  errorBox: { backgroundColor: COLORS.errorContainer, padding: 12, borderRadius: 12, marginBottom: 12 },
  errorText: { color: COLORS.onErrorContainer, fontSize: 12, fontWeight: '600' },
  arcadeBtn: {
    height: 56,
    borderRadius: 999,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    elevation: 4,
  },
  arcadeBtnText: { color: COLORS.onPrimary, fontSize: 15, fontWeight: '900', letterSpacing: 1 },
  gridRow: { flexDirection: 'row', gap: 12, marginBottom: 12 },
  modeCard: {
    flex: 1,
    backgroundColor: COLORS.surfaceLowest,
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.surfaceContainer,
  },
  modeEmoji: { fontSize: 22, marginBottom: 8 },
  modeTitle: { fontSize: 14, fontWeight: '800', color: COLORS.onSurface },
  modeDesc: { fontSize: 11, color: COLORS.onSurfaceVariant, marginTop: 2 },
  joinBtn: {
    backgroundColor: COLORS.surfaceLowest,
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.surfaceContainer,
    marginBottom: 22,
  },
  joinBtnText: { fontSize: 13, fontWeight: '700', color: COLORS.onSurface },
  sectionLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: COLORS.onSurfaceVariant,
    letterSpacing: 1,
    marginBottom: 10,
  },
  hubCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: COLORS.surfaceLowest,
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: COLORS.surfaceContainer,
    marginBottom: 10,
  },
  hubIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: COLORS.surfaceHigh,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hubTitle: { fontSize: 14, fontWeight: '800', color: COLORS.onSurface },
  hubSub: { fontSize: 12, color: COLORS.onSurfaceVariant },
  chevron: { fontSize: 22, color: COLORS.outline, fontWeight: '600' },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(22,27,43,0.45)',
    justifyContent: 'center',
    padding: 20,
  },
  modalCard: { backgroundColor: COLORS.surface, borderRadius: 22, padding: 20 },
  modalTitle: { fontSize: 18, fontWeight: '800', color: COLORS.onSurface, marginBottom: 4 },
  modalSub: { fontSize: 12, color: COLORS.onSurfaceVariant, marginBottom: 14 },
  input: {
    height: 46,
    backgroundColor: COLORS.surfaceLowest,
    borderRadius: 12,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: COLORS.surfaceContainer,
    marginBottom: 14,
    color: COLORS.onSurface,
  },
  modalActions: { flexDirection: 'row', gap: 10, marginTop: 8 },
  cancelBtn: {
    flex: 1,
    height: 44,
    borderRadius: 999,
    backgroundColor: COLORS.surfaceContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelText: { fontWeight: '700', color: COLORS.onSurfaceVariant, fontSize: 12 },
  confirmBtn: {
    flex: 1,
    height: 44,
    borderRadius: 999,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  confirmText: { fontWeight: '800', color: COLORS.onPrimary, fontSize: 12 },
  playerItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 10,
    backgroundColor: COLORS.surfaceLowest,
    borderRadius: 10,
    marginBottom: 6,
  },
  playerItemText: { fontWeight: '600', color: COLORS.onSurface, fontSize: 13 },
  addRow: { flexDirection: 'row', gap: 8, marginBottom: 10 },
  addBtn: {
    width: 46,
    height: 46,
    borderRadius: 12,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addBtnText: { color: COLORS.onPrimary, fontSize: 20, fontWeight: '800' },
});
