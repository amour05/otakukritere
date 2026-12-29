import React, { useState } from 'react';
import { View, Text, TextInput, Image, ScrollView, StyleSheet } from 'react-native';
import { Header } from '../components/Header';
import { useGame } from '../context/GameContext';
import { COLORS } from '../theme/colors';

export const EncyclopediaScreen: React.FC = () => {
  const { allCharacters } = useGame();
  const [search, setSearch] = useState('');

  const filtered = allCharacters.filter(
    c =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.anime.toLowerCase().includes(search.toLowerCase()) ||
      c.tags.some(t => t.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <View style={styles.container}>
      <Header title="Encyclopédie" showBack />
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.title}>Base de Données Anime</Text>
        <TextInput
          style={styles.search}
          placeholder="Rechercher un personnage, anime, pouvoir..."
          value={search}
          onChangeText={setSearch}
        />

        {filtered.map(char => (
          <View key={char.id} style={styles.card}>
            <Image source={{ uri: char.imageUrl }} style={styles.img} />
            <View style={{ flex: 1 }}>
              <Text style={styles.anime}>{char.anime}</Text>
              <Text style={styles.name}>{char.name}</Text>
              <Text style={styles.power} numberOfLines={2}>
                {char.mainPower}
              </Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.surface },
  scroll: { padding: 16, paddingBottom: 40 },
  title: { fontSize: 22, fontWeight: '800', color: COLORS.onSurface, marginBottom: 12 },
  search: {
    height: 46,
    backgroundColor: COLORS.surfaceLowest,
    borderRadius: 14,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: COLORS.surfaceContainer,
    marginBottom: 14,
    color: COLORS.onSurface,
  },
  card: {
    flexDirection: 'row',
    gap: 12,
    backgroundColor: COLORS.surfaceLowest,
    borderRadius: 16,
    padding: 12,
    borderWidth: 1,
    borderColor: COLORS.surfaceContainer,
    marginBottom: 10,
  },
  img: { width: 64, height: 64, borderRadius: 12, backgroundColor: COLORS.surfaceContainer },
  anime: { fontSize: 10, fontWeight: '800', color: COLORS.primary, textTransform: 'uppercase' },
  name: { fontSize: 16, fontWeight: '800', color: COLORS.onSurface },
  power: { fontSize: 12, color: COLORS.onSurfaceVariant, marginTop: 2 },
});
