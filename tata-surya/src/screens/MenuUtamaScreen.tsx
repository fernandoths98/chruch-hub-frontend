import React, { useCallback } from 'react';
import { Alert, BackHandler, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import Layar from '../components/Layar';
import Tombol from '../components/Tombol';
import type { RootStackParamList } from '../navigation/types';
import { warna } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'MenuUtama'>;

export default function MenuUtamaScreen({ navigation }: Props) {
  const konfirmasiKeluar = useCallback(() => {
    Alert.alert(
      'Keluar Aplikasi',
      'Terima kasih sudah belajar tata surya hari ini. Yakin mau keluar?',
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Ya, Keluar',
          style: 'destructive',
          onPress: () => BackHandler.exitApp(),
        },
      ],
    );
  }, []);

  return (
    <Layar>
      <Text style={styles.hiasanAtas}>🌕🧑‍🚀</Text>

      <View style={styles.tengah}>
        <Text style={styles.judul}>{'Sistem\nTata Surya ku'}</Text>
        <Text style={styles.subjudul}>Media belajar tata surya untuk anak</Text>

        <View style={styles.daftarTombol}>
          <Tombol judul="Belajar" onPress={() => navigation.navigate('Belajar')} />
          <Tombol
            judul="Flashcard"
            onPress={() => navigation.navigate('Flashcard')}
          />
          <Tombol judul="Keluar" varian="bahaya" onPress={konfirmasiKeluar} />
        </View>
      </View>

      <Text style={styles.hiasanBawah}>🚀</Text>
    </Layar>
  );
}

const styles = StyleSheet.create({
  hiasanAtas: {
    fontSize: 32,
  },
  tengah: {
    flex: 1,
    justifyContent: 'center',
  },
  judul: {
    fontSize: 34,
    lineHeight: 42,
    fontWeight: '800',
    color: warna.teks,
    textAlign: 'center',
    textShadowColor: 'rgba(0,0,0,0.55)',
    textShadowOffset: { width: 0, height: 3 },
    textShadowRadius: 10,
  },
  subjudul: {
    fontSize: 13,
    color: warna.teks,
    opacity: 0.75,
    textAlign: 'center',
    marginTop: 6,
  },
  daftarTombol: {
    marginTop: 34,
  },
  hiasanBawah: {
    fontSize: 30,
    textAlign: 'center',
  },
});
