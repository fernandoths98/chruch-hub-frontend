import React from 'react';
import { FlatList, StyleSheet, Text } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import Layar from '../components/Layar';
import Tombol from '../components/Tombol';
import { MATERI } from '../data/materi';
import type { RootStackParamList } from '../navigation/types';
import { warna } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Belajar'>;

export default function BelajarScreen({ navigation }: Props) {
  return (
    <Layar>
      <Text style={styles.hiasanAtas}>🌕🧑‍🚀</Text>
      <Text style={styles.judul}>{'Sistem\nTata Surya ku'}</Text>

      <FlatList
        style={styles.daftar}
        data={MATERI}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.isiDaftar}
        renderItem={({ item }) => (
          <Tombol
            judul={item.nama}
            ikon={item.ikon}
            onPress={() => navigation.navigate('DetailMateri', { id: item.id })}
          />
        )}
      />

      <Tombol
        judul="Kembali"
        varian="bahaya"
        kecil
        onPress={() => navigation.goBack()}
      />
    </Layar>
  );
}

const styles = StyleSheet.create({
  hiasanAtas: {
    fontSize: 30,
  },
  judul: {
    fontSize: 28,
    lineHeight: 34,
    fontWeight: '800',
    color: warna.teks,
    textAlign: 'center',
    marginBottom: 16,
    textShadowColor: 'rgba(0,0,0,0.55)',
    textShadowOffset: { width: 0, height: 3 },
    textShadowRadius: 10,
  },
  daftar: {
    flex: 1,
  },
  isiDaftar: {
    paddingBottom: 8,
  },
});
