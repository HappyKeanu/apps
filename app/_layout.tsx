import { Stack, Tabs } from 'expo-router';
import { View, Text, Pressable } from 'react-native';
import { useFonts } from 'expo-font';

export default function Layout() {
  return (
    <Tabs>
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="levels/index" options={{ title: 'Lessons' }} />
      <Tabs.Screen name="flashcards/index" options={{ title: 'Flashcards' }} />
      <Tabs.Screen name="tones/index" options={{ title: 'Tone Practice' }} />
      <Tabs.Screen name="progress/index" options={{ title: 'Progress' }} />
      <Tabs.Screen name="settings/index" options={{ title: 'Settings' }} />
    </Tabs>
  );
}
