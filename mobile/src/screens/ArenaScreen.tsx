import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Modal,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useGame } from '../context/GameContext';
import { Header } from '../components/Header';
import { COLORS } from '../theme/colors';

export const ArenaScreen: React.FC = () => {
  const {
    players,
    activePlayerIndex,
    currentRound,
    settings,
    criteria,
    timer,
    isTimerActive,
    activeCard,
    useSpecialCard,
    submitAnswer,
    surrender,
    gameMode,
    currentUser,
    allCharacters,
    lastResult,
    isResultModalOpen,
    nextRound,
    isGameOver,
    restartGame,
    setCurrentPage,
  } = useGame();

  const [inputVal, setInputVal] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);

  const activePlayer = players[activePlayerIndex];
  const isMyTurn = gameMode !== 'multiplayer' || activePlayer?.id === currentUser?.id;
  const isCritical = timer <= 3;

  useEffect(() => {
    setInputVal('');
    setSuggestions([]);
  }, [currentRound, activePlayerIndex]);

  const handleChange = (val: string) => {
    setInputVal(val);
    if (val.trim().length >= 2) {
      const q = val.toLowerCase().trim();
      setSuggestions(
        allCharacters
          .filter(c => c.name.toLowerCase().includes(q) || (c.romajiName && c.romajiName.toLowerCase().includes(q)))
          .map(c => c.name)
          .slice(0, 4)
      );
    } else {
      setSuggestions([]);
    }
  };

  const handleSubmit = () => {
    if (inputVal.trim() && isTimerActive) {
      submitAnswer(inputVal.trim());
      setInputVal('');
      setSuggestions([]);
    }
  };

  const ranked = [...players].sort((a, b) => b.score - a.score);

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Header title="Arène de Quiz" showBack />
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        {/* Top Row */}
        <View style={styles.topRow}>
          <View style={styles.turnPill}>
            <Text style={styles.turnText}>● Tour de {activePlayer?.name}</Text>
          </View>
          <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
            {gameMode === 'arcade' && activePlayer?.lives !== undefined && (
              <Text style={{ fontSize: 13 }}>
                {'❤️'.repeat(Math.max(0, activePlayer.lives))}
                {'🤍'.repeat(Math.max(0, 3 - activePlayer.lives))}
              </Text>
            )}
            <View style={styles.roundPill}>
              <Text style={styles.roundText}>
                Manche {currentRound} / {settings.roundCount}
              </Text>
            </View>
          </View>
        </View>

        {/* Scoreboard */}
        <View style={styles.scoreRow}>
          {players.map((p, idx) => (
            <View
              key={p.id}
              style={[styles.scoreCard, idx === activePlayerIndex && styles.scoreCardActive]}
            >
              <Text style={styles.scoreName} numberOfLines={1}>
                {p.name}
              </Text>
              <Text style={styles.scoreVal}>{p.score} pts</Text>
            </View>
          ))}
        </View>

        {/* Timer */}
        <View style={styles.timerWrap}>
          <View style={[styles.timerCircle, isCritical && styles.timerCircleDanger]}>
            <Text style={[styles.timerNum, isCritical && { color: COLORS.error }]}>{timer}</Text>
            <Text style={styles.timerSec}>SEC</Text>
          </View>
          <Text style={styles.stakes}>+5 pts • -5 pts • -7 pts time out</Text>
        </View>

        {/* 3 Criteria */}
        <View style={styles.criteriaList}>
          {criteria.map((c, idx) => (
            <View key={c.id} style={styles.criteriaCard}>
              <View style={{ flex: 1 }}>
                <Text style={styles.critIndex}>CRITÈRE 0{idx + 1}</Text>
                <Text style={styles.critLabel}>{c.label}</Text>
              </View>
              <View style={styles.critEmojiBox}>
                <Text style={{ fontSize: 20 }}>{c.emoji}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Special Cards */}
        {settings.allowSpecialCards && activePlayer && isMyTurn && (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.cardsScroll}>
            {activePlayer.cards.map(card => (
              <TouchableOpacity
                key={card.id}
                disabled={!isTimerActive || card.consumed || activeCard === card.id}
                onPress={() => useSpecialCard(card.id)}
                style={[
                  styles.specialCard,
                  card.consumed && { opacity: 0.35 },
                  activeCard === card.id && styles.specialCardActive,
                ]}
              >
                <Text style={{ fontSize: 16 }}>{card.emoji}</Text>
                <View>
                  <Text style={styles.cardName}>{card.name}</Text>
                  <Text style={styles.cardDesc}>{card.description}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        )}

        {/* Suggestions */}
        {suggestions.length > 0 && (
          <View style={styles.suggestionsBox}>
            {suggestions.map((s, i) => (
              <TouchableOpacity
                key={i}
                onPress={() => {
                  setInputVal(s);
                  setSuggestions([]);
                }}
                style={styles.suggestionItem}
              >
                <Text style={styles.suggestionText}>{s}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Input */}
        {isMyTurn ? (
          <>
            <View style={styles.inputRow}>
              <TextInput
                style={styles.input}
                placeholder="Ex: Sasuke Uchiha, Eren, Gojo..."
                value={inputVal}
                onChangeText={handleChange}
                onSubmitEditing={handleSubmit}
                editable={isTimerActive}
              />
              <TouchableOpacity
                onPress={handleSubmit}
                disabled={!isTimerActive || !inputVal.trim()}
                style={[styles.sendBtn, (!isTimerActive || !inputVal.trim()) && { opacity: 0.4 }]}
              >
                <Text style={styles.sendText}>OK</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity onPress={surrender} disabled={!isTimerActive} style={styles.surrenderBtn}>
              <Text style={styles.surrenderText}>🏳️ Abandonner (-5 pts)</Text>
            </TouchableOpacity>
          </>
        ) : (
          <View style={styles.turnPill}>
            <Text style={[styles.turnText, { textAlign: 'center', paddingVertical: 10 }]}>
              ⏳ {activePlayer?.name} est en train de répondre...
            </Text>
          </View>
        )}
      </ScrollView>

      {/* Result Modal */}
      <Modal visible={isResultModalOpen} transparent animationType="slide">
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <View
              style={[
                styles.badge,
                { backgroundColor: lastResult?.isValid ? COLORS.tertiaryFixed : COLORS.errorContainer },
              ]}
            >
              <Text
                style={{
                  fontWeight: '800',
                  fontSize: 12,
                  color: lastResult?.isValid ? COLORS.onTertiaryFixed : COLORS.onErrorContainer,
                }}
              >
                {lastResult?.isValid
                  ? lastResult.isFlash
                    ? '⚡ RÉPONSE FLASH !'
                    : '✓ BONNE RÉPONSE !'
                  : lastResult?.isTimeout
                  ? '⏱ TEMPS ÉCOULÉ'
                  : '✕ MANQUÉ'}
              </Text>
            </View>

            <Text style={styles.modalTitle}>
              {lastResult?.isValid
                ? lastResult.matchedCharacter?.name || lastResult.submittedAnswer
                : 'Manqué pour ce tour'}
            </Text>

            <Text
              style={[
                styles.pointsBig,
                { color: lastResult?.isValid ? COLORS.tertiary : COLORS.error },
              ]}
            >
              {lastResult && lastResult.pointsAwarded > 0
                ? `+${lastResult.pointsAwarded}`
                : lastResult?.pointsAwarded}{' '}
              pts
            </Text>

            {!lastResult?.isValid && lastResult?.reason && (
              <Text style={styles.reasonText}>{lastResult.reason}</Text>
            )}

            <TouchableOpacity onPress={nextRound} style={styles.nextBtn}>
              <Text style={styles.nextBtnText}>TOUR SUIVANT →</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Game Over Modal */}
      <Modal visible={isGameOver} transparent animationType="fade">
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>🏆 Partie Terminée !</Text>
            {ranked.map((p, idx) => (
              <View key={p.id} style={styles.rankRow}>
                <Text style={styles.rankName}>
                  #{idx + 1} {p.name}
                </Text>
                <Text style={styles.rankScore}>{p.score} pts</Text>
              </View>
            ))}

            <TouchableOpacity onPress={restartGame} style={[styles.nextBtn, { marginTop: 14 }]}>
              <Text style={styles.nextBtnText}>REJOUER</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setCurrentPage('home')}
              style={[styles.nextBtn, { backgroundColor: COLORS.surfaceContainer, marginTop: 8 }]}
            >
              <Text style={[styles.nextBtnText, { color: COLORS.onSurface }]}>MENU PRINCIPAL</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.surface },
  scroll: { padding: 16, paddingBottom: 40 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  turnPill: { backgroundColor: COLORS.surfaceLowest, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 999 },
  turnText: { fontSize: 11, fontWeight: '800', color: COLORS.primary },
  roundPill: { backgroundColor: COLORS.surfaceHigh, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 999 },
  roundText: { fontSize: 11, fontWeight: '700', color: COLORS.onSurfaceVariant },
  scoreRow: { flexDirection: 'row', gap: 8, marginBottom: 12 },
  scoreCard: {
    flex: 1,
    backgroundColor: COLORS.surfaceLowest,
    padding: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.surfaceContainer,
  },
  scoreCardActive: { borderColor: COLORS.primary, borderWidth: 2 },
  scoreName: { fontSize: 11, fontWeight: '700', color: COLORS.onSurfaceVariant },
  scoreVal: { fontSize: 16, fontWeight: '900', color: COLORS.primary },
  timerWrap: { alignItems: 'center', marginVertical: 10 },
  timerCircle: {
    width: 94,
    height: 94,
    borderRadius: 47,
    borderWidth: 5,
    borderColor: COLORS.primary,
    backgroundColor: COLORS.surfaceLowest,
    alignItems: 'center',
    justifyContent: 'center',
  },
  timerCircleDanger: { borderColor: COLORS.error },
  timerNum: { fontSize: 32, fontWeight: '900', color: COLORS.onSurface },
  timerSec: { fontSize: 10, fontWeight: '700', color: COLORS.onSurfaceVariant },
  stakes: { fontSize: 11, color: COLORS.onSurfaceVariant, marginTop: 6, fontWeight: '600' },
  criteriaList: { gap: 8, marginVertical: 10 },
  criteriaCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surfaceLowest,
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.surfaceContainer,
  },
  critIndex: { fontSize: 9, fontWeight: '800', color: COLORS.onSurfaceVariant, marginBottom: 2 },
  critLabel: { fontSize: 14, fontWeight: '800', color: COLORS.onSurface },
  critEmojiBox: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: COLORS.surfaceLow,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 10,
  },
  cardsScroll: { marginVertical: 8 },
  specialCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: COLORS.surfaceLowest,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.surfaceContainer,
    marginRight: 8,
  },
  specialCardActive: { borderColor: COLORS.secondary, backgroundColor: COLORS.secondaryFixed },
  cardName: { fontSize: 11, fontWeight: '800', color: COLORS.onSurface },
  cardDesc: { fontSize: 10, color: COLORS.onSurfaceVariant },
  suggestionsBox: {
    backgroundColor: COLORS.surfaceLowest,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.surfaceContainer,
    marginBottom: 8,
  },
  suggestionItem: { padding: 12, borderBottomWidth: 1, borderBottomColor: COLORS.surfaceLow },
  suggestionText: { fontSize: 13, fontWeight: '700', color: COLORS.onSurface },
  inputRow: { flexDirection: 'row', gap: 8, marginTop: 6 },
  input: {
    flex: 1,
    height: 50,
    backgroundColor: COLORS.surfaceLowest,
    borderRadius: 14,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: COLORS.surfaceContainer,
    color: COLORS.onSurface,
    fontSize: 14,
  },
  sendBtn: {
    width: 60,
    height: 50,
    borderRadius: 14,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendText: { color: COLORS.onPrimary, fontWeight: '900', fontSize: 14 },
  surrenderBtn: { marginTop: 12, alignItems: 'center', paddingVertical: 6 },
  surrenderText: { color: COLORS.error, fontSize: 12, fontWeight: '700' },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(22,27,43,0.5)',
    justifyContent: 'center',
    padding: 20,
  },
  modalCard: { backgroundColor: COLORS.surface, borderRadius: 24, padding: 24, alignItems: 'center' },
  badge: { paddingHorizontal: 14, paddingVertical: 6, borderRadius: 999, marginBottom: 10 },
  modalTitle: { fontSize: 20, fontWeight: '900', color: COLORS.onSurface, textAlign: 'center', marginBottom: 6 },
  pointsBig: { fontSize: 30, fontWeight: '900', marginBottom: 10 },
  reasonText: { fontSize: 13, color: COLORS.onSurfaceVariant, textAlign: 'center', marginBottom: 16 },
  nextBtn: {
    width: '100%',
    height: 48,
    borderRadius: 999,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextBtnText: { color: COLORS.onPrimary, fontWeight: '800', fontSize: 13 },
  rankRow: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.surfaceContainer,
  },
  rankName: { fontSize: 14, fontWeight: '700', color: COLORS.onSurface },
  rankScore: { fontSize: 14, fontWeight: '900', color: COLORS.primary },
});
