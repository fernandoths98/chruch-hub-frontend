import React from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { warna } from '../theme';

type Props = {
  terlihat: boolean;
  onYa: () => void;
  onTidak: () => void;
};

/**
 * Popup konfirmasi keluar: kartu kuning dengan tombol Ya (merah)
 * dan Tidak (hijau), sesuai rancangan aplikasi.
 */
export default function DialogKeluar({ terlihat, onYa, onTidak }: Props) {
  return (
    <Modal
      visible={terlihat}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={onTidak}>
      <View style={styles.lapisan}>
        <View style={styles.kartu}>
          <Text style={styles.pertanyaan}>{'Apakah anda\ningin keluar?'}</Text>

          <View style={styles.barisTombol}>
            <Pressable
              accessibilityRole="button"
              onPress={onYa}
              style={({ pressed }) => [
                styles.tombol,
                styles.tombolYa,
                pressed && styles.ditekan,
              ]}>
              <Text style={styles.teksTombol}>Ya</Text>
            </Pressable>

            <Pressable
              accessibilityRole="button"
              onPress={onTidak}
              style={({ pressed }) => [
                styles.tombol,
                styles.tombolTidak,
                pressed && styles.ditekan,
              ]}>
              <Text style={styles.teksTombol}>Tidak</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  lapisan: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(4,10,26,0.6)',
    paddingHorizontal: 32,
  },
  kartu: {
    width: '100%',
    maxWidth: 320,
    backgroundColor: warna.kuning,
    borderRadius: 20,
    paddingVertical: 24,
    paddingHorizontal: 20,
    alignItems: 'center',
    elevation: 8,
  },
  pertanyaan: {
    fontSize: 22,
    fontWeight: '800',
    lineHeight: 30,
    textAlign: 'center',
    color: warna.teksGelap,
    marginBottom: 20,
  },
  barisTombol: {
    flexDirection: 'row',
    alignSelf: 'stretch',
  },
  tombol: {
    flex: 1,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    marginHorizontal: 6,
  },
  tombolYa: {
    backgroundColor: warna.merah,
    borderBottomWidth: 4,
    borderBottomColor: warna.merahTua,
  },
  tombolTidak: {
    backgroundColor: warna.hijau,
    borderBottomWidth: 4,
    borderBottomColor: warna.hijauTua,
  },
  ditekan: {
    opacity: 0.85,
    transform: [{ translateY: 2 }],
  },
  teksTombol: {
    fontSize: 17,
    fontWeight: '800',
    color: '#fff',
  },
});
