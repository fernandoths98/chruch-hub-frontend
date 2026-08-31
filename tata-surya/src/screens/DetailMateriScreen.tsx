import React from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import Layar from '../components/Layar';
import { MATERI } from '../data/materi';
import type { RootStackParamList } from '../navigation/types';
import { warna } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'DetailMateri'>;

export default function DetailMateriScreen({ route, navigation }: Props) {
  const materi = MATERI.find(m => m.id === route.params.id);

  if (!materi) {
    return (
      <Layar>
        <Text style={styles.kosong}>Materi tidak ditemukan.</Text>
      </Layar>
    );
  }

  return (
    <Layar>
      <View style={styles.bar}>
        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.goBack()}
          style={({ pressed }) => [styles.kembali, pressed && styles.ditekan]}>
          <Text style={styles.kembaliTeks}>‹ Kembali</Text>
        </Pressable>
        <Text style={styles.judulBar} numberOfLines={1}>
          {materi.nama}
        </Text>
        <View style={styles.penyeimbang} />
      </View>

      <ScrollView
        style={styles.kotak}
        contentContainerStyle={styles.isiKotak}
        showsVerticalScrollIndicator={false}>
        <Text style={styles.judulMateri}>
          {materi.ikon} {materi.nama}
        </Text>
        <Text style={styles.label}>MATERI BELAJAR</Text>

        {materi.gambar ? (
          <Image
            source={materi.gambar}
            style={styles.gambar}
            resizeMode="contain"
            accessibilityLabel={'Gambar ' + materi.nama}
          />
        ) : null}

        {materi.fakta.map(fakta => (
          <View key={fakta} style={styles.fakta}>
            <Text style={styles.faktaTeks}>{fakta}</Text>
          </View>
        ))}

        {materi.isi.map((paragraf, index) => (
          <Text key={index} style={styles.paragraf}>
            {paragraf}
          </Text>
        ))}
      </ScrollView>
    </Layar>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  kembali: {
    backgroundColor: warna.kuning,
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderBottomWidth: 3,
    borderBottomColor: warna.kuningTua,
  },
  ditekan: {
    opacity: 0.85,
    transform: [{ translateY: 2 }],
  },
  kembaliTeks: {
    color: warna.teksGelap,
    fontWeight: '700',
    fontSize: 14,
  },
  judulBar: {
    flex: 1,
    textAlign: 'center',
    fontSize: 20,
    fontWeight: '800',
    color: warna.teks,
  },
  penyeimbang: {
    width: 86,
  },
  kotak: {
    flex: 1,
    backgroundColor: 'rgba(9,18,44,0.75)',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.14)',
  },
  isiKotak: {
    padding: 16,
    paddingBottom: 24,
  },
  judulMateri: {
    fontSize: 22,
    fontWeight: '800',
    color: warna.kuning,
  },
  label: {
    fontSize: 12,
    letterSpacing: 1,
    color: warna.teks,
    opacity: 0.65,
    marginTop: 4,
    marginBottom: 12,
  },
  gambar: {
    width: '100%',
    aspectRatio: 16 / 9,
    borderRadius: 12,
    backgroundColor: '#050d1f',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    marginBottom: 14,
  },
  fakta: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderLeftWidth: 3,
    borderLeftColor: warna.kuning,
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 10,
    marginBottom: 8,
  },
  faktaTeks: {
    color: warna.teks,
    fontSize: 14,
  },
  paragraf: {
    color: warna.teks,
    fontSize: 15,
    lineHeight: 25,
    marginTop: 12,
  },
  kosong: {
    color: warna.teks,
    textAlign: 'center',
    marginTop: 40,
  },
});
