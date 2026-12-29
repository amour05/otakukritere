import React from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { GameProvider, useGame } from './src/context/GameContext';
import { AuthScreen } from './src/screens/AuthScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { LobbyScreen } from './src/screens/LobbyScreen';
import { ArenaScreen } from './src/screens/ArenaScreen';
import { LeaderboardScreen } from './src/screens/LeaderboardScreen';
import { ProfileScreen } from './src/screens/ProfileScreen';
import { EncyclopediaScreen } from './src/screens/EncyclopediaScreen';
import { COLORS } from './src/theme/colors';

const MainRouter: React.FC = () => {
  const { currentPage, currentUser, authChecked } = useGame();

  if (!authChecked) {
    return (
      <View style={styles.splash}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.splashText}>Connexion au serveur...</Text>
      </View>
    );
  }

  if (!currentUser) {
    return <AuthScreen />;
  }

  switch (currentPage) {
    case 'home':
      return <HomeScreen />;
    case 'lobby':
      return <LobbyScreen />;
    case 'arena':
      return <ArenaScreen />;
    case 'leaderboard':
      return <LeaderboardScreen />;
    case 'profile':
      return <ProfileScreen />;
    case 'encyclopedia':
      return <EncyclopediaScreen />;
    default:
      return <HomeScreen />;
  }
};

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safe}>
        <StatusBar style="dark" />
        <GameProvider>
          <MainRouter />
        </GameProvider>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.surface },
  splash: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  splashText: { fontSize: 12, color: COLORS.onSurfaceVariant },
});
