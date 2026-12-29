import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { useGame } from '../context/GameContext';
import { COLORS } from '../theme/colors';

interface HeaderProps {
  title: string;
  showBack?: boolean;
}

export const Header: React.FC<HeaderProps> = ({ title, showBack = false }) => {
  const { setCurrentPage, currentUser } = useGame();

  return (
    <View style={styles.header}>
      <View style={styles.left}>
        {showBack && (
          <TouchableOpacity onPress={() => setCurrentPage('home')} style={styles.backBtn}>
            <Text style={styles.backText}>←</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity onPress={() => setCurrentPage('home')} style={styles.brand}>
          <View style={styles.logoBox}>
            <Text style={styles.logoText}>MP</Text>
          </View>
          <View>
            <Text style={styles.brandSub}>OTAKUKRITERE</Text>
            <Text style={styles.brandTitle}>{title}</Text>
          </View>
        </TouchableOpacity>
      </View>

      <View style={styles.right}>
        <TouchableOpacity onPress={() => setCurrentPage('encyclopedia')} style={styles.iconBtn}>
          <Text style={styles.iconText}>📖</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setCurrentPage('profile')} style={styles.avatarWrap}>
          <Image
            source={{ uri: currentUser?.avatarUrl || 'https://api.dicebear.com/9.x/adventurer/svg?seed=Otaku' }}
            style={styles.avatar}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    height: 60,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.surfaceLowest,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.surfaceContainer,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.surfaceLow,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backText: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.onSurface,
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logoBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    color: COLORS.onPrimary,
    fontWeight: '800',
    fontSize: 14,
  },
  brandSub: {
    fontSize: 9,
    fontWeight: '700',
    color: COLORS.onSurfaceVariant,
    letterSpacing: 1,
  },
  brandTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.onSurface,
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  iconBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.surfaceLow,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconText: {
    fontSize: 16,
  },
  avatarWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: COLORS.primary,
    overflow: 'hidden',
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
});
