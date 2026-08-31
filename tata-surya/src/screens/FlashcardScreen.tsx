import React, { useCallback, useRef, useState } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import Layar from '../components/Layar';
import Tombol from '../components/Tombol';
import { FLASHCARDS, type Flashcard } from '../data/flashcards';
import type { RootStackParamList } from '../navigation/types';
import { warna } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Flashcard'>;

function acak(kartu: Flashcard[]): Flashcard[] {
  const hasil = kartu.slice();
  for (let i = hasil.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [hasil[i], hasil[j]] = [hasil[j], hasil[i]];
  }
  return hasil;
}

export default function FlashcardScreen({ navigation }: Props) {
  const [kartu, setKartu] = useState<Flashcard[]>(FLASHCARDS);
  const [posisi, setPosisi] = useState(0);
  const [terbalik, setTerbalik] = useState(false);
  const putaran = useRef(new Animated.Value(0)).current;

  const jalankanPutaran = useCallback(
    (ke: number) => {
      Animated.spring(putaran, {
        toValue: ke,
        friction: 8,
        tension: 12,
        useNativeDriver: true,
      }).start();
    },
    [putaran],
  );

  const balik = useCallback(() => {
    const berikutnya = !terbalik;
    setTerbalik(berikutnya);
    jalankanPutaran(berikutnya ? 1 : 0);
  }, [terbalik, jalankanPutaran]);

  const keKartu = useCallback(
    (indeksBaru: number) => {
      setPosisi(indeksBaru);
      setTerbalik(false);
      putaran.setValue(0);
    },
    [putaran],
  );

  const geser = useCallback(
    (arah: number) => {
      keKartu((posisi + arah + kartu.length) % kartu.length);
    },
    [posisi, kartu.length, keKartu],
  );

  const acakKartu = useCallback(() => {
    setKartu(acak(kartu));
    keKartu(0);
  }, [kartu, keKartu]);

  const putarDepan = putaran.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });
  const putarBelakang = putaran.interpolate({
    inputRange: [0, 1],
    outputRange: ['180deg', '360deg'],
  });

  const kartuAktif = kartu[posisi];

  return (
    <Layar>
      <View style={styles.bar}>
        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.goBack()}
          style={({ pressed }) => [styles.kembali, pressed && styles.ditekan]}>
          <Text style={styles.kembaliTeks}>‹ Kembali</Text>
        </Pressable>
        <Text style={styles.judulBar}>Flashcard</Text>
        <View style={styles.penyeimbang} />
      </View>

      <View style={styles.tengah}>
        <Text style={styles.hitung}>
          Kartu {posisi + 1} dari {kartu.length}
        </Text>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel={
            terbalik ? kartuAktif.jawab : kartuAktif.tanya
          }
          onPress={balik}
          style={styles.areaKartu}>
          <Animated.View
            style={[
              styles.sisi,
              styles.sisiDepan,
              { transform: [{ perspective: 1200 }, { rotateY: putarDepan }] },
            ]}>
            <Text style={styles.emoji}>{kartuAktif.emoji}</Text>
            <Text style={styles.tanya}>{kartuAktif.tanya}</Text>
            <Text style={styles.petunjuk}>Ketuk kartu untuk melihat jawaban</Text>
          </Animated.View>

          <Animated.View
            style={[
              styles.sisi,
              styles.sisiBelakang,
              { transform: [{ perspective: 1200 }, { rotateY: putarBelakang }] },
            ]}>
            <Text style={styles.jawab}>{kartuAktif.jawab}</Text>
            <Text style={[styles.petunjuk, styles.petunjukTerang]}>
              Ketuk lagi untuk kembali
            </Text>
          </Animated.View>
        </Pressable>

        <View style={styles.navigasi}>
          <Tombol
            judul="‹ Sebelumnya"
            varian="tipis"
            kecil
            style={styles.tombolNav}
            onPress={() => geser(-1)}
          />
          <View style={styles.pemisah} />
          <Tombol
            judul="Berikutnya ›"
            kecil
            style={styles.tombolNav}
            onPress={() => geser(1)}
          />
        </View>

        <Tombol
          judul="🔀 Acak Kartu"
          varian="tipis"
          kecil
          onPress={acakKartu}
        />
      </View>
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
  tengah: {
    flex: 1,
    justifyContent: 'center',
  },
  hitung: {
    color: warna.teks,
    opacity: 0.85,
    textAlign: 'center',
    fontWeight: '600',
    fontSize: 13,
    marginBottom: 12,
  },
  areaKartu: {
    height: 330,
    marginBottom: 16,
  },
  sisi: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backfaceVisibility: 'hidden',
    borderRadius: 18,
    padding: 22,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 6,
  },
  sisiDepan: {
    backgroundColor: warna.kuning,
  },
  sisiBelakang: {
    backgroundColor: warna.kartuBelakang,
    borderWidth: 1,
    borderColor: warna.garis,
  },
  emoji: {
    fontSize: 44,
    marginBottom: 10,
  },
  tanya: {
    fontSize: 19,
    fontWeight: '800',
    lineHeight: 27,
    textAlign: 'center',
    color: warna.teksGelap,
  },
  jawab: {
    fontSize: 15,
    lineHeight: 24,
    textAlign: 'center',
    color: warna.teks,
  },
  petunjuk: {
    position: 'absolute',
    bottom: 14,
    fontSize: 12,
    fontWeight: '600',
    color: warna.teksGelap,
    opacity: 0.7,
  },
  petunjukTerang: {
    color: warna.teks,
  },
  navigasi: {
    flexDirection: 'row',
  },
  tombolNav: {
    flex: 1,
  },
  pemisah: {
    width: 10,
  },
});
