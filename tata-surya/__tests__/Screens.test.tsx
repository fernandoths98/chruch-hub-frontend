/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import { Image, Text } from 'react-native';
import BelajarScreen from '../src/screens/BelajarScreen';
import DetailMateriScreen from '../src/screens/DetailMateriScreen';
import FlashcardScreen from '../src/screens/FlashcardScreen';
import MenuUtamaScreen from '../src/screens/MenuUtamaScreen';
import { MATERI } from '../src/data/materi';
import { FLASHCARDS } from '../src/data/flashcards';

jest.mock('@react-navigation/native', () => ({
  ...jest.requireActual('@react-navigation/native'),
  // useFocusEffect butuh konteks navigator; di test cukup dijalankan sekali.
  useFocusEffect: (efek: React.EffectCallback) =>
    require('react').useEffect(efek, [efek]),
}));

const navigasi = {
  navigate: jest.fn(),
  goBack: jest.fn(),
} as any;

function semuaTeks(pohon: ReactTestRenderer.ReactTestRenderer): string {
  return pohon.root
    .findAllByType(Text)
    .map(simpul => simpul.props.children)
    .flat(Infinity)
    .filter(anak => typeof anak === 'string' || typeof anak === 'number')
    .join('');
}

function cariTombol(
  pohon: ReactTestRenderer.ReactTestRenderer,
  label: string,
) {
  const tombol = pohon.root
    .findAll(
      simpul =>
        typeof simpul.type !== 'string' &&
        simpul.props.accessibilityRole === 'button' &&
        typeof simpul.props.onPress === 'function',
    )
    .find(simpul =>
      simpul.findAllByType(Text).some(teks => teks.props.children === label),
    );
  if (!tombol) {
    throw new Error('Tombol tidak ditemukan: ' + label);
  }
  return tombol;
}

async function render(elemen: React.ReactElement) {
  let pohon!: ReactTestRenderer.ReactTestRenderer;
  await ReactTestRenderer.act(() => {
    pohon = ReactTestRenderer.create(elemen);
  });
  return pohon;
}

test('menu utama menampilkan tiga tombol sesuai rancangan', async () => {
  const pohon = await render(
    <MenuUtamaScreen navigation={navigasi} route={{} as any} />,
  );
  const teks = semuaTeks(pohon);
  expect(teks).toContain('Belajar');
  expect(teks).toContain('Flashcard');
  expect(teks).toContain('Keluar');
});

test('tombol keluar memunculkan popup konfirmasi', async () => {
  const pohon = await render(
    <MenuUtamaScreen navigation={navigasi} route={{} as any} />,
  );
  expect(semuaTeks(pohon)).not.toContain('ingin keluar?');

  await ReactTestRenderer.act(() => {
    cariTombol(pohon, 'Keluar').props.onPress();
  });

  const teks = semuaTeks(pohon);
  expect(teks).toContain('Apakah anda\ningin keluar?');
  expect(teks).toContain('Ya');
  expect(teks).toContain('Tidak');
});

test('tombol Tidak pada popup menutup kembali popupnya', async () => {
  const pohon = await render(
    <MenuUtamaScreen navigation={navigasi} route={{} as any} />,
  );
  await ReactTestRenderer.act(() => {
    cariTombol(pohon, 'Keluar').props.onPress();
  });
  await ReactTestRenderer.act(() => {
    cariTombol(pohon, 'Tidak').props.onPress();
  });
  expect(semuaTeks(pohon)).not.toContain('ingin keluar?');
});

test('menu belajar menampilkan seluruh materi dari dokumen', async () => {
  const pohon = await render(
    <BelajarScreen navigation={navigasi} route={{} as any} />,
  );
  const teks = semuaTeks(pohon);
  ['Tata Surya', 'Matahari', 'Merkurius', 'Venus', 'Bumi'].forEach(nama => {
    expect(teks).toContain(nama);
  });
  expect(MATERI).toHaveLength(13);
});

test('detail materi menampilkan fakta dan isi materi', async () => {
  const pohon = await render(
    <DetailMateriScreen
      navigation={navigasi}
      route={{ params: { id: 'saturnus' } } as any}
    />,
  );
  const teks = semuaTeks(pohon);
  expect(teks).toContain('Saturnus');
  expect(teks).toContain('Punya sistem cincin paling megah');
  expect(teks).toContain('planet keenam dari Matahari');
});

test('flashcard menampilkan kartu pertama beserta jawabannya', async () => {
  const pohon = await render(
    <FlashcardScreen navigation={navigasi} route={{} as any} />,
  );
  const teks = semuaTeks(pohon);
  expect(teks).toContain('Kartu 1 dari ' + FLASHCARDS.length);
  expect(teks).toContain('Apa pusat dari Tata Surya?');
  expect(teks).toContain('Matahari.');
});

test('detail materi menampilkan gambar di atas penjelasan', async () => {
  const pohon = await render(
    <DetailMateriScreen
      navigation={navigasi}
      route={{ params: { id: 'bumi' } } as any}
    />,
  );
  // Layar juga memakai satu Image untuk latar, jadi hitung yang berlabel saja.
  const gambar = pohon.root
    .findAllByType(Image)
    .filter(simpul => simpul.props.accessibilityLabel);
  expect(gambar).toHaveLength(1);
  expect(gambar[0].props.accessibilityLabel).toBe('Gambar Bumi');
});

test('materi tanpa gambar tetap bisa dibuka', async () => {
  const pohon = await render(
    <DetailMateriScreen
      navigation={navigasi}
      route={{ params: { id: 'mars' } } as any}
    />,
  );
  expect(
    pohon.root
      .findAllByType(Image)
      .filter(simpul => simpul.props.accessibilityLabel),
  ).toHaveLength(0);
  expect(semuaTeks(pohon)).toContain('planet merah');
});

test('setiap materi punya ikon, fakta, dan isi', () => {
  MATERI.forEach(materi => {
    expect(materi.ikon.length).toBeGreaterThan(0);
    expect(materi.fakta.length).toBeGreaterThan(0);
    expect(materi.isi.length).toBeGreaterThan(0);
  });
});

test('gambar materi terpasang untuk topik yang sudah punya gambar', () => {
  const berGambar = MATERI.filter(materi => materi.gambar).map(m => m.id);
  expect(berGambar).toEqual([
    'tata-surya',
    'matahari',
    'merkurius',
    'venus',
    'bumi',
    'bulan',
    'galaksi',
    'asteroid',
  ]);
});
