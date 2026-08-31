import React from 'react';
import {
  Image,
  StatusBar,
  StyleSheet,
  View,
  type ViewStyle,
} from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';
import { jarak, warna } from '../theme';

type Props = {
  children: React.ReactNode;
  /** Sisi mana saja yang mengikuti safe area. Default: seluruh sisi. */
  edges?: readonly Edge[];
  style?: ViewStyle;
};

const SEMUA_SISI: readonly Edge[] = ['top', 'bottom', 'left', 'right'];

/**
 * Bingkai dasar setiap screen: latar luar angkasa, lapisan gelap agar teks
 * tetap terbaca, dan SafeAreaView dari react-native-safe-area-context
 * supaya isi layar tidak tertutup notch atau navigation bar.
 */
export default function Layar({ children, edges = SEMUA_SISI, style }: Props) {
  return (
    <View style={styles.latar}>
      <Image
        source={require('../assets/bg.jpg')}
        style={styles.gambar}
        resizeMode="cover"
      />
      <View style={styles.lapisan} />
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={styles.aman} edges={edges}>
        <View style={[styles.isi, style]}>{children}</View>
      </SafeAreaView>
    </View>
  );
}

const isiPenuh = {
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
} as const;

const styles = StyleSheet.create({
  latar: {
    flex: 1,
    backgroundColor: warna.navy,
  },
  gambar: {
    ...isiPenuh,
    width: '100%',
    height: '100%',
  },
  lapisan: {
    ...isiPenuh,
    backgroundColor: 'rgba(9,18,44,0.6)',
  },
  aman: {
    flex: 1,
  },
  isi: {
    flex: 1,
    paddingHorizontal: jarak.layar,
    paddingVertical: 12,
  },
});
