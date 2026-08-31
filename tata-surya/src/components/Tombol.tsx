import React from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { warna } from '../theme';

type Varian = 'utama' | 'bahaya' | 'tipis';

type Props = {
  judul: string;
  onPress: () => void;
  varian?: Varian;
  ikon?: string;
  kecil?: boolean;
  style?: StyleProp<ViewStyle>;
};

export default function Tombol({
  judul,
  onPress,
  varian = 'utama',
  ikon,
  kecil = false,
  style,
}: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.dasar,
        varian === 'utama' && styles.utama,
        varian === 'bahaya' && styles.bahaya,
        varian === 'tipis' && styles.tipis,
        kecil && styles.kecil,
        pressed && styles.ditekan,
        style,
      ]}>
      {ikon ? <Text style={styles.ikon}>{ikon}</Text> : null}
      <View style={styles.isiTombol}>
        <Text
          style={[
            styles.teks,
            kecil && styles.teksKecil,
            varian === 'bahaya' && styles.teksTerang,
            varian === 'tipis' && styles.teksTerang,
            ikon ? styles.teksKiri : null,
          ]}>
          {judul}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  dasar: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginBottom: 14,
    elevation: 4,
  },
  utama: {
    backgroundColor: warna.kuning,
    borderBottomWidth: 4,
    borderBottomColor: warna.kuningTua,
  },
  bahaya: {
    backgroundColor: warna.merah,
    borderBottomWidth: 4,
    borderBottomColor: warna.merahTua,
  },
  tipis: {
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderWidth: 1,
    borderColor: warna.garis,
  },
  kecil: {
    paddingVertical: 11,
    marginBottom: 10,
  },
  ditekan: {
    opacity: 0.85,
    transform: [{ translateY: 2 }],
  },
  ikon: {
    fontSize: 20,
    marginRight: 10,
  },
  isiTombol: {
    flex: 1,
  },
  teks: {
    fontSize: 17,
    fontWeight: '700',
    color: warna.teksGelap,
    textAlign: 'center',
  },
  teksKiri: {
    textAlign: 'left',
  },
  teksKecil: {
    fontSize: 15,
  },
  teksTerang: {
    color: warna.teks,
  },
});
