/**
 * Sistem Tata Surya ku — aplikasi belajar tata surya sederhana.
 *
 * @format
 */

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import BelajarScreen from './src/screens/BelajarScreen';
import DetailMateriScreen from './src/screens/DetailMateriScreen';
import FlashcardScreen from './src/screens/FlashcardScreen';
import MenuUtamaScreen from './src/screens/MenuUtamaScreen';
import type { RootStackParamList } from './src/navigation/types';
import { warna } from './src/theme';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="MenuUtama"
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: warna.navy },
          }}>
          <Stack.Screen name="MenuUtama" component={MenuUtamaScreen} />
          <Stack.Screen name="Belajar" component={BelajarScreen} />
          <Stack.Screen name="DetailMateri" component={DetailMateriScreen} />
          <Stack.Screen name="Flashcard" component={FlashcardScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
